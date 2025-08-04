import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

async function fixImageUrls() {
  try {
    const products = await Product.find({});
    console.log(`Found ${products.length} products to check`);
    
    let fixedCount = 0;
    
    for (const product of products) {
      let needsUpdate = false;
      
      if (product.images && product.images.length > 0) {
        const updatedImages = product.images.map(img => {
          // Check if URL is a full URL instead of just filename
          if (img.url && img.url.startsWith('http')) {
            console.log(`Fixing product: ${product.title}`);
            console.log(`  Old URL: ${img.url}`);
            
            // Extract filename from full URL
            const filename = img.url.split('/').pop();
            console.log(`  New URL: ${filename}`);
            
            needsUpdate = true;
            return {
              ...img,
              url: filename
            };
          }
          return img;
        });
        
        if (needsUpdate) {
          product.images = updatedImages;
          await product.save();
          fixedCount++;
          console.log(`  ✅ Fixed product: ${product.title}`);
        }
      }
    }
    
    console.log(`\nFixed ${fixedCount} products with incorrect image URLs`);
    
  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

fixImageUrls(); 