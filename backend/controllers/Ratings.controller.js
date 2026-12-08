import Movie from '../models/movies.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// @desc    Add or update a user's rating for a movie
// @route   PATCH /api/ratings/:id
export const rateMovie = asyncHandler(async (req, res) => {
  const { rating, review } = req.body;

  if (rating === undefined || rating < 0 || rating > 5) {
    throw new ApiError(400, 'Please provide a valid rating between 0 and 5');
  }

  const movie = await Movie.findById(req.params.id);

  if (!movie) {
    throw new ApiError(404, 'Movie not found');
  }

  if (movie.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized to rate this movie entry');
  }

  movie.rating = rating;
  movie.status = 'watched';
  if (review !== undefined) movie.review = review;

  await movie.save();

  return res
    .status(200)
    .json(new ApiResponse(200, movie, 'Movie rating updated successfully'));
});

// @desc    Get all rated movies for a specific user (sorted highest first)
// @route   GET /api/ratings/user/:userId
export const getUserRatings = asyncHandler(async (req, res) => {
  const ratedMovies = await Movie.find({
    user: req.params.userId,
    rating: { $ne: null },
    isPublic: true,
  }).sort({ rating: -1, updatedAt: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, ratedMovies, 'User ratings fetched successfully'));
});