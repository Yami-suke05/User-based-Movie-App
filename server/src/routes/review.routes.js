import { createReview, listMyReviews, updateReview, deleteReview, rewatchReview} from "../controllers/review.controller.js";
import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.post('/', createReview);
router.get('/', listMyReviews);
router.patch('/:id', updateReview);
router.delete('/:id', deleteReview) ;
router.patch('/:id/rewatch', rewatchReview);
export default router;