import { Router } from 'express';
import { searchMovies } from '../controllers/movie.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/search', protect, searchMovies);


export default router;