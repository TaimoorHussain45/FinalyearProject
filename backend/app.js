import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });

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

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  throw new Error("MONGODB_URI is required. Add it to your backend .env file.");
}

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173,http://localhost:5174")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();

app.disable("x-powered-by");
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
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
    contentSecurityPolicy: false,
  })
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/Images", express.static(path.join(__dirname, "../public/Images")));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

mongoose
  .connect(mongoUri, {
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



const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
