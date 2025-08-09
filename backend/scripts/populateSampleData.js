import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Product from '../models/product.js';
import Order from '../models/Order.js';
import Feedback from '../models/Feedback.js';
import Campaign from '../models/Campaign.js';
import LoyaltyProgram from '../models/LoyaltyProgram.js';
import ShoppingExperience from '../models/ShoppingExperience.js';

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/test');

const sampleUsers = [
  {
    username: 'john_doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '+1234567890',
    role: 'user',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    }
  },
  {
    username: 'jane_smith',
    email: 'jane@example.com',
    password: 'password123',
    phone: '+1234567891',
    role: 'user',
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    }
  },
  {
    username: 'mike_johnson',
    email: 'mike@example.com',
    password: 'password123',
    phone: '+1234567892',
    role: 'user',
    address: {
      street: '789 Pine St',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'USA'
    }
  },
  {
    username: 'admin_user',
    email: 'admin@shopco.com',
    password: 'admin123',
    phone: '+1234567893',
    role: 'admin'
  }
];

// Function to create sample products with admin user
async function getSampleProducts(adminUserId) {
  return [
    {
      title: 'Classic White T-Shirt',
      description: 'Premium quality cotton t-shirt perfect for everyday wear',
      price: 29.99,
      discountPrice: 24.99,
      category: 'clothing',
      subcategory: 'Casual',
      brand: 'Shop.CO',
      imagePath: 'T-Shirt.png',
      images: [
        { 
          url: 'T-Shirt.png', 
          publicId: 'tshirt_001',
          isMain: true,
          order: 0 
        }
      ],
      colors: [
        { name: 'White', hexCode: '#FFFFFF', available: true },
        { name: 'Black', hexCode: '#000000', available: true },
        { name: 'Gray', hexCode: '#808080', available: true }
      ],
      sizes: [
        { size: 'S', available: true, stock: 25 },
        { size: 'M', available: true, stock: 30 },
        { size: 'L', available: true, stock: 25 },
        { size: 'XL', available: true, stock: 20 }
      ],
      stock: 100,
      tags: ['casual', 'cotton', 'comfortable'],
      rating: 4.5,
      reviews: [],
      createdBy: adminUserId
    },
    {
      title: 'Belle Elegant Dress',
      description: 'Beautiful evening dress perfect for special occasions',
      price: 149.99,
      discountPrice: 119.99,
      category: 'women',
      subcategory: 'Evening',
      brand: 'Belle',
      imagePath: 'Belle Dress.png',
      images: [
        { 
          url: 'Belle Dress.png', 
          publicId: 'belle_dress_001',
          isMain: true,
          order: 0 
        }
      ],
      colors: [
        { name: 'Black', hexCode: '#000000', available: true },
        { name: 'Red', hexCode: '#FF0000', available: true },
        { name: 'Blue', hexCode: '#0000FF', available: true }
      ],
      sizes: [
        { size: 'XS', available: true, stock: 10 },
        { size: 'S', available: true, stock: 15 },
        { size: 'M', available: true, stock: 15 },
        { size: 'L', available: true, stock: 10 }
      ],
      stock: 50,
      tags: ['elegant', 'evening', 'formal'],
      rating: 4.8,
      reviews: [],
      createdBy: adminUserId
    },
    {
      title: 'Casual Denim Jeans',
      description: 'Comfortable and stylish denim jeans for everyday wear',
      price: 79.99,
      discountPrice: 64.99,
      category: 'men',
      subcategory: 'Casual',
      brand: 'Calvin',
      imagePath: 'Casual.png',
      images: [
        { 
          url: 'Casual.png', 
          publicId: 'casual_jeans_001',
          isMain: true,
          order: 0 
        }
      ],
      colors: [
        { name: 'Blue', hexCode: '#4169E1', available: true },
        { name: 'Black', hexCode: '#000000', available: true }
      ],
      sizes: [
        { size: 'M', available: true, stock: 20 },
        { size: 'L', available: true, stock: 25 },
        { size: 'XL', available: true, stock: 20 },
        { size: 'XXL', available: true, stock: 10 }
      ],
      stock: 75,
      tags: ['denim', 'casual', 'comfortable'],
      rating: 4.3,
      reviews: [],
      createdBy: adminUserId
    },
    {
      title: 'Premium Hoodie',
      description: 'Cozy and warm hoodie made from premium materials',
      price: 89.99,
      discountPrice: 74.99,
      category: 'clothing',
      subcategory: 'Casual',
      brand: 'Shop.CO',
      imagePath: 'Casual.png',
      images: [
        { 
          url: 'Casual.png', 
          publicId: 'premium_hoodie_001',
          isMain: true,
          order: 0 
        }
      ],
      colors: [
        { name: 'Gray', hexCode: '#808080', available: true },
        { name: 'Black', hexCode: '#000000', available: true },
        { name: 'Navy', hexCode: '#000080', available: true }
      ],
      sizes: [
        { size: 'S', available: true, stock: 10 },
        { size: 'M', available: true, stock: 15 },
        { size: 'L', available: true, stock: 20 },
        { size: 'XL', available: true, stock: 10 },
        { size: 'XXL', available: true, stock: 5 }
      ],
      stock: 60,
      tags: ['hoodie', 'warm', 'casual'],
      rating: 4.6,
      reviews: [],
      createdBy: adminUserId
    },
    {
      title: 'Running Shorts',
      description: 'Lightweight and breathable shorts perfect for running and workouts',
      price: 39.99,
      discountPrice: 32.99,
      category: 'clothing',
      subcategory: 'Athletic',
      brand: 'FitPro',
      imagePath: 'RunningShorts.png',
      images: [
        { 
          url: 'RunningShorts.png', 
          publicId: 'running_shorts_001',
          isMain: true,
          order: 0 
        }
      ],
      colors: [
        { name: 'Black', hexCode: '#000000', available: true },
        { name: 'Gray', hexCode: '#808080', available: true },
        { name: 'Navy', hexCode: '#000080', available: true }
      ],
      sizes: [
        { size: 'S', available: true, stock: 20 },
        { size: 'M', available: true, stock: 25 },
        { size: 'L', available: true, stock: 25 },
        { size: 'XL', available: true, stock: 10 }
      ],
      stock: 80,
      tags: ['athletic', 'running', 'lightweight'],
      rating: 4.4,
      reviews: [],
      createdBy: adminUserId
    }
  ];
}

async function createUsers() {
  console.log('Creating sample users...');
  const users = [];
  
  for (const userData of sampleUsers) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = new User({
      ...userData,
      password: hashedPassword
    });
    
    const savedUser = await user.save();
    users.push(savedUser);
    console.log(`✅ Created user: ${userData.username}`);
  }
  
  return users;
}

async function createProducts(adminUserId) {
  console.log('Creating sample products...');
  const products = [];
  const sampleProducts = await getSampleProducts(adminUserId);
  
  for (const productData of sampleProducts) {
    const product = new Product(productData);
    const savedProduct = await product.save();
    products.push(savedProduct);
    console.log(`✅ Created product: ${productData.title}`);
  }
  
  return products;
}

async function createOrders(users, products) {
  console.log('Creating sample orders...');
  const orders = [];
  
  const sampleOrders = [
    {
      user: users[0]._id,
      items: [
        {
          product: products[0]._id,
          quantity: 2,
          price: products[0].price,
          selectedColor: 'White',
          selectedSize: 'M'
        },
        {
          product: products[1]._id,
          quantity: 1,
          price: products[1].price,
          selectedColor: 'Black',
          selectedSize: 'S'
        }
      ],
      shippingAddress: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'USA'
      },
      paymentMethod: 'card',
      subtotal: 179.98,
      shippingCost: 5.99,
      tax: 18.60,
      total: 204.57,
      status: 'delivered',
      orderDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
    },
    {
      user: users[1]._id,
      items: [
        {
          product: products[2]._id,
          quantity: 1,
          price: products[2].price,
          selectedColor: 'Blue',
          selectedSize: '30'
        }
      ],
      shippingAddress: {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        phone: '+1234567891',
        address: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        postalCode: '90210',
        country: 'USA'
      },
      paymentMethod: 'card',
      subtotal: 79.99,
      shippingCost: 5.99,
      tax: 8.60,
      total: 94.58,
      status: 'shipped',
      orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
    },
    {
      user: users[2]._id,
      items: [
        {
          product: products[3]._id,
          quantity: 1,
          price: products[3].price,
          selectedColor: 'Gray',
          selectedSize: 'L'
        },
        {
          product: products[4]._id,
          quantity: 2,
          price: products[4].price,
          selectedColor: 'Black',
          selectedSize: 'M'
        }
      ],
      shippingAddress: {
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike@example.com',
        phone: '+1234567892',
        address: '789 Pine St',
        city: 'Chicago',
        state: 'IL',
        postalCode: '60601',
        country: 'USA'
      },
      paymentMethod: 'paypal',
      subtotal: 169.97,
      shippingCost: 5.99,
      tax: 17.60,
      total: 193.56,
      status: 'processing',
      orderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
    }
  ];
  
  for (const orderData of sampleOrders) {
    const order = new Order(orderData);
    const savedOrder = await order.save();
    orders.push(savedOrder);
    console.log(`✅ Created order for user: ${orderData.user}`);
  }
  
  return orders;
}

async function createFeedback(users, orders) {
  console.log('Creating sample feedback/complaints...');
  const feedbacks = [];
  
  const sampleFeedbacks = [
    {
      user: users[0]._id,
      message: 'Great quality products! Very satisfied with my purchase. The t-shirt fits perfectly and the dress is beautiful.',
      rating: 5,
      status: 'resolved'
    },
    {
      user: users[1]._id,
      message: 'The jeans are good quality but the delivery took longer than expected. Please improve shipping times.',
      rating: 4,
      status: 'pending'
    },
    {
      user: users[2]._id,
      message: 'The hoodie is very comfortable and the material is excellent. Will definitely order again!',
      rating: 5,
      status: 'resolved'
    },
    {
      message: 'Website is easy to navigate and checkout process is smooth. Keep up the good work!',
      rating: 5,
      status: 'resolved'
    },
    {
      user: users[1]._id,
      message: 'Had an issue with sizing. The size chart could be more accurate. Otherwise, good service.',
      rating: 3,
      status: 'pending'
    }
  ];
  
  for (const feedbackData of sampleFeedbacks) {
    const feedback = new Feedback(feedbackData);
    const savedFeedback = await feedback.save();
    feedbacks.push(savedFeedback);
    console.log(`✅ Created feedback: ${feedbackData.message.substring(0, 50)}...`);
  }
  
  return feedbacks;
}

async function createCampaigns(users, products) {
  console.log('Creating sample marketing campaigns...');
  const campaigns = [];
  
  const sampleCampaigns = [
    {
      name: 'Summer Sale 2024',
      type: 'seasonal_promotion',
      status: 'active',
      priority: 'high',
      target: {
        type: 'all_users',
        criteria: {}
      },
      content: {
        title: 'Summer Sale - Up to 50% Off!',
        subtitle: 'Don\'t miss our biggest sale of the year',
        description: 'Enjoy massive discounts on all summer collection items. Limited time offer!',
        ctaText: 'Shop Now',
        ctaUrl: '/shop',
        emailSubject: 'Summer Sale is Here! Save Up to 50%',
        emailBody: 'Our biggest summer sale is now live! Get up to 50% off on selected items.'
      },
      schedule: {
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
        timezone: 'UTC',
        isActive: true
      },
      metrics: {
        sent: 1250,
        delivered: 1200,
        opened: 480,
        clicked: 96,
        converted: 24,
        revenue: 4800
      },
      budget: {
        amount: 5000,
        currency: 'USD',
        spent: 2400
      },
      products: [
        { product: products[0]._id, discount: 20, featured: true },
        { product: products[1]._id, discount: 30, featured: true }
      ],
      promoCode: {
        code: 'SUMMER50',
        discount: 50,
        maxUses: 1000,
        usedCount: 87,
        minOrderAmount: 100
      },
      tags: ['summer', 'sale', 'discount'],
      createdBy: users[3]._id
    },
    {
      name: 'New Customer Welcome Series',
      type: 'welcome_series',
      status: 'active',
      priority: 'medium',
      target: {
        type: 'new_users',
        criteria: {}
      },
      content: {
        title: 'Welcome to Shop.CO!',
        subtitle: 'Get 15% off your first order',
        description: 'Welcome to our fashion family! Enjoy 15% off your first purchase.',
        ctaText: 'Start Shopping',
        ctaUrl: '/shop',
        emailSubject: 'Welcome to Shop.CO - 15% Off Your First Order!',
        emailBody: 'Thank you for joining Shop.CO! Use code WELCOME15 for 15% off your first order.'
      },
      schedule: {
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        timezone: 'UTC',
        frequency: 'once',
        isActive: true
      },
      metrics: {
        sent: 840,
        delivered: 820,
        opened: 328,
        clicked: 82,
        converted: 31,
        revenue: 2480
      },
      budget: {
        amount: 2000,
        currency: 'USD',
        spent: 1200
      },
      promoCode: {
        code: 'WELCOME15',
        discount: 15,
        maxUses: 500,
        usedCount: 31,
        minOrderAmount: 50
      },
      tags: ['welcome', 'new-customer', 'discount'],
      createdBy: users[3]._id
    },
    {
      name: 'Flash Sale - Weekend Special',
      type: 'flash_sale',
      status: 'completed',
      priority: 'urgent',
      target: {
        type: 'existing_users',
        criteria: {
          purchaseHistory: {
            minAmount: 100
          }
        }
      },
      content: {
        title: 'Flash Sale Alert! 24 Hours Only',
        subtitle: 'Limited time offer - Act fast!',
        description: '24-hour flash sale with up to 40% off selected items. Don\'t miss out!',
        ctaText: 'Shop Flash Sale',
        ctaUrl: '/flash-sale',
        emailSubject: 'URGENT: 24-Hour Flash Sale - Up to 40% Off!',
        emailBody: 'This is your last chance! Our 24-hour flash sale ends soon.'
      },
      schedule: {
        startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
        timezone: 'UTC',
        frequency: 'once',
        isActive: false
      },
      metrics: {
        sent: 2100,
        delivered: 2050,
        opened: 1025,
        clicked: 307,
        converted: 184,
        revenue: 18400
      },
      budget: {
        amount: 3000,
        currency: 'USD',
        spent: 2800
      },
      products: [
        { product: products[2]._id, discount: 40, featured: true },
        { product: products[3]._id, discount: 35, featured: true }
      ],
      promoCode: {
        code: 'FLASH40',
        discount: 40,
        maxUses: 200,
        usedCount: 184,
        minOrderAmount: 75
      },
      tags: ['flash-sale', 'urgent', 'limited-time'],
      createdBy: users[3]._id
    }
  ];
  
  for (const campaignData of sampleCampaigns) {
    const campaign = new Campaign(campaignData);
    const savedCampaign = await campaign.save();
    campaigns.push(savedCampaign);
    console.log(`✅ Created campaign: ${campaignData.name}`);
  }
  
  return campaigns;
}

async function createLoyaltyPrograms(users, orders) {
  console.log('Creating sample loyalty programs...');
  const loyaltyPrograms = [];
  
  for (let i = 0; i < users.length - 1; i++) { // Exclude admin user
    const user = users[i];
    const userOrders = orders.filter(order => order.user.toString() === user._id.toString());
    
    const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
    const totalPoints = Math.floor(totalSpent * 10); // 10 points per dollar
    
    let currentTier = 'Bronze';
    let currentLevel = 1;
    
    if (totalPoints >= 15000) {
      currentTier = 'Platinum';
      currentLevel = 4;
    } else if (totalPoints >= 5000) {
      currentTier = 'Gold';
      currentLevel = 3;
    } else if (totalPoints >= 1000) {
      currentTier = 'Silver';
      currentLevel = 2;
    }
    
    const loyaltyData = {
      user: user._id,
      currentTier,
      currentLevel,
      totalPoints,
      availablePoints: totalPoints,
      lifetimePoints: totalPoints,
      pointsEarned: totalPoints,
      pointsRedeemed: 0,
      pointsExpired: 0,
      transactions: userOrders.map(order => ({
        type: 'purchase',
        points: Math.floor(order.total * 10),
        order: order._id,
        description: `Points earned from order #${order._id}`,
        createdAt: order.orderDate
      })),
      referralCode: `${user._id.toString().slice(-6)}${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
      statistics: {
        totalOrders: userOrders.length,
        totalSpent,
        averageOrderValue: userOrders.length > 0 ? totalSpent / userOrders.length : 0,
        lastOrderDate: userOrders.length > 0 ? userOrders[userOrders.length - 1].orderDate : null,
        firstOrderDate: userOrders.length > 0 ? userOrders[0].orderDate : null
      },
      achievements: [
        {
          type: 'first_purchase',
          achievedAt: userOrders.length > 0 ? userOrders[0].orderDate : new Date(),
          points: 100
        }
      ]
    };
    
    if (userOrders.length >= 10) {
      loyaltyData.achievements.push({
        type: 'tenth_purchase',
        achievedAt: new Date(),
        points: 500
      });
    }
    
    const loyaltyProgram = new LoyaltyProgram(loyaltyData);
    const savedLoyaltyProgram = await loyaltyProgram.save();
    loyaltyPrograms.push(savedLoyaltyProgram);
    console.log(`✅ Created loyalty program for: ${user.username} (${currentTier} tier)`);
  }
  
  return loyaltyPrograms;
}

async function createShoppingExperiences(users, products, orders) {
  console.log('Creating sample shopping experiences...');
  const shoppingExperiences = [];
  
  for (let i = 0; i < users.length - 1; i++) { // Exclude admin user
    const user = users[i];
    const userOrders = orders.filter(order => order.user.toString() === user._id.toString());
    
    const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
    const totalPurchases = userOrders.length;
    
    const experienceData = {
      user: user._id,
      activities: [
        {
          type: 'page_view',
          page: '/home',
          sessionId: 'session_' + Math.random().toString(36).substr(2, 9),
          timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        },
        {
          type: 'product_view',
          product: products[0]._id,
          page: '/product/' + products[0]._id,
          sessionId: 'session_' + Math.random().toString(36).substr(2, 9),
          timestamp: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000)
        },
        {
          type: 'add_to_cart',
          product: products[0]._id,
          sessionId: 'session_' + Math.random().toString(36).substr(2, 9),
          timestamp: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000)
        },
        {
          type: 'checkout_complete',
          sessionId: 'session_' + Math.random().toString(36).substr(2, 9),
          timestamp: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000)
        }
      ],
      sessions: [
        {
          sessionId: 'session_' + Math.random().toString(36).substr(2, 9),
          startTime: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          endTime: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000 + 15 * 60 * 1000),
          duration: 900, // 15 minutes
          pages: [
            { url: '/home', title: 'Home', timeSpent: 300, timestamp: new Date() },
            { url: '/shop', title: 'Shop', timeSpent: 600, timestamp: new Date() }
          ],
          device: 'desktop',
          browser: 'Chrome',
          checkout: {
            started: true,
            completed: true,
            totalValue: totalSpent
          }
        }
      ],
      preferences: {
        categories: [
          { category: 'T-Shirts', interestLevel: 5, viewCount: 15, lastViewed: new Date() },
          { category: 'Dresses', interestLevel: 4, viewCount: 8, lastViewed: new Date() },
          { category: 'Jeans', interestLevel: 3, viewCount: 5, lastViewed: new Date() }
        ],
        brands: [
          { brand: 'Shop.CO', preference: 5, purchaseCount: 2 },
          { brand: 'Belle', preference: 4, purchaseCount: 1 }
        ],
        priceRange: {
          min: 20,
          max: 200,
          preferred: 75
        }
      },
      statistics: {
        totalSessions: 5 + Math.floor(Math.random() * 10),
        totalPageViews: 25 + Math.floor(Math.random() * 50),
        totalProductViews: 15 + Math.floor(Math.random() * 25),
        totalSearches: 3 + Math.floor(Math.random() * 10),
        totalAddToCart: 2 + Math.floor(Math.random() * 8),
        totalPurchases,
        totalSpent,
        averageOrderValue: totalPurchases > 0 ? totalSpent / totalPurchases : 0,
        cartAbandonmentRate: 20 + Math.floor(Math.random() * 30),
        conversionRate: 5 + Math.floor(Math.random() * 15),
        averageSessionDuration: 300 + Math.floor(Math.random() * 600),
        lastActivity: new Date(Date.now() - Math.floor(Math.random() * 7) * 24 * 60 * 60 * 1000),
        firstActivity: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
      },
      behavior: {
        favoriteCategories: [
          { category: 'T-Shirts', viewCount: 15, purchaseCount: 2, lastViewed: new Date() },
          { category: 'Dresses', viewCount: 8, purchaseCount: 1, lastViewed: new Date() }
        ],
        favoriteProducts: [
          { product: products[0]._id, viewCount: 5, purchaseCount: 1, lastViewed: new Date() }
        ]
      },
      satisfaction: {
        overallRating: 4 + Math.floor(Math.random() * 2),
        easeOfUse: 4 + Math.floor(Math.random() * 2),
        productQuality: 4 + Math.floor(Math.random() * 2),
        customerService: 4 + Math.floor(Math.random() * 2),
        shippingSpeed: 3 + Math.floor(Math.random() * 3),
        valueForMoney: 4 + Math.floor(Math.random() * 2),
        feedback: []
      }
    };
    
    const shoppingExperience = new ShoppingExperience(experienceData);
    const savedShoppingExperience = await shoppingExperience.save();
    shoppingExperiences.push(savedShoppingExperience);
    console.log(`✅ Created shopping experience for: ${user.username}`);
  }
  
  return shoppingExperiences;
}

async function populateDatabase() {
  try {
    console.log('🚀 Starting database population...');
    
    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({}),
      Feedback.deleteMany({}),
      Campaign.deleteMany({}),
      LoyaltyProgram.deleteMany({}),
      ShoppingExperience.deleteMany({})
    ]);
    console.log('✅ Existing data cleared');
    
    // Create sample data
    const users = await createUsers();
    const adminUser = users.find(user => user.role === 'admin');
    const products = await createProducts(adminUser._id);
    const orders = await createOrders(users, products);
    const feedbacks = await createFeedback(users, orders);
    const campaigns = await createCampaigns(users, products);
    const loyaltyPrograms = await createLoyaltyPrograms(users, orders);
    const shoppingExperiences = await createShoppingExperiences(users, products, orders);
    
    console.log('\n🎉 Database population completed successfully!');
    console.log('📊 Summary:');
    console.log(`   Users: ${users.length}`);
    console.log(`   Products: ${products.length}`);
    console.log(`   Orders: ${orders.length}`);
    console.log(`   Feedback: ${feedbacks.length}`);
    console.log(`   Campaigns: ${campaigns.length}`);
    console.log(`   Loyalty Programs: ${loyaltyPrograms.length}`);
    console.log(`   Shopping Experiences: ${shoppingExperiences.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error populating database:', error);
    process.exit(1);
  }
}

// Run the population script
populateDatabase();
