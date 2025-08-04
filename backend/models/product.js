import mongoose from "mongoose";

// Stock history schema for tracking inventory changes
const stockHistorySchema = new mongoose.Schema({
  action: {
    type: String,
    enum: ['added', 'removed', 'reserved', 'released', 'adjusted', 'returned'],
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  previousStock: {
    type: Number,
    required: true
  },
  newStock: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    enum: ['purchase', 'sale', 'return', 'damage', 'adjustment', 'reservation', 'release'],
    required: true
  },
  notes: String,
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

// Inventory alert schema
const inventoryAlertSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['low_stock', 'out_of_stock', 'overstock'],
    required: true
  },
  threshold: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: Date
}, { _id: false });

// Product variant schema with enhanced inventory
const productVariantSchema = new mongoose.Schema({
  size: {
    type: String,
    required: [true, "Size is required"],
    enum: {
      values: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
      message: "Invalid size value",
    },
  },
  color: {
    name: String,
    hexCode: String
  },
  sku: {
    type: String,
    unique: true,
    sparse: true
  },
  barcode: String,
  available: {
    type: Boolean,
    default: true,
  },
  stock: {
    type: Number,
    required: [true, "Stock quantity is required"],
    min: [0, "Stock cannot be negative"],
    default: 0
  },
  reservedStock: {
    type: Number,
    default: 0,
    min: [0, "Reserved stock cannot be negative"]
  },
  availableStock: {
    type: Number,
    default: 0
  },
  lowStockThreshold: {
    type: Number,
    default: 5,
    min: [0, "Low stock threshold cannot be negative"]
  },
  reorderPoint: {
    type: Number,
    default: 10,
    min: [0, "Reorder point cannot be negative"]
  },
  maxStock: {
    type: Number,
    min: [0, "Max stock cannot be negative"]
  },
  costPrice: {
    type: Number,
    min: [0, "Cost price cannot be negative"]
  },
  supplier: {
    name: String,
    contact: String,
    leadTime: Number // in days
  },
  lastRestocked: Date,
  stockHistory: [stockHistorySchema],
  alerts: [inventoryAlertSchema]
}, { _id: false });

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price must be at least 0"],
    },
    discountPrice: {
      type: Number,
      validate: {
        validator: function (value) {
          return value < this.price;
        },
        message: "Discount price must be less than regular price",
      },
    },
    colors: [
      {
        name: {
          type: String,
          required: [true, "Color name is required"],
        },
        hexCode: {
          type: String,
          required: [true, "Color hex code is required"],
          match: [
            /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
            "Invalid hex color code",
          ],
        },
        available: {
          type: Boolean,
          default: true,
        },
      },
    ],
    // Legacy sizes array for backward compatibility
    sizes: [
      {
        size: {
          type: String,
          required: [true, "Size is required"],
          enum: {
            values: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
            message: "Invalid size value",
          },
        },
        available: {
          type: Boolean,
          default: true,
        },
        stock: {
          type: Number,
          required: [true, "Stock quantity is required"],
          min: [0, "Stock cannot be negative"],
        },
      },
    ],
    // New enhanced variants with comprehensive inventory
    variants: [productVariantSchema],
    images: [
      {
        url: {
          type: String,
          required: [true, "Image URL is required"],
        },
        publicId: {
          type: String,
          required: [true, "Image public ID is required"],
        },
        isMain: {
          type: Boolean,
          default: false,
        },
        order: {
          type: Number,
          default: 0,
        },
      },
    ],
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: [
          "clothing",
          "beauty",
          "Men",
          "Child",
          "Women",
          "other",
          "men",
          "women",
          "child",
        ],
        message: "Invalid category",
      },
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    rating: {
      average: {
        type: Number,
        min: [0, "Rating cannot be less than 0"],
        max: [5, "Rating cannot be more than 5"],
        default: 0,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    // Inventory management fields
    inventory: {
      totalStock: {
        type: Number,
        default: 0,
        min: [0, "Total stock cannot be negative"]
      },
      totalReserved: {
        type: Number,
        default: 0,
        min: [0, "Total reserved cannot be negative"]
      },
      totalAvailable: {
        type: Number,
        default: 0,
        min: [0, "Total available cannot be negative"]
      },
      lowStockThreshold: {
        type: Number,
        default: 10,
        min: [0, "Low stock threshold cannot be negative"]
      },
      reorderPoint: {
        type: Number,
        default: 20,
        min: [0, "Reorder point cannot be negative"]
      },
      maxStock: {
        type: Number,
        min: [0, "Max stock cannot be negative"]
      },
      lastInventoryCheck: Date,
      inventoryStatus: {
        type: String,
        enum: ['in_stock', 'low_stock', 'out_of_stock', 'overstock'],
        default: 'in_stock'
      }
    },
    // Product status
    status: {
      type: String,
      enum: ['active', 'inactive', 'discontinued', 'draft'],
      default: 'active'
    },
    // SEO and metadata
    meta: {
      keywords: [String],
      description: String,
      title: String
    },
    // Product specifications
    specifications: {
      brand: String,
      material: String,
      weight: Number,
      dimensions: {
        length: Number,
        width: Number,
        height: Number
      },
      care: [String]
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for reviews
productSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'product',
  justOne: false,
});

// Virtual for total stock across all variants
productSchema.virtual('totalStock').get(function() {
  if (this.variants && this.variants.length > 0) {
    return this.variants.reduce((total, variant) => total + (variant.stock || 0), 0);
  }
  // Fallback to legacy sizes
  return this.sizes ? this.sizes.reduce((total, size) => total + (size.stock || 0), 0) : 0;
});

// Virtual for total available stock
productSchema.virtual('totalAvailableStock').get(function() {
  if (this.variants && this.variants.length > 0) {
    return this.variants.reduce((total, variant) => total + (variant.availableStock || 0), 0);
  }
  return this.totalStock;
});

// Virtual for inventory status
productSchema.virtual('inventoryStatus').get(function() {
  const totalStock = this.totalStock;
  const threshold = this.inventory?.lowStockThreshold || 10;
  
  if (totalStock === 0) return 'out_of_stock';
  if (totalStock <= threshold) return 'low_stock';
  if (totalStock > (this.inventory?.maxStock || 1000)) return 'overstock';
  return 'in_stock';
});

// Virtual for is in stock
productSchema.virtual('isInStock').get(function() {
  return this.totalAvailableStock > 0;
});

// Virtual for needs reorder
productSchema.virtual('needsReorder').get(function() {
  return this.totalStock <= (this.inventory?.reorderPoint || 20);
});

// Pre-save middleware to update inventory totals
productSchema.pre('save', function(next) {
  // Update inventory totals from variants
  if (this.variants && this.variants.length > 0) {
    this.inventory.totalStock = this.variants.reduce((total, variant) => total + (variant.stock || 0), 0);
    this.inventory.totalReserved = this.variants.reduce((total, variant) => total + (variant.reservedStock || 0), 0);
    this.inventory.totalAvailable = this.variants.reduce((total, variant) => total + (variant.availableStock || 0), 0);
  }
  
  // Update inventory status
  this.inventory.inventoryStatus = this.inventoryStatus;
  this.inventory.lastInventoryCheck = new Date();
  
  next();
});

// Static method to get low stock products
productSchema.statics.getLowStockProducts = function(threshold = 10) {
  return this.find({
    $or: [
      { 'inventory.totalStock': { $lte: threshold } },
      { 'variants.stock': { $lte: threshold } },
      { 'sizes.stock': { $lte: threshold } }
    ]
  });
};

// Static method to get out of stock products
productSchema.statics.getOutOfStockProducts = function() {
  return this.find({
    $or: [
      { 'inventory.totalStock': 0 },
      { 'variants.stock': 0 },
      { 'sizes.stock': 0 }
    ]
  });
};

// Static method to get products needing reorder
productSchema.statics.getProductsNeedingReorder = function() {
  return this.find({
    $or: [
      { 'inventory.totalStock': { $lte: '$inventory.reorderPoint' } },
      { 'variants.stock': { $lte: '$variants.reorderPoint' } }
    ]
  });
};

// Instance method to update stock
productSchema.methods.updateStock = function(variantId, quantity, action, reason, userId) {
  const variant = this.variants.id(variantId);
  if (!variant) {
    throw new Error('Variant not found');
  }

  const previousStock = variant.stock;
  let newStock = previousStock;

  switch (action) {
    case 'add':
      newStock += quantity;
      break;
    case 'remove':
      newStock = Math.max(0, newStock - quantity);
      break;
    case 'reserve':
      variant.reservedStock += quantity;
      variant.availableStock = Math.max(0, variant.stock - variant.reservedStock);
      break;
    case 'release':
      variant.reservedStock = Math.max(0, variant.reservedStock - quantity);
      variant.availableStock = Math.max(0, variant.stock - variant.reservedStock);
      break;
    case 'set':
      newStock = quantity;
      break;
    default:
      throw new Error('Invalid action');
  }

  if (action !== 'reserve' && action !== 'release') {
    variant.stock = newStock;
    variant.availableStock = Math.max(0, variant.stock - variant.reservedStock);
  }

  // Add to stock history
  variant.stockHistory.push({
    action: action === 'add' ? 'added' : action === 'remove' ? 'removed' : 'adjusted',
    quantity,
    previousStock,
    newStock: variant.stock,
    reason,
    performedBy: userId,
    timestamp: new Date()
  });

  // Check for alerts
  this.checkInventoryAlerts(variant);

  return this.save();
};

// Instance method to check inventory alerts
productSchema.methods.checkInventoryAlerts = function(variant) {
  // Clear resolved alerts
  variant.alerts = variant.alerts.filter(alert => alert.isActive);

  // Check for low stock
  if (variant.stock <= variant.lowStockThreshold && variant.stock > 0) {
    const hasLowStockAlert = variant.alerts.some(alert => 
      alert.type === 'low_stock' && alert.isActive
    );
    if (!hasLowStockAlert) {
      variant.alerts.push({
        type: 'low_stock',
        threshold: variant.lowStockThreshold,
        isActive: true
      });
    }
  }

  // Check for out of stock
  if (variant.stock === 0) {
    const hasOutOfStockAlert = variant.alerts.some(alert => 
      alert.type === 'out_of_stock' && alert.isActive
    );
    if (!hasOutOfStockAlert) {
      variant.alerts.push({
        type: 'out_of_stock',
        threshold: 0,
        isActive: true
      });
    }
  }

  // Check for overstock
  if (variant.maxStock && variant.stock > variant.maxStock) {
    const hasOverstockAlert = variant.alerts.some(alert => 
      alert.type === 'overstock' && alert.isActive
    );
    if (!hasOverstockAlert) {
      variant.alerts.push({
        type: 'overstock',
        threshold: variant.maxStock,
        isActive: true
      });
    }
  }
};

// Indexes for better performance
productSchema.index({ 'inventory.totalStock': 1 });
productSchema.index({ 'inventory.inventoryStatus': 1 });
productSchema.index({ status: 1 });
productSchema.index({ category: 1 });
productSchema.index({ 'variants.barcode': 1 });
productSchema.index({ 'variants.stock': 1 });
productSchema.index({ 'variants.alerts.type': 1 });

export default mongoose.model("Product", productSchema);
