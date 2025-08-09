import Order from '../models/Order.js';
import { incrementUsageCount } from './promoCodeController.js';
// import { client } from '../utils/paypalClient.js';
// import checkoutNodeJssdk from '@paypal/checkout-server-sdk';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import { sendOrderConfirmationEmail } from '../utils/emailService.js';

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { 
      items, 
      total, 
      subtotal,
      discount,
      deliveryFee,
      promoCode,
      shippingAddress, 
      billingAddress,
      paymentInfo,
      customerNotes,
      shippingMethod = 'standard',
      isGift = false,
      giftMessage = '',
      requiresSignature = false
    } = req.body;
    
    const user = req.user.id;
    
    // Generate unique order number
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const orderNumber = `ORD-${timestamp}-${randomSuffix}`;
    
    // Create order with new structure
    const orderData = {
      orderNumber,
      user,
      items,
      total,
      subtotal: subtotal || total,
      discount: discount || 0,
      deliveryFee: deliveryFee || 0,
      promoCode,
      address: shippingAddress, // Keep for backward compatibility
      shippingAddress,
      billingAddress,
      paymentInfo,
      customerNotes,
      shippingMethod,
      isGift,
      giftMessage,
      requiresSignature
    };

    console.log('Creating order with data:', orderData);
    console.log('OrderNumber being set:', orderNumber);
    
    const order = new Order(orderData);
    console.log('Order object created:', order);
    console.log('Order orderNumber field:', order.orderNumber);
    
    await order.save();

    // Increment promo code usage if applied
    if (promoCode) {
      try {
        await incrementUsageCount(promoCode);
      } catch (promoError) {
        console.error('Promo code increment error:', promoError);
        // Don't fail the order creation if promo code increment fails
      }
    }

    // Add initial status to history
    try {
      order.statusHistory.push({
        status: order.status,
        updatedBy: user,
        updatedByRole: 'user',
        timestamp: new Date()
      });
      await order.save();
    } catch (historyError) {
      console.error('Status history update error:', historyError);
      // Don't fail the order creation if status history update fails
    }

    // Create order notification
    try {
      await Notification.createNotification({
        user: user,
        type: 'order_status',
        title: 'Order Confirmed',
        message: `Your order #${order.orderNumber} has been confirmed and is being processed.`,
        data: {
          orderId: order._id,
          status: order.status,
          amount: order.total
        },
        priority: 'medium'
      });
      console.log('✅ Order notification created successfully');
    } catch (notificationError) {
      console.error('Order notification creation error:', notificationError);
      // Don't fail the order creation if notification fails
    }

    // Send order confirmation email
    try {
      const userDoc = await User.findById(user).select('email username');
      if (userDoc) {
        console.log('Sending order confirmation email to:', userDoc.email);
        const emailSent = await sendOrderConfirmationEmail(
          userDoc.email,
          userDoc.username,
          {
            orderNumber: order.orderNumber,
            total: order.total,
            items: order.items,
            shippingAddress: order.shippingAddress,
            paymentInfo: order.paymentInfo,
            createdAt: order.createdAt
          }
        );
        
        if (emailSent) {
          console.log('✅ Order confirmation email sent successfully');
        } else {
          console.log('❌ Failed to send order confirmation email');
        }
      }
    } catch (emailError) {
      console.error('Order confirmation email error:', emailError);
      // Don't fail the order creation if email fails
    }

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error('Order creation error:', err);
    console.error('Error stack:', err.stack);
    console.error('Request body:', req.body);
    console.error('User ID:', req.user?.id);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get current user's orders with pagination and filtering
export const getMyOrders = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      sortBy = 'createdAt', 
      sortOrder = 'desc' 
    } = req.query;

    const query = { user: req.user.id };
    if (status) query.status = status;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;
    
    const orders = await Order.find(query)
      .populate('items.product')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({ 
      success: true, 
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get order by ID with detailed information
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product')
      .populate('user', 'username email')
      .populate('statusHistory.updatedBy', 'username email');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check authorization
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Cancel order
export const cancelOrder = async (req, res) => {
  try {
    const { reason, notes } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check authorization
    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Check if order can be cancelled
    if (!order.isCancellable) {
      return res.status(400).json({ 
        success: false, 
        message: 'Order cannot be cancelled at this stage' 
      });
    }

    // Update order
    order.status = 'cancelled';
    order.cancellationReason = reason || 'customer_request';
    order.cancellationNotes = notes;
    order.cancelledBy = req.user.id;
    order.cancelledAt = new Date();

    // Add to status history
    order.statusHistory.push({
      status: 'cancelled',
      updatedBy: req.user.id,
      updatedByRole: req.user.role || 'user',
      reason,
      notes,
      timestamp: new Date()
    });

    // Add notification
    order.notifications.push({
      type: 'cancellation',
      message: `Order ${order.orderNumber} has been cancelled.`,
      sentVia: 'email'
    });

    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Modify order (admin only)
export const modifyOrder = async (req, res) => {
  try {
    const { 
      items, 
      shippingAddress, 
      billingAddress, 
      customerNotes, 
      adminNotes,
      reason 
    } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check if order can be modified
    if (!order.isModifiable) {
      return res.status(400).json({ 
        success: false, 
        message: 'Order cannot be modified at this stage' 
      });
    }

    // Track modifications
    const modifications = [];
    
    if (items && JSON.stringify(items) !== JSON.stringify(order.items)) {
      modifications.push({
        field: 'items',
        oldValue: order.items,
        newValue: items,
        modifiedBy: req.user.id,
        reason
      });
      order.items = items;
    }

    if (shippingAddress && JSON.stringify(shippingAddress) !== JSON.stringify(order.shippingAddress)) {
      modifications.push({
        field: 'shippingAddress',
        oldValue: order.shippingAddress,
        newValue: shippingAddress,
        modifiedBy: req.user.id,
        reason
      });
      order.shippingAddress = shippingAddress;
    }

    if (billingAddress && JSON.stringify(billingAddress) !== JSON.stringify(order.billingAddress)) {
      modifications.push({
        field: 'billingAddress',
        oldValue: order.billingAddress,
        newValue: billingAddress,
        modifiedBy: req.user.id,
        reason
      });
      order.billingAddress = billingAddress;
    }

    if (customerNotes !== undefined && customerNotes !== order.customerNotes) {
      modifications.push({
        field: 'customerNotes',
        oldValue: order.customerNotes,
        newValue: customerNotes,
        modifiedBy: req.user.id,
        reason
      });
      order.customerNotes = customerNotes;
    }

    if (adminNotes !== undefined && adminNotes !== order.adminNotes) {
      order.adminNotes = adminNotes;
    }

    // Add modifications to order
    order.modifications.push(...modifications);

    // Add notification if modifications were made
    if (modifications.length > 0) {
      order.notifications.push({
        type: 'status_update',
        message: `Order ${order.orderNumber} has been modified.`,
        sentVia: 'email'
      });
    }

    await order.save();

    res.json({ success: true, order, modifications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, reason, notes, trackingInfo } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update status
    order.status = status;

    // Update tracking info if provided
    if (trackingInfo) {
      order.tracking = { ...order.tracking, ...trackingInfo };
    }

    // Add to status history
    order.statusHistory.push({
      status,
      updatedBy: req.user.id,
      updatedByRole: req.user.role || 'admin',
      reason,
      notes,
      timestamp: new Date()
    });

    // Add notification to order
    const notificationMessages = {
      'processing': `Order ${order.orderNumber} is now being processed.`,
      'shipped': `Order ${order.orderNumber} has been shipped.`,
      'delivered': `Order ${order.orderNumber} has been delivered.`,
      'refunded': `Order ${order.orderNumber} has been refunded.`
    };

    if (notificationMessages[status]) {
      order.notifications.push({
        type: 'status_update',
        message: notificationMessages[status],
        sentVia: 'email'
      });

      // Create system notification
      try {
        await Notification.createNotification({
          user: order.user,
          type: 'order_status',
          title: `Order ${status.charAt(0).toUpperCase() + status.slice(1)}`,
          message: notificationMessages[status],
          data: {
            orderId: order._id,
            status: status,
            amount: order.total
          },
          priority: status === 'delivered' ? 'high' : 'medium'
        });
        console.log('✅ Order status notification created successfully');
      } catch (notificationError) {
        console.error('Order status notification creation error:', notificationError);
        // Don't fail the status update if notification fails
      }
    }

    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update tracking information
export const updateTracking = async (req, res) => {
  try {
    const { 
      carrier, 
      trackingNumber, 
      trackingUrl, 
      estimatedDelivery,
      status 
    } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update tracking info
    order.tracking = {
      ...order.tracking,
      carrier,
      trackingNumber,
      trackingUrl,
      estimatedDelivery: estimatedDelivery ? new Date(estimatedDelivery) : order.tracking.estimatedDelivery,
      status: status || order.tracking.status,
      lastUpdate: new Date()
    };

    // Add notification
    order.notifications.push({
      type: 'shipping_update',
      message: `Tracking information updated for order ${order.orderNumber}.`,
      sentVia: 'email'
    });

    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get order statistics
export const getOrderStats = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const stats = await Order.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalSpent: { $sum: '$total' },
          averageOrderValue: { $avg: '$total' },
          pendingOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
          },
          processingOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'processing'] }, 1, 0] }
          },
          shippedOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'shipped'] }, 1, 0] }
          },
          deliveredOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] }
          },
          cancelledOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] }
          }
        }
      }
    ]);

    res.json({ success: true, stats: stats[0] || {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Get all orders with advanced filtering
export const getAllOrders = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      search,
      startDate,
      endDate,
      sortBy = 'createdAt', 
      sortOrder = 'desc' 
    } = req.query;

    const query = {};

    // Status filter
    if (status) query.status = status;

    // Date range filter
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    // Search filter
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { 'user.email': { $regex: search, $options: 'i' } },
        { 'shippingAddress.firstName': { $regex: search, $options: 'i' } },
        { 'shippingAddress.lastName': { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;
    
    const orders = await Order.find(query)
      .populate('items.product')
      .populate('user', 'username email')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({ 
      success: true, 
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Get order analytics
export const getOrderAnalytics = async (req, res) => {
  try {
    const { period = '30d' } = req.query;
    
    const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const analytics = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          orders: { $sum: 1 },
          revenue: { $sum: '$total' },
          averageOrderValue: { $avg: '$total' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Status distribution
    const statusDistribution = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({ 
      success: true, 
      analytics: {
        dailyData: analytics,
        statusDistribution,
        period
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Mark notifications as read
export const markNotificationsRead = async (req, res) => {
  try {
    const { notificationIds } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check authorization
    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Mark specific notifications as read
    if (notificationIds && Array.isArray(notificationIds)) {
      order.notifications = order.notifications.map(notification => {
        if (notificationIds.includes(notification._id.toString())) {
          notification.read = true;
        }
        return notification;
      });
    } else {
      // Mark all notifications as read
      order.notifications = order.notifications.map(notification => {
        notification.read = true;
        return notification;
      });
    }

    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PayPal refund functionality
// export const refundPayPalPayment = async (req, res) => {
//   const { captureId, amount } = req.body;

//   if (!captureId) {
//     return res.status(400).json({ success: false, message: 'PayPal capture ID is required' });
//   }

//   try {
//     const request = new checkoutNodeJssdk.payments.CapturesRefundRequest(captureId);
//     request.requestBody({
//       amount: {
//         value: amount,
//         currency_code: 'USD'
//       }
//     });

//     const response = await client().execute(request);
//     console.log('PayPal Refund Response:', response.result);

//     res.status(200).json({ success: true, message: 'PayPal refund initiated', refund: response.result });
//   } catch (error) {
//     console.error('PayPal Refund Error:', error);
//     res.status(500).json({ success: false, message: 'Failed to process PayPal refund', error: error.message });
//   }
// }; 