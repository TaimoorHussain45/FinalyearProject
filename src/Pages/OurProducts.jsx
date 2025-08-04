import React, { useState, useEffect } from "react";
// import axios from "axios"; // Removed direct axios import
import { Link, useSearchParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CoustomCard from "../component/Card/CoustomCard";
import { productService } from "../services/apiService"; // Import productService
// import { BASE_URL, IMAGE_BASE_URL, Routes } from "../constant/api"; // Removed unused imports
// import { AllProducts } from "../constant/data"; // Removed unused import

const OurProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();

  const showToast = (title, message, type) => {
    if (type === "success") toast.success(`${title}: ${message}`);
    else if (type === "error") toast.error(`${title}: ${message}`);
    else toast(`${title}: ${message}`);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getAllProducts(); // Use productService
      console.log("All products fetched:", response.products?.length || 0); // Adjusted log to match backend response structure
      console.log("Sample product:", response.products?.[0]); // Adjusted log
      setProducts(response.products || []); // Adjusted to match backend response structure
    } catch (error) {
      console.error("Error fetching products:", error);
      showToast("Error", "Failed to fetch products", "error");
    } finally {
      setLoading(false);
    }
  };

  // Filter products based on search query
  useEffect(() => {
    const searchQuery = searchParams.get('search');
    
    if (searchQuery) {
      const filtered = products.filter(product => 
        product.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [products, searchParams]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const searchQuery = searchParams.get('search');

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {searchQuery ? "Search Results" : "All Products"}
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                {searchQuery 
                  ? `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found for "${searchQuery}"`
                  : `Showing ${filteredProducts.length} products`
                }
              </p>
              {searchQuery && (
                <Link 
                  to="/products" 
                  className="inline-block mt-3 text-blue-600 hover:text-blue-800 font-medium"
                >
                  ← Back to all products
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="ml-4 text-gray-600">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {searchQuery ? "No products found" : "No products available"}
            </h2>
            <p className="text-gray-600 mb-4">
              {searchQuery 
                ? `We couldn't find any products matching "${searchQuery}"`
                : "There are currently no products in our catalog."
              }
            </p>
            {searchQuery && (
              <Link 
                to="/products" 
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Browse all products
              </Link>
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
    </div>
  );
};

export default OurProducts;
