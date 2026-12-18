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