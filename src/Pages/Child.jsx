import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import CoustomCard from "../component/Card/CoustomCard";
import { BASE_URL, IMAGE_BASE_URL, Routes } from "../constant/api";
const Child = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT);
      console.log("Full API response:", response); // Debug full response

      // Check if response.data exists and has data array
      if (response.data && Array.isArray(response.data.data)) {
        const childrenProducts = response.data.data.filter(
          (product) => product.category && product.category === "Child"
        );
        console.log("Filtered children products:", childrenProducts); // Debug filtered data
        setProducts(childrenProducts);
      } else {
        setError("Invalid API response structure");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (error) {
    return <p className="text-lg font-medium text-red-500">Error: {error}</p>;
  }

  if (loading) {
    return <p className="text-lg font-medium">Loading products...</p>;
  }

  if (products.length === 0 && !loading) {
    return <p className="text-lg font-medium">No children products found.</p>;
  }

  return (
    <div className="flex justify-evenly flex-wrap">
      {products.map((element) => (
        <div key={element._id || element.id} className="cursor-pointer">
          <a
            href={`/productDetails/${element._id || element.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CoustomCard ImageData={element} />
          </a>
        </div>
      ))}
    </div>
  );
};
export default Child;
