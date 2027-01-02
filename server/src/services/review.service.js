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
  const { tmdbId, type, rating, note, tags, isRewatchable, lastWatchedAt } = data;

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
    tags,
    isRewatchable,
    lastWatchedAt,
  });

  return review.populate('movie');
};

export const getMyReviews = async (userId, options = {}) => {
  const { sort = 'recent', tag, rewatchable, status, genre, type } = options;   // NEW: status, genre, type

  const filter = { user: userId };
  if (tag) filter.tags = tag.trim().toLowerCase();
  if (rewatchable === 'true') filter.isRewatchable = true;

  // NEW: pending / rated
  if (status === 'pending') filter.rating = null;
  if (status === 'rated') filter.rating = { $ne: null };

  // NEW: genre and type live in Movie, so ask Movie first
  if (genre || type) {
    const movieFilter = {};
    if (genre) movieFilter.genres = genre;
    if (type && ['movie', 'series'].includes(type)) movieFilter.type = type;

    const movieIds = await Movie.distinct('_id', movieFilter);
    filter.movie = { $in: movieIds };
  }

  const sortOptions = {
    recent: { lastWatchedAt: -1 },
    oldest: { lastWatchedAt: 1 },
    rating: { rating: -1 },
  };


  return Review.find(filter)
    .populate('movie')
    .sort(sortOptions[sort] || sortOptions.recent);
};

const EDITABLE_FIELDS = ['rating', 'note', 'tags', 'isRewatchable', 'lastWatchedAt'];

export const editReview = async (reviewId, userId, data) => {
  const review = await Review.findOne({ _id: reviewId, user: userId });
  if (!review) {
    throw new ApiError(404, 'Review not found');
  }

  for (const field of EDITABLE_FIELDS) {
    if (data[field] !== undefined) {
      review[field] = data[field];
    }
  }

  await review.save();
  return review.populate('movie');
};

export const removeReview = async(reviewId, userId) => {
  const review = await Review.findOneAndDelete({_id: reviewId, user: userId} );
  if(!review) throw new ApiError(404, 'Review not found');
}

export const rewatchedReview = async(reviewId, userId) => {
  const review = await Review.findOneAndUpdate(
    {_id : reviewId},
    {$inc : {watchCount : 1}, $set: {lastWatchedAt : new Date()}},
    {new : true}
  ).populate('movie');

    if (!review) throw new ApiError(404, 'Review not found');
  return review;
}