import express from 'express';
import {
  rateMovie,
  getUserRatings,
} from '../controllers/Ratings.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.patch('/:id', protect, rateMovie);
router.get('/user/:userId', getUserRatings);

export default router;