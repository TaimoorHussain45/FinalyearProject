// Utility functions for filtering and sorting products

export const filterProducts = (products, filters) => {
  if (!products || !Array.isArray(products)) return [];

  return products.filter(product => {
    // Price range filter
    const productPrice = product.discountPrice || product.price;
    if (productPrice < filters.priceRange[0] || productPrice > filters.priceRange[1]) {
      return false;
    }

    // Size filter
    if (filters.sizes.length > 0) {
      const productSizes = product.sizes?.map(s => s.size) || [];
      const hasMatchingSize = filters.sizes.some(size => productSizes.includes(size));
      if (!hasMatchingSize) return false;
    }

    // Color filter
    if (filters.colors.length > 0) {
      const productColors = product.colors?.map(c => c.name) || [];
      const hasMatchingColor = filters.colors.some(color => 
        productColors.some(productColor => 
          productColor.toLowerCase().includes(color.toLowerCase())
        )
      );
      if (!hasMatchingColor) return false;
    }

    // Rating filter
    if (filters.rating > 0) {
      const productRating = product.rating?.average || 0;
      if (productRating < filters.rating) return false;
    }

    // In stock filter
    if (filters.inStock) {
      const hasStock = product.sizes?.some(size => size.stock > 0) || false;
      if (!hasStock) return false;
    }

    return true;
  });
};

export const sortProducts = (products, sortBy) => {
  if (!products || !Array.isArray(products)) return [];

  const sortedProducts = [...products];

  switch (sortBy) {
    case 'newest':
      return sortedProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    case 'oldest':
      return sortedProducts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    
    case 'price-low':
      return sortedProducts.sort((a, b) => {
        const priceA = a.discountPrice || a.price;
        const priceB = b.discountPrice || b.price;
        return priceA - priceB;
      });
    
    case 'price-high':
      return sortedProducts.sort((a, b) => {
        const priceA = a.discountPrice || a.price;
        const priceB = b.discountPrice || b.price;
        return priceB - priceA;
      });
    
    case 'rating':
      return sortedProducts.sort((a, b) => {
        const ratingA = a.rating?.average || 0;
        const ratingB = b.rating?.average || 0;
        return ratingB - ratingA;
      });
    
    case 'name':
      return sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
    
    default:
      return sortedProducts;
  }
};

export const getFilterStats = (products, filteredProducts) => {
  return {
    total: products.length,
    filtered: filteredProducts.length,
    percentage: products.length > 0 ? Math.round((filteredProducts.length / products.length) * 100) : 0
  };
};

export const getAvailableFilters = (products) => {
  const availableSizes = new Set();
  const availableColors = new Set();
  let minPrice = Infinity;
  let maxPrice = 0;

  products.forEach(product => {
    // Collect sizes
    if (product.sizes) {
      product.sizes.forEach(size => {
        if (size.stock > 0) {
          availableSizes.add(size.size);
        }
      });
    }

    // Collect colors
    if (product.colors) {
      product.colors.forEach(color => {
        availableColors.add(color.name);
      });
    }

    // Track price range
    const price = product.discountPrice || product.price;
    if (price < minPrice) minPrice = price;
    if (price > maxPrice) maxPrice = price;
  });

  return {
    sizes: Array.from(availableSizes).sort(),
    colors: Array.from(availableColors).sort(),
    priceRange: [minPrice === Infinity ? 0 : minPrice, maxPrice]
  };
}; 