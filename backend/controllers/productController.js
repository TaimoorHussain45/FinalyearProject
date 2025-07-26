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
      imagePath,
      imagePublicId,
    } = req.body;

    // Basic validation
    if (
      !title ||
      !description ||
      !price ||
      !category ||
      !imagePublicId ||
      !imagePath
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description, price, category, and at least one image are required",
      });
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

    // Ensure at least one primary image
    // const hasPrimaryImage = images.some((img) => img.isPrimary);
    // if (!hasPrimaryImage) {
    //   images[0].isPrimary = true;
    // }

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
      imagePath,
      imagePublicId,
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
    // Extract query parameters
    const {
      category,
      color,
      size,
      minPrice,
      maxPrice,
      featured,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    // Build query object
    const query = {};

    if (category) query.category = category;
    if (color) query["colors.name"] = color;
    if (size) query["sizes.size"] = size;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (featured === "true") query.isFeatured = true;
    if (search) {
      query.$text = { $search: search };
    }

    // Calculate pagination
    const startIndex = (page - 1) * limit;
    const total = await Product.countDocuments(query);

    // Execute query
    const products = await Product.find(query)
      .populate("createdBy", "username email")
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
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

    // Handle image updates if new images are provided
    // if (req.body.images && req.body.images.length) {
    //   // Delete old images from Cloudinary
    //   // await Promise.all(product.images.map(img => deleteFromCloudinary(img.publicId)));

    //   // Validate at least one primary image
    //   const hasPrimaryImage = req.body.images.some((img) => img.isPrimary);
    //   if (!hasPrimaryImage) {
    //     req.body.images[0].isPrimary = true;
    //   }

    //   product.images = req.body.images;
    // }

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
