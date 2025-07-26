import mongoose from "mongoose";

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
    imagePath: {
      type: String,
      required: [true, "Image path is required"],
    },
    imagePublicId: {
      type: String,
      required: [true, "Image public ID is required"],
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
        isPrimary: {
          type: Boolean,
          default: false,
        },
        colorRef: {
          type: String,
          ref: "colors.name",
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
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for formatted price
productSchema.virtual("formattedPrice").get(function () {
  return `$${this.price.toFixed(2)}`;
});

// Virtual for formatted discount price
productSchema.virtual("formattedDiscountPrice").get(function () {
  return this.discountPrice ? `$${this.discountPrice.toFixed(2)}` : null;
});

// Virtual for discount percentage
productSchema.virtual("discountPercentage").get(function () {
  if (!this.discountPrice) return 0;
  return Math.round(((this.price - this.discountPrice) / this.price) * 100);
});

// Update updatedAt field before saving
productSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Indexes for better query performance
productSchema.index({ title: "text", description: "text" });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ "colors.name": 1 });
productSchema.index({ "sizes.size": 1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
