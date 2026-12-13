import express from 'express';
import {
  getMovies,
  createMovie,
  updateMovie,
  deleteMovie,
} from '../controllers/movies.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/').get(protect, getMovies).post(protect, createMovie);
router.route('/:id').put(protect, updateMovie).delete(protect, deleteMovie);

export default router;