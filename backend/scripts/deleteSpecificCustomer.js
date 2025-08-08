import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const deleteSpecificCustomer = async (identifier) => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/your_database_name');
    console.log('Connected to MongoDB');

    // Find the customer by email or username
    const customer = await User.findOne({
      $or: [
        { email: identifier },
        { username: identifier }
      ],
      role: 'user' // Only customers, not admins
    });

    if (!customer) {
      console.log(`❌ No customer found with email or username: ${identifier}`);
      return;
    }

    console.log(`\nFound customer to delete:`);
    console.log(`Username: ${customer.username}`);
    console.log(`Email: ${customer.email}`);
    console.log(`Role: ${customer.role}`);
    console.log(`Verified: ${customer.isVerified}`);
    console.log(`Created: ${customer.createdAt}`);

    // Delete the specific customer
    const result = await User.findByIdAndDelete(customer._id);
    
    if (result) {
      console.log(`\n✅ Successfully deleted customer: ${customer.username} (${customer.email})`);
    } else {
      console.log(`\n❌ Failed to delete customer: ${customer.username}`);
    }

  } catch (error) {
    console.error('❌ Error deleting customer:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Get identifier from command line arguments
const identifier = process.argv[2];

if (!identifier) {
  console.log('❌ Please provide an email or username to delete');
  console.log('Usage: node deleteSpecificCustomer.js <email_or_username>');
  console.log('Example: node deleteSpecificCustomer.js john@example.com');
  console.log('Example: node deleteSpecificCustomer.js john_doe');
  process.exit(1);
}

// Run the script
deleteSpecificCustomer(identifier); 