import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';
import { ApiError } from '../utils/ApiError.js';

const generateToken = (userId) => 
    jwt.sign({id:userId}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});

export const registerUser = async (username, email, password) => {
  const normalizedEmail = email.toLowerCase();

  const existingUser = await User.findOne({
    $or: [{ email: normalizedEmail }, { username }],
  });

  if (existingUser) {
    if (existingUser.email === normalizedEmail) {
      throw new ApiError(409, 'Email already in use');
    }
    throw new ApiError(409, 'Username already taken');
  }

  const user = await User.create({ username, email, password });
  const token = generateToken(user._id);

  return { token, user };
};

export const loginUser = async (email, password) => {
    const normalizedEmail = email.toLowerCase();

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) throw new ApiError(401, 'Invalid email or password');

    const ispassCorrect = await user.comparePassword(password);
    if(!ispassCorrect) throw new ApiError(401, 'Invalid email or password');

    const token = generateToken(user._id);

    return {token, user}
}


    


    
