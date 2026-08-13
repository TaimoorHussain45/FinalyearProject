/**
 * Centralized Environment Configuration
 * Validates and exports all environment variables at startup
 */

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env file
dotenv.config({ path: path.resolve(__dirname, '../.env') });

/**
 * Validate that a required environment variable exists
 * @param {string} varName - Environment variable name
 * @param {string} defaultValue - Default value if not found
 * @returns {string} Environment variable value or default
 */
function getEnvVar(varName, defaultValue) {
  const value = process.env[varName];

  if (value) {
    return value;
  }

  if (arguments.length > 1) {
    return defaultValue;
  }

  throw new Error(
    `❌ CRITICAL: Environment variable "${varName}" is required but not set in .env file`
  );
}

// Validate critical variables on app startup
console.log('🔐 Validating environment configuration...');

// Database
const MONGODB_URI = getEnvVar('MONGODB_URI');
if (!MONGODB_URI.includes('mongodb')) {
  throw new Error('❌ MONGODB_URI must be a valid MongoDB connection string');
}

// JWT
const JWT_SECRET = getEnvVar('JWT_SECRET');
if (JWT_SECRET.length < 32) {
  console.warn('⚠️  WARNING: JWT_SECRET should be at least 32 characters for security');
}

// Export configuration object
const config = {
  // Node Environment
  NODE_ENV: process.env.NODE_ENV || 'development',
  isDevelopment: process.env.NODE_ENV !== 'production',
  isProduction: process.env.NODE_ENV === 'production',
  
  // Server
  PORT: parseInt(process.env.PORT || '5000', 10),
  BASE_URL: getEnvVar('BASE_URL', 'http://localhost:5000'),
  CLIENT_URL: getEnvVar('CLIENT_URL', 'http://localhost:5173'),
  
  // Database
  MONGODB_URI,
  
  // JWT Authentication
  JWT_SECRET,
  JWT_EXPIRES_IN: getEnvVar('JWT_EXPIRES_IN', '7d'),
  JWT_REFRESH_EXPIRES_IN: getEnvVar('JWT_REFRESH_EXPIRES_IN', '30d'),
  
  // CORS
  CORS_ORIGIN: getEnvVar('CORS_ORIGIN', 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean),
  
  // Email Service
  EMAIL_USER: getEnvVar('EMAIL_USER', null),
  EMAIL_PASS: getEnvVar('EMAIL_PASS', null),
  EMAIL_FROM: getEnvVar('EMAIL_FROM', 'noreply@shopco.com'),
  SMTP_HOST: getEnvVar('SMTP_HOST', 'smtp.gmail.com'),
  SMTP_PORT: parseInt(getEnvVar('SMTP_PORT', '587'), 10),
  
  // Stripe Payment
  STRIPE_SECRET_KEY: getEnvVar('STRIPE_SECRET_KEY', null),
  STRIPE_PUBLISHABLE_KEY: getEnvVar('STRIPE_PUBLISHABLE_KEY', null),

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: getEnvVar('CLOUDINARY_CLOUD_NAME', null),
  CLOUDINARY_API_KEY: getEnvVar('CLOUDINARY_API_KEY', null),
  CLOUDINARY_API_SECRET: getEnvVar('CLOUDINARY_API_SECRET', null),
  
  // Security & Rate Limiting
  MAX_LOGIN_ATTEMPTS: parseInt(getEnvVar('MAX_LOGIN_ATTEMPTS', '5'), 10),
  LOGIN_ATTEMPT_WINDOW: parseInt(getEnvVar('LOGIN_ATTEMPT_WINDOW', '900000'), 10), // 15 minutes
  MIN_PASSWORD_LENGTH: parseInt(getEnvVar('MIN_PASSWORD_LENGTH', '8'), 10),
  REQUIRE_SPECIAL_CHAR: getEnvVar('REQUIRE_SPECIAL_CHAR', 'false') === 'true',
  
  // Admin Configuration
  ADMIN_EMAIL: getEnvVar('ADMIN_EMAIL', null),
  ADMIN_PASSWORD: getEnvVar('ADMIN_PASSWORD', null),
  
  // File Upload
  MAX_FILE_SIZE: parseInt(getEnvVar('MAX_FILE_SIZE', '5242880'), 10), // 5MB
  ALLOWED_FILE_TYPES: getEnvVar('ALLOWED_FILE_TYPES', 'jpg,jpeg,png,gif,webp').split(','),
  
  // Logging
  LOG_LEVEL: getEnvVar('LOG_LEVEL', 'info'),
  
  // Theme
  DEFAULT_THEME: getEnvVar('DEFAULT_THEME', 'system'),
};

// Validate critical production values
if (config.isProduction) {
  if (config.JWT_SECRET === 'your_super_secure_random_jwt_secret_key_here_minimum_32_characters') {
    throw new Error('❌ PRODUCTION ERROR: JWT_SECRET must be changed from default value');
  }
  if (config.MONGODB_URI.includes('localhost')) {
    throw new Error('❌ PRODUCTION ERROR: MONGODB_URI cannot use localhost in production');
  }
  if (!config.EMAIL_USER || !config.EMAIL_PASS) {
    console.warn('⚠️  PRODUCTION WARNING: Email service not configured');
  }
}

console.log('✅ Environment configuration validated successfully');
console.log(`📝 Running in ${config.NODE_ENV} mode on port ${config.PORT}`);

const stripeSecretKey = config.STRIPE_SECRET_KEY;
if (!stripeSecretKey) {
  console.warn('⚠️  STRIPE_SECRET_KEY is not set — Stripe payments are disabled');
} else if (/your_stripe|placeholder|here/i.test(stripeSecretKey)) {
  console.warn('⚠️  STRIPE_SECRET_KEY is still a placeholder — set sk_test_... from Stripe Dashboard');
} else if (stripeSecretKey.startsWith('sk_live_')) {
  console.error('❌ STRIPE_SECRET_KEY is a LIVE key — use sk_test_ keys for this project');
} else if (!stripeSecretKey.startsWith('sk_test_')) {
  console.warn('⚠️  STRIPE_SECRET_KEY does not start with sk_test_ — expected test-mode key');
} else {
  console.log('✅ Stripe configured in TEST mode (sk_test_*)');
}

export default config;
