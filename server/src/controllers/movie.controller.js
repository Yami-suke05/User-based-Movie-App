import { searchTmdb } from '../services/tmdb.service.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {ApiResponse} from '../utils/ApiResponse.js';
import {ApiError} from '../utils/ApiError.js';

export const searchMovies = asyncHandler(async(req,res) => {
const { query } = req.query;
const searchTerm = query?.trim();

if (!searchTerm) {
  throw new ApiError(400, 'Search query is required');
}

const movie = await searchTmdb(searchTerm);
  return res
    .status(200)
    .json(new ApiResponse(200, movie, "Fetched movie succesfully"))
});

