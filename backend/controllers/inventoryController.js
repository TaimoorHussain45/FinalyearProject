import Product from '../models/product.js';
import User from '../models/User.js';

// Get inventory overview
export const getInventoryOverview = async (req, res) => {
  try {
    const [
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      overstockProducts,
      totalStockValue,
      lowStockCount,
      outOfStockCount,
      overstockCount
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ 'inventory.inventoryStatus': 'low_stock' }),
      Product.countDocuments({ 'inventory.inventoryStatus': 'out_of_stock' }),
      Product.countDocuments({ 'inventory.inventoryStatus': 'overstock' }),
      Product.aggregate([
        { $group: { _id: null, totalValue: { $sum: { $multiply: ['$price', '$inventory.totalStock'] } } } }
      ]),
      Product.countDocuments({ 'inventory.totalStock': { $lte: 10 } }),
      Product.countDocuments({ 'inventory.totalStock': 0 }),
      Product.countDocuments({ 'inventory.totalStock': { $gt: 1000 } })
    ]);

    res.json({
      success: true,
      overview: {
        totalProducts,
        lowStockProducts,
        outOfStockProducts,
        overstockProducts,
        totalStockValue: totalStockValue[0]?.totalValue || 0,
        lowStockCount,
        outOfStockCount,
        overstockCount
      }
    });
  } catch (error) {
    console.error('Inventory overview error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get low stock products
export const getLowStockProducts = async (req, res) => {
  try {
    const { threshold = 10, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const products = await Product.find({
      $or: [
        { 'inventory.totalStock': { $lte: parseInt(threshold) } },
        { 'variants.stock': { $lte: parseInt(threshold) } },
        { 'sizes.stock': { $lte: parseInt(threshold) } }
      ]
    })
    .populate('createdBy', 'username email')
    .sort({ 'inventory.totalStock': 1 })
    .skip(skip)
    .limit(parseInt(limit));

    const total = await Product.countDocuments({
      $or: [
        { 'inventory.totalStock': { $lte: parseInt(threshold) } },
        { 'variants.stock': { $lte: parseInt(threshold) } },
        { 'sizes.stock': { $lte: parseInt(threshold) } }
      ]
    });

    res.json({
      success: true,
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalProducts: total
      }
    });
  } catch (error) {
    console.error('Low stock products error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get out of stock products
export const getOutOfStockProducts = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const products = await Product.find({
      $or: [
        { 'inventory.totalStock': 0 },
        { 'variants.stock': 0 },
        { 'sizes.stock': 0 }
      ]
    })
    .populate('createdBy', 'username email')
    .sort({ updatedAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

    const total = await Product.countDocuments({
      $or: [
        { 'inventory.totalStock': 0 },
        { 'variants.stock': 0 },
        { 'sizes.stock': 0 }
      ]
    });

    res.json({
      success: true,
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalProducts: total
      }
    });
  } catch (error) {
    console.error('Out of stock products error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update product stock
export const updateProductStock = async (req, res) => {
  try {
    const { productId, variantId, quantity, action, reason, notes } = req.body;
    const userId = req.user.id;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // If variantId is provided, update specific variant
    if (variantId) {
      await product.updateStock(variantId, quantity, action, reason, userId);
    } else {
      // Update legacy sizes
      const { size } = req.body;
      const sizeObj = product.sizes.find(s => s.size === size);
      if (!sizeObj) {
        return res.status(404).json({ success: false, message: 'Size not found' });
      }

      const previousStock = sizeObj.stock;
      let newStock = previousStock;

      switch (action) {
        case 'add':
          newStock += quantity;
          break;
        case 'remove':
          newStock = Math.max(0, newStock - quantity);
          break;
        case 'set':
          newStock = quantity;
          break;
        default:
          return res.status(400).json({ success: false, message: 'Invalid action' });
      }

      sizeObj.stock = newStock;
      await product.save();
    }

    res.json({ success: true, message: 'Stock updated successfully' });
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Bulk stock update
export const bulkUpdateStock = async (req, res) => {
  try {
    const { updates } = req.body;
    const userId = req.user.id;
    const results = [];

    for (const update of updates) {
      try {
        const { productId, variantId, quantity, action, reason } = update;
        const product = await Product.findById(productId);
        
        if (!product) {
          results.push({ productId, success: false, message: 'Product not found' });
          continue;
        }

        if (variantId) {
          await product.updateStock(variantId, quantity, action, reason, userId);
        } else {
          // Handle legacy sizes
          const { size } = update;
          const sizeObj = product.sizes.find(s => s.size === size);
          if (!sizeObj) {
            results.push({ productId, success: false, message: 'Size not found' });
            continue;
          }

          const previousStock = sizeObj.stock;
          let newStock = previousStock;

          switch (action) {
            case 'add':
              newStock += quantity;
              break;
            case 'remove':
              newStock = Math.max(0, newStock - quantity);
              break;
            case 'set':
              newStock = quantity;
              break;
            default:
              results.push({ productId, success: false, message: 'Invalid action' });
              continue;
          }

          sizeObj.stock = newStock;
          await product.save();
        }

        results.push({ productId, success: true, message: 'Stock updated' });
      } catch (error) {
        results.push({ productId: update.productId, success: false, message: error.message });
      }
    }

    res.json({ success: true, results });
  } catch (error) {
    console.error('Bulk update stock error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get stock history
export const getStockHistory = async (req, res) => {
  try {
    const { productId, variantId, page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let history = [];
    if (variantId) {
      const variant = product.variants.id(variantId);
      if (!variant) {
        return res.status(404).json({ success: false, message: 'Variant not found' });
      }
      history = variant.stockHistory || [];
    } else {
      // Combine history from all variants
      history = product.variants.reduce((acc, variant) => {
        return acc.concat(variant.stockHistory || []);
      }, []);
    }

    // Sort by timestamp and paginate
    history.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const paginatedHistory = history.slice(skip, skip + parseInt(limit));

    // Populate user information
    const historyWithUsers = await Promise.all(
      paginatedHistory.map(async (entry) => {
        const user = await User.findById(entry.performedBy).select('username email');
        return {
          ...entry.toObject(),
          performedBy: user
        };
      })
    );

    res.json({
      success: true,
      history: historyWithUsers,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(history.length / limit),
        totalEntries: history.length
      }
    });
  } catch (error) {
    console.error('Stock history error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get inventory alerts
export const getInventoryAlerts = async (req, res) => {
  try {
    const { type, isActive = true, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const query = {
      'variants.alerts': { $exists: true, $ne: [] }
    };

    if (type) {
      query['variants.alerts.type'] = type;
    }

    if (isActive !== undefined) {
      query['variants.alerts.isActive'] = isActive === 'true';
    }

    const products = await Product.find(query)
      .populate('createdBy', 'username email')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Extract and format alerts
    const alerts = [];
    products.forEach(product => {
      product.variants.forEach(variant => {
        if (variant.alerts && variant.alerts.length > 0) {
          variant.alerts.forEach(alert => {
            if (!type || alert.type === type) {
              if (isActive === undefined || alert.isActive === (isActive === 'true')) {
                alerts.push({
                  productId: product._id,
                  productTitle: product.title,
                  variantId: variant._id,
                  size: variant.size,
                  color: variant.color,
                  currentStock: variant.stock,
                  alert: alert,
                  product: {
                    _id: product._id,
                    title: product.title,
                    category: product.category,
                    createdBy: product.createdBy
                  }
                });
              }
            }
          });
        }
      });
    });

    const total = alerts.length;

    res.json({
      success: true,
      alerts: alerts.slice(skip, skip + parseInt(limit)),
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalAlerts: total
      }
    });
  } catch (error) {
    console.error('Inventory alerts error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Resolve inventory alert
export const resolveInventoryAlert = async (req, res) => {
  try {
    const { productId, variantId, alertId } = req.params;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const variant = product.variants.id(variantId);
    if (!variant) {
      return res.status(404).json({ success: false, message: 'Variant not found' });
    }

    const alert = variant.alerts.id(alertId);
    if (!alert) {
      return res.status(404).json({ success: false, message: 'Alert not found' });
    }

    alert.isActive = false;
    alert.resolvedAt = new Date();
    await product.save();

    res.json({ success: true, message: 'Alert resolved successfully' });
  } catch (error) {
    console.error('Resolve alert error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get inventory analytics
export const getInventoryAnalytics = async (req, res) => {
  try {
    const { period = '30d' } = req.query;
    
    const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Stock movement analytics
    const stockMovement = await Product.aggregate([
      { $unwind: '$variants' },
      { $unwind: '$variants.stockHistory' },
      {
        $match: {
          'variants.stockHistory.timestamp': { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$variants.stockHistory.timestamp' } },
            action: '$variants.stockHistory.action'
          },
          count: { $sum: 1 },
          totalQuantity: { $sum: '$variants.stockHistory.quantity' }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    // Category-wise stock distribution
    const categoryStock = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          totalProducts: { $sum: 1 },
          totalStock: { $sum: '$inventory.totalStock' },
          lowStockProducts: {
            $sum: { $cond: [{ $eq: ['$inventory.inventoryStatus', 'low_stock'] }, 1, 0] }
          },
          outOfStockProducts: {
            $sum: { $cond: [{ $eq: ['$inventory.inventoryStatus', 'out_of_stock'] }, 1, 0] }
          }
        }
      }
    ]);

    // Stock value analytics
    const stockValue = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ['$price', '$inventory.totalStock'] } },
          averageValue: { $avg: { $multiply: ['$price', '$inventory.totalStock'] } },
          minValue: { $min: { $multiply: ['$price', '$inventory.totalStock'] } },
          maxValue: { $max: { $multiply: ['$price', '$inventory.totalStock'] } }
        }
      }
    ]);

    // Alert statistics
    const alertStats = await Product.aggregate([
      { $unwind: '$variants' },
      { $unwind: '$variants.alerts' },
      {
        $group: {
          _id: '$variants.alerts.type',
          count: { $sum: 1 },
          activeCount: {
            $sum: { $cond: ['$variants.alerts.isActive', 1, 0] }
          }
        }
      }
    ]);

    res.json({
      success: true,
      analytics: {
        stockMovement,
        categoryStock,
        stockValue: stockValue[0] || {},
        alertStats,
        period
      }
    });
  } catch (error) {
    console.error('Inventory analytics error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Export inventory report
export const exportInventoryReport = async (req, res) => {
  try {
    const { format = 'json', includeHistory = false } = req.query;

    const products = await Product.find()
      .populate('createdBy', 'username email')
      .select('title category price inventory variants sizes createdBy createdAt updatedAt');

    const report = {
      generatedAt: new Date(),
      totalProducts: products.length,
      products: products.map(product => {
        const productData = {
          id: product._id,
          title: product.title,
          category: product.category,
          price: product.price,
          inventory: product.inventory,
          createdBy: product.createdBy?.username,
          createdAt: product.createdAt,
          updatedAt: product.updatedAt
        };

        if (includeHistory === 'true') {
          productData.variants = product.variants.map(variant => ({
            size: variant.size,
            color: variant.color,
            stock: variant.stock,
            reservedStock: variant.reservedStock,
            availableStock: variant.availableStock,
            alerts: variant.alerts,
            stockHistory: variant.stockHistory
          }));
        }

        return productData;
      })
    };

    if (format === 'csv') {
      // Convert to CSV format
      const csvData = convertToCSV(report.products);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=inventory-report.csv');
      res.send(csvData);
    } else {
      res.json({ success: true, report });
    }
  } catch (error) {
    console.error('Export inventory report error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper function to convert data to CSV
const convertToCSV = (data) => {
  if (data.length === 0) return '';

  const headers = Object.keys(data[0]);
  const csvRows = [headers.join(',')];

  for (const row of data) {
    const values = headers.map(header => {
      const value = row[header];
      if (typeof value === 'object') {
        return JSON.stringify(value);
      }
      return value;
    });
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
};

// Set inventory thresholds
export const setInventoryThresholds = async (req, res) => {
  try {
    const { productId, variantId, lowStockThreshold, reorderPoint, maxStock } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (variantId) {
      const variant = product.variants.id(variantId);
      if (!variant) {
        return res.status(404).json({ success: false, message: 'Variant not found' });
      }

      if (lowStockThreshold !== undefined) variant.lowStockThreshold = lowStockThreshold;
      if (reorderPoint !== undefined) variant.reorderPoint = reorderPoint;
      if (maxStock !== undefined) variant.maxStock = maxStock;
    } else {
      if (lowStockThreshold !== undefined) product.inventory.lowStockThreshold = lowStockThreshold;
      if (reorderPoint !== undefined) product.inventory.reorderPoint = reorderPoint;
      if (maxStock !== undefined) product.inventory.maxStock = maxStock;
    }

    await product.save();

    res.json({ success: true, message: 'Inventory thresholds updated successfully' });
  } catch (error) {
    console.error('Set inventory thresholds error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}; 