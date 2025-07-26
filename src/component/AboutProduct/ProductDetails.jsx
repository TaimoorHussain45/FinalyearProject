import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Products from "./Products";
import { Routes, BASE_URL } from "../../constant/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetails = () => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { productId } = useParams();
  const navigate = useNavigate();

  const getProductById = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to view product details");
      navigate("/login");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `${BASE_URL}${Routes.GETPRODUCTBYID}${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.data.data) {
        throw new Error("Product data not found");
      }

      // Ensure colors and sizes are arrays, default to empty arrays if not provided
      setProductData({
        ...response.data.data,
        colors: response.data.data.colors || [],
        sizes: response.data.data.sizes || [],
      });
    } catch (error) {
      console.error("Error fetching product:", error);
      setError(
        error.response?.data?.message || "Failed to fetch product details"
      );

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [productId, navigate]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      if (productId) {
        await getProductById();
      }
    };

    fetchData();

    return () => controller.abort();
  }, [productId, getProductById]);
  console.log(productData);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-pulse flex space-x-4">
          <div className="flex-1 space-y-6 py-1">
            <div className="h-10 bg-gray-300 rounded w-3/4"></div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div className="h-5 bg-gray-300 rounded col-span-2"></div>
                <div className="h-5 bg-gray-300 rounded col-span-1"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="text-center mt-10">
        <p className="text-gray-500">Product not found</p>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <Products Data={productData} />
    </>
  );
};

export default ProductDetails;
