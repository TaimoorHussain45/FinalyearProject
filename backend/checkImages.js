import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

async function checkProducts() {
  try {
    const products = await Product.find({}).limit(5);
    console.log("Found products:", products.length);
    
    products.forEach((product, index) => {
      console.log(`\n--- Product ${index + 1} ---`);
      console.log("Title:", product.title);
      console.log("Images:", product.images);
      console.log("ImagePath (old):", product.imagePath);
      console.log("ImagePublicId (old):", product.imagePublicId);
    });
  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

checkProducts(); 