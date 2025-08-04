import mongoose from 'mongoose';

// Return item schema
const returnItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  orderItem: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  originalPrice: {
    type: Number,
    required: true
  },
  returnReason: {
    type: String,
    enum: [
      'defective_product',
      'wrong_item',
      'damaged_during_shipping',
      'not_as_described',
      'size_issue',
      'quality_issue',
      'changed_mind',
      'duplicate_order',
      'late_delivery',
      'other'
    ],
    required: true
  },
  returnReasonDetails: String,
  condition: {
    type: String,
    enum: ['new', 'like_new', 'good', 'fair', 'poor'],
    required: true
  },
  returnMethod: {
    type: String,
    enum: ['pickup', 'drop_off', 'shipping'],
    default: 'shipping'
  },
  returnShippingLabel: {
    trackingNumber: String,
    carrier: String,
    cost: Number,
    generatedAt: Date
  },
  refundAmount: {
    type: Number,
    default: 0
  },
  refundMethod: {
    type: String,
    enum: ['original_payment', 'store_credit', 'exchange'],
    default: 'original_payment'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'in_transit', 'received', 'processed', 'completed', 'cancelled'],
    default: 'pending'
  },
  adminNotes: String,
  customerNotes: String,
  images: [{
    url: String,
    description: String,
    uploadedAt: Date
  }],
  processedAt: Date,
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { _id: false });

// Return history schema
const returnHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'in_transit', 'received', 'processed', 'completed', 'cancelled'],
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedByRole: {
    type: String,
    enum: ['user', 'admin'],
    required: true
  },
  reason: String,
  notes: String,
  timestamp: { type: Date, default: Date.now }
}, { _id: false });

// Return schema
const returnSchema = new mongoose.Schema({
  returnNumber: {
    type: String,
    unique: true,
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [returnItemSchema],
  returnType: {
    type: String,
    enum: ['return', 'exchange', 'refund_only'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'in_transit', 'received', 'processed', 'completed', 'cancelled'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  returnAddress: {
    name: String,
    address: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
    phone: String
  },
  pickupAddress: {
    name: String,
    address: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
    phone: String
  },
  returnPolicy: {
    type: String,
    enum: ['standard', 'extended', 'warranty'],
    default: 'standard'
  },
  returnWindow: {
    type: Number, // days
    default: 30
  },
  returnDeadline: Date,
  totalRefundAmount: {
    type: Number,
    default: 0
  },
  shippingRefund: {
    type: Number,
    default: 0
  },
  restockingFee: {
    type: Number,
    default: 0
  },
  returnShippingCost: {
    type: Number,
    default: 0
  },
  refundMethod: {
    type: String,
    enum: ['original_payment', 'store_credit', 'exchange'],
    default: 'original_payment'
  },
  exchangeItems: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    quantity: Number,
    price: Number
  }],
  storeCreditAmount: {
    type: Number,
    default: 0
  },
  refundTransactions: [{
    transactionId: String,
    amount: Number,
    method: String,
    processedAt: Date,
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  returnHistory: [returnHistorySchema],
  adminNotes: String,
  customerNotes: String,
  isUrgent: {
    type: Boolean,
    default: false
  },
  requiresInspection: {
    type: Boolean,
    default: false
  },
  inspectionNotes: String,
  inspectionDate: Date,
  inspectionBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: Date,
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  rejectedAt: Date,
  rejectedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  rejectionReason: String,
  receivedAt: Date,
  receivedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  processedAt: Date,
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  completedAt: Date,
  completedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  cancelledAt: Date,
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  cancellationReason: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for return age
returnSchema.virtual('returnAge').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for is within return window
returnSchema.virtual('isWithinReturnWindow').get(function() {
  return this.returnDeadline && new Date() < this.returnDeadline;
});

// Virtual for status color
returnSchema.virtual('statusColor').get(function() {
  switch (this.status) {
    case 'completed':
      return 'green';
    case 'pending':
      return 'yellow';
    case 'approved':
      return 'blue';
    case 'in_transit':
      return 'purple';
    case 'received':
      return 'indigo';
    case 'processed':
      return 'cyan';
    case 'rejected':
      return 'red';
    case 'cancelled':
      return 'gray';
    default:
      return 'gray';
  }
});

// Virtual for priority color
returnSchema.virtual('priorityColor').get(function() {
  switch (this.priority) {
    case 'urgent':
      return 'red';
    case 'high':
      return 'orange';
    case 'medium':
      return 'blue';
    case 'low':
      return 'gray';
    default:
      return 'gray';
  }
});

// Virtual for total items
returnSchema.virtual('totalItems').get(function() {
  return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Virtual for total original value
returnSchema.virtual('totalOriginalValue').get(function() {
  return this.items.reduce((total, item) => total + (item.originalPrice * item.quantity), 0);
});

// Pre-save middleware to generate return number
returnSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    
    // Get count of returns for today
    const todayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    
    const todayReturns = await this.constructor.countDocuments({
      createdAt: { $gte: todayStart, $lt: todayEnd }
    });
    
    const returnNumber = `RET${year}${month}${day}${(todayReturns + 1).toString().padStart(4, '0')}`;
    this.returnNumber = returnNumber;
    
    // Set return deadline
    if (!this.returnDeadline) {
      this.returnDeadline = new Date(Date.now() + this.returnWindow * 24 * 60 * 60 * 1000);
    }
  }
  
  this.updatedAt = new Date();
  next();
});

// Static method to get return statistics
returnSchema.statics.getReturnStats = function(userId = null) {
  const match = userId ? { user: userId } : {};
  
  return this.aggregate([
    { $match: match },
    {
      $group: {
        _id: null,
        totalReturns: { $sum: 1 },
        pendingReturns: {
          $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
        },
        approvedReturns: {
          $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] }
        },
        completedReturns: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        rejectedReturns: {
          $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] }
        },
        totalRefundAmount: { $sum: '$totalRefundAmount' },
        averageRefundAmount: { $avg: '$totalRefundAmount' }
      }
    }
  ]);
};

// Static method to get returns by status
returnSchema.statics.getReturnsByStatus = function(userId, status) {
  return this.find({ user: userId, status }).sort({ createdAt: -1 });
};

// Static method to get urgent returns
returnSchema.statics.getUrgentReturns = function() {
  return this.find({ 
    isUrgent: true, 
    status: { $in: ['pending', 'approved'] }
  }).populate('user', 'username email').sort({ createdAt: 1 });
};

// Instance method to add status history
returnSchema.methods.addStatusHistory = function(status, updatedBy, updatedByRole, reason = '', notes = '') {
  this.returnHistory.push({
    status,
    updatedBy,
    updatedByRole,
    reason,
    notes,
    timestamp: new Date()
  });
  return this.save();
};

// Instance method to approve return
returnSchema.methods.approveReturn = function(approvedBy, notes = '') {
  this.status = 'approved';
  this.approvedAt = new Date();
  this.approvedBy = approvedBy;
  this.adminNotes = notes;
  return this.addStatusHistory('approved', approvedBy, 'admin', 'Return approved', notes);
};

// Instance method to reject return
returnSchema.methods.rejectReturn = function(rejectedBy, reason, notes = '') {
  this.status = 'rejected';
  this.rejectedAt = new Date();
  this.rejectedBy = rejectedBy;
  this.rejectionReason = reason;
  this.adminNotes = notes;
  return this.addStatusHistory('rejected', rejectedBy, 'admin', reason, notes);
};

// Instance method to process refund
returnSchema.methods.processRefund = function(amount, method, processedBy) {
  this.refundTransactions.push({
    transactionId: `REF${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    amount,
    method,
    processedAt: new Date(),
    processedBy
  });
  
  this.totalRefundAmount += amount;
  return this.save();
};

// Indexes for better performance
returnSchema.index({ user: 1, createdAt: -1 });
returnSchema.index({ order: 1 });
returnSchema.index({ status: 1, createdAt: -1 });
returnSchema.index({ priority: 1, createdAt: -1 });
returnSchema.index({ isUrgent: 1, status: 1 });
returnSchema.index({ returnDeadline: 1 });
returnSchema.index({ 'items.product': 1 });

export default mongoose.model('Return', returnSchema); 