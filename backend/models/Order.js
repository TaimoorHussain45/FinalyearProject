import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  selectedColor: String,
  selectedSize: String,
  // Add item-specific tracking
  itemStatus: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'returned', 'refunded'],
    default: 'pending'
  }
});

const addressSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  address: String,
  city: String,
  state: String,
  postalCode: String,
  country: String,
});

const orderHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded', 'returned'],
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
});

const trackingInfoSchema = new mongoose.Schema({
  carrier: String,
  trackingNumber: String,
  trackingUrl: String,
  estimatedDelivery: Date,
  shippedAt: Date,
  deliveredAt: Date,
  lastUpdate: Date,
  status: {
    type: String,
    enum: ['pending', 'in_transit', 'out_for_delivery', 'delivered', 'failed'],
    default: 'pending'
  }
});

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  total: { type: Number, required: true },
  subtotal: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  deliveryFee: { type: Number, default: 0 },
  promoCode: String,
  
  // Legacy address field for backward compatibility
  address: {
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
  },
  
  // New detailed address fields
  shippingAddress: addressSchema,
  billingAddress: addressSchema,
  
  paymentInfo: {
    method: String,
    status: String,
    transactionId: String,
    paidAt: Date,
    refundedAt: Date,
    refundAmount: Number
  },
  
  status: {
    type: String,
    enum: ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded', 'returned'],
    default: 'pending',
  },
  
  // Order management fields
  cancellationReason: {
    type: String,
    enum: ['customer_request', 'out_of_stock', 'payment_failed', 'fraudulent', 'other'],
    default: null
  },
  cancellationNotes: String,
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  cancelledAt: Date,
  
  // Modification tracking
  modifications: [{
    field: String,
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed,
    modifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    modifiedAt: { type: Date, default: Date.now },
    reason: String
  }],
  
  // Order history
  statusHistory: [orderHistorySchema],
  
  // Tracking information
  tracking: trackingInfoSchema,
  
  // Shipping information
  shippingMethod: {
    type: String,
    enum: ['standard', 'express', 'overnight'],
    default: 'standard'
  },
  estimatedDeliveryDate: Date,
  actualDeliveryDate: Date,
  
  // Notifications
  notifications: [{
    type: {
      type: String,
      enum: ['status_update', 'shipping_update', 'delivery_update', 'cancellation', 'refund'],
      required: true
    },
    message: String,
    sentAt: { type: Date, default: Date.now },
    sentVia: {
      type: String,
      enum: ['email', 'sms', 'push'],
      default: 'email'
    },
    read: { type: Boolean, default: false }
  }],
  
  // Customer notes
  customerNotes: String,
  adminNotes: String,
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  
  // Flags
  isUrgent: { type: Boolean, default: false },
  requiresSignature: { type: Boolean, default: false },
  isGift: { type: Boolean, default: false },
  giftMessage: String
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for order total with tax
orderSchema.virtual('totalWithTax').get(function() {
  const taxRate = 0.08; // 8% tax rate - should be configurable
  return this.total + (this.total * taxRate);
});

// Virtual for order age
orderSchema.virtual('orderAge').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for isCancellable
orderSchema.virtual('isCancellable').get(function() {
  return ['pending', 'paid', 'processing'].includes(this.status);
});

// Virtual for isModifiable
orderSchema.virtual('isModifiable').get(function() {
  return ['pending', 'paid'].includes(this.status);
});

// Pre-save middleware to generate order number
orderSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    
    // Get count of orders for today
    const todayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    
    const todayOrders = await this.constructor.countDocuments({
      createdAt: { $gte: todayStart, $lt: todayEnd }
    });
    
    const orderNumber = `ORD${year}${month}${day}${(todayOrders + 1).toString().padStart(4, '0')}`;
    this.orderNumber = orderNumber;
  }
  
  // Update status history when status changes
  if (this.isModified('status')) {
    this.statusHistory.push({
      status: this.status,
      updatedBy: this.user, // This will be updated in controller
      updatedByRole: 'user', // This will be updated in controller
      timestamp: new Date()
    });
  }
  
  next();
});

// Indexes for better performance
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ 'paymentInfo.transactionId': 1 });
orderSchema.index({ 'tracking.trackingNumber': 1 });

export default mongoose.model('Order', orderSchema); 