import express from 'express';
import { getCart, addOrUpdateCartItem, removeCartItem, clearCart } from '../controllers/cartController.js';
import auth from '../middlewares/auth.js';

const router = express.Router();

router.get('/', auth, getCart);
router.post('/', auth, addOrUpdateCartItem);
router.delete('/item/:itemId', auth, removeCartItem);
router.delete('/', auth, clearCart);

export default router; 