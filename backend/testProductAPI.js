import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

async function testProductAPI() {
  try {
    // Find the test product we created
    const product = await Product.findById("68850f20ae07be3ed88db639");
    
    if (!product) {
      console.log("Test product not found");
      return;
    }
    
    console.log("Product found:");
    console.log("Title:", product.title);
    console.log("Images array:", JSON.stringify(product.images, null, 2));
    console.log("Main image (virtual):", product.mainImage);
    console.log("Sub images (virtual):", product.subImages);
    
    // Test the image URLs that frontend would construct
    const IMAGE_BASE_URL = "http://localhost:4000/";
    
    product.images.forEach((img, index) => {
      const imageUrl = `${IMAGE_BASE_URL}uploads/${img.url}`;
      console.log(`Image ${index + 1} URL:`, imageUrl);
    });
    
  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

testProductAPI(); 