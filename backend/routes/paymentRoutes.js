import express from 'express';
import {
  createPaymentIntent,
  confirmPayment,
  getUserPayments,
  getPaymentById,
  processRefund,
  cancelPayment,
  getPaymentStats,
  getPaymentAnalytics,
  getAllPayments,
} from '../controllers/paymentController.js';
// import { handlePayPalWebhook, verifyWebhookSignature } from '../controllers/paypalWebhookController.js';
import authMiddleware from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// User routes (require authentication)
router.post('/create-intent', authMiddleware, createPaymentIntent);
router.post('/confirm', authMiddleware, confirmPayment);
router.get('/my-payments', authMiddleware, getUserPayments);
router.get('/stats', authMiddleware, getPaymentStats);
router.get('/analytics', authMiddleware, getPaymentAnalytics);
router.get('/:paymentId', authMiddleware, getPaymentById);
router.post('/:paymentId/refund', authMiddleware, processRefund);
router.post('/:paymentId/cancel', authMiddleware, cancelPayment);

// Admin routes (require admin authentication)
router.get('/admin/all', authMiddleware, adminMiddleware, getAllPayments);
router.get('/admin/analytics', authMiddleware, adminMiddleware, getPaymentAnalytics);
router.post('/admin/:paymentId/refund', authMiddleware, adminMiddleware, processRefund);

// PayPal webhook route (no authentication required)
// router.post('/webhook/paypal', express.raw({ type: 'application/json' }), verifyWebhookSignature, handlePayPalWebhook);

export default router; 