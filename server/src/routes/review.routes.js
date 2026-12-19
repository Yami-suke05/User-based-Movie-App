import { createReview, listMyReviews } from "../controllers/review.controller.js";
import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.post('/', createReview);
router.get('/', listMyReviews);
export default router;