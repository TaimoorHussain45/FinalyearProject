import express from "express";
import {
  register,
  login,
  verifyEmail,
  getProfile,
} from "../controllers/userController.js";
import authMiddleware from "../middlewares/auth.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);
router.get("/verify-email", verifyEmail);

// Protected routes
router.get("/profile", authMiddleware, getProfile);

export default router;
