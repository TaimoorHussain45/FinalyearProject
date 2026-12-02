import React, { useState } from "react";
import Star from "./Star";
import { resolveProductImageUrl, PRODUCT_IMAGE_PLACEHOLDER, handleProductImageError } from "../../utils/productImage";
import { getProductPricing } from "../../utils/productPricing";

const CoustomCard = ({ ImageData }) => {
  const [imageLoading, setImageLoading] = useState(true);

  // Validate that we have real product data from backend
  if (!ImageData || typeof ImageData !== 'object') {
    return null;
  }

  // Get the main image from backend data
  const getMainImage = () => {
    if (ImageData.images && Array.isArray(ImageData.images) && ImageData.images.length > 0) {
      const mainImage = ImageData.images.find((img) => img.isMain === true) || ImageData.images[0];
      return resolveProductImageUrl(mainImage?.url);
    }

    if (ImageData.imagePath) {
      return resolveProductImageUrl(ImageData.imagePath);
    }

    return null;
  };

  // Get rating value from backend data structure
  const getRating = () => {
    // Use the actual rating structure from backend
    if (ImageData.rating?.average !== undefined) {
      return ImageData.rating.average;
    }
    if (ImageData.Rating !== undefined) {
      return ImageData.Rating;
    }
    if (ImageData.rating !== undefined) {
      return ImageData.rating;
    }
    return 0; // Default only if no rating data exists
  };

  // Get stock information from backend data
  const getStockInfo = () => {
    // Check inventory data from backend
    if (ImageData.inventory?.totalAvailable !== undefined) {
      return {
        stock: ImageData.inventory.totalAvailable,
        isInStock: ImageData.inventory.totalAvailable > 0
      };
    }
    
    // Check legacy stock data
    if (ImageData.stock !== undefined) {
      return {
        stock: ImageData.stock,
        isInStock: ImageData.stock > 0
      };
    }

    // Check sizes array for stock
    if (ImageData.sizes && Array.isArray(ImageData.sizes)) {
      const totalStock = ImageData.sizes.reduce((sum, size) => sum + (size.stock || 0), 0);
      return {
        stock: totalStock,
        isInStock: totalStock > 0
      };
    }

    return { stock: undefined, isInStock: undefined };
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const rating = getRating();
  const imageSrc = getMainImage();
  const { stock, isInStock } = getStockInfo();
  const { originalPrice, salePrice, hasDiscount } = getProductPricing(ImageData);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        {/* Image Container */}
        <div className="relative w-full h-[298px] bg-gray-100 dark:bg-gray-700">
          {imageLoading && imageSrc && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}
          
          {/* Show the main image from backend */}
            <img
              src={imageSrc || PRODUCT_IMAGE_PLACEHOLDER}
              alt={ImageData.title || "Product Image"}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imageLoading ? "opacity-0" : "opacity-100"
              }`}
              onLoad={handleImageLoad}
              onError={handleProductImageError}
            />
        </div>

        {/* Discount Badge - only show if discountPrice exists in backend data */}
        {hasDiscount && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            SALE
          </div>
        )}
      </div>

      {/* Product Info - all data from backend */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
          {ImageData.title}
        </h3>
        
        {/* Rating - from backend data */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Star starValue={rating} />
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              <strong>{rating.toFixed(1)}</strong>/5
            </span>
          </div>
        </div>

        {/* Price - from backend data */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl text-gray-900 dark:text-gray-100">
            $ {salePrice.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
              $ {originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Stock Status - from backend data */}
        {stock !== undefined && (
          <div className="mt-2">
            <span className={`text-xs px-2 py-1 rounded ${
              isInStock 
                ? 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300' 
                : 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300'
            }`}>
              {isInStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        )}

        {/* Category - from backend data */}
        {ImageData.category && (
          <div className="mt-2">
            <span className="text-xs px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300">
              {ImageData.category}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoustomCard;
