import express from "express";
import {
  addProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct,
  getFeaturedProducts,
  getNewProducts,
  getTopSellingProducts,
} from "../controllers/productController.js";
import authMiddleware from "../middlewares/auth.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";
import { uploadImage } from "../utils/fileUpload.js";
import { uploadProductImage } from "../controllers/imageController.js";

const router = express.Router();

// Admin routes
router.post("/upload-image", authMiddleware, adminMiddleware, uploadImage, uploadProductImage);

router.post("/", authMiddleware, adminMiddleware, addProduct);
router.delete("/:id", authMiddleware, deleteProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);

// Public routes
router.get("/", getAllProducts);
router.get("/new", getNewProducts);
router.get("/top-selling", getTopSellingProducts);
router.get("/featured", getFeaturedProducts);
router.get("/:id", getProductById);

export default router;
