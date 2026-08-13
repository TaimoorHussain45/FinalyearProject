import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import multer from "multer";
import path from "path";
import Notification from "../models/Notification.js";
import { sendLoginNotification, sendForgotPasswordEmail } from "../utils/emailService.js";

// Multer config for profile image upload

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  throw new Error("JWT_SECRET is required. Add it to your backend .env file.");
}

export const jwtConfig = {
  secret: jwtSecret,
  expiresIn: process.env.JWT_EXPIRES_IN || '30d'
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(process.cwd(), "public/uploads"));
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `profile_${req.user.id}_${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

// Register a new user with email verification
export const register = async (req, res) => {
  try {
    console.log(req.body);
    if (
      !req.body ||
      !req.body.username ||
      !req.body.email ||
      !req.body.password
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide username, email and password",
      });
    }

    const { username, email, password, role = 'user' } = req.body;
    
    // Validate role
    if (role && !['user', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. Must be 'user' or 'admin'",
      });
    }
    
    // Check if user exists with same email
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ 
        success: false,
        message: "A user with this email already exists" 
      });
    }

    // Check if user exists with same username (case-insensitive)
    console.log("Checking for existing username:", username);
    user = await User.findOne({ username: { $regex: new RegExp(`^${username}$`, 'i') } });
    console.log("Found user with username:", user ? user.username : "none");
    if (user) {
      return res.status(400).json({ 
        success: false,
        message: "A user with this username already exists" 
      });
    }

    // No verification needed - users can sign in immediately

    // Create new user
    user = new User({
      username,
      email,
      password,
      role,
    });

    await user.save();

    // Registration successful - no verification needed
    res.status(201).json({
      success: true,
      message: "Registration successful! You can now sign in.",
    });
  } catch (err) {
    console.error("Registration error:", err);
    
    // Handle specific MongoDB duplicate key errors
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      const value = err.keyValue[field];
      return res.status(400).json({
        success: false,
        message: `A user with this ${field} (${value}) already exists`,
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Server error during registration",
      error: err.message,
    });
  }
};

// Login user (updated to remove verification check)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Debug: Log environment variables
    console.log("Environment variables:", {
      JWT_SECRET: jwtConfig.secret ? "Exists" : "Missing",
      JWT_EXPIRE: jwtConfig.expiresIn
    });

    if (!jwtConfig.secret) {
      console.error("FATAL: JWT_SECRET is not configured");
      throw new Error("Server configuration error");
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(
      String(password?.trim()),
      String(user.password)
    );
    
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // No verification check needed - users can login immediately

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn }
    );

    // Send login notification email and create in-app notification (only for customers)
    if (user.role === 'user') {
      try {
        await sendLoginNotification(user.email, user.username);
        console.log(`Login notification email sent to ${user.email}`);
      } catch (emailError) {
        console.error('Failed to send login notification email:', emailError);
        // Don't fail the login if email fails
      }

      // Create in-app notification for login
      try {
        await Notification.createNotification({
          user: user._id,
          type: 'account_update',
          title: 'Welcome Back!',
          message: `You have successfully signed in to your SHOP.CO account.`,
          data: {
            loginTime: new Date()
          },
          priority: 'low'
        });
        console.log('✅ Login notification created successfully');
      } catch (notificationError) {
        console.error('Login notification creation error:', notificationError);
        // Don't fail the login if notification fails
      }
    }

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during login",
      error: err.message,
    });
  }
};

// Upload or update profile image
export const uploadProfileImage = async (req, res) => {
  try {
    console.log("Profile image upload request received");
    console.log("Request file:", req.file);
    console.log("Request user:", req.user);
    
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });
    
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    
    console.log("User found:", user.username);
    console.log("File saved as:", req.file.filename);
    
    user.profileImage = `/uploads/${req.file.filename}`;
    await user.save();
    
    console.log("Profile image updated for user:", user.username);
    console.log("New profile image path:", user.profileImage);
    
    res.json({ success: true, profileImage: user.profileImage });
  } catch (err) {
    console.error("Profile image upload error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "-password -verificationToken"
    );
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("Profile error:", err);
    res.status(500).json({
      success: false,
      message: "Server error fetching profile",
      error: err.message,
    });
  }
};

// Update user profile
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    const { username, email, phone, password } = req.body;
    if (username) user.username = username;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (password) user.password = password;
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update user address
export const updateAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    user.address = req.body;
    await user.save();
    res.json({ success: true, address: user.address });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get user notifications
export const getNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, notifications: user.notifications || [] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Mark all notifications as read
export const markNotificationsRead = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    user.notifications = (user.notifications || []).map(n => ({ ...n.toObject(), read: true }));
    await user.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Forgot password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    // Send reset email using the email service
    try {
      const emailSent = await sendForgotPasswordEmail(email, resetToken);
      
      if (emailSent) {
        res.json({
          success: true,
          message: "Password reset email sent successfully",
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Failed to send reset email",
        });
      }
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
      res.status(500).json({
        success: false,
        message: "Failed to send reset email",
      });
    }
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during password reset",
      error: err.message,
    });
  }
};

// Reset password
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({
        success: false,
        message: "Token and new password are required",
      });
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset token",
      });
    }

    // Update password
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during password reset",
      error: err.message,
    });
  }
};

// Email verification functions removed - no verification needed
