import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import promoCodeRoutes from "./routes/promoCodeRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import returnRoutes from "./routes/returnRoutes.js";
import marketingRoutes from "./routes/marketingRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });
console.log(
  "Attempting to connect to MongoDB with URI:",
  process.env.MONGODB_URI
);

const app = express();

// Middleware - IMPORTANT: Order matters here!
app.use(cors());

// Always parse URL-encoded and JSON for all requests
// Multer will handle multipart/form-data for file uploads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/Images", express.static(path.join(__dirname, "../public/Images")));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// Database connection
mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb+srv://dali19950:DDACXg5S3EbHhbdN@finalyearcluster.chv7gdp.mongodb.net/?retryWrites=true&w=majority&appName=FinalYearCluster",
    {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    }
  )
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

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Server is working!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
