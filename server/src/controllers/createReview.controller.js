import { addReview } from '../services/review.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

export const createReview = asyncHandler(async (req, res) => {
  const review = await addReview(req.user._id, req.body);
  return res
    .status(201)
    .json(new ApiResponse(201, review, 'Movie added to your list'));
});