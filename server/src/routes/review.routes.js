import { createReview, listMyReviews, updateReview, deleteReview} from "../controllers/review.controller.js";
import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.post('/', createReview);
router.get('/', listMyReviews);
router.patch('/:id', updateReview);
router.delete('/:id', deleteReview) ;
export default router;