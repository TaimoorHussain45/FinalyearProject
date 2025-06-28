import express from 'express';
import {
  addProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct
} from '../controllers/productController.js';
import authMiddleware from '../middlewares/auth.js';
import { uploadSingleImage } from '../utils/fileUpload.js';

const router = express.Router();

// Admin routes
router.post('/', authMiddleware, addProduct);
router.delete('/:id', authMiddleware, deleteProduct);
router.put('/:id', authMiddleware, uploadSingleImage('image'), updateProduct);

// Public routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

export default router;