import express from 'express';
import { 
  validatePromoCode,
  createPromoCode,
  getAllPromoCodes,
  updatePromoCode,
  deletePromoCode
} from '../controllers/promoCodeController.js';
import auth from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// Public route - validate promo code
router.post('/validate', validatePromoCode);

// Admin routes - require authentication and admin role
router.use(auth);
router.use(adminMiddleware);

// Create promo code
router.post('/', createPromoCode);

// Get all promo codes
router.get('/', getAllPromoCodes);

// Update promo code
router.put('/:id', updatePromoCode);

// Delete promo code
router.delete('/:id', deletePromoCode);

export default router; 