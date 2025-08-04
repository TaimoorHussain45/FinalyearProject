import mongoose from 'mongoose';

// Notification schema
const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: [
      'order_status',
      'payment_status',
      'refund_status',
      'return_status',
      'inventory_alert',
      'promo_code',
      'system_announcement',
      'delivery_update',
      'review_reminder',
      'wishlist_item',
      'price_drop',
      'back_in_stock',
      'security_alert',
      'account_update'
    ],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  data: {
    // Flexible data storage for different notification types
    orderId: mongoose.Schema.Types.ObjectId,
    paymentId: mongoose.Schema.Types.ObjectId,
    productId: mongoose.Schema.Types.ObjectId,
    returnId: mongoose.Schema.Types.ObjectId,
    refundId: mongoose.Schema.Types.ObjectId,
    promoCode: String,
    amount: Number,
    status: String,
    url: String,
    metadata: mongoose.Schema.Types.Mixed
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['unread', 'read', 'archived'],
    default: 'unread'
  },
  readAt: Date,
  archivedAt: Date,
  expiresAt: Date,
  isEmailSent: {
    type: Boolean,
    default: false
  },
  isPushSent: {
    type: Boolean,
    default: false
  },
  isSmsSent: {
    type: Boolean,
    default: false
  },
  emailSentAt: Date,
  pushSentAt: Date,
  smsSentAt: Date,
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

// Virtual for notification age
notificationSchema.virtual('age').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for is expired
notificationSchema.virtual('isExpired').get(function() {
  return this.expiresAt && new Date() > this.expiresAt;
});

// Virtual for priority color
notificationSchema.virtual('priorityColor').get(function() {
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

// Virtual for type icon
notificationSchema.virtual('typeIcon').get(function() {
  switch (this.type) {
    case 'order_status':
      return '📦';
    case 'payment_status':
      return '💳';
    case 'refund_status':
      return '💰';
    case 'return_status':
      return '🔄';
    case 'inventory_alert':
      return '⚠️';
    case 'promo_code':
      return '🎫';
    case 'system_announcement':
      return '📢';
    case 'delivery_update':
      return '🚚';
    case 'review_reminder':
      return '⭐';
    case 'wishlist_item':
      return '❤️';
    case 'price_drop':
      return '📉';
    case 'back_in_stock':
      return '✅';
    case 'security_alert':
      return '🔒';
    case 'account_update':
      return '👤';
    default:
      return '📌';
  }
});

// Pre-save middleware
notificationSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  
  // Set default expiration for certain notification types
  if (!this.expiresAt) {
    switch (this.type) {
      case 'promo_code':
        this.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
        break;
      case 'price_drop':
        this.expiresAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000); // 3 days
        break;
      case 'back_in_stock':
        this.expiresAt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000); // 2 days
        break;
      default:
        this.expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
    }
  }
  
  next();
});

// Static method to get notification statistics
notificationSchema.statics.getNotificationStats = function(userId = null) {
  const match = userId ? { user: userId } : {};
  
  return this.aggregate([
    { $match: match },
    {
      $group: {
        _id: null,
        totalNotifications: { $sum: 1 },
        unreadNotifications: {
          $sum: { $cond: [{ $eq: ['$status', 'unread'] }, 1, 0] }
        },
        readNotifications: {
          $sum: { $cond: [{ $eq: ['$status', 'read'] }, 1, 0] }
        },
        archivedNotifications: {
          $sum: { $cond: [{ $eq: ['$status', 'archived'] }, 1, 0] }
        },
        urgentNotifications: {
          $sum: { $cond: [{ $eq: ['$priority', 'urgent'] }, 1, 0] }
        }
      }
    }
  ]);
};

// Static method to get notifications by type
notificationSchema.statics.getNotificationsByType = function(userId, type) {
  return this.find({ user: userId, type }).sort({ createdAt: -1 });
};

// Static method to mark notifications as read
notificationSchema.statics.markAsRead = function(userId, notificationIds) {
  return this.updateMany(
    { 
      user: userId, 
      _id: { $in: notificationIds },
      status: 'unread'
    },
    { 
      status: 'read',
      readAt: new Date()
    }
  );
};

// Static method to archive notifications
notificationSchema.statics.archiveNotifications = function(userId, notificationIds) {
  return this.updateMany(
    { 
      user: userId, 
      _id: { $in: notificationIds }
    },
    { 
      status: 'archived',
      archivedAt: new Date()
    }
  );
};

// Static method to delete expired notifications
notificationSchema.statics.deleteExpired = function() {
  return this.deleteMany({
    expiresAt: { $lt: new Date() }
  });
};

// Static method to create notification
notificationSchema.statics.createNotification = function(notificationData) {
  const notification = new this(notificationData);
  return notification.save();
};

// Static method to create bulk notifications
notificationSchema.statics.createBulkNotifications = function(notificationsData) {
  return this.insertMany(notificationsData);
};

// Instance method to mark as read
notificationSchema.methods.markAsRead = function() {
  this.status = 'read';
  this.readAt = new Date();
  return this.save();
};

// Instance method to archive
notificationSchema.methods.archive = function() {
  this.status = 'archived';
  this.archivedAt = new Date();
  return this.save();
};

// Indexes for better performance
notificationSchema.index({ user: 1, status: 1, createdAt: -1 });
notificationSchema.index({ user: 1, type: 1, createdAt: -1 });
notificationSchema.index({ status: 1, createdAt: -1 });
notificationSchema.index({ priority: 1, createdAt: -1 });
notificationSchema.index({ expiresAt: 1 });
notificationSchema.index({ isEmailSent: 1, createdAt: -1 });
notificationSchema.index({ isPushSent: 1, createdAt: -1 });

export default mongoose.model('Notification', notificationSchema); 