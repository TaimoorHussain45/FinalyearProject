import mongoose from 'mongoose';

// Loyalty tier schema
const loyaltyTierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  level: {
    type: Number,
    required: true,
    min: 1
  },
  minPoints: {
    type: Number,
    required: true,
    min: 0
  },
  maxPoints: {
    type: Number,
    min: 0
  },
  benefits: [{
    type: {
      type: String,
      enum: [
        'points_multiplier',
        'discount_percentage',
        'free_shipping',
        'priority_support',
        'exclusive_access',
        'birthday_reward',
        'anniversary_reward',
        'referral_bonus',
        'early_access',
        'special_offers'
      ],
      required: true
    },
    value: {
      type: Number,
      required: true
    },
    description: String,
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  color: String,
  icon: String,
  description: String
}, { _id: false });

// Points transaction schema
const pointsTransactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: [
      'purchase',
      'referral',
      'review',
      'birthday',
      'anniversary',
      'signup',
      'social_media',
      'survey',
      'bonus',
      'redemption',
      'expiration',
      'adjustment'
    ],
    required: true
  },
  points: {
    type: Number,
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  description: String,
  metadata: mongoose.Schema.Types.Mixed,
  expiresAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

// Reward redemption schema
const rewardRedemptionSchema = new mongoose.Schema({
  reward: {
    type: {
      type: String,
      enum: [
        'discount',
        'free_product',
        'free_shipping',
        'cashback',
        'gift_card',
        'voucher',
        'points_bonus'
      ],
      required: true
    },
    value: {
      type: Number,
      required: true
    },
    description: String,
    code: String
  },
  pointsUsed: {
    type: Number,
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'used', 'expired', 'cancelled'],
    default: 'pending'
  },
  usedAt: Date,
  expiresAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

// Loyalty program schema
const loyaltyProgramSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  currentTier: {
    type: String,
    default: 'Bronze'
  },
  currentLevel: {
    type: Number,
    default: 1
  },
  totalPoints: {
    type: Number,
    default: 0
  },
  availablePoints: {
    type: Number,
    default: 0
  },
  lifetimePoints: {
    type: Number,
    default: 0
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  pointsRedeemed: {
    type: Number,
    default: 0
  },
  pointsExpired: {
    type: Number,
    default: 0
  },
  tierHistory: [{
    tier: String,
    level: Number,
    achievedAt: {
      type: Date,
      default: Date.now
    }
  }],
  transactions: [pointsTransactionSchema],
  redemptions: [rewardRedemptionSchema],
  referralCode: {
    type: String,
    unique: true,
    sparse: true
  },
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  referrals: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    pointsEarned: {
      type: Number,
      default: 0
    }
  }],
  preferences: {
    emailNotifications: {
      type: Boolean,
      default: true
    },
    pushNotifications: {
      type: Boolean,
      default: true
    },
    smsNotifications: {
      type: Boolean,
      default: false
    },
    birthdayRewards: {
      type: Boolean,
      default: true
    },
    anniversaryRewards: {
      type: Boolean,
      default: true
    }
  },
  statistics: {
    totalOrders: {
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
    lastOrderDate: Date,
    firstOrderDate: Date,
    daysSinceLastOrder: {
      type: Number,
      default: 0
    },
    favoriteCategories: [String],
    favoriteProducts: [{
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      },
      purchaseCount: {
        type: Number,
        default: 0
      }
    }]
  },
  achievements: [{
    type: {
      type: String,
      enum: [
        'first_purchase',
        'tenth_purchase',
        'hundredth_purchase',
        'first_review',
        'tenth_review',
        'referral_master',
        'loyal_customer',
        'big_spender',
        'early_adopter',
        'social_butterfly'
      ]
    },
    achievedAt: {
      type: Date,
      default: Date.now
    },
    points: {
      type: Number,
      default: 0
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  joinedAt: {
    type: Date,
    default: Date.now
  },
  lastActivityAt: {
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

// Virtual for tier benefits
loyaltyProgramSchema.virtual('tierBenefits').get(function() {
  // This would be populated from a global tier configuration
  const tierConfigs = {
    'Bronze': {
      pointsMultiplier: 1,
      discountPercentage: 0,
      freeShipping: false,
      prioritySupport: false
    },
    'Silver': {
      pointsMultiplier: 1.2,
      discountPercentage: 5,
      freeShipping: false,
      prioritySupport: false
    },
    'Gold': {
      pointsMultiplier: 1.5,
      discountPercentage: 10,
      freeShipping: true,
      prioritySupport: true
    },
    'Platinum': {
      pointsMultiplier: 2,
      discountPercentage: 15,
      freeShipping: true,
      prioritySupport: true
    }
  };
  
  return tierConfigs[this.currentTier] || tierConfigs['Bronze'];
});

// Virtual for next tier
loyaltyProgramSchema.virtual('nextTier').get(function() {
  const tierLevels = ['Bronze', 'Silver', 'Gold', 'Platinum'];
  const currentIndex = tierLevels.indexOf(this.currentTier);
  return currentIndex < tierLevels.length - 1 ? tierLevels[currentIndex + 1] : null;
});

// Virtual for points to next tier
loyaltyProgramSchema.virtual('pointsToNextTier').get(function() {
  const tierRequirements = {
    'Bronze': 0,
    'Silver': 1000,
    'Gold': 5000,
    'Platinum': 15000
  };
  
  const nextTier = this.nextTier;
  if (!nextTier) return 0;
  
  return Math.max(0, tierRequirements[nextTier] - this.totalPoints);
});

// Virtual for tier progress percentage
loyaltyProgramSchema.virtual('tierProgress').get(function() {
  const tierRequirements = {
    'Bronze': 0,
    'Silver': 1000,
    'Gold': 5000,
    'Platinum': 15000
  };
  
  const currentTierPoints = tierRequirements[this.currentTier];
  const nextTierPoints = this.nextTier ? tierRequirements[this.nextTier] : currentTierPoints;
  
  if (nextTierPoints === currentTierPoints) return 100;
  
  const progress = ((this.totalPoints - currentTierPoints) / (nextTierPoints - currentTierPoints)) * 100;
  return Math.min(Math.max(progress, 0), 100);
});

// Virtual for referral count
loyaltyProgramSchema.virtual('referralCount').get(function() {
  return this.referrals.length;
});

// Virtual for achievement count
loyaltyProgramSchema.virtual('achievementCount').get(function() {
  return this.achievements.length;
});

// Pre-save middleware
loyaltyProgramSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  this.lastActivityAt = new Date();
  next();
});

// Static method to get loyalty statistics
loyaltyProgramSchema.statics.getLoyaltyStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalMembers: { $sum: 1 },
        activeMembers: {
          $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
        },
        totalPoints: { $sum: '$totalPoints' },
        totalLifetimePoints: { $sum: '$lifetimePoints' },
        totalPointsEarned: { $sum: '$pointsEarned' },
        totalPointsRedeemed: { $sum: '$pointsRedeemed' },
        averagePointsPerMember: { $avg: '$totalPoints' },
        tierDistribution: {
          $push: '$currentTier'
        }
      }
    }
  ]);
};

// Static method to get top members
loyaltyProgramSchema.statics.getTopMembers = function(limit = 10) {
  return this.find({ isActive: true })
    .populate('user', 'username email')
    .sort({ totalPoints: -1 })
    .limit(limit);
};

// Static method to get tier distribution
loyaltyProgramSchema.statics.getTierDistribution = function() {
  return this.aggregate([
    {
      $group: {
        _id: '$currentTier',
        count: { $sum: 1 },
        totalPoints: { $sum: '$totalPoints' },
        averagePoints: { $avg: '$totalPoints' }
      }
    },
    { $sort: { count: -1 } }
  ]);
};

// Instance method to add points
loyaltyProgramSchema.methods.addPoints = function(points, type, metadata = {}) {
  const transaction = {
    type,
    points,
    metadata,
    createdAt: new Date()
  };

  // Add expiration date for certain point types
  if (type === 'purchase' || type === 'bonus') {
    transaction.expiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // 1 year
  }

  this.transactions.push(transaction);
  this.totalPoints += points;
  this.availablePoints += points;
  this.lifetimePoints += points;
  this.pointsEarned += points;

  return this.save();
};

// Instance method to redeem points
loyaltyProgramSchema.methods.redeemPoints = function(points, rewardType, rewardValue, description) {
  if (this.availablePoints < points) {
    throw new Error('Insufficient points');
  }

  const redemption = {
    reward: {
      type: rewardType,
      value: rewardValue,
      description
    },
    pointsUsed: points,
    status: 'active',
    createdAt: new Date()
  };

  this.redemptions.push(redemption);
  this.availablePoints -= points;
  this.pointsRedeemed += points;

  return this.save();
};

// Instance method to check and update tier
loyaltyProgramSchema.methods.checkTierUpgrade = function() {
  const tierRequirements = {
    'Bronze': 0,
    'Silver': 1000,
    'Gold': 5000,
    'Platinum': 15000
  };

  const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum'];
  let newTier = this.currentTier;
  let newLevel = this.currentLevel;

  for (let i = tiers.length - 1; i >= 0; i--) {
    if (this.totalPoints >= tierRequirements[tiers[i]]) {
      newTier = tiers[i];
      newLevel = i + 1;
      break;
    }
  }

  if (newTier !== this.currentTier) {
    this.tierHistory.push({
      tier: this.currentTier,
      level: this.currentLevel,
      achievedAt: new Date()
    });

    this.currentTier = newTier;
    this.currentLevel = newLevel;

    return this.save();
  }

  return Promise.resolve(this);
};

// Instance method to add achievement
loyaltyProgramSchema.methods.addAchievement = function(achievementType, points = 0) {
  const existingAchievement = this.achievements.find(a => a.type === achievementType);
  if (existingAchievement) {
    return Promise.resolve(this);
  }

  this.achievements.push({
    type: achievementType,
    achievedAt: new Date(),
    points
  });

  if (points > 0) {
    this.addPoints(points, 'achievement', { achievementType });
  }

  return this.save();
};

// Instance method to add referral
loyaltyProgramSchema.methods.addReferral = function(referredUser, points = 100) {
  const existingReferral = this.referrals.find(r => r.user.toString() === referredUser.toString());
  if (existingReferral) {
    return Promise.resolve(this);
  }

  this.referrals.push({
    user: referredUser,
    joinedAt: new Date(),
    pointsEarned: points
  });

  if (points > 0) {
    this.addPoints(points, 'referral', { referredUser });
  }

  return this.save();
};

// Instance method to generate referral code
loyaltyProgramSchema.methods.generateReferralCode = function() {
  if (this.referralCode) {
    return this.referralCode;
  }

  const code = `${this.user.toString().slice(-6)}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
  this.referralCode = code;
  return this.save().then(() => code);
};

// Instance method to expire old points
loyaltyProgramSchema.methods.expireOldPoints = function() {
  const now = new Date();
  let expiredPoints = 0;

  this.transactions = this.transactions.filter(transaction => {
    if (transaction.expiresAt && transaction.expiresAt < now && transaction.points > 0) {
      expiredPoints += transaction.points;
      transaction.points = 0;
      return true; // Keep the transaction record
    }
    return true;
  });

  if (expiredPoints > 0) {
    this.availablePoints = Math.max(0, this.availablePoints - expiredPoints);
    this.pointsExpired += expiredPoints;
    return this.save();
  }

  return Promise.resolve(this);
};

// Indexes for better performance
loyaltyProgramSchema.index({ currentTier: 1 });
loyaltyProgramSchema.index({ totalPoints: -1 });
loyaltyProgramSchema.index({ isActive: 1, lastActivityAt: -1 });
loyaltyProgramSchema.index({ referredBy: 1 });
loyaltyProgramSchema.index({ 'transactions.createdAt': -1 });
loyaltyProgramSchema.index({ 'redemptions.createdAt': -1 });

export default mongoose.model('LoyaltyProgram', loyaltyProgramSchema); 