import { Router } from "express";
import authRoutes from './auth.routes.js';
import movieRoutes from './movie.routes.js';
import reviewRoutes from './review.routes.js';


const router = Router();

router.use('/auth', authRoutes);
router.use('/movies', movieRoutes);
router.use('/reviews', reviewRoutes)

export default router;
