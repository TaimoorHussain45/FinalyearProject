import Return from '../models/Return.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Product from '../models/product.js';
import { createReturnStatusNotification } from './notificationController.js';

// Create return request
export const createReturnRequest = async (req, res) => {
  try {
    const { 
      orderId, 
      items, 
      returnType, 
      returnReason, 
      returnReasonDetails,
      returnAddress,
      pickupAddress,
      customerNotes 
    } = req.body;

    const userId = req.user.id;

    // Verify order exists and belongs to user
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Check if order is eligible for return
    if (!['delivered', 'completed'].includes(order.status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Order must be delivered or completed to request a return' 
      });
    }

    // Check if return window is still open
    const orderDate = new Date(order.createdAt);
    const returnWindow = 30; // days
    const returnDeadline = new Date(orderDate.getTime() + returnWindow * 24 * 60 * 60 * 1000);
    
    if (new Date() > returnDeadline) {
      return res.status(400).json({ 
        success: false, 
        message: 'Return window has expired' 
      });
    }

    // Validate items
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'At least one item is required' });
    }

    // Process return items
    const returnItems = [];
    let totalRefundAmount = 0;

    for (const item of items) {
      const orderItem = order.items.find(oi => oi._id.toString() === item.orderItemId);
      if (!orderItem) {
        return res.status(400).json({ success: false, message: 'Invalid order item' });
      }

      if (item.quantity > orderItem.quantity) {
        return res.status(400).json({ 
          success: false, 
          message: `Cannot return more than purchased quantity for item` 
        });
      }

      const itemRefundAmount = (orderItem.price * item.quantity);
      totalRefundAmount += itemRefundAmount;

      returnItems.push({
        product: orderItem.product,
        orderItem: item.orderItemId,
        quantity: item.quantity,
        originalPrice: orderItem.price,
        returnReason: item.returnReason,
        returnReasonDetails: item.returnReasonDetails,
        condition: item.condition,
        returnMethod: item.returnMethod || 'shipping',
        refundAmount: itemRefundAmount,
        refundMethod: returnType === 'exchange' ? 'exchange' : 'original_payment'
      });
    }

    // Create return request
    const returnRequest = new Return({
      order: orderId,
      user: userId,
      items: returnItems,
      returnType,
      returnAddress,
      pickupAddress,
      customerNotes,
      totalRefundAmount,
      returnDeadline,
      returnWindow
    });

    await returnRequest.save();

    // Add initial status history
    await returnRequest.addStatusHistory('pending', userId, 'user', 'Return request submitted');

    // Create notification
    await createReturnStatusNotification(userId, returnRequest._id, 'pending', returnRequest.returnNumber);

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return request submitted successfully'
    });
  } catch (error) {
    console.error('Create return request error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user returns
export const getUserReturns = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, returnType } = req.query;
    const userId = req.user.id;

    const query = { user: userId };
    if (status) query.status = status;
    if (returnType) query.returnType = returnType;

    const skip = (page - 1) * limit;

    const returns = await Return.find(query)
      .populate('order', 'orderNumber total status')
      .populate('items.product', 'title images price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Return.countDocuments(query);

    res.json({
      success: true,
      returns,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalReturns: total
      }
    });
  } catch (error) {
    console.error('Get user returns error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get return by ID
export const getReturnById = async (req, res) => {
  try {
    const { returnId } = req.params;
    const userId = req.user.id;

    const returnRequest = await Return.findById(returnId)
      .populate('order', 'orderNumber total status createdAt')
      .populate('items.product', 'title images price')
      .populate('user', 'username email')
      .populate('approvedBy', 'username')
      .populate('rejectedBy', 'username')
      .populate('receivedBy', 'username')
      .populate('processedBy', 'username')
      .populate('completedBy', 'username')
      .populate('cancelledBy', 'username');

    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    // Check authorization
    if (returnRequest.user._id.toString() !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, return: returnRequest });
  } catch (error) {
    console.error('Get return by ID error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Cancel return request
export const cancelReturnRequest = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { reason } = req.body;
    const userId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (returnRequest.user.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (!['pending', 'approved'].includes(returnRequest.status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Return cannot be cancelled in current status' 
      });
    }

    returnRequest.status = 'cancelled';
    returnRequest.cancelledAt = new Date();
    returnRequest.cancelledBy = userId;
    returnRequest.cancellationReason = reason;

    await returnRequest.addStatusHistory('cancelled', userId, 'user', reason);
    await returnRequest.save();

    // Create notification
    await createReturnStatusNotification(userId, returnRequest._id, 'cancelled', returnRequest.returnNumber);

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return request cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel return request error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get return statistics
export const getReturnStats = async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? null : req.user.id;
    const stats = await Return.getReturnStats(userId);

    res.json({
      success: true,
      stats: stats[0] || {}
    });
  } catch (error) {
    console.error('Get return stats error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Get all returns
export const getAllReturns = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      returnType,
      priority,
      search,
      startDate,
      endDate,
      sortBy = 'createdAt', 
      sortOrder = 'desc' 
    } = req.query;

    const query = {};

    if (status) query.status = status;
    if (returnType) query.returnType = returnType;
    if (priority) query.priority = priority;

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    if (search) {
      query.$or = [
        { returnNumber: { $regex: search, $options: 'i' } },
        { 'user.username': { $regex: search, $options: 'i' } },
        { 'user.email': { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;

    const returns = await Return.find(query)
      .populate('order', 'orderNumber total')
      .populate('user', 'username email')
      .populate('items.product', 'title')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Return.countDocuments(query);

    res.json({
      success: true,
      returns,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalReturns: total
      }
    });
  } catch (error) {
    console.error('Get all returns error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Approve return
export const approveReturn = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { notes } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (returnRequest.status !== 'pending') {
      return res.status(400).json({ 
        success: false, 
        message: 'Return must be pending to approve' 
      });
    }

    await returnRequest.approveReturn(adminId, notes);

    // Create notification
    await createReturnStatusNotification(
      returnRequest.user, 
      returnRequest._id, 
      'approved', 
      returnRequest.returnNumber
    );

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return approved successfully'
    });
  } catch (error) {
    console.error('Approve return error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Reject return
export const rejectReturn = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { reason, notes } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (!['pending', 'approved'].includes(returnRequest.status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Return cannot be rejected in current status' 
      });
    }

    await returnRequest.rejectReturn(adminId, reason, notes);

    // Create notification
    await createReturnStatusNotification(
      returnRequest.user, 
      returnRequest._id, 
      'rejected', 
      returnRequest.returnNumber
    );

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return rejected successfully'
    });
  } catch (error) {
    console.error('Reject return error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Mark return as received
export const markReturnAsReceived = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { notes } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (returnRequest.status !== 'approved') {
      return res.status(400).json({ 
        success: false, 
        message: 'Return must be approved to mark as received' 
      });
    }

    returnRequest.status = 'received';
    returnRequest.receivedAt = new Date();
    returnRequest.receivedBy = adminId;
    returnRequest.adminNotes = notes;

    await returnRequest.addStatusHistory('received', adminId, 'admin', 'Return received', notes);
    await returnRequest.save();

    // Create notification
    await createReturnStatusNotification(
      returnRequest.user, 
      returnRequest._id, 
      'received', 
      returnRequest.returnNumber
    );

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return marked as received successfully'
    });
  } catch (error) {
    console.error('Mark return as received error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Process return
export const processReturn = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { 
      refundAmount, 
      refundMethod, 
      restockingFee, 
      inspectionNotes,
      notes 
    } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (returnRequest.status !== 'received') {
      return res.status(400).json({ 
        success: false, 
        message: 'Return must be received to process' 
      });
    }

    // Update return details
    returnRequest.status = 'processed';
    returnRequest.processedAt = new Date();
    returnRequest.processedBy = adminId;
    returnRequest.adminNotes = notes;
    returnRequest.restockingFee = restockingFee || 0;
    returnRequest.inspectionNotes = inspectionNotes;

    // Process refund if applicable
    if (refundAmount && refundAmount > 0) {
      await returnRequest.processRefund(refundAmount, refundMethod, adminId);
    }

    // Update inventory if items are returned
    if (returnRequest.returnType === 'return') {
      for (const item of returnRequest.items) {
        const product = await Product.findById(item.product);
        if (product) {
          // Add back to inventory
          await product.updateStock(item.quantity, 'returned', 'return', adminId);
        }
      }
    }

    await returnRequest.addStatusHistory('processed', adminId, 'admin', 'Return processed', notes);
    await returnRequest.save();

    // Create notification
    await createReturnStatusNotification(
      returnRequest.user, 
      returnRequest._id, 
      'processed', 
      returnRequest.returnNumber
    );

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return processed successfully'
    });
  } catch (error) {
    console.error('Process return error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Complete return
export const completeReturn = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { notes } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (returnRequest.status !== 'processed') {
      return res.status(400).json({ 
        success: false, 
        message: 'Return must be processed to complete' 
      });
    }

    returnRequest.status = 'completed';
    returnRequest.completedAt = new Date();
    returnRequest.completedBy = adminId;
    returnRequest.adminNotes = notes;

    await returnRequest.addStatusHistory('completed', adminId, 'admin', 'Return completed', notes);
    await returnRequest.save();

    // Create notification
    await createReturnStatusNotification(
      returnRequest.user, 
      returnRequest._id, 
      'completed', 
      returnRequest.returnNumber
    );

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return completed successfully'
    });
  } catch (error) {
    console.error('Complete return error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Get urgent returns
export const getUrgentReturns = async (req, res) => {
  try {
    const urgentReturns = await Return.getUrgentReturns();

    res.json({
      success: true,
      returns: urgentReturns
    });
  } catch (error) {
    console.error('Get urgent returns error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Update return priority
export const updateReturnPriority = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { priority, isUrgent } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    returnRequest.priority = priority;
    returnRequest.isUrgent = isUrgent || false;

    await returnRequest.addStatusHistory(
      returnRequest.status, 
      adminId, 
      'admin', 
      `Priority updated to ${priority}`, 
      `Priority changed to ${priority}`
    );
    await returnRequest.save();

    res.json({
      success: true,
      return: returnRequest,
      message: 'Return priority updated successfully'
    });
  } catch (error) {
    console.error('Update return priority error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Generate return shipping label
export const generateReturnShippingLabel = async (req, res) => {
  try {
    const { returnId } = req.params;
    const { carrier, cost } = req.body;
    const adminId = req.user.id;

    const returnRequest = await Return.findById(returnId);
    if (!returnRequest) {
      return res.status(404).json({ success: false, message: 'Return not found' });
    }

    if (returnRequest.status !== 'approved') {
      return res.status(400).json({ 
        success: false, 
        message: 'Return must be approved to generate shipping label' 
      });
    }

    // Generate tracking number (in real implementation, integrate with shipping carrier API)
    const trackingNumber = `RET${Date.now()}${Math.random().toString(36).substr(2, 9)}`;

    // Update return items with shipping label
    for (const item of returnRequest.items) {
      if (item.returnMethod === 'shipping') {
        item.returnShippingLabel = {
          trackingNumber,
          carrier: carrier || 'Standard Shipping',
          cost: cost || 0,
          generatedAt: new Date()
        };
      }
    }

    returnRequest.returnShippingCost = cost || 0;
    await returnRequest.save();

    res.json({
      success: true,
      return: returnRequest,
      trackingNumber,
      message: 'Return shipping label generated successfully'
    });
  } catch (error) {
    console.error('Generate return shipping label error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}; 