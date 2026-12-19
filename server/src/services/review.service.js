import Movie from '../models/Movie.model.js';
import Review from '../models/Review.model.js';
import {ApiError} from '../utils/ApiError.js';
import { getTmdbDetails } from './tmdb.service.js';

const findOrCreateMovie = async (tmdbId, type) => {
  const existing = await Movie.findOne({ tmdbId, type });
  if (existing) return existing;

  const details = await getTmdbDetails(tmdbId, type);

  try {
    return await Movie.create(details);
  } catch (err) {
    if (err.code === 11000) return Movie.findOne({ tmdbId, type });
    throw err;
  }
};

export const addReview = async (userId, data) => {
  const { tmdbId, type, rating, note, whyRecommend, tags, isRewatchable, lastWatchedAt } = data;

  if (!tmdbId || !['movie', 'series'].includes(type)) {
    throw new ApiError(400, 'tmdbId and a valid type are required');
  }

  const movie = await findOrCreateMovie(Number(tmdbId), type);

  const existingReview = await Review.findOne({ user: userId, movie: movie._id });
  if (existingReview) {
    throw new ApiError(409, 'Movie already in your list', existingReview);
  }

  const review = await Review.create({
    user: userId,
    movie: movie._id,
    rating,
    note,
    whyRecommend,
    tags,
    isRewatchable,
    lastWatchedAt,
  });

  return review.populate('movie');
};

export const getMyReviews = async (userId) => {
  const reviews = await Review.find({ user: userId })
    .populate('movie')
    .sort({ createdAt: -1 });

  return reviews;
};