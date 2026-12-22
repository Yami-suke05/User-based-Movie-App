import { createReview, listMyReviews, updateReview} from "../controllers/review.controller.js";
import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.post('/', createReview);
router.get('/', listMyReviews);
router.patch('/:id', updateReview);
export default router;