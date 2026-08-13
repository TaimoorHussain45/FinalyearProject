import mongoose from "mongoose";
import Product from "../models/product.js";

// Add new product
export const addProduct = async (req, res) => {
  try {
    // Destructure from req.body
    const {
      title,
      description,
      price,
      discountPrice,
      colors,
      sizes,
      category,
      tags,
      isFeatured,
      images,
    } = req.body;

    // Basic validation
    if (
      !title ||
      !description ||
      !price ||
      !category ||
      !images ||
      !Array.isArray(images) ||
      images.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description, price, category, and at least one image are required",
      });
    }

    // Validate images (max 4 images, 1 main + 3 sub)
    if (images.length > 4) {
      return res.status(400).json({
        success: false,
        message: "Maximum 4 images allowed (1 main + 3 sub images)",
      });
    }

    // Ensure exactly one main image
    const mainImages = images.filter(img => img.isMain);
    if (mainImages.length !== 1) {
      return res.status(400).json({
        success: false,
        message: "Exactly one main image is required",
      });
    }

    // Validate each image
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      if (!img.url || !img.publicId) {
        return res.status(400).json({
          success: false,
          message: `Image ${i + 1} must have both URL and public ID`,
        });
      }
    }

    // Validate colors if provided
    if (colors && colors.length) {
      for (const color of colors) {
        if (!color.name || !color.hexCode) {
          return res.status(400).json({
            success: false,
            message: "Color name and hex code are required for each color",
          });
        }
      }
    }

    // Validate sizes if provided
    if (sizes && sizes.length) {
      const validSizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
      for (const size of sizes) {
        if (!size.size || !validSizes.includes(size.size)) {
          return res.status(400).json({
            success: false,
            message: "Valid size is required (XS, S, M, L, XL, XXL, XXXL)",
          });
        }
        if (size.stock === undefined || size.stock < 0) {
          return res.status(400).json({
            success: false,
            message: "Valid stock quantity is required for each size",
          });
        }
      }
    }

    // Check if user is authenticated
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    // Validate discount price
    if (discountPrice && discountPrice >= price) {
      return res.status(400).json({
        success: false,
        message: "Discount price must be less than regular price",
      });
    }

    // Set order for sub images
    const processedImages = images.map((img, index) => ({
      ...img,
      order: img.isMain ? 0 : index
    }));

    const product = new Product({
      title,
      description,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : undefined,
      colors: colors || [],
      sizes: sizes || [],
      category,
      tags: tags || [],
      isFeatured: isFeatured || false,
      images: processedImages,
      createdBy: req.user.id,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error("Product creation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};

// Get all products with filtering and pagination
export const getAllProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      search,
      category,
      minPrice,
      maxPrice,
      colors,
      sizes,
      tags,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      inStock,
      isFeatured,
      rating,
      brand,
      material,
      discount,
      availability
    } = req.query;

    // Build query
    const query = {};

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
        { 'specifications.brand': { $regex: search, $options: 'i' } },
        { 'specifications.material': { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Color filter
    if (colors) {
      const colorArray = colors.split(',').map(c => c.trim());
      query['colors.name'] = { $in: colorArray };
    }

    // Size filter
    if (sizes) {
      const sizeArray = sizes.split(',').map(s => s.trim().toUpperCase());
      query['sizes.size'] = { $in: sizeArray };
    }

    // Tags filter
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim());
      query.tags = { $in: tagArray };
    }

    // Stock filter
    if (inStock === 'true') {
      query['sizes.stock'] = { $gt: 0 };
    } else if (inStock === 'false') {
      query['sizes.stock'] = { $lte: 0 };
    }

    // Featured filter
    if (isFeatured === 'true') {
      query.isFeatured = true;
    }

    // Rating filter
    if (rating) {
      query['rating.average'] = { $gte: parseFloat(rating) };
    }

    // Brand filter
    if (brand) {
      query['specifications.brand'] = { $regex: brand, $options: 'i' };
    }

    // Material filter
    if (material) {
      query['specifications.material'] = { $regex: material, $options: 'i' };
    }

    // Discount filter
    if (discount === 'true') {
      query.discountPrice = { $exists: true, $ne: null };
    }

    // Availability filter
    if (availability) {
      switch (availability) {
        case 'in_stock':
          query['inventory.totalAvailable'] = { $gt: 0 };
          break;
        case 'low_stock':
          query['inventory.inventoryStatus'] = 'low_stock';
          break;
        case 'out_of_stock':
          query['inventory.inventoryStatus'] = 'out_of_stock';
          break;
        case 'overstock':
          query['inventory.inventoryStatus'] = 'overstock';
          break;
      }
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (page - 1) * limit;

    // Execute query
    const products = await Product.find(query)
      .populate('variants')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Product.countDocuments(query);

    // Get aggregation data for filters
    const aggregationData = await Product.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          avgPrice: { $avg: '$price' },
          totalProducts: { $sum: 1 },
          categories: { $addToSet: '$category' },
          brands: { $addToSet: '$specifications.brand' },
          materials: { $addToSet: '$specifications.material' },
          colors: { $addToSet: '$colors.name' },
          sizes: { $addToSet: '$sizes.size' },
          tags: { $addToSet: '$tags' }
        }
      }
    ]);

    res.json({
      success: true,
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalProducts: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      },
      filters: aggregationData[0] || {},
      appliedFilters: {
        search,
        category,
        minPrice,
        maxPrice,
        colors,
        sizes,
        tags,
        inStock,
        isFeatured,
        rating,
        brand,
        material,
        discount,
        availability
      }
    });
  } catch (error) {
    console.error("Get all products error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single product
export const getProductById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(req.params.id).populate(
      "createdBy",
      "username email"
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check if user is authorized to delete
    if (
      product.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this product",
      });
    }

    // Delete images from Cloudinary first
    // await Promise.all(product.images.map(img => deleteFromCloudinary(img.publicId)));

    // Then delete product from database
    await product.deleteOne();
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check if user is authorized to update
    if (
      product.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this product",
      });
    }

    // Update images when provided (1 main + up to 3 sub)
    if (req.body.images !== undefined) {
      const { images } = req.body;

      if (!Array.isArray(images) || images.length === 0) {
        return res.status(400).json({
          success: false,
          message: "At least one image is required",
        });
      }

      if (images.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 images allowed (1 main + 3 sub images)",
        });
      }

      const mainImages = images.filter((img) => img.isMain);
      if (mainImages.length !== 1) {
        return res.status(400).json({
          success: false,
          message: "Exactly one main image is required",
        });
      }

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        if (!img.url || !img.publicId) {
          return res.status(400).json({
            success: false,
            message: `Image ${i + 1} must have both URL and public ID`,
          });
        }
      }

      product.images = images.map((img, index) => ({
        url: img.url,
        publicId: img.publicId,
        isMain: Boolean(img.isMain),
        order: img.isMain ? 0 : index,
      }));
    }

    // Update basic fields
    product.title = req.body.title || product.title;
    product.description = req.body.description || product.description;
    product.price = req.body.price ? Number(req.body.price) : product.price;
    product.category = req.body.category || product.category;
    product.tags = req.body.tags || product.tags;
    product.isFeatured =
      req.body.isFeatured !== undefined
        ? req.body.isFeatured
        : product.isFeatured;

    // Update discount price with validation
    if (req.body.discountPrice !== undefined) {
      if (req.body.discountPrice && req.body.discountPrice >= product.price) {
        return res.status(400).json({
          success: false,
          message: "Discount price must be less than regular price",
        });
      }
      product.discountPrice = req.body.discountPrice
        ? Number(req.body.discountPrice)
        : undefined;
    }

    // Update colors if provided
    if (req.body.colors) {
      // Validate colors
      for (const color of req.body.colors) {
        if (!color.name || !color.hexCode) {
          return res.status(400).json({
            success: false,
            message: "Color name and hex code are required for each color",
          });
        }
      }
      product.colors = req.body.colors;
    }

    // Update sizes if provided
    if (req.body.sizes) {
      const validSizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
      for (const size of req.body.sizes) {
        if (!size.size || !validSizes.includes(size.size)) {
          return res.status(400).json({
            success: false,
            message: "Valid size is required (XS, S, M, L, XL, XXL, XXXL)",
          });
        }
        if (size.stock === undefined || size.stock < 0) {
          return res.status(400).json({
            success: false,
            message: "Valid stock quantity is required for each size",
          });
        }
      }
      product.sizes = req.body.sizes;
    }

    // Update updatedAt timestamp
    product.updatedAt = Date.now();

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get featured products
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true })
      .limit(8)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching featured products:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get new products (recently added)
export const getNewProducts = async (req, res) => {
  try {
    const products = await Product.find({})
      .limit(4)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching new products:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get top selling products (based on rating and review count)
export const getTopSellingProducts = async (req, res) => {
  try {
    const products = await Product.find({})
      .limit(4)
      .sort({ 
        "rating.average": -1, 
        "rating.count": -1,
        createdAt: -1 
      });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching top selling products:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Update product stock
export const updateProductStock = async (req, res) => {
  try {
    const { productId, size, quantity } = req.body;

    if (!productId || !size || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "Product ID, size, and quantity are required",
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const sizeIndex = product.sizes.findIndex((s) => s.size === size);
    if (sizeIndex === -1) {
      return res.status(400).json({
        success: false,
        message: "Size not found for this product",
      });
    }

    product.sizes[sizeIndex].stock = quantity;
    await product.save();

    res.status(200).json({
      success: true,
      message: "Stock updated successfully",
      data: product.sizes[sizeIndex],
    });
  } catch (error) {
    console.error("Error updating product stock:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
