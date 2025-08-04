import mongoose from 'mongoose';

// Campaign target schema
const campaignTargetSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['all_users', 'new_users', 'existing_users', 'vip_users', 'inactive_users', 'custom_segment'],
    required: true
  },
  criteria: {
    ageRange: {
      min: Number,
      max: Number
    },
    location: [String],
    purchaseHistory: {
      minAmount: Number,
      maxAmount: Number,
      categories: [String]
    },
    lastPurchaseDays: Number,
    userTags: [String],
    customFilters: mongoose.Schema.Types.Mixed
  },
  excludedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, { _id: false });

// Campaign content schema
const campaignContentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  subtitle: String,
  description: String,
  imageUrl: String,
  videoUrl: String,
  ctaText: {
    type: String,
    default: 'Shop Now'
  },
  ctaUrl: String,
  emailSubject: String,
  emailBody: String,
  smsMessage: String,
  pushTitle: String,
  pushBody: String,
  bannerHtml: String,
  popupHtml: String
}, { _id: false });

// Campaign schedule schema
const campaignScheduleSchema = new mongoose.Schema({
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  timezone: {
    type: String,
    default: 'UTC'
  },
  sendTime: {
    hour: {
      type: Number,
      min: 0,
      max: 23,
      default: 9
    },
    minute: {
      type: Number,
      min: 0,
      max: 59,
      default: 0
    }
  },
  frequency: {
    type: String,
    enum: ['once', 'daily', 'weekly', 'monthly'],
    default: 'once'
  },
  daysOfWeek: [{
    type: Number,
    min: 0,
    max: 6 // 0 = Sunday, 6 = Saturday
  }],
  dayOfMonth: {
    type: Number,
    min: 1,
    max: 31
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { _id: false });

// Campaign metrics schema
const campaignMetricsSchema = new mongoose.Schema({
  sent: {
    type: Number,
    default: 0
  },
  delivered: {
    type: Number,
    default: 0
  },
  opened: {
    type: Number,
    default: 0
  },
  clicked: {
    type: Number,
    default: 0
  },
  converted: {
    type: Number,
    default: 0
  },
  revenue: {
    type: Number,
    default: 0
  },
  unsubscribed: {
    type: Number,
    default: 0
  },
  bounced: {
    type: Number,
    default: 0
  },
  lastSentAt: Date,
  lastOpenedAt: Date,
  lastClickedAt: Date
}, { _id: false });

// Campaign schema
const campaignSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: [
      'email_campaign',
      'sms_campaign',
      'push_notification',
      'banner_ad',
      'popup_ad',
      'social_media',
      'influencer_marketing',
      'loyalty_program',
      'referral_program',
      'seasonal_promotion',
      'flash_sale',
      'product_launch',
      'abandoned_cart',
      'welcome_series',
      're_engagement'
    ],
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'active', 'paused', 'completed', 'cancelled'],
    default: 'draft'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  target: campaignTargetSchema,
  content: campaignContentSchema,
  schedule: campaignScheduleSchema,
  metrics: campaignMetricsSchema,
  budget: {
    amount: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    spent: {
      type: Number,
      default: 0
    }
  },
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    discount: {
      type: Number,
      min: 0,
      max: 100
    },
    featured: {
      type: Boolean,
      default: false
    }
  }],
  promoCode: {
    code: String,
    discount: {
      type: Number,
      min: 0,
      max: 100
    },
    maxUses: Number,
    usedCount: {
      type: Number,
      default: 0
    },
    minOrderAmount: Number,
    maxDiscountAmount: Number
  },
  segments: [{
    name: String,
    criteria: mongoose.Schema.Types.Mixed,
    userCount: Number
  }],
  tags: [String],
  notes: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: Date,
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

// Virtual for campaign duration
campaignSchema.virtual('duration').get(function() {
  if (this.schedule.startDate && this.schedule.endDate) {
    return Math.ceil((this.schedule.endDate - this.schedule.startDate) / (1000 * 60 * 60 * 24));
  }
  return 0;
});

// Virtual for campaign progress
campaignSchema.virtual('progress').get(function() {
  if (this.schedule.startDate && this.schedule.endDate) {
    const now = new Date();
    const total = this.schedule.endDate - this.schedule.startDate;
    const elapsed = now - this.schedule.startDate;
    return Math.min(Math.max((elapsed / total) * 100, 0), 100);
  }
  return 0;
});

// Virtual for is active
campaignSchema.virtual('isActive').get(function() {
  const now = new Date();
  return this.status === 'active' && 
         this.schedule.startDate <= now && 
         this.schedule.endDate >= now;
});

// Virtual for open rate
campaignSchema.virtual('openRate').get(function() {
  return this.metrics.sent > 0 ? (this.metrics.opened / this.metrics.sent) * 100 : 0;
});

// Virtual for click rate
campaignSchema.virtual('clickRate').get(function() {
  return this.metrics.sent > 0 ? (this.metrics.clicked / this.metrics.sent) * 100 : 0;
});

// Virtual for conversion rate
campaignSchema.virtual('conversionRate').get(function() {
  return this.metrics.clicked > 0 ? (this.metrics.converted / this.metrics.clicked) * 100 : 0;
});

// Virtual for ROI
campaignSchema.virtual('roi').get(function() {
  return this.budget.spent > 0 ? ((this.metrics.revenue - this.budget.spent) / this.budget.spent) * 100 : 0;
});

// Pre-save middleware
campaignSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Static method to get campaign statistics
campaignSchema.statics.getCampaignStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalCampaigns: { $sum: 1 },
        activeCampaigns: {
          $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
        },
        draftCampaigns: {
          $sum: { $cond: [{ $eq: ['$status', 'draft'] }, 1, 0] }
        },
        scheduledCampaigns: {
          $sum: { $cond: [{ $eq: ['$status', 'scheduled'] }, 1, 0] }
        },
        totalSent: { $sum: '$metrics.sent' },
        totalOpened: { $sum: '$metrics.opened' },
        totalClicked: { $sum: '$metrics.clicked' },
        totalConverted: { $sum: '$metrics.converted' },
        totalRevenue: { $sum: '$metrics.revenue' },
        totalSpent: { $sum: '$budget.spent' }
      }
    }
  ]);
};

// Static method to get campaigns by type
campaignSchema.statics.getCampaignsByType = function(type) {
  return this.find({ type }).sort({ createdAt: -1 });
};

// Static method to get active campaigns
campaignSchema.statics.getActiveCampaigns = function() {
  const now = new Date();
  return this.find({
    status: 'active',
    'schedule.startDate': { $lte: now },
    'schedule.endDate': { $gte: now }
  }).populate('products.product');
};

// Static method to get campaigns by target user
campaignSchema.statics.getCampaignsForUser = function(userId, userData) {
  const now = new Date();
  return this.find({
    status: 'active',
    'schedule.startDate': { $lte: now },
    'schedule.endDate': { $gte: now }
  }).populate('products.product');
};

// Instance method to update metrics
campaignSchema.methods.updateMetrics = function(metricType, value = 1) {
  switch (metricType) {
    case 'sent':
      this.metrics.sent += value;
      this.metrics.lastSentAt = new Date();
      break;
    case 'delivered':
      this.metrics.delivered += value;
      break;
    case 'opened':
      this.metrics.opened += value;
      this.metrics.lastOpenedAt = new Date();
      break;
    case 'clicked':
      this.metrics.clicked += value;
      this.metrics.lastClickedAt = new Date();
      break;
    case 'converted':
      this.metrics.converted += value;
      break;
    case 'revenue':
      this.metrics.revenue += value;
      break;
    case 'unsubscribed':
      this.metrics.unsubscribed += value;
      break;
    case 'bounced':
      this.metrics.bounced += value;
      break;
  }
  return this.save();
};

// Instance method to activate campaign
campaignSchema.methods.activate = function() {
  this.status = 'active';
  return this.save();
};

// Instance method to pause campaign
campaignSchema.methods.pause = function() {
  this.status = 'paused';
  return this.save();
};

// Instance method to complete campaign
campaignSchema.methods.complete = function() {
  this.status = 'completed';
  return this.save();
};

// Instance method to cancel campaign
campaignSchema.methods.cancel = function() {
  this.status = 'cancelled';
  return this.save();
};

// Indexes for better performance
campaignSchema.index({ status: 1, 'schedule.startDate': 1, 'schedule.endDate': 1 });
campaignSchema.index({ type: 1, status: 1 });
campaignSchema.index({ createdBy: 1, createdAt: -1 });
campaignSchema.index({ priority: 1, status: 1 });
campaignSchema.index({ tags: 1 });
campaignSchema.index({ 'products.product': 1 });

export default mongoose.model('Campaign', campaignSchema); 