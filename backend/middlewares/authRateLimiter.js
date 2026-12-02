import rateLimit from "express-rate-limit";
import config from "../config/environment.js";

const authRateLimiter = rateLimit({
  windowMs: config.LOGIN_ATTEMPT_WINDOW,
  max: config.MAX_LOGIN_ATTEMPTS,
  message: {
    success: false,
    message: "Too many attempts. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export default authRateLimiter;
