import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import CustomCard from "./CoustomCard";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BASE_URL, IMAGE_BASE_URL, Routes } from "../../constant/api";

const FirstCard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const showToast = (title, message, type) => {
    if (type === "success") toast.success(`${title}: ${message}`);
    else if (type === "error") toast.error(`${title}: ${message}`);
    else toast(`${title}: ${message}`);
  };
  const navigate = useNavigate();
  const fetchProducts = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Unauthorized", "No token found", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(BASE_URL + Routes.GETALLPROUCTS, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-center font-bold text-3xl md:text-4xl lg:text-5xl mb-8">
        NEW ARRIVALS
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((element) => (
          <div
            key={element.id}
            className="cursor-pointer transition-transform hover:scale-[1.02] duration-300"
          >
            <Link to={`/productDetails/${element.id}`}>
              <CustomCard ImageData={element} />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button
          onClick={() => navigate("/OurProducts")}
          className="font-medium text-base w-full sm:w-64 border border-[#0000001A] rounded-[64px] py-4 px-6 sm:px-14 hover:bg-black hover:text-white transition-colors duration-300 block text-center"
        >
          View All
        </button>
      </div>
    </div>
  );
};

export default FirstCard;
