import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

async function testImageUrls() {
  try {
    // Test with a sample image filename from the uploads folder
    const testImageFilename = "1753518362340-446747328-Belle Dress4.png";
    const imageUrl = `http://localhost:4000/uploads/${testImageFilename}`;
    
    console.log("Testing image URL:", imageUrl);
    
    // Create a test product with the new image structure
    const testProduct = new Product({
      title: "Test Product with Images",
      description: "This is a test product to verify image display",
      price: 999,
      category: "Men",
      images: [
        {
          url: testImageFilename,
          publicId: testImageFilename,
          isMain: true,
          order: 0
        },
        {
          url: "1753518145051-768604390-Belle Dress4.png",
          publicId: "1753518145051-768604390-Belle Dress4.png",
          isMain: false,
          order: 1
        }
      ],
      colors: [
        {
          name: "Blue",
          hexCode: "#0000FF",
          available: true
        }
      ],
      sizes: [
        {
          size: "M",
          available: true,
          stock: 10
        }
      ],
      createdBy: "507f1f77bcf86cd799439011" // Mock ObjectId
    });
    
    await testProduct.save();
    console.log("Test product created successfully!");
    console.log("Product ID:", testProduct._id);
    console.log("Images:", testProduct.images);
    
    // Test the virtual properties
    console.log("Main image URL:", testProduct.mainImage);
    console.log("Sub images:", testProduct.subImages);
    
  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

testImageUrls(); 