import express from 'express';
import { 
  getWishlist, 
  addToWishlist, 
  removeFromWishlist, 
  checkWishlistItem, 
  clearWishlist 
} from '../controllers/wishlistController.js';
import auth from '../middlewares/auth.js';

const router = express.Router();

// All wishlist routes require authentication
router.use(auth);

// Get user's wishlist
router.get('/', getWishlist);

// Add product to wishlist
router.post('/add', addToWishlist);

// Remove product from wishlist
router.delete('/remove/:productId', removeFromWishlist);

// Check if product is in wishlist
router.get('/check/:productId', checkWishlistItem);

// Clear entire wishlist
router.delete('/clear', clearWishlist);

export default router; 