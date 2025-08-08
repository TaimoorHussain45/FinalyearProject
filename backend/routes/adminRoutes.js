import express from 'express';
import { getAdminStats, getAllUsers, getAdminActivity, getSystemSettings, updateSystemSettings, getSalesAnalytics, getAllFeedback, updateFeedbackStatus, deleteFeedback, deleteUser, deleteAllCustomers } from '../controllers/adminController.js';
import auth from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

router.use(auth);
router.use(adminMiddleware);

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.delete('/users/:userId', deleteUser);
router.delete('/users/customers/all', deleteAllCustomers);
router.get('/activity', getAdminActivity);
router.get('/settings', getSystemSettings);
router.put('/settings', updateSystemSettings);
router.get('/sales-analytics', getSalesAnalytics);
router.get('/feedback', getAllFeedback);
router.put('/feedback/:id', updateFeedbackStatus);
router.delete('/feedback/:id', deleteFeedback);

export default router; 