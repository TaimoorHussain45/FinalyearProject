import Notification from '../models/Notification.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Return from '../models/Return.js';

// Get user notifications
export const getUserNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, type, priority } = req.query;
    const userId = req.user.id;

    const query = { user: userId };
    if (status) query.status = status;
    if (type) query.type = type;
    if (priority) query.priority = priority;

    const skip = (page - 1) * limit;

    const notifications = await Notification.find(query)
      .populate('data.orderId', 'orderNumber total')
      .populate('data.paymentId', 'paymentNumber total')
      .populate('data.productId', 'title images')
      .populate('data.returnId', 'returnNumber status')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Notification.countDocuments(query);

    // Get unread count
    const unreadCount = await Notification.countDocuments({
      user: userId,
      status: 'unread'
    });

    res.json({
      success: true,
      notifications,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalNotifications: total
      },
      unreadCount
    });
  } catch (error) {
    console.error('Get user notifications error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get notification by ID
export const getNotificationById = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const userId = req.user.id;

    const notification = await Notification.findById(notificationId)
      .populate('data.orderId', 'orderNumber total status')
      .populate('data.paymentId', 'paymentNumber total status')
      .populate('data.productId', 'title images price')
      .populate('data.returnId', 'returnNumber status totalRefundAmount');

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    if (notification.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, notification });
  } catch (error) {
    console.error('Get notification by ID error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Mark notification as read
export const markNotificationAsRead = async (req, res) => {
  try {
    const { notificationIds } = req.body;
    const userId = req.user.id;

    if (!notificationIds || !Array.isArray(notificationIds)) {
      return res.status(400).json({ success: false, message: 'Notification IDs are required' });
    }

    await Notification.markAsRead(userId, notificationIds);

    res.json({
      success: true,
      message: 'Notifications marked as read'
    });
  } catch (error) {
    console.error('Mark notification as read error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Archive notifications
export const archiveNotifications = async (req, res) => {
  try {
    const { notificationIds } = req.body;
    const userId = req.user.id;

    if (!notificationIds || !Array.isArray(notificationIds)) {
      return res.status(400).json({ success: false, message: 'Notification IDs are required' });
    }

    await Notification.archiveNotifications(userId, notificationIds);

    res.json({
      success: true,
      message: 'Notifications archived'
    });
  } catch (error) {
    console.error('Archive notifications error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get notification statistics
export const getNotificationStats = async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? null : req.user.id;
    const stats = await Notification.getNotificationStats(userId);

    res.json({
      success: true,
      stats: stats[0] || {}
    });
  } catch (error) {
    console.error('Get notification stats error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete notification
export const deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const userId = req.user.id;

    const notification = await Notification.findById(notificationId);
    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    if (notification.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await Notification.findByIdAndDelete(notificationId);

    res.json({
      success: true,
      message: 'Notification deleted'
    });
  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Get all notifications
export const getAllNotifications = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      type, 
      priority,
      search,
      startDate,
      endDate,
      sortBy = 'createdAt', 
      sortOrder = 'desc' 
    } = req.query;

    const query = {};

    if (status) query.status = status;
    if (type) query.type = type;
    if (priority) query.priority = priority;

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;

    const notifications = await Notification.find(query)
      .populate('user', 'username email')
      .populate('data.orderId', 'orderNumber')
      .populate('data.paymentId', 'paymentNumber')
      .populate('data.productId', 'title')
      .populate('data.returnId', 'returnNumber')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Notification.countDocuments(query);

    res.json({
      success: true,
      notifications,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalNotifications: total
      }
    });
  } catch (error) {
    console.error('Get all notifications error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Create notification
export const createNotification = async (req, res) => {
  try {
    const { userId, type, title, message, data, priority } = req.body;

    if (!userId || !type || !title || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'User ID, type, title, and message are required' 
      });
    }

    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const notification = await Notification.createNotification({
      user: userId,
      type,
      title,
      message,
      data,
      priority: priority || 'medium'
    });

    res.json({
      success: true,
      notification,
      message: 'Notification created successfully'
    });
  } catch (error) {
    console.error('Create notification error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Create bulk notifications
export const createBulkNotifications = async (req, res) => {
  try {
    const { notifications } = req.body;

    if (!notifications || !Array.isArray(notifications)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Notifications array is required' 
      });
    }

    // Validate each notification
    for (const notification of notifications) {
      if (!notification.userId || !notification.type || !notification.title || !notification.message) {
        return res.status(400).json({ 
          success: false, 
          message: 'Each notification must have userId, type, title, and message' 
        });
      }
    }

    const createdNotifications = await Notification.createBulkNotifications(notifications);

    res.json({
      success: true,
      notifications: createdNotifications,
      message: `${createdNotifications.length} notifications created successfully`
    });
  } catch (error) {
    console.error('Create bulk notifications error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Delete expired notifications
export const deleteExpiredNotifications = async (req, res) => {
  try {
    const result = await Notification.deleteExpired();

    res.json({
      success: true,
      deletedCount: result.deletedCount,
      message: `${result.deletedCount} expired notifications deleted`
    });
  } catch (error) {
    console.error('Delete expired notifications error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper function to create order status notification
export const createOrderStatusNotification = async (userId, orderId, status, orderNumber) => {
  try {
    const statusMessages = {
      'pending': 'Your order has been placed and is being processed',
      'paid': 'Payment received for your order',
      'processing': 'Your order is being prepared for shipment',
      'shipped': 'Your order has been shipped',
      'delivered': 'Your order has been delivered',
      'cancelled': 'Your order has been cancelled',
      'refunded': 'Your order has been refunded'
    };

    const notification = await Notification.createNotification({
      user: userId,
      type: 'order_status',
      title: `Order ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      message: statusMessages[status] || `Your order status has been updated to ${status}`,
      data: {
        orderId,
        status,
        url: `/order-management`
      },
      priority: status === 'cancelled' || status === 'refunded' ? 'high' : 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create order status notification error:', error);
  }
};

// Helper function to create payment status notification
export const createPaymentStatusNotification = async (userId, paymentId, status, paymentNumber) => {
  try {
    const statusMessages = {
      'completed': 'Your payment has been processed successfully',
      'failed': 'Your payment has failed',
      'refunded': 'Your payment has been refunded',
      'cancelled': 'Your payment has been cancelled'
    };

    const notification = await Notification.createNotification({
      user: userId,
      type: 'payment_status',
      title: `Payment ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      message: statusMessages[status] || `Your payment status has been updated to ${status}`,
      data: {
        paymentId,
        status,
        url: `/payment-management`
      },
      priority: status === 'failed' ? 'high' : 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create payment status notification error:', error);
  }
};

// Helper function to create return status notification
export const createReturnStatusNotification = async (userId, returnId, status, returnNumber) => {
  try {
    const statusMessages = {
      'pending': 'Your return request has been submitted',
      'approved': 'Your return request has been approved',
      'rejected': 'Your return request has been rejected',
      'in_transit': 'Your return is in transit',
      'received': 'Your return has been received',
      'processed': 'Your return is being processed',
      'completed': 'Your return has been completed'
    };

    const notification = await Notification.createNotification({
      user: userId,
      type: 'return_status',
      title: `Return ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      message: statusMessages[status] || `Your return status has been updated to ${status}`,
      data: {
        returnId,
        status,
        url: `/return-management`
      },
      priority: status === 'rejected' ? 'high' : 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create return status notification error:', error);
  }
};

// Helper function to create inventory alert notification
export const createInventoryAlertNotification = async (userId, productId, alertType, productTitle) => {
  try {
    const alertMessages = {
      'low_stock': `${productTitle} is running low on stock`,
      'out_of_stock': `${productTitle} is now out of stock`,
      'back_in_stock': `${productTitle} is back in stock`
    };

    const notification = await Notification.createNotification({
      user: userId,
      type: 'inventory_alert',
      title: `Inventory Alert: ${productTitle}`,
      message: alertMessages[alertType] || `Inventory alert for ${productTitle}`,
      data: {
        productId,
        alertType,
        url: `/product/${productId}`
      },
      priority: alertType === 'out_of_stock' ? 'high' : 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create inventory alert notification error:', error);
  }
};

// Helper function to create promo code notification
export const createPromoCodeNotification = async (userId, promoCode, discount, expiryDate) => {
  try {
    const notification = await Notification.createNotification({
      user: userId,
      type: 'promo_code',
      title: 'Special Offer Available!',
      message: `Use code ${promoCode} to get ${discount}% off. Valid until ${new Date(expiryDate).toLocaleDateString()}`,
      data: {
        promoCode,
        discount,
        expiryDate,
        url: '/shop'
      },
      priority: 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create promo code notification error:', error);
  }
};

// Helper function to create system announcement notification
export const createSystemAnnouncementNotification = async (userIds, title, message, priority = 'medium') => {
  try {
    const notifications = userIds.map(userId => ({
      user: userId,
      type: 'system_announcement',
      title,
      message,
      priority
    }));

    const createdNotifications = await Notification.createBulkNotifications(notifications);
    return createdNotifications;
  } catch (error) {
    console.error('Create system announcement notification error:', error);
  }
};

// Helper function to create price drop notification
export const createPriceDropNotification = async (userId, productId, productTitle, oldPrice, newPrice) => {
  try {
    const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
    
    const notification = await Notification.createNotification({
      user: userId,
      type: 'price_drop',
      title: 'Price Drop Alert!',
      message: `${productTitle} price dropped by ${discount}%! New price: $${newPrice}`,
      data: {
        productId,
        oldPrice,
        newPrice,
        discount,
        url: `/product/${productId}`
      },
      priority: 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create price drop notification error:', error);
  }
};

// Helper function to create back in stock notification
export const createBackInStockNotification = async (userId, productId, productTitle) => {
  try {
    const notification = await Notification.createNotification({
      user: userId,
      type: 'back_in_stock',
      title: 'Back in Stock!',
      message: `${productTitle} is back in stock and available for purchase`,
      data: {
        productId,
        url: `/product/${productId}`
      },
      priority: 'medium'
    });

    return notification;
  } catch (error) {
    console.error('Create back in stock notification error:', error);
  }
};

// Helper function to create review reminder notification
export const createReviewReminderNotification = async (userId, orderId, orderNumber, productTitle) => {
  try {
    const notification = await Notification.createNotification({
      user: userId,
      type: 'review_reminder',
      title: 'Review Your Purchase',
      message: `How was your experience with ${productTitle}? Leave a review to help other customers`,
      data: {
        orderId,
        url: `/review/${orderId}`
      },
      priority: 'low'
    });

    return notification;
  } catch (error) {
    console.error('Create review reminder notification error:', error);
  }
};

// Helper function to create security alert notification
export const createSecurityAlertNotification = async (userId, alertType, details) => {
  try {
    const alertMessages = {
      'login_attempt': 'New login attempt detected',
      'password_change': 'Your password has been changed',
      'email_change': 'Your email address has been updated',
      'suspicious_activity': 'Suspicious activity detected on your account'
    };

    const notification = await Notification.createNotification({
      user: userId,
      type: 'security_alert',
      title: 'Security Alert',
      message: alertMessages[alertType] || 'Security alert for your account',
      data: {
        alertType,
        details,
        url: '/account/security'
      },
      priority: 'high'
    });

    return notification;
  } catch (error) {
    console.error('Create security alert notification error:', error);
  }
}; 