import express from 'express';
import {
  toggleFollowUser,
  getFollowingFeed,
  getRandomMovieSuggestion,
} from '../controllers/social.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/follow/:id', protect, toggleFollowUser);
router.get('/feed', protect, getFollowingFeed);
router.get('/random', protect, getRandomMovieSuggestion);

export default router;