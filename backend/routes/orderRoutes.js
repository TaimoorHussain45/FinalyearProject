import express from 'express';
import { 
  createOrder, 
  getMyOrders, 
  getOrderById, 
  getAllOrders, 
  updateOrderStatus, 
  // refundPayPalPayment,
  cancelOrder,
  modifyOrder,
  updateTracking,
  getOrderStats,
  getOrderAnalytics,
  markNotificationsRead
} from '../controllers/orderController.js';
import authMiddleware from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// User routes (require authentication)
router.post('/', authMiddleware, createOrder);
router.get('/my-orders', authMiddleware, getMyOrders);
router.get('/stats', authMiddleware, getOrderStats);
router.get('/:id', authMiddleware, getOrderById);
router.post('/:id/cancel', authMiddleware, cancelOrder);
router.put('/:id/notifications/read', authMiddleware, markNotificationsRead);

// Admin routes (require admin authentication)
router.get('/admin/all', authMiddleware, adminMiddleware, getAllOrders);
router.get('/admin/analytics', authMiddleware, adminMiddleware, getOrderAnalytics);
router.put('/admin/:id/status', authMiddleware, adminMiddleware, updateOrderStatus);
router.put('/admin/:id/modify', authMiddleware, adminMiddleware, modifyOrder);
router.put('/admin/:id/tracking', authMiddleware, adminMiddleware, updateTracking);
// router.post('/admin/refund-paypal', authMiddleware, adminMiddleware, refundPayPalPayment);

export default router; 