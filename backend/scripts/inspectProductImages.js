import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const Product = (await import("../models/product.js")).default;

await mongoose.connect(process.env.MONGODB_URI);

const all = await Product.find({}).select("title images createdAt").sort({ createdAt: -1 }).limit(10).lean();

console.log("=== RECENT PRODUCTS ===");
for (const p of all) {
  console.log(JSON.stringify({ title: p.title, images: p.images }, null, 2));
}

await mongoose.disconnect();
