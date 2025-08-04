import React, { useState, useEffect } from 'react';
import { FaFilter, FaTimes, FaSort, FaStar } from 'react-icons/fa';

const ProductFilters = ({ 
  filters, 
  setFilters, 
  onApplyFilters, 
  onClearFilters,
  showFilters,
  setShowFilters 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  // Persist filter visibility state in localStorage
  useEffect(() => {
    const savedShowFilters = localStorage.getItem('showFilters');
    if (savedShowFilters !== null) {
      setShowFilters(JSON.parse(savedShowFilters));
    }
  }, [setShowFilters]);

  useEffect(() => {
    localStorage.setItem('showFilters', JSON.stringify(showFilters));
  }, [showFilters]);

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleApplyFilters = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      priceRange: [0, 10000],
      sizes: [],
      colors: [],
      rating: 0,
      sortBy: 'newest',
      inStock: false
    };
    setLocalFilters(clearedFilters);
    setFilters(clearedFilters);
    onClearFilters();
  };

  const priceRanges = [
    { label: 'Under $50', range: [0, 50] },
    { label: '$50 - $100', range: [50, 100] },
    { label: '$100 - $200', range: [100, 200] },
    { label: '$200 - $500', range: [200, 500] },
    { label: 'Over $500', range: [500, 10000] }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
  const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Brown', 'Gray'];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name', label: 'Name A-Z' }
  ];

  // Keyboard shortcut for toggling filters (Ctrl/Cmd + F)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        setShowFilters(!showFilters);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showFilters]);

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-10">

      {/* Desktop Filters */}
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
        showFilters ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Price Range */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <FaFilter className="w-4 h-4" />
                  Price Range
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <label key={index} className="flex items-center">
                      <input
                        type="radio"
                        name="priceRange"
                        checked={localFilters.priceRange[0] === range.range[0] && localFilters.priceRange[1] === range.range[1]}
                        onChange={() => handleFilterChange('priceRange', range.range)}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Sizes</h3>
                <div className="grid grid-cols-2 gap-2">
                  {sizes.map((size) => (
                    <label key={size} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localFilters.sizes.includes(size)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('sizes', [...localFilters.sizes, size]);
                          } else {
                            handleFilterChange('sizes', localFilters.sizes.filter(s => s !== size));
                          }
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Colors</h3>
                <div className="grid grid-cols-2 gap-2">
                  {colors.map((color) => (
                    <label key={color} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localFilters.colors.includes(color)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('colors', [...localFilters.colors, color]);
                          } else {
                            handleFilterChange('colors', localFilters.colors.filter(c => c !== color));
                          }
                        }}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating & Sort */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <FaStar className="w-4 h-4" />
                  Rating & Sort
                </h3>
                
                {/* Rating Filter */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Minimum Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleFilterChange('rating', star)}
                        className={`p-1 rounded ${
                          localFilters.rating >= star ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        <FaStar className="w-5 h-5" />
                      </button>
                    ))}
                    {localFilters.rating > 0 && (
                      <button
                        onClick={() => handleFilterChange('rating', 0)}
                        className="text-gray-500 hover:text-gray-700 text-sm"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Sort Options */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Sort By</label>
                  <select
                    value={localFilters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* In Stock Only */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={localFilters.inStock}
                    onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
                </div>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-between items-center border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {filters.sizes.length + filters.colors.length + (filters.rating > 0 ? 1 : 0)} active filters
                </span>
                {(filters.sizes.length > 0 || filters.colors.length > 0 || filters.rating > 0) && (
                  <button
                    onClick={handleClearFilters}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApplyFilters}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters; 