import React, { useState } from "react";
import Star from "./Star";
import { IMAGE_BASE_URL } from "../../constant/api";

// Placeholder Image Component - Only shown when absolutely no image data exists
const PlaceholderImage = ({ productTitle }) => (
  <div className="w-full h-full flex items-center justify-center bg-gray-200">
    <div className="text-center text-gray-500">
      <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <p className="text-sm font-medium">{productTitle || "Product Image"}</p>
    </div>
  </div>
);

const CoustomCard = ({ ImageData }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Validate that we have real product data from backend
  if (!ImageData || typeof ImageData !== 'object') {
    return null;
  }

  // Get the main image from backend data
  const getMainImage = () => {
    // Check if images array exists and has items (from backend)
    if (ImageData.images && Array.isArray(ImageData.images) && ImageData.images.length > 0) {
      // First, try to find the main image
      const mainImage = ImageData.images.find(img => img.isMain === true);
      if (mainImage && mainImage.url) {
        // Handle different URL formats from backend
        let imageUrl;
        if (mainImage.url.startsWith('http')) {
          // Full URL already provided
          imageUrl = mainImage.url;
        } else if (mainImage.url.startsWith('/')) {
          // Path starting with /
          imageUrl = `${IMAGE_BASE_URL}${mainImage.url}`;
        } else {
          // Just filename - try both /Images/ and /uploads/ paths
          imageUrl = `${IMAGE_BASE_URL}Images/${mainImage.url}`;
        }
        return imageUrl;
      }
      
      // Fallback to first image if no main image found
      const firstImage = ImageData.images[0];
      if (firstImage && firstImage.url) {
        // Handle different URL formats from backend
        let imageUrl;
        if (firstImage.url.startsWith('http')) {
          // Full URL already provided
          imageUrl = firstImage.url;
        } else if (firstImage.url.startsWith('/')) {
          // Path starting with /
          imageUrl = `${IMAGE_BASE_URL}${firstImage.url}`;
        } else {
          // Just filename - try both /Images/ and /uploads/ paths
          imageUrl = `${IMAGE_BASE_URL}Images/${firstImage.url}`;
        }
        return imageUrl;
      }
    }

    // Legacy support for old data structure (from backend)
    if (ImageData.imagePath) {
      const imageUrl = `${IMAGE_BASE_URL}${ImageData.imagePath}`;
      return imageUrl;
    }

    // Try to construct image path from product title
    if (ImageData.title) {
      // Try common image patterns based on product title
      const possiblePaths = [
        `/Images/${ImageData.title.replace(/\s+/g, '')}.png`,
        `/Images/${ImageData.title.replace(/\s+/g, '')}.jpg`,
        `/Images/${ImageData.title.replace(/\s+/g, '')}.jpeg`,
        `/uploads/${ImageData.title.replace(/\s+/g, '')}.png`,
        `/uploads/${ImageData.title.replace(/\s+/g, '')}.jpg`,
        `/uploads/${ImageData.title.replace(/\s+/g, '')}.jpeg`
      ];
      
      for (const path of possiblePaths) {
        const imageUrl = `${IMAGE_BASE_URL}${path}`;
        return imageUrl;
      }
    }

    // If no image found, return null to show placeholder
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
    setImageError(false);
  };

  const handleImageError = (e) => {
    setImageError(true);
    setImageLoading(false);
  };

  const rating = getRating();
  const imageSrc = getMainImage();
  const { stock, isInStock } = getStockInfo();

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
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={ImageData.title || "Product Image"}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imageLoading ? 'opacity-0' : 'opacity-100'
              } ${imageError ? 'hidden' : ''}`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          ) : null}
          
          {/* Show placeholder when no image data exists */}
          {(!imageSrc || imageError) && <PlaceholderImage productTitle={ImageData.title} />}
        </div>

        {/* Discount Badge - only show if discountPrice exists in backend data */}
        {ImageData.discountPrice && ImageData.discountPrice > 0 && (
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
            <span className="ml-2 text-sm text-gray-600">
              <strong>{rating.toFixed(1)}</strong>/5
            </span>
          </div>
        </div>

        {/* Price - from backend data */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl text-gray-900">
            $ {ImageData.price?.toLocaleString()}
          </span>
          {ImageData.discountPrice && ImageData.discountPrice > 0 && (
            <span className="text-sm text-gray-500 line-through">
              $ {ImageData.discountPrice?.toLocaleString()}
            </span>
          )}
        </div>

        {/* Stock Status - from backend data */}
        {stock !== undefined && (
          <div className="mt-2">
            <span className={`text-xs px-2 py-1 rounded ${
              isInStock 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {isInStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        )}

        {/* Category - from backend data */}
        {ImageData.category && (
          <div className="mt-2">
            <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-800">
              {ImageData.category}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoustomCard;
