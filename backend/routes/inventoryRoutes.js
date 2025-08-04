import express from 'express';
import {
  getInventoryOverview,
  getLowStockProducts,
  getOutOfStockProducts,
  updateProductStock,
  bulkUpdateStock,
  getStockHistory,
  getInventoryAlerts,
  resolveInventoryAlert,
  getInventoryAnalytics,
  exportInventoryReport,
  setInventoryThresholds
} from '../controllers/inventoryController.js';
import authMiddleware from '../middlewares/auth.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// All inventory routes require admin authentication
router.use(authMiddleware);
router.use(adminMiddleware);

// Inventory overview and analytics
router.get('/overview', getInventoryOverview);
router.get('/analytics', getInventoryAnalytics);
router.get('/export', exportInventoryReport);

// Stock management
router.get('/low-stock', getLowStockProducts);
router.get('/out-of-stock', getOutOfStockProducts);
router.put('/stock/update', updateProductStock);
router.put('/stock/bulk-update', bulkUpdateStock);
router.get('/stock/history/:productId', getStockHistory);

// Inventory alerts
router.get('/alerts', getInventoryAlerts);
router.put('/alerts/:productId/:variantId/:alertId/resolve', resolveInventoryAlert);

// Inventory settings
router.put('/thresholds', setInventoryThresholds);

export default router; 