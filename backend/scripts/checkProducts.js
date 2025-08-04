import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/product.js';

dotenv.config();

const checkProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const products = await Product.find({});
    console.log(`Found ${products.length} products:`);
    
    products.forEach(product => {
      console.log(`\n${product.title}:`);
      console.log(`  Category: ${product.category}`);
      console.log(`  Images: ${product.images.map(img => img.url).join(', ')}`);
    });

  } catch (error) {
    console.error('Error checking products:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
  }
};

checkProducts(); 