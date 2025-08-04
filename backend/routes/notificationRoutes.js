import express from 'express';
import {
  getUserNotifications,
  getNotificationById,
  markNotificationAsRead,
  archiveNotifications,
  getNotificationStats,
  deleteNotification,
  getAllNotifications,
  createNotification,
  createBulkNotifications,
  deleteExpiredNotifications
} from '../controllers/notificationController.js';
import authMiddleware from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// User routes (require authentication)
router.get('/my-notifications', authMiddleware, getUserNotifications);
router.get('/stats', authMiddleware, getNotificationStats);
router.get('/:notificationId', authMiddleware, getNotificationById);
router.post('/mark-read', authMiddleware, markNotificationAsRead);
router.post('/archive', authMiddleware, archiveNotifications);
router.delete('/:notificationId', authMiddleware, deleteNotification);

// Admin routes (require admin authentication)
router.get('/admin/all', authMiddleware, adminMiddleware, getAllNotifications);
router.post('/admin/create', authMiddleware, adminMiddleware, createNotification);
router.post('/admin/bulk-create', authMiddleware, adminMiddleware, createBulkNotifications);
router.delete('/admin/expired', authMiddleware, adminMiddleware, deleteExpiredNotifications);

export default router; 