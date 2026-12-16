import {registerUser, loginUser} from '../services/auth.service.js';
import {ApiResponse} from '../utils/ApiResponse.js';
import {asyncHandler} from '../utils/asyncHandler.js';

export const register = asyncHandler(async(req, res) => {
    const {username, email, password} = req.body;
    const result = await registerUser(username, email, password);
    const token = result.token;
    const user = result.user;
    return res
        .status(201)
        .json(new ApiResponse(201, {token, user}, 'User registered succresfully'))
});

export const login = asyncHandler(async(req, res) => {
    const {email, password} = req.body;

    const { token, user } = await loginUser(email, password);
    return res
        .status(200)
        .json(new ApiResponse(200, {token, user}, 'User logged in succesfully'))
});

export const getMe = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, { user: req.user }, 'Current user fetched'));
});