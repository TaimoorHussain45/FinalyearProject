import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/product.js';

dotenv.config();

const removeAllProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Delete all products
    const result = await Product.deleteMany({});
    console.log(`Deleted ${result.deletedCount} products from database`);

    console.log('All products removed successfully!');
  } catch (error) {
    console.error('Error removing products:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

removeAllProducts(); 