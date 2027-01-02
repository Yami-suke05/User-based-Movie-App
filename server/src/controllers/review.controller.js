import { addReview, getMyReviews, editReview, removeReview, rewatchedReview} from '../services/review.service.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {ApiResponse} from '../utils/ApiResponse.js';

export const createReview = asyncHandler(async (req, res) => {
  const review = await addReview(req.user._id, req.body);
  return res
    .status(201)
    .json(new ApiResponse(201, review, 'Movie added to your list'));
});

export const listMyReviews = asyncHandler(async (req, res) => {
  const reviews = await getMyReviews(req.user._id, req.query);

  return res
    .status(200)
    .json(new ApiResponse(200, reviews, 'Reviews fetched successfully'));
});

export const updateReview = asyncHandler(async (req, res) => {
  const review = await editReview(req.params.id, req.user._id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, review, 'Review updated successfully'));
});

export const deleteReview = asyncHandler(async (req, res) => {
  await removeReview(req.params.id, req.user._id);
  return res
    .status(200)
    .json(new ApiResponse(200, null, 'Review deleted'))
})

export const rewatchReview = asyncHandler(async (req, res) => {
    const review = await rewatchedReview(req.params.id, req.user._id);
  return res
    .status(200)
    .json(new ApiResponse(200, review, 'Marked as rewatched'))
})