import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/product.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

const shopCoProducts = [
  // CASUAL PRODUCTS
  {
    title: "Casual Cotton T-Shirt",
    description: "Comfortable casual cotton t-shirt perfect for everyday wear. Soft fabric with a relaxed fit, ideal for casual outings and daily activities.",
    price: 1200,
    discountPrice: 999,
    category: "Men",
    tags: ["casual", "cotton", "comfortable", "everyday"],
    colors: [
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gray", hexCode: "#808080", available: true },
      { name: "Navy", hexCode: "#000080", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 15 },
      { size: "M", available: true, stock: 20 },
      { size: "L", available: true, stock: 18 },
      { size: "XL", available: true, stock: 12 },
      { size: "XXL", available: true, stock: 8 }
    ],
    rating: { average: 4.5, count: 45 },
    images: [
      { url: "Casual.png", publicId: "Casual.png", isMain: true, order: 1 },
      { url: "T-Shirt.png", publicId: "T-Shirt.png", isMain: false, order: 2 },
      { url: "T-Shirtimage1.png", publicId: "T-Shirtimage1.png", isMain: false, order: 3 },
      { url: "T-Shirtimage2.png", publicId: "T-Shirtimage2.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Casual Denim Jacket",
    description: "Classic casual denim jacket with modern styling. Perfect for layering in any season, featuring comfortable fit and durable construction.",
    price: 2800,
    discountPrice: 2399,
    category: "Men",
    tags: ["casual", "denim", "jacket", "versatile"],
    colors: [
      { name: "Blue", hexCode: "#0000FF", available: true },
      { name: "Light Blue", hexCode: "#ADD8E6", available: true },
      { name: "Black", hexCode: "#000000", available: true }
    ],
    sizes: [
      { size: "M", available: true, stock: 10 },
      { size: "L", available: true, stock: 15 },
      { size: "XL", available: true, stock: 12 },
      { size: "XXL", available: true, stock: 6 }
    ],
    rating: { average: 4.3, count: 32 },
    images: [
      { url: "CasualShirt.png", publicId: "CasualShirt.png", isMain: true, order: 1 },
      { url: "Casual.png", publicId: "Casual.png", isMain: false, order: 2 },
      { url: "T-Shirt.png", publicId: "T-Shirt.png", isMain: false, order: 3 },
      { url: "T-Shirtimage1.png", publicId: "T-Shirtimage1.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Casual Checkered Shirt",
    description: "Stylish casual checkered shirt perfect for smart-casual occasions. Comfortable cotton blend with a modern checkered pattern.",
    price: 1600,
    discountPrice: 1299,
    category: "Men",
    tags: ["casual", "checkered", "shirt", "smart-casual"],
    colors: [
      { name: "Red & White", hexCode: "#FF0000", available: true },
      { name: "Blue & White", hexCode: "#0000FF", available: true },
      { name: "Black & White", hexCode: "#000000", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 12 },
      { size: "M", available: true, stock: 18 },
      { size: "L", available: true, stock: 15 },
      { size: "XL", available: true, stock: 10 }
    ],
    rating: { average: 4.4, count: 28 },
    images: [
      { url: "CHECKEREDSHIRT.png", publicId: "CHECKEREDSHIRT.png", isMain: true, order: 1 },
      { url: "CHECKEREDSHIRT2.png", publicId: "CHECKEREDSHIRT2.png", isMain: false, order: 2 },
      { url: "CHECKEREDSHIRT3.png", publicId: "CHECKEREDSHIRT3.png", isMain: false, order: 3 },
      { url: "CHECKEREDSHIRT4.png", publicId: "CHECKEREDSHIRT4.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },

  // FORMAL PRODUCTS
  {
    title: "Classic Formal Shirt",
    description: "Elegant formal shirt perfect for office wear and business meetings. Crisp white with professional styling and comfortable fit.",
    price: 1800,
    discountPrice: 1499,
    category: "Men",
    tags: ["formal", "office", "business", "professional"],
    colors: [
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Light Blue", hexCode: "#ADD8E6", available: true },
      { name: "Pink", hexCode: "#FFC0CB", available: true },
      { name: "Light Gray", hexCode: "#D3D3D3", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 10 },
      { size: "M", available: true, stock: 15 },
      { size: "L", available: true, stock: 12 },
      { size: "XL", available: true, stock: 10 },
      { size: "XXL", available: true, stock: 5 }
    ],
    rating: { average: 4.6, count: 38 },
    images: [
      { url: "Formal.png", publicId: "Formal.png", isMain: true, order: 1 },
      { url: "SleeveShirt.png", publicId: "SleeveShirt.png", isMain: false, order: 2 },
      { url: "SleeveShirt2.png", publicId: "SleeveShirt2.png", isMain: false, order: 3 },
      { url: "SleeveShirt3.png", publicId: "SleeveShirt3.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Premium Formal Suit",
    description: "High-quality formal suit perfect for special occasions and business events. Tailored fit with premium fabric and elegant design.",
    price: 8500,
    discountPrice: 6999,
    category: "Men",
    tags: ["formal", "suit", "premium", "special-occasion"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Navy Blue", hexCode: "#000080", available: true },
      { name: "Charcoal Gray", hexCode: "#36454F", available: true }
    ],
    sizes: [
      { size: "M", available: true, stock: 8 },
      { size: "L", available: true, stock: 12 },
      { size: "XL", available: true, stock: 10 },
      { size: "XXL", available: true, stock: 6 }
    ],
    rating: { average: 4.8, count: 25 },
    images: [
      { url: "Brunello.png.avif", publicId: "Brunello.png.avif", isMain: true, order: 1 },
      { url: "Brunello2.Png", publicId: "Brunello2.Png", isMain: false, order: 2 },
      { url: "Brunello3.Png", publicId: "Brunello3.Png", isMain: false, order: 3 },
      { url: "Formal.png", publicId: "Formal.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Formal Dress Shirt",
    description: "Sophisticated formal dress shirt with modern cut and premium fabric. Perfect for corporate events and formal gatherings.",
    price: 2200,
    discountPrice: 1799,
    category: "Men",
    tags: ["formal", "dress-shirt", "corporate", "sophisticated"],
    colors: [
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Light Blue", hexCode: "#ADD8E6", available: true },
      { name: "Pale Yellow", hexCode: "#FFFFE0", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 8 },
      { size: "M", available: true, stock: 12 },
      { size: "L", available: true, stock: 10 },
      { size: "XL", available: true, stock: 8 }
    ],
    rating: { average: 4.5, count: 30 },
    images: [
      { url: "SleeveShirt3.png", publicId: "SleeveShirt3.png", isMain: true, order: 1 },
      { url: "SleeveShirt4.png", publicId: "SleeveShirt4.png", isMain: false, order: 2 },
      { url: "SleeveShirt.png", publicId: "SleeveShirt.png", isMain: false, order: 3 },
      { url: "SleeveShirt2.png", publicId: "SleeveShirt2.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },

  // PARTY PRODUCTS
  {
    title: "Elegant Party Dress",
    description: "Stunning elegant party dress perfect for special occasions and celebrations. Beautiful design with premium fabric and flattering fit.",
    price: 4500,
    discountPrice: 3799,
    category: "Women",
    tags: ["party", "dress", "elegant", "special-occasion"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Red", hexCode: "#FF0000", available: true },
      { name: "Navy Blue", hexCode: "#000080", available: true },
      { name: "Emerald Green", hexCode: "#50C878", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 8 },
      { size: "M", available: true, stock: 12 },
      { size: "L", available: true, stock: 10 },
      { size: "XL", available: true, stock: 6 }
    ],
    rating: { average: 4.7, count: 42 },
    images: [
      { url: "Party.png", publicId: "Party.png", isMain: true, order: 1 },
      { url: "Belle Dress.png", publicId: "Belle Dress.png", isMain: false, order: 2 },
      { url: "Belle Dress2.png", publicId: "Belle Dress2.png", isMain: false, order: 3 },
      { url: "Belle Dress3.png", publicId: "Belle Dress3.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Stylish Party Shirt",
    description: "Trendy party shirt perfect for nightlife and social events. Eye-catching design with comfortable fit and modern styling.",
    price: 1800,
    discountPrice: 1499,
    category: "Men",
    tags: ["party", "stylish", "nightlife", "trendy"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Red", hexCode: "#FF0000", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 10 },
      { size: "M", available: true, stock: 15 },
      { size: "L", available: true, stock: 12 },
      { size: "XL", available: true, stock: 8 }
    ],
    rating: { average: 4.4, count: 35 },
    images: [
      { url: "VERTICAL STRIPED SHIRT.png", publicId: "VERTICAL STRIPED SHIRT.png", isMain: true, order: 1 },
      { url: "SleeveShirt.png", publicId: "SleeveShirt.png", isMain: false, order: 2 },
      { url: "SleeveShirt2.png", publicId: "SleeveShirt2.png", isMain: false, order: 3 },
      { url: "SleeveShirt3.png", publicId: "SleeveShirt3.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Glamorous Evening Dress",
    description: "Glamorous evening dress perfect for formal parties and special events. Luxurious fabric with stunning design and elegant silhouette.",
    price: 6500,
    discountPrice: 5499,
    category: "Women",
    tags: ["party", "evening", "glamorous", "luxury"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gold", hexCode: "#FFD700", available: true },
      { name: "Silver", hexCode: "#C0C0C0", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 6 },
      { size: "M", available: true, stock: 10 },
      { size: "L", available: true, stock: 8 },
      { size: "XL", available: true, stock: 4 }
    ],
    rating: { average: 4.9, count: 28 },
    images: [
      { url: "Belle Dress3.png", publicId: "Belle Dress3.png", isMain: true, order: 1 },
      { url: "Belle Dress4.png", publicId: "Belle Dress4.png", isMain: false, order: 2 },
      { url: "Belle Dress.png", publicId: "Belle Dress.png", isMain: false, order: 3 },
      { url: "Belle Dress2.png", publicId: "Belle Dress2.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },

  // GYM PRODUCTS
  {
    title: "Performance Gym T-Shirt",
    description: "High-performance gym t-shirt designed for maximum comfort during workouts. Moisture-wicking fabric with breathable design.",
    price: 1400,
    discountPrice: 1199,
    category: "Men",
    tags: ["gym", "workout", "performance", "moisture-wicking"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gray", hexCode: "#808080", available: true },
      { name: "Navy", hexCode: "#000080", available: true },
      { name: "Red", hexCode: "#FF0000", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 12 },
      { size: "M", available: true, stock: 18 },
      { size: "L", available: true, stock: 15 },
      { size: "XL", available: true, stock: 12 },
      { size: "XXL", available: true, stock: 8 }
    ],
    rating: { average: 4.6, count: 52 },
    images: [
      { url: "Gym.png", publicId: "Gym.png", isMain: true, order: 1 },
      { url: "Gym1.png", publicId: "Gym1.png", isMain: false, order: 2 },
      { url: "Gym2.png", publicId: "Gym2.png", isMain: false, order: 3 },
      { url: "Gym3.png", publicId: "Gym3.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Athletic Gym Shorts",
    description: "Comfortable athletic gym shorts perfect for workouts and sports activities. Lightweight fabric with elastic waistband and side pockets.",
    price: 1200,
    discountPrice: 999,
    category: "Men",
    tags: ["gym", "shorts", "athletic", "workout"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gray", hexCode: "#808080", available: true },
      { name: "Navy", hexCode: "#000080", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 10 },
      { size: "M", available: true, stock: 15 },
      { size: "L", available: true, stock: 12 },
      { size: "XL", available: true, stock: 8 }
    ],
    rating: { average: 4.4, count: 38 },
    images: [
      { url: "RunningShorts.png", publicId: "RunningShorts.png", isMain: true, order: 1 },
      { url: "RunningShorts2.png", publicId: "RunningShorts2.png", isMain: false, order: 2 },
      { url: "RunningShorts3.png", publicId: "RunningShorts3.png", isMain: false, order: 3 },
      { url: "RunningShorts4.png", publicId: "RunningShorts4.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Gym Workout Pants",
    description: "Comfortable gym workout pants with stretch fabric and flexible fit. Perfect for yoga, pilates, and gym sessions.",
    price: 1800,
    discountPrice: 1499,
    category: "Men",
    tags: ["gym", "workout", "pants", "flexible"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gray", hexCode: "#808080", available: true },
      { name: "Navy", hexCode: "#000080", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 8 },
      { size: "M", available: true, stock: 12 },
      { size: "L", available: true, stock: 10 },
      { size: "XL", available: true, stock: 8 }
    ],
    rating: { average: 4.5, count: 45 },
    images: [
      { url: "Graphic Sweatpants.jpg", publicId: "Graphic Sweatpants.jpg", isMain: true, order: 1 },
      { url: "Graphic Sweatpants2.jpg", publicId: "Graphic Sweatpants2.jpg", isMain: false, order: 2 },
      { url: "Graphic Sweatpants3.jpg", publicId: "Graphic Sweatpants3.jpg", isMain: false, order: 3 },
      { url: "Graphic Sweatpants4.jpg", publicId: "Graphic Sweatpants4.jpg", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },

  // T-SHIRT PRODUCTS
  {
    title: "Classic Cotton T-Shirt",
    description: "Timeless classic cotton t-shirt with perfect fit and comfort. Essential wardrobe staple for everyday wear.",
    price: 1000,
    discountPrice: 799,
    category: "Men",
    tags: ["t-shirt", "cotton", "classic", "essential"],
    colors: [
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gray", hexCode: "#808080", available: true },
      { name: "Navy", hexCode: "#000080", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 20 },
      { size: "M", available: true, stock: 25 },
      { size: "L", available: true, stock: 22 },
      { size: "XL", available: true, stock: 18 },
      { size: "XXL", available: true, stock: 12 }
    ],
    rating: { average: 4.7, count: 89 },
    images: [
      { url: "T-Shirt.png", publicId: "T-Shirt.png", isMain: true, order: 1 },
      { url: "T-Shirtimage1.png", publicId: "T-Shirtimage1.png", isMain: false, order: 2 },
      { url: "T-Shirtimage2.png", publicId: "T-Shirtimage2.png", isMain: false, order: 3 },
      { url: "T-Shirtimage3.png", publicId: "T-Shirtimage3.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Graphic Print T-Shirt",
    description: "Stylish graphic print t-shirt with unique designs and comfortable fit. Perfect for expressing personal style.",
    price: 1200,
    discountPrice: 999,
    category: "Men",
    tags: ["t-shirt", "graphic", "stylish", "unique"],
    colors: [
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Gray", hexCode: "#808080", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 15 },
      { size: "M", available: true, stock: 20 },
      { size: "L", available: true, stock: 18 },
      { size: "XL", available: true, stock: 12 }
    ],
    rating: { average: 4.5, count: 67 },
    images: [
      { url: "Killer T-Shirt.jpg", publicId: "Killer T-Shirt.jpg", isMain: true, order: 1 },
      { url: "Killer T-shirt2.jpg", publicId: "Killer T-shirt2.jpg", isMain: false, order: 2 },
      { url: "Killer T-Shirt3.jpg", publicId: "Killer T-Shirt3.jpg", isMain: false, order: 3 },
      { url: "Killer T-Shirt4.jpg", publicId: "Killer T-Shirt4.jpg", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Premium V-Neck T-Shirt",
    description: "Premium v-neck t-shirt with sophisticated design and superior comfort. Perfect for both casual and smart-casual occasions.",
    price: 1400,
    discountPrice: 1199,
    category: "Men",
    tags: ["t-shirt", "v-neck", "premium", "sophisticated"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Navy", hexCode: "#000080", available: true },
      { name: "Burgundy", hexCode: "#800020", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 12 },
      { size: "M", available: true, stock: 18 },
      { size: "L", available: true, stock: 15 },
      { size: "XL", available: true, stock: 10 }
    ],
    rating: { average: 4.6, count: 54 },
    images: [
      { url: "T-Shirtimage3.png", publicId: "T-Shirtimage3.png", isMain: true, order: 1 },
      { url: "T-Shirt.png", publicId: "T-Shirt.png", isMain: false, order: 2 },
      { url: "T-Shirtimage1.png", publicId: "T-Shirtimage1.png", isMain: false, order: 3 },
      { url: "T-Shirtimage2.png", publicId: "T-Shirtimage2.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },

  // WOMEN'S PRODUCTS
  {
    title: "Elegant Women's Dress",
    description: "Beautiful elegant dress perfect for women. Sophisticated design with flattering fit and premium fabric.",
    price: 3200,
    discountPrice: 2699,
    category: "Women",
    tags: ["dress", "elegant", "women", "sophisticated"],
    colors: [
      { name: "Black", hexCode: "#000000", available: true },
      { name: "Red", hexCode: "#FF0000", available: true },
      { name: "Blue", hexCode: "#0000FF", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 10 },
      { size: "M", available: true, stock: 15 },
      { size: "L", available: true, stock: 12 },
      { size: "XL", available: true, stock: 8 }
    ],
    rating: { average: 4.7, count: 48 },
    images: [
      { url: "Belle Dress.png", publicId: "Belle Dress.png", isMain: true, order: 1 },
      { url: "Belle Dress2.png", publicId: "Belle Dress2.png", isMain: false, order: 2 },
      { url: "Belle Dress3.png", publicId: "Belle Dress3.png", isMain: false, order: 3 },
      { url: "Belle Dress4.png", publicId: "Belle Dress4.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  },
  {
    title: "Women's Casual T-Shirt",
    description: "Comfortable casual t-shirt designed specifically for women. Soft fabric with flattering fit and modern styling.",
    price: 1100,
    discountPrice: 899,
    category: "Women",
    tags: ["t-shirt", "casual", "women", "comfortable"],
    colors: [
      { name: "White", hexCode: "#FFFFFF", available: true },
      { name: "Pink", hexCode: "#FFC0CB", available: true },
      { name: "Light Blue", hexCode: "#ADD8E6", available: true }
    ],
    sizes: [
      { size: "S", available: true, stock: 15 },
      { size: "M", available: true, stock: 20 },
      { size: "L", available: true, stock: 15 },
      { size: "XL", available: true, stock: 10 }
    ],
    rating: { average: 4.5, count: 62 },
    images: [
      { url: "Women T-Shirt.jpg", publicId: "Women T-Shirt.jpg", isMain: true, order: 1 },
      { url: "T-Shirt.png", publicId: "T-Shirt.png", isMain: false, order: 2 },
      { url: "T-Shirtimage1.png", publicId: "T-Shirtimage1.png", isMain: false, order: 3 },
      { url: "T-Shirtimage2.png", publicId: "T-Shirtimage2.png", isMain: false, order: 4 }
    ],
    createdBy: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
  }
];

async function addShopCoProducts() {
  try {
    console.log("Starting to add SHOP.CO products...");
    
    // Clear existing products (optional - comment out if you want to keep existing)
    // await Product.deleteMany({});
    // console.log("Cleared existing products");
    
    // Add new products
    const addedProducts = await Product.insertMany(shopCoProducts);
    
    console.log(`✅ Successfully added ${addedProducts.length} SHOP.CO products!`);
    
    // Display summary by category
    const categorySummary = {};
    addedProducts.forEach(product => {
      if (!categorySummary[product.category]) {
        categorySummary[product.category] = 0;
      }
      categorySummary[product.category]++;
    });
    
    console.log("\n📊 Products by Category:");
    Object.entries(categorySummary).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} products`);
    });
    
    console.log("\n🎉 SHOP.CO products have been successfully added to the database!");
    
  } catch (error) {
    console.error("❌ Error adding products:", error);
  } finally {
    mongoose.connection.close();
    console.log("Database connection closed");
  }
}

// Run the script
addShopCoProducts(); 