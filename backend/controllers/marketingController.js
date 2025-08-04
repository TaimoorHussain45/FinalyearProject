import Campaign from '../models/Campaign.js';
import LoyaltyProgram from '../models/LoyaltyProgram.js';
import ShoppingExperience from '../models/ShoppingExperience.js';
import User from '../models/User.js';
import Product from '../models/product.js';
import Order from '../models/Order.js';
import { createNotification } from './notificationController.js';

// Campaign Management

// Create campaign
export const createCampaign = async (req, res) => {
  try {
    const {
      name,
      type,
      target,
      content,
      schedule,
      budget,
      products,
      promoCode,
      segments,
      tags,
      notes
    } = req.body;

    const createdBy = req.user.id;

    const campaign = new Campaign({
      name,
      type,
      target,
      content,
      schedule,
      budget,
      products,
      promoCode,
      segments,
      tags,
      notes,
      createdBy
    });

    await campaign.save();

    res.json({
      success: true,
      campaign,
      message: 'Campaign created successfully'
    });
  } catch (error) {
    console.error('Create campaign error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all campaigns
export const getAllCampaigns = async (req, res) => {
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
      query['schedule.startDate'] = {};
      if (startDate) query['schedule.startDate'].$gte = new Date(startDate);
      if (endDate) query['schedule.startDate'].$lte = new Date(endDate);
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { 'content.title': { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;

    const campaigns = await Campaign.find(query)
      .populate('createdBy', 'username email')
      .populate('approvedBy', 'username email')
      .populate('products.product', 'title images price')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Campaign.countDocuments(query);

    res.json({
      success: true,
      campaigns,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalCampaigns: total
      }
    });
  } catch (error) {
    console.error('Get all campaigns error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get campaign by ID
export const getCampaignById = async (req, res) => {
  try {
    const { campaignId } = req.params;

    const campaign = await Campaign.findById(campaignId)
      .populate('createdBy', 'username email')
      .populate('approvedBy', 'username email')
      .populate('products.product', 'title images price')
      .populate('target.excludedUsers', 'username email');

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    res.json({ success: true, campaign });
  } catch (error) {
    console.error('Get campaign by ID error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update campaign
export const updateCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;
    const updateData = req.body;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    Object.assign(campaign, updateData);
    await campaign.save();

    res.json({
      success: true,
      campaign,
      message: 'Campaign updated successfully'
    });
  } catch (error) {
    console.error('Update campaign error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete campaign
export const deleteCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    await Campaign.findByIdAndDelete(campaignId);

    res.json({
      success: true,
      message: 'Campaign deleted successfully'
    });
  } catch (error) {
    console.error('Delete campaign error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Activate campaign
export const activateCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;
    const { approvedBy } = req.body;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    campaign.status = 'active';
    campaign.approvedBy = approvedBy;
    campaign.approvedAt = new Date();

    await campaign.save();

    res.json({
      success: true,
      campaign,
      message: 'Campaign activated successfully'
    });
  } catch (error) {
    console.error('Activate campaign error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get campaign statistics
export const getCampaignStats = async (req, res) => {
  try {
    const stats = await Campaign.getCampaignStats();

    res.json({
      success: true,
      stats: stats[0] || {}
    });
  } catch (error) {
    console.error('Get campaign stats error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Execute campaign
export const executeCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    if (campaign.status !== 'active') {
      return res.status(400).json({ success: false, message: 'Campaign is not active' });
    }

    // Get target users based on campaign criteria
    const targetUsers = await getTargetUsers(campaign.target);

    // Execute campaign based on type
    switch (campaign.type) {
      case 'email_campaign':
        await executeEmailCampaign(campaign, targetUsers);
        break;
      case 'push_notification':
        await executePushCampaign(campaign, targetUsers);
        break;
      case 'banner_ad':
        await executeBannerCampaign(campaign, targetUsers);
        break;
      case 'popup_ad':
        await executePopupCampaign(campaign, targetUsers);
        break;
      default:
        return res.status(400).json({ success: false, message: 'Unsupported campaign type' });
    }

    // Update campaign metrics
    await campaign.updateMetrics('sent', targetUsers.length);

    res.json({
      success: true,
      message: `Campaign executed successfully. Sent to ${targetUsers.length} users.`
    });
  } catch (error) {
    console.error('Execute campaign error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Loyalty Program Management

// Create loyalty program for user
export const createLoyaltyProgram = async (req, res) => {
  try {
    const { userId } = req.params;

    const existingProgram = await LoyaltyProgram.findOne({ user: userId });
    if (existingProgram) {
      return res.status(400).json({ success: false, message: 'Loyalty program already exists for this user' });
    }

    const loyaltyProgram = new LoyaltyProgram({
      user: userId
    });

    await loyaltyProgram.save();

    res.json({
      success: true,
      loyaltyProgram,
      message: 'Loyalty program created successfully'
    });
  } catch (error) {
    console.error('Create loyalty program error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user loyalty program
export const getUserLoyaltyProgram = async (req, res) => {
  try {
    const userId = req.user.id;

    let loyaltyProgram = await LoyaltyProgram.findOne({ user: userId })
      .populate('user', 'username email')
      .populate('referrals.user', 'username email')
      .populate('transactions.order', 'orderNumber total')
      .populate('transactions.product', 'title images');

    if (!loyaltyProgram) {
      // Create loyalty program if it doesn't exist
      loyaltyProgram = new LoyaltyProgram({ user: userId });
      await loyaltyProgram.save();
    }

    res.json({
      success: true,
      loyaltyProgram
    });
  } catch (error) {
    console.error('Get user loyalty program error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add points to user
export const addPoints = async (req, res) => {
  try {
    const { userId } = req.params;
    const { points, type, metadata } = req.body;

    const loyaltyProgram = await LoyaltyProgram.findOne({ user: userId });
    if (!loyaltyProgram) {
      return res.status(404).json({ success: false, message: 'Loyalty program not found' });
    }

    await loyaltyProgram.addPoints(points, type, metadata);
    await loyaltyProgram.checkTierUpgrade();

    res.json({
      success: true,
      loyaltyProgram,
      message: `${points} points added successfully`
    });
  } catch (error) {
    console.error('Add points error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Redeem points
export const redeemPoints = async (req, res) => {
  try {
    const userId = req.user.id;
    const { points, rewardType, rewardValue, description } = req.body;

    const loyaltyProgram = await LoyaltyProgram.findOne({ user: userId });
    if (!loyaltyProgram) {
      return res.status(404).json({ success: false, message: 'Loyalty program not found' });
    }

    await loyaltyProgram.redeemPoints(points, rewardType, rewardValue, description);

    res.json({
      success: true,
      loyaltyProgram,
      message: 'Points redeemed successfully'
    });
  } catch (error) {
    console.error('Redeem points error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get loyalty statistics
export const getLoyaltyStats = async (req, res) => {
  try {
    const stats = await LoyaltyProgram.getLoyaltyStats();
    const topMembers = await LoyaltyProgram.getTopMembers(10);
    const tierDistribution = await LoyaltyProgram.getTierDistribution();

    res.json({
      success: true,
      stats: stats[0] || {},
      topMembers,
      tierDistribution
    });
  } catch (error) {
    console.error('Get loyalty stats error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Shopping Experience Management

// Track user activity
export const trackActivity = async (req, res) => {
  try {
    const userId = req.user.id;
    const activityData = req.body;

    let shoppingExperience = await ShoppingExperience.findOne({ user: userId });
    if (!shoppingExperience) {
      shoppingExperience = new ShoppingExperience({ user: userId });
    }

    await shoppingExperience.addActivity(activityData);

    res.json({
      success: true,
      message: 'Activity tracked successfully'
    });
  } catch (error) {
    console.error('Track activity error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Start shopping session
export const startSession = async (req, res) => {
  try {
    const userId = req.user.id;
    const sessionData = req.body;

    let shoppingExperience = await ShoppingExperience.findOne({ user: userId });
    if (!shoppingExperience) {
      shoppingExperience = new ShoppingExperience({ user: userId });
    }

    await shoppingExperience.startSession(sessionData);

    res.json({
      success: true,
      sessionId: sessionData.sessionId,
      message: 'Session started successfully'
    });
  } catch (error) {
    console.error('Start session error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// End shopping session
export const endSession = async (req, res) => {
  try {
    const userId = req.user.id;
    const { sessionId, endData } = req.body;

    const shoppingExperience = await ShoppingExperience.findOne({ user: userId });
    if (!shoppingExperience) {
      return res.status(404).json({ success: false, message: 'Shopping experience not found' });
    }

    await shoppingExperience.endSession(sessionId, endData);

    res.json({
      success: true,
      message: 'Session ended successfully'
    });
  } catch (error) {
    console.error('End session error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user shopping experience
export const getUserShoppingExperience = async (req, res) => {
  try {
    const userId = req.user.id;

    let shoppingExperience = await ShoppingExperience.findOne({ user: userId })
      .populate('user', 'username email')
      .populate('activities.product', 'title images price')
      .populate('sessions.products.product', 'title images price')
      .populate('behavior.favoriteProducts.product', 'title images price')
      .populate('recommendations.personalizedProducts.product', 'title images price');

    if (!shoppingExperience) {
      shoppingExperience = new ShoppingExperience({ user: userId });
      await shoppingExperience.save();
    }

    res.json({
      success: true,
      shoppingExperience
    });
  } catch (error) {
    console.error('Get user shopping experience error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get shopping experience statistics
export const getShoppingExperienceStats = async (req, res) => {
  try {
    const stats = await ShoppingExperience.getExperienceStats();
    const topUsers = await ShoppingExperience.getTopUsersByEngagement(10);
    const userSegments = await ShoppingExperience.getUserSegments();

    res.json({
      success: true,
      stats: stats[0] || {},
      topUsers,
      userSegments
    });
  } catch (error) {
    console.error('Get shopping experience stats error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Generate recommendations
export const generateRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;

    const shoppingExperience = await ShoppingExperience.findOne({ user: userId });
    if (!shoppingExperience) {
      return res.status(404).json({ success: false, message: 'Shopping experience not found' });
    }

    await shoppingExperience.generateRecommendations();

    res.json({
      success: true,
      recommendations: shoppingExperience.recommendations,
      message: 'Recommendations generated successfully'
    });
  } catch (error) {
    console.error('Generate recommendations error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper functions

// Get target users based on campaign criteria
const getTargetUsers = async (target) => {
  const query = { isVerified: true };

  switch (target.type) {
    case 'all_users':
      return await User.find(query);
    
    case 'new_users':
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      query.createdAt = { $gte: thirtyDaysAgo };
      return await User.find(query);
    
    case 'existing_users':
      const thirtyDaysAgo2 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      query.createdAt = { $lt: thirtyDaysAgo2 };
      return await User.find(query);
    
    case 'vip_users':
      // This would integrate with loyalty program
      return await User.find(query).limit(100); // Placeholder
    
    case 'inactive_users':
      const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
      query.lastLoginAt = { $lt: ninetyDaysAgo };
      return await User.find(query);
    
    case 'custom_segment':
      // Apply custom filters
      if (target.criteria) {
        if (target.criteria.ageRange) {
          query.age = {
            $gte: target.criteria.ageRange.min,
            $lte: target.criteria.ageRange.max
          };
        }
        if (target.criteria.location) {
          query.location = { $in: target.criteria.location };
        }
      }
      return await User.find(query);
    
    default:
      return await User.find(query);
  }
};

// Execute email campaign
const executeEmailCampaign = async (campaign, targetUsers) => {
  for (const user of targetUsers) {
    try {
      await createNotification(user._id, 'email_campaign', campaign.content.title, campaign.content.emailBody, {
        campaignId: campaign._id,
        url: campaign.content.ctaUrl
      });
    } catch (error) {
      console.error(`Failed to send email to user ${user._id}:`, error);
    }
  }
};

// Execute push campaign
const executePushCampaign = async (campaign, targetUsers) => {
  for (const user of targetUsers) {
    try {
      await createNotification(user._id, 'push_notification', campaign.content.pushTitle, campaign.content.pushBody, {
        campaignId: campaign._id,
        url: campaign.content.ctaUrl
      });
    } catch (error) {
      console.error(`Failed to send push notification to user ${user._id}:`, error);
    }
  }
};

// Execute banner campaign
const executeBannerCampaign = async (campaign, targetUsers) => {
  // Banner campaigns are typically displayed on the website
  // This would integrate with the frontend to show banners
  console.log(`Banner campaign ${campaign._id} ready for display`);
};

// Execute popup campaign
const executePopupCampaign = async (campaign, targetUsers) => {
  // Popup campaigns are typically displayed on the website
  // This would integrate with the frontend to show popups
  console.log(`Popup campaign ${campaign._id} ready for display`);
}; 