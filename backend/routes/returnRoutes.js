import express from 'express';
import {
  createReturnRequest,
  getUserReturns,
  getReturnById,
  cancelReturnRequest,
  getReturnStats,
  getAllReturns,
  approveReturn,
  rejectReturn,
  markReturnAsReceived,
  processReturn,
  completeReturn,
  getUrgentReturns,
  updateReturnPriority,
  generateReturnShippingLabel
} from '../controllers/returnController.js';
import authMiddleware from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// User routes (require authentication)
router.post('/create', authMiddleware, createReturnRequest);
router.get('/my-returns', authMiddleware, getUserReturns);
router.get('/stats', authMiddleware, getReturnStats);
router.get('/:returnId', authMiddleware, getReturnById);
router.post('/:returnId/cancel', authMiddleware, cancelReturnRequest);

// Admin routes (require admin authentication)
router.get('/admin/all', authMiddleware, adminMiddleware, getAllReturns);
router.get('/admin/urgent', authMiddleware, adminMiddleware, getUrgentReturns);
router.put('/admin/:returnId/approve', authMiddleware, adminMiddleware, approveReturn);
router.put('/admin/:returnId/reject', authMiddleware, adminMiddleware, rejectReturn);
router.put('/admin/:returnId/receive', authMiddleware, adminMiddleware, markReturnAsReceived);
router.put('/admin/:returnId/process', authMiddleware, adminMiddleware, processReturn);
router.put('/admin/:returnId/complete', authMiddleware, adminMiddleware, completeReturn);
router.put('/admin/:returnId/priority', authMiddleware, adminMiddleware, updateReturnPriority);
router.post('/admin/:returnId/shipping-label', authMiddleware, adminMiddleware, generateReturnShippingLabel);

export default router; 