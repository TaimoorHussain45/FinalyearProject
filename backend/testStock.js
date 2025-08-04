import mongoose from "mongoose";
import Product from "./models/product.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

async function testStock() {
  try {
    const products = await Product.find().limit(5);
    
    console.log("=== PRODUCT STOCK ANALYSIS ===");
    
    products.forEach((product, index) => {
      console.log(`\n--- Product ${index + 1}: ${product.title} ---`);
      console.log("ID:", product._id);
      console.log("Inventory:", product.inventory);
      console.log("Sizes:", product.sizes);
      console.log("Variants:", product.variants);
      console.log("Total Stock (virtual):", product.totalStock);
      console.log("Is In Stock (virtual):", product.isInStock);
      console.log("Inventory Status (virtual):", product.inventoryStatus);
    });
    
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  } catch (error) {
    console.error("Error:", error);
    await mongoose.disconnect();
  }
}

testStock(); 