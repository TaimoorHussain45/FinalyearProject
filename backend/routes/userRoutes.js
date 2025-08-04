import express from "express";
import {
  register,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  updateAddress,
  upload,
  uploadProfileImage,
  getNotifications,
  markNotificationsRead
} from "../controllers/userController.js";
import authMiddleware from "../middlewares/auth.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);
// router.get("/verify-email", verifyEmail); // Removed email verification route
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
// router.post("/resend-verification", resendVerification); // Removed resend verification route

// Protected routes
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.put("/address", authMiddleware, updateAddress);
router.post("/profile-image", authMiddleware, upload.single("image"), uploadProfileImage);
router.get("/notifications", authMiddleware, getNotifications);
router.put("/notifications/read", authMiddleware, markNotificationsRead);

export default router;
