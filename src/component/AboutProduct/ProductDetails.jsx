import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Products from "./Products";
import { Routes, BASE_URL } from "../../constant/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetails = () => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { productId } = useParams();

  const getProductById = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Unauthorized: No token found");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProductData(response.data.data);
      console.log(response);
    } catch (error) {
      console.error("Error details:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to fetch product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductById();
  }, [productId]);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      {loading ? (
        <p className="text-center mt-10 text-blue-500">Loading...</p>
      ) : !productData ? (
        <p className="text-center mt-10 text-red-500">Product not found</p>
      ) : (
        <Products Data={productData} />
      )}
    </>
  );
};

export default ProductDetails;
