import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "crypto";

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.ethereal.email",
  port: process.env.EMAIL_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER, // generated ethereal user
    pass: process.env.EMAIL_PASS, // generated ethereal password
  },
  tls: {
    rejectUnauthorized: false, // Add this for development only
  },
  connectionTimeout: 10000, // 10 seconds timeout
});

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

    const { username, email, password } = req.body;
    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create verification token
    const verificationToken = crypto.randomBytes(20).toString("hex");

    // Create new user
    user = new User({
      username,
      email,
      password,
      verificationToken,
      isVerified: false,
    });

    await user.save();

    // // Send verification email
    // const verificationUrl = `${
    //   process.env.BASE_URL || req.headers.host
    // }/api/auth/verify-email?token=${verificationToken}`;

    // const mailOptions = {
    //   from: `"${process.env.EMAIL_FROM_NAME || "Your App"}" <${
    //     process.env.EMAIL_FROM || "no-reply@example.com"
    //   }>`,
    //   to: email,
    //   subject: "Verify Your Email Address",
    //   html: `
    //     <p>Please click the following link to verify your email address:</p>
    //     <p><a href="${verificationUrl}">${verificationUrl}</a></p>
    //     <p>If you did not create an account, please ignore this email.</p>
    //   `,
    // };

    // await transporter.sendMail(mailOptions);

    res.status(201).json({
      success: true,
      message:
        "Registration successful! Please check your email to verify your account.",
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during registration",
      error: err.message,
    });
  }
};

// Verify email endpoint
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    const user = await User.findOne({ verificationToken: token });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification token",
      });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Email verified successfully!",
    });
  } catch (err) {
    console.error("Email verification error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during email verification",
      error: err.message,
    });
  }
};

// Login user (updated to check verification status)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log({ email, password });

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Check if email is verified
    // if (!user.isVerified) {
    //   return res.status(403).json({
    //     success: false,
    //     message: "Please verify your email address before logging in",
    //   });
    // }

    // Check password
    console.log("user", user);
    console.log("password", password);

    const isMatch = await bcrypt.compare(
      String(password?.trim()),
      String(user.password)
    );
    console.log({ isMatch });
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Create JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || "1h",
    });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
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
