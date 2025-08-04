import mongoose from 'mongoose';

// User activity schema
const userActivitySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: [
      'page_view',
      'product_view',
      'add_to_cart',
      'remove_from_cart',
      'add_to_wishlist',
      'remove_from_wishlist',
      'search',
      'filter',
      'sort',
      'review_view',
      'review_submit',
      'checkout_start',
      'checkout_complete',
      'payment_method_select',
      'shipping_method_select',
      'coupon_apply',
      'coupon_remove',
      'return_request',
      'refund_request',
      'contact_support',
      'live_chat',
      'email_subscribe',
      'push_notification_opt_in',
      'social_share',
      'product_compare',
      'size_guide_view',
      'delivery_tracking',
      'order_history_view',
      'profile_update',
      'address_add',
      'payment_method_add'
    ],
    required: true
  },
  page: String,
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  category: String,
  searchQuery: String,
  filters: mongoose.Schema.Types.Mixed,
  sortBy: String,
  metadata: mongoose.Schema.Types.Mixed,
  sessionId: String,
  userAgent: String,
  ipAddress: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

// Shopping session schema
const shoppingSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true
  },
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: Date,
  duration: Number, // in seconds
  pages: [{
    url: String,
    title: String,
    timeSpent: Number,
    timestamp: Date
  }],
  products: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    views: {
      type: Number,
      default: 0
    },
    timeSpent: {
      type: Number,
      default: 0
    },
    addedToCart: {
      type: Boolean,
      default: false
    },
    addedToWishlist: {
      type: Boolean,
      default: false
    }
  }],
  searches: [{
    query: String,
    results: Number,
    timestamp: Date
  }],
  cart: {
    items: [{
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      },
      quantity: Number,
      addedAt: Date,
      removedAt: Date
    }],
    totalValue: Number,
    itemCount: Number
  },
  checkout: {
    started: {
      type: Boolean,
      default: false
    },
    completed: {
      type: Boolean,
      default: false
    },
    abandoned: {
      type: Boolean,
      default: false
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order'
    },
    paymentMethod: String,
    shippingMethod: String,
    couponUsed: String,
    totalValue: Number,
    discountAmount: Number
  },
  device: {
    type: String,
    enum: ['desktop', 'mobile', 'tablet'],
    default: 'desktop'
  },
  browser: String,
  os: String,
  screenResolution: String,
  referrer: String,
  utmSource: String,
  utmMedium: String,
  utmCampaign: String
}, { _id: false });

// User preferences schema
const userPreferencesSchema = new mongoose.Schema({
  categories: [{
    category: String,
    interestLevel: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },
    lastViewed: Date,
    viewCount: {
      type: Number,
      default: 0
    }
  }],
  brands: [{
    brand: String,
    preference: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },
    purchaseCount: {
      type: Number,
      default: 0
    },
    lastPurchased: Date
  }],
  sizes: [{
    category: String,
    size: String,
    frequency: {
      type: Number,
      default: 0
    }
  }],
  colors: [{
    color: String,
    preference: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },
    purchaseCount: {
      type: Number,
      default: 0
    }
  }],
  priceRange: {
    min: Number,
    max: Number,
    preferred: Number
  },
  shippingPreferences: {
    preferredMethod: String,
    preferredSpeed: String,
    freeShippingThreshold: Number
  },
  paymentPreferences: {
    preferredMethod: String,
    savedMethods: [String]
  },
  communicationPreferences: {
    email: {
      type: Boolean,
      default: true
    },
    sms: {
      type: Boolean,
      default: false
    },
    push: {
      type: Boolean,
      default: true
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'never'],
      default: 'weekly'
    }
  },
  accessibility: {
    fontSize: {
      type: String,
      enum: ['small', 'medium', 'large'],
      default: 'medium'
    },
    highContrast: {
      type: Boolean,
      default: false
    },
    screenReader: {
      type: Boolean,
      default: false
    }
  }
}, { _id: false });

// Shopping experience schema
const shoppingExperienceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  activities: [userActivitySchema],
  sessions: [shoppingSessionSchema],
  preferences: userPreferencesSchema,
  statistics: {
    totalSessions: {
      type: Number,
      default: 0
    },
    totalPageViews: {
      type: Number,
      default: 0
    },
    totalProductViews: {
      type: Number,
      default: 0
    },
    totalSearches: {
      type: Number,
      default: 0
    },
    totalAddToCart: {
      type: Number,
      default: 0
    },
    totalPurchases: {
      type: Number,
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0
    },
    averageOrderValue: {
      type: Number,
      default: 0
    },
    cartAbandonmentRate: {
      type: Number,
      default: 0
    },
    conversionRate: {
      type: Number,
      default: 0
    },
    averageSessionDuration: {
      type: Number,
      default: 0
    },
    lastActivity: {
      type: Date,
      default: Date.now
    },
    firstActivity: {
      type: Date,
      default: Date.now
    }
  },
  behavior: {
    favoriteCategories: [{
      category: String,
      viewCount: Number,
      purchaseCount: Number,
      lastViewed: Date
    }],
    favoriteProducts: [{
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      },
      viewCount: Number,
      purchaseCount: Number,
      lastViewed: Date,
      lastPurchased: Date
    }],
    browsingPatterns: [{
      timeOfDay: Number, // 0-23 hour
      dayOfWeek: Number, // 0-6 day
      frequency: Number
    }],
    searchPatterns: [{
      query: String,
      frequency: Number,
      lastSearched: Date,
      resultsClicked: Number
    }],
    cartBehavior: {
      averageItems: Number,
      averageValue: Number,
      commonCombinations: [{
        products: [{
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product'
        }],
        frequency: Number
      }]
    }
  },
  satisfaction: {
    overallRating: {
      type: Number,
      min: 1,
      max: 5,
      default: 0
    },
    easeOfUse: {
      type: Number,
      min: 1,
      max: 5,
      default: 0
    },
    productQuality: {
      type: Number,
      min: 1,
      max: 5,
      default: 0
    },
    customerService: {
      type: Number,
      min: 1,
      max: 5,
      default: 0
    },
    shippingSpeed: {
      type: Number,
      min: 1,
      max: 5,
      default: 0
    },
    valueForMoney: {
      type: Number,
      min: 1,
      max: 5,
      default: 0
    },
    feedback: [{
      type: String,
      enum: ['positive', 'negative', 'neutral'],
      message: String,
      timestamp: {
        type: Date,
        default: Date.now
      }
    }]
  },
  recommendations: {
    personalizedProducts: [{
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      },
      score: Number,
      reason: String,
      lastUpdated: Date
    }],
    categorySuggestions: [{
      category: String,
      score: Number,
      reason: String
    }],
    priceSuggestions: {
      minPrice: Number,
      maxPrice: Number,
      preferredPrice: Number
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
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

// Virtual for user engagement score
shoppingExperienceSchema.virtual('engagementScore').get(function() {
  const factors = {
    sessions: this.statistics.totalSessions * 10,
    pageViews: this.statistics.totalPageViews * 2,
    productViews: this.statistics.totalProductViews * 5,
    purchases: this.statistics.totalPurchases * 50,
    timeSpent: this.statistics.averageSessionDuration * 0.1
  };
  
  return Object.values(factors).reduce((sum, factor) => sum + factor, 0);
});

// Virtual for user lifetime value
shoppingExperienceSchema.virtual('lifetimeValue').get(function() {
  return this.statistics.totalSpent;
});

// Virtual for user activity level
shoppingExperienceSchema.virtual('activityLevel').get(function() {
  const daysSinceLastActivity = Math.floor((Date.now() - this.statistics.lastActivity) / (1000 * 60 * 60 * 24));
  
  if (daysSinceLastActivity <= 7) return 'high';
  if (daysSinceLastActivity <= 30) return 'medium';
  if (daysSinceLastActivity <= 90) return 'low';
  return 'inactive';
});

// Virtual for user segment
shoppingExperienceSchema.virtual('userSegment').get(function() {
  const ltv = this.lifetimeValue;
  const engagement = this.engagementScore;
  
  if (ltv > 1000 && engagement > 500) return 'vip';
  if (ltv > 500 && engagement > 200) return 'premium';
  if (ltv > 100 && engagement > 100) return 'regular';
  if (ltv > 0) return 'occasional';
  return 'new';
});

// Pre-save middleware
shoppingExperienceSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Static method to get user experience statistics
shoppingExperienceSchema.statics.getExperienceStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalUsers: { $sum: 1 },
        activeUsers: {
          $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
        },
        averageEngagementScore: { $avg: '$engagementScore' },
        averageLifetimeValue: { $avg: '$lifetimeValue' },
        totalRevenue: { $sum: '$statistics.totalSpent' },
        averageSessionDuration: { $avg: '$statistics.averageSessionDuration' },
        averageConversionRate: { $avg: '$statistics.conversionRate' }
      }
    }
  ]);
};

// Static method to get top users by engagement
shoppingExperienceSchema.statics.getTopUsersByEngagement = function(limit = 10) {
  return this.find({ isActive: true })
    .populate('user', 'username email')
    .sort({ 'statistics.totalSpent': -1 })
    .limit(limit);
};

// Static method to get user segments
shoppingExperienceSchema.statics.getUserSegments = function() {
  return this.aggregate([
    {
      $addFields: {
        segment: {
          $switch: {
            branches: [
              { case: { $and: [{ $gt: ['$statistics.totalSpent', 1000] }, { $gt: ['$engagementScore', 500] }] }, then: 'vip' },
              { case: { $and: [{ $gt: ['$statistics.totalSpent', 500] }, { $gt: ['$engagementScore', 200] }] }, then: 'premium' },
              { case: { $and: [{ $gt: ['$statistics.totalSpent', 100] }, { $gt: ['$engagementScore', 100] }] }, then: 'regular' },
              { case: { $gt: ['$statistics.totalSpent', 0] }, then: 'occasional' }
            ],
            default: 'new'
          }
        }
      }
    },
    {
      $group: {
        _id: '$segment',
        count: { $sum: 1 },
        averageSpent: { $avg: '$statistics.totalSpent' },
        averageEngagement: { $avg: '$engagementScore' }
      }
    },
    { $sort: { count: -1 } }
  ]);
};

// Instance method to add activity
shoppingExperienceSchema.methods.addActivity = function(activityData) {
  this.activities.push({
    ...activityData,
    timestamp: new Date()
  });
  
  this.statistics.lastActivity = new Date();
  
  // Update specific statistics based on activity type
  switch (activityData.type) {
    case 'page_view':
      this.statistics.totalPageViews++;
      break;
    case 'product_view':
      this.statistics.totalProductViews++;
      break;
    case 'search':
      this.statistics.totalSearches++;
      break;
    case 'add_to_cart':
      this.statistics.totalAddToCart++;
      break;
    case 'checkout_complete':
      this.statistics.totalPurchases++;
      break;
  }
  
  return this.save();
};

// Instance method to start session
shoppingExperienceSchema.methods.startSession = function(sessionData) {
  const session = {
    ...sessionData,
    startTime: new Date()
  };
  
  this.sessions.push(session);
  this.statistics.totalSessions++;
  
  return this.save();
};

// Instance method to end session
shoppingExperienceSchema.methods.endSession = function(sessionId, endData) {
  const session = this.sessions.find(s => s.sessionId === sessionId);
  if (session) {
    session.endTime = new Date();
    session.duration = (session.endTime - session.startTime) / 1000; // in seconds
    Object.assign(session, endData);
    
    // Update average session duration
    const totalDuration = this.sessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    this.statistics.averageSessionDuration = totalDuration / this.sessions.length;
  }
  
  return this.save();
};

// Instance method to update preferences
shoppingExperienceSchema.methods.updatePreferences = function(preferenceData) {
  Object.assign(this.preferences, preferenceData);
  return this.save();
};

// Instance method to add satisfaction feedback
shoppingExperienceSchema.methods.addSatisfactionFeedback = function(feedback) {
  this.satisfaction.feedback.push({
    ...feedback,
    timestamp: new Date()
  });
  
  // Update overall rating if provided
  if (feedback.rating) {
    const ratings = this.satisfaction.feedback
      .filter(f => f.rating)
      .map(f => f.rating);
    
    this.satisfaction.overallRating = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
  }
  
  return this.save();
};

// Instance method to generate recommendations
shoppingExperienceSchema.methods.generateRecommendations = function() {
  // This would integrate with a recommendation engine
  // For now, we'll create basic recommendations based on user behavior
  
  const recommendations = {
    personalizedProducts: [],
    categorySuggestions: [],
    priceSuggestions: {
      minPrice: this.preferences.priceRange?.min || 0,
      maxPrice: this.preferences.priceRange?.max || 1000,
      preferredPrice: this.preferences.priceRange?.preferred || 100
    }
  };
  
  this.recommendations = recommendations;
  return this.save();
};

// Indexes for better performance
shoppingExperienceSchema.index({ user: 1 });
shoppingExperienceSchema.index({ 'statistics.lastActivity': -1 });
shoppingExperienceSchema.index({ 'statistics.totalSpent': -1 });
shoppingExperienceSchema.index({ isActive: 1 });
shoppingExperienceSchema.index({ 'activities.timestamp': -1 });
shoppingExperienceSchema.index({ 'sessions.startTime': -1 });
shoppingExperienceSchema.index({ 'preferences.categories.category': 1 });
shoppingExperienceSchema.index({ 'behavior.favoriteCategories.category': 1 });

export default mongoose.model('ShoppingExperience', shoppingExperienceSchema); 