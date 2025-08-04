import express from 'express';
import {
  // Campaign Management
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
  activateCampaign,
  getCampaignStats,
  executeCampaign,
  
  // Loyalty Program Management
  createLoyaltyProgram,
  getUserLoyaltyProgram,
  addPoints,
  redeemPoints,
  getLoyaltyStats,
  
  // Shopping Experience Management
  trackActivity,
  startSession,
  endSession,
  getUserShoppingExperience,
  getShoppingExperienceStats,
  generateRecommendations
} from '../controllers/marketingController.js';
import authMiddleware from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// Campaign Management Routes (Admin only)
router.post('/campaigns', authMiddleware, adminMiddleware, createCampaign);
router.get('/campaigns', authMiddleware, adminMiddleware, getAllCampaigns);
router.get('/campaigns/:campaignId', authMiddleware, adminMiddleware, getCampaignById);
router.put('/campaigns/:campaignId', authMiddleware, adminMiddleware, updateCampaign);
router.delete('/campaigns/:campaignId', authMiddleware, adminMiddleware, deleteCampaign);
router.post('/campaigns/:campaignId/activate', authMiddleware, adminMiddleware, activateCampaign);
router.get('/campaigns/stats', authMiddleware, adminMiddleware, getCampaignStats);
router.post('/campaigns/:campaignId/execute', authMiddleware, adminMiddleware, executeCampaign);

// Loyalty Program Routes
router.post('/loyalty/users/:userId', authMiddleware, adminMiddleware, createLoyaltyProgram);
router.get('/loyalty/my-program', authMiddleware, getUserLoyaltyProgram);
router.post('/loyalty/users/:userId/points', authMiddleware, adminMiddleware, addPoints);
router.post('/loyalty/redeem', authMiddleware, redeemPoints);
router.get('/loyalty/stats', authMiddleware, adminMiddleware, getLoyaltyStats);

// Shopping Experience Routes
router.post('/experience/track', authMiddleware, trackActivity);
router.post('/experience/session/start', authMiddleware, startSession);
router.post('/experience/session/end', authMiddleware, endSession);
router.get('/experience/my-experience', authMiddleware, getUserShoppingExperience);
router.get('/experience/stats', authMiddleware, adminMiddleware, getShoppingExperienceStats);
router.post('/experience/recommendations', authMiddleware, generateRecommendations);

export default router; 