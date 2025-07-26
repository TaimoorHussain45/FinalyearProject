import React, { useState, useEffect } from "react";
import axios from "axios";
import CoustomCard from "../component/Card/CoustomCard";
import { BASE_URL, IMAGE_BASE_URL, Routes } from "../constant/api";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

const Men = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT);

      // Debugging: Log the response to see what's coming from the API
      console.log("API Response:", response);

      if (response.data && response.data.data) {
        const menProducts = response.data.data.filter(
          (product) => product.category === "Men"
        );

        // Debugging: Log the filtered products
        console.log("Filtered Men Products:", menProducts);

        if (menProducts.length === 0) {
          toast.info("No men's products found in the database.");
        }
        setProducts(menProducts);
      } else {
        toast.error("Invalid data structure received from API");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error(`Failed to load products: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex justify-evenly flex-wrap">
      <ToastContainer />
      {loading ? (
        <p className="text-lg font-medium">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-lg font-medium">No men's products available.</p>
      ) : (
        products.map((element) => (
          <div key={element._id || element.id} className="cursor-pointer">
            <a
              href={`/productDetails/${element._id || element.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CoustomCard ImageData={element} />
            </a>
          </div>
        ))
      )}
    </div>
  );
};

export default Men;
