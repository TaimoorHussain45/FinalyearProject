import config from "./config/environment.js";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";
import errorHandler from "./middlewares/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const authRoutes = (await import("./routes/userRoutes.js")).default;
const productRoutes = (await import("./routes/productRoutes.js")).default;
const orderRoutes = (await import("./routes/orderRoutes.js")).default;
const reviewRoutes = (await import("./routes/reviewRoutes.js")).default;
const cartRoutes = (await import("./routes/cartRoutes.js")).default;
const wishlistRoutes = (await import("./routes/wishlistRoutes.js")).default;
const promoCodeRoutes = (await import("./routes/promoCodeRoutes.js")).default;
const adminRoutes = (await import("./routes/adminRoutes.js")).default;
const inventoryRoutes = (await import("./routes/inventoryRoutes.js")).default;
const paymentRoutes = (await import("./routes/paymentRoutes.js")).default;
const notificationRoutes = (await import("./routes/notificationRoutes.js")).default;
const returnRoutes = (await import("./routes/returnRoutes.js")).default;
const marketingRoutes = (await import("./routes/marketingRoutes.js")).default;

const app = express();

app.disable("x-powered-by");
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || config.CORS_ORIGIN.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "https://js.stripe.com"],
        frameSrc: ["'self'", "https://js.stripe.com", "https://hooks.stripe.com"],
        connectSrc: ["'self'", "https://api.stripe.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "blob:", "https:"],
      },
    },
  })
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/Images", express.static(path.join(__dirname, "../public/Images")));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

mongoose
  .connect(config.MONGODB_URI, {
    useUnifiedTopology: true,
    useNewUrlParser: true,
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/promocodes", promoCodeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/returns", returnRoutes);
app.use("/api/marketing", marketingRoutes);

// 404 catch-all — must be after all routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route not found - ${req.originalUrl}`,
  });
});

// Global error handler — must be last
app.use(errorHandler);

app.listen(config.PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${config.PORT}`);
});
