import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { v2 as cloudinary } from "cloudinary";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const Product = (await import("../models/product.js")).default;

await mongoose.connect(process.env.MONGODB_URI);

const fixes = [
  {
    title: "T-shrit",
    transform: (img) => ({
      ...img,
      url: cloudinary.url(img.url, { secure: true }),
      publicId: img.publicId || img.url,
    }),
  },
  {
    title: "Mens t shirt",
    transform: (img) => ({
      ...img,
      url: img.url.startsWith("/") ? img.url : `/uploads/${img.url}`,
      publicId: img.publicId || img.url,
    }),
  },
];

for (const { title, transform } of fixes) {
  const product = await Product.findOne({ title });
  if (!product?.images?.length) {
    console.log(`Skip ${title}: not found`);
    continue;
  }
  product.images = product.images.map(transform);
  await product.save();
  console.log(`Fixed ${title}:`, product.images[0].url);
}

await mongoose.disconnect();
