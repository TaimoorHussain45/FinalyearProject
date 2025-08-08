import mongoose from 'mongoose';

// Payment method schema
const paymentMethodSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['razorpay', 'bank_transfer', 'cash_on_delivery', 'wallet', 'stripe'],
    required: true
  },
  provider: {
    type: String,
    required: true
  },
  accountId: String,
  accountEmail: String,
  isDefault: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  metadata: mongoose.Schema.Types.Mixed
}, { _id: false });

// Transaction schema
const transactionSchema = new mongoose.Schema({
  transactionId: {
    type: String,
    required: false,
    unique: true,
    sparse: true
  },
  externalTransactionId: String,
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD',
    enum: ['USD', 'EUR', 'GBP', 'INR', 'PKR']
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded', 'partially_refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    required: true
  },
  gateway: {
    type: String,
    required: true
  },
  gatewayResponse: mongoose.Schema.Types.Mixed,
  refundAmount: {
    type: Number,
    default: 0
  },
  refundReason: String,
  refundedAt: Date,
  refundedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  failureReason: String,
  failureCode: String,
  processedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

// Payment schema
const paymentSchema = new mongoose.Schema({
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
  paymentNumber: {
    type: String,
    unique: true,
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD',
    enum: ['USD', 'EUR', 'GBP', 'INR', 'PKR']
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded', 'partially_refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['razorpay', 'stripe', 'cod', 'wallet'],
    required: true
  },
  gateway: {
    type: String,
    required: true,
    enum: ['razorpay', 'stripe', 'cod', 'wallet']
  },
  transactions: [transactionSchema],
  billingAddress: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },
  shippingAddress: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    quantity: Number,
    price: Number,
    total: Number
  }],
  subtotal: {
    type: Number,
    required: true
  },
  tax: {
    type: Number,
    default: 0
  },
  shipping: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    required: true
  },
  promoCode: String,
  notes: String,
  metadata: mongoose.Schema.Types.Mixed,
  gatewayResponse: mongoose.Schema.Types.Mixed,
  failureReason: String,
  failureCode: String,
  processedAt: Date,
  completedAt: Date,
  cancelledAt: Date,
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  cancelledReason: String,
  refundAmount: {
    type: Number,
    default: 0
  },
  refundReason: String,
  refundedAt: Date,
  refundedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  refundTransactions: [{
    transactionId: String,
    amount: Number,
    reason: String,
    processedAt: Date,
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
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

// Virtual for payment age
paymentSchema.virtual('paymentAge').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for is refundable
paymentSchema.virtual('isRefundable').get(function() {
  return this.status === 'completed' && this.refundAmount < this.total;
});

// Virtual for refundable amount
paymentSchema.virtual('refundableAmount').get(function() {
  return this.total - this.refundAmount;
});

// Virtual for payment status color
paymentSchema.virtual('statusColor').get(function() {
  switch (this.status) {
    case 'completed':
      return 'green';
    case 'pending':
      return 'yellow';
    case 'processing':
      return 'blue';
    case 'failed':
      return 'red';
    case 'cancelled':
      return 'gray';
    case 'refunded':
      return 'purple';
    default:
      return 'gray';
  }
});

// Pre-save middleware to generate payment number
paymentSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    
    // Get count of payments for today
    const todayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    
    const todayPayments = await this.constructor.countDocuments({
      createdAt: { $gte: todayStart, $lt: todayEnd }
    });
    
    const paymentNumber = `PAY${year}${month}${day}${(todayPayments + 1).toString().padStart(4, '0')}`;
    this.paymentNumber = paymentNumber;
  }
  
  this.updatedAt = new Date();
  next();
});

// Static method to get payment statistics
paymentSchema.statics.getPaymentStats = function(userId = null) {
  const match = userId ? { user: userId } : {};
  
  return this.aggregate([
    { $match: match },
    {
      $group: {
        _id: null,
        totalPayments: { $sum: 1 },
        totalAmount: { $sum: '$total' },
        completedPayments: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        completedAmount: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, '$total', 0] }
        },
        failedPayments: {
          $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] }
        },
        refundedPayments: {
          $sum: { $cond: [{ $eq: ['$status', 'refunded'] }, 1, 0] }
        },
        refundedAmount: {
          $sum: { $cond: [{ $eq: ['$status', 'refunded'] }, '$refundAmount', 0] }
        }
      }
    }
  ]);
};

// Static method to get payment analytics
paymentSchema.statics.getPaymentAnalytics = function(period = '30d', userId = null) {
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const match = {
    createdAt: { $gte: startDate }
  };
  
  if (userId) {
    match.user = userId;
  }
  
  return this.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
        },
        payments: { $sum: 1 },
        amount: { $sum: '$total' },
        completedPayments: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        completedAmount: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, '$total', 0] }
        }
      }
    },
    { $sort: { _id: 1 } }
  ]);
};

// Instance method to add transaction
paymentSchema.methods.addTransaction = function(transactionData) {
  // Generate a transaction ID if not provided
  const transactionId = transactionData.transactionId || `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
  
  this.transactions.push({
    ...transactionData,
    transactionId: transactionId
  });
  return this.save();
};

// Instance method to process refund
paymentSchema.methods.processRefund = function(amount, reason, userId) {
  if (amount > this.refundableAmount) {
    throw new Error('Refund amount exceeds refundable amount');
  }
  
  this.refundAmount += amount;
  this.refundReason = reason;
  this.refundedAt = new Date();
  this.refundedBy = userId;
  
  if (this.refundAmount >= this.total) {
    this.status = 'refunded';
  } else {
    this.status = 'partially_refunded';
  }
  
  this.refundTransactions.push({
    transactionId: `REF${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    amount,
    reason,
    processedAt: new Date(),
    processedBy: userId
  });
  
  return this.save();
};

// Indexes for better performance
paymentSchema.index({ user: 1, createdAt: -1 });
paymentSchema.index({ order: 1 });
paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ paymentMethod: 1 });
paymentSchema.index({ gateway: 1 });

export default mongoose.model('Payment', paymentSchema); 