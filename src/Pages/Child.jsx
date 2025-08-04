import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CoustomCard from "../component/Card/CoustomCard";
import ProductFilters from "../component/Filters/ProductFilters";
import { productService } from "../services/apiService";
import { filterProducts, sortProducts, getFilterStats } from "../utils/filterUtils";
import { FaFilter, FaTimes } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify"; // Add toast and ToastContainer import

const Child = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: [0, 10000],
    sizes: [],
    colors: [],
    rating: 0,
    sortBy: 'newest',
    inStock: false
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getAllProducts({ category: "Child" }); // Fetch only Children's products from API
      const childrenProducts = response.products; // Access products from response.products

      if (childrenProducts.length === 0) {
        toast.info("No children's products found."); // Use toast for consistency
      }
      
      setAllProducts(childrenProducts);
      setFilteredProducts(childrenProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error(`Failed to load products: ${error.message}`); // Use toast for error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    let filtered = filterProducts(allProducts, filters);
    filtered = sortProducts(filtered, filters.sortBy);
    setFilteredProducts(filtered);
  }, [allProducts, filters]);

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      priceRange: [0, 10000],
      sizes: [],
      colors: [],
      rating: 0,
      sortBy: 'newest',
      inStock: false
    });
  };

  const filterStats = getFilterStats(allProducts, filteredProducts);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Children's Collection</h1>
              <p className="mt-2 text-sm text-gray-600">
                Showing {filterStats.filtered} of {filterStats.total} products
                {filterStats.percentage < 100 && ` (${filterStats.percentage}% of total)`}
              </p>
            </div>
            
            {/* Filter Controls */}
            <div className="mt-4 sm:mt-0 flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-gray-500">
                  Total Products: {allProducts.length}
                </p>
              </div>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors relative group"
                title="Toggle Filters (Ctrl+F)"
              >
                <FaFilter className="w-4 h-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                  Ctrl+F
                </span>
              </button>
              
              {(filters.sizes.length > 0 || filters.colors.length > 0 || filters.rating > 0) && (
                <button
                  onClick={handleClearFilters}
                  className="flex items-center gap-2 px-3 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <FaTimes className="w-4 h-4" />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <ProductFilters
        filters={filters}
        setFilters={setFilters}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
      />

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg font-medium text-gray-500">
              {allProducts.length === 0 ? "No children's products available." : "No products match your filters."}
            </p>
            {allProducts.length > 0 && (
              <button
                onClick={handleClearFilters}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((element) => (
              <div key={element._id || element.id} className="cursor-pointer transition-transform hover:scale-105">
                <Link to={`/productDetails/${element._id || element.id}`}>
            <CoustomCard ImageData={element} />
                </Link>
        </div>
      ))}
          </div>
        )}
      </div>
      <ToastContainer /> {/* Add ToastContainer */}
    </div>
  );
};
export default Child;
