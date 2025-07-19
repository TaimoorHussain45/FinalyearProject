import React, { useState, useEffect } from "react";
import axios from "axios";
import CoustomCard from "../component/Card/CoustomCard";
import { BASE_URL, IMAGE_BASE_URL, Routes } from "../constant/api";

const Women = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(BASE_URL + Routes.ADDPRODUCT);
      // Filter for women's products if Category is available
      const womenProducts = response.data.data.filter(
        (product) => product.Category === "Women"
      );
      setProducts(womenProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex justify-evenly flex-wrap">
      {loading ? (
        <p className="text-lg font-medium">Loading products...</p>
      ) : (
        products.map((element) => (
          <div key={element._id || element.id} className="cursor-pointer">
            <a
              href={`/productDetails/${element._id || element.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="w-40 h-40 object-cover rounded-md border-2 border-gray-200"
                src={`${IMAGE_BASE_URL}uploads/${element.imagePublicId}`}
                alt={element.title}
              />
              {/* <CoustomCard ImageData={element} /> */}
            </a>
          </div>
        ))
      )}
    </div>
  );
};

export default Women;
