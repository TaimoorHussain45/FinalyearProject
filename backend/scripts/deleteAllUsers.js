import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const deleteAllUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/your_database_name');
    console.log('Connected to MongoDB');

    // Get count before deletion
    const userCount = await User.countDocuments();
    console.log(`Found ${userCount} users in the database`);

    if (userCount === 0) {
      console.log('No users found to delete');
      return;
    }

    // Get user details before deletion (for logging)
    const users = await User.find({}, 'username email role createdAt');
    console.log('\nUsers to be deleted:');
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.username} (${user.email}) - ${user.role} - Created: ${user.createdAt}`);
    });

    // Delete all users
    const result = await User.deleteMany({});
    
    console.log(`\n✅ Successfully deleted ${result.deletedCount} users from the database`);
    
    // Verify deletion
    const remainingUsers = await User.countDocuments();
    console.log(`Remaining users in database: ${remainingUsers}`);

  } catch (error) {
    console.error('❌ Error deleting users:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the script
deleteAllUsers(); 