import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CoustomCard from "../component/Card/CoustomCard";
import { BASE_URL, IMAGE_BASE_URL, Routes } from "../constant/api";
import { AllProducts } from "../constant/data";

const OurProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const showToast = (title, message, type) => {
    if (type === "success") toast.success(`${title}: ${message}`);
    else if (type === "error") toast.error(`${title}: ${message}`);
    else toast(`${title}: ${message}`);
  };

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Unauthorized", "No token found", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT, {
        // headers: {
        //   Authorization: `Bearer ${token}`,
        // },
      });
      setProducts(response.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      showToast("Error", "Failed to fetch products", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col items-center px-4 py-10">
      <ToastContainer />
      {loading ? (
        <p className="text-lg font-medium">Loading products...</p>
      ) : (
        <div className="flex justify-evenly flex-wrap gap-6 w-full">
          {products.map((element, index) => (
            <div
              key={`${element._id || element.id}-${index}`}
              className="cursor-pointer"
            >
              <Link to={`/productDetails/${element._id || element.id}`}>
                <img
                  className="w-40 h-40 object-cover rounded-md border-2 border-gray-200"
                  src={`${IMAGE_BASE_URL}uploads/${element.imagePublicId}`}
                />
                {/* <CoustomCard  ImageData={element} /> */}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OurProducts;
