import axios from 'axios';
import {ApiError} from '../utils/ApiError.js';

const TMDB_BASE = 'https://api.themoviedb.org/3';

export const searchTmdb = async (query) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/search/multi`, {
      params: { api_key: process.env.TMDB_API_KEY, query },
    });

    return data.results
      .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
      .map((item) => ({
        tmdbId: item.id,
        type: item.media_type === 'tv' ? 'series' : 'movie',
        title: item.title || item.name,
        posterPath: item.poster_path,
        releaseYear:
          Number((item.release_date || item.first_air_date || '').slice(0, 4)) || null,
      }));
  } catch (err) {
    throw new ApiError(502, 'Could not reach TMDB');
  }
};

export const getTmdbDetails = async (tmdbId, type) => {
  const path = type === 'series' ? 'tv' : 'movie';

  try {
    const { data } = await axios.get(`${TMDB_BASE}/${path}/${tmdbId}`, {
      params: { api_key: process.env.TMDB_API_KEY },
    });

    return {
      tmdbId: data.id,
      type,
      title: data.title || data.name,
      posterPath: data.poster_path,
      genres: data.genres.map((g) => g.name),
      releaseYear:
        Number((data.release_date || data.first_air_date || '').slice(0, 4)) || null,
    };
  } catch (err) {
    if (err.response?.status === 404) {
      throw new ApiError(404, 'Movie not found on TMDB');
    }
    throw new ApiError(502, 'Could not fetch details from TMDB');
  }
};