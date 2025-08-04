import express from 'express';
import { addReview, getProductReviews, getMyReviews, deleteReview, updateReview } from '../controllers/reviewController.js';
import auth from '../middlewares/auth.js';

const router = express.Router();

router.post('/', auth, addReview);
router.get('/product/:productId', getProductReviews);
router.get('/my', auth, getMyReviews);
router.put('/:id', auth, updateReview);
router.delete('/:id', auth, deleteReview);

export default router; 