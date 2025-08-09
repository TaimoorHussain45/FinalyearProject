import User from '../models/User.js';
import Product from '../models/product.js';
import Order from '../models/Order.js';
import SystemSetting from '../models/SystemSetting.js';
import Feedback from '../models/Feedback.js';

// GET /api/admin/stats
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalRevenueAgg = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);
    const totalRevenue = totalRevenueAgg[0]?.total || 0;
    const activeUsers = await User.countDocuments({ isActive: true });
    res.json({
      success: true,
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
        activeUsers,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/admin/users/:userId
export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent deletion of admin accounts
    if (user.role === 'admin') {
      return res.status(403).json({ success: false, message: 'Cannot delete admin accounts' });
    }

    await User.findByIdAndDelete(userId);
    res.json({ 
      success: true, 
      message: `User ${user.username} deleted successfully` 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/admin/users/customers/all
export const deleteAllCustomers = async (req, res) => {
  try {
    const result = await User.deleteMany({ role: 'user' });
    res.json({ 
      success: true, 
      message: `${result.deletedCount} customers deleted successfully` 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/activity
export const getAdminActivity = async (req, res) => {
  try {
    // Create a unified activity feed
    const activities = [];
    
    // Recent orders
    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(3).populate('user', 'username email');
    recentOrders.forEach(order => {
      activities.push({
        action: 'New Order',
        description: `Order #${order.orderNumber || order._id.toString().slice(-6)} by ${order.user?.username || 'User'}`,
        timestamp: order.createdAt,
        type: 'order'
      });
    });
    
    // Recent products
    const recentProducts = await Product.find().sort({ createdAt: -1 }).limit(2);
    recentProducts.forEach(product => {
      activities.push({
        action: 'Product Added',
        description: `${product.title} was added to inventory`,
        timestamp: product.createdAt,
        type: 'product'
      });
    });
    
    // Recent users
    const recentUsers = await User.find({ role: 'user' }).sort({ createdAt: -1 }).limit(3).select('username email createdAt');
    recentUsers.forEach(user => {
      activities.push({
        action: 'New User Registration',
        description: `${user.username} joined the platform`,
        timestamp: user.createdAt,
        type: 'user'
      });
    });
    
    // Sort all activities by timestamp (most recent first)
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    res.json({
      success: true,
      activity: activities,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/settings
export const getSystemSettings = async (req, res) => {
  try {
    let settings = await SystemSetting.findOne();
    if (!settings) {
      settings = await SystemSetting.create({});
    }
    res.json({ success: true, settings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/admin/settings
export const updateSystemSettings = async (req, res) => {
  try {
    let settings = await SystemSetting.findOne();
    if (!settings) {
      settings = await SystemSetting.create({});
    }
    Object.assign(settings, req.body);
    await settings.save();
    res.json({ success: true, settings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/sales-analytics
export const getSalesAnalytics = async (req, res) => {
  try {
    // Group orders by month and sum revenue and order count
    const sales = await Order.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
          totalRevenue: { $sum: "$total" },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json({ success: true, sales });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/feedback
export const getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find().populate('user', 'username email').sort({ createdAt: -1 });
    res.json({ success: true, feedback });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/admin/feedback/:id
export const updateFeedbackStatus = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ success: false, message: 'Feedback not found' });
    feedback.status = req.body.status || feedback.status;
    await feedback.save();
    res.json({ success: true, feedback });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/admin/feedback/:id
export const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) return res.status(404).json({ success: false, message: 'Feedback not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}; 