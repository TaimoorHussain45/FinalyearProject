import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const deleteCustomers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/your_database_name');
    console.log('Connected to MongoDB');

    // Get count of customers before deletion
    const customerCount = await User.countDocuments({ role: 'user' });
    const adminCount = await User.countDocuments({ role: 'admin' });
    
    console.log(`Found ${customerCount} customers and ${adminCount} admins in the database`);

    if (customerCount === 0) {
      console.log('No customers found to delete');
      return;
    }

    // Get customer details before deletion (for logging)
    const customers = await User.find({ role: 'user' }, 'username email createdAt isVerified');
    console.log('\nCustomers to be deleted:');
    customers.forEach((customer, index) => {
      const status = customer.isVerified ? 'Verified' : 'Unverified';
      console.log(`${index + 1}. ${customer.username} (${customer.email}) - ${status} - Created: ${customer.createdAt}`);
    });

    // Confirm deletion
    console.log('\n⚠️  WARNING: This will permanently delete all customer accounts!');
    console.log('Admin accounts will be preserved.');
    
    // Delete only customers (users with role 'user')
    const result = await User.deleteMany({ role: 'user' });
    
    console.log(`\n✅ Successfully deleted ${result.deletedCount} customers from the database`);
    
    // Verify deletion
    const remainingCustomers = await User.countDocuments({ role: 'user' });
    const remainingAdmins = await User.countDocuments({ role: 'admin' });
    console.log(`Remaining customers: ${remainingCustomers}`);
    console.log(`Remaining admins: ${remainingAdmins}`);

  } catch (error) {
    console.error('❌ Error deleting customers:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the script
deleteCustomers(); 