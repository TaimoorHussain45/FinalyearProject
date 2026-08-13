import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import CustomCard from "./CoustomCard";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { productService } from "../../services/apiService";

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
    setLoading(true);
    try {
      const response = await productService.getNewProducts();
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching new products:", error);
      showToast("Error", "Failed to fetch new products", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-center font-bold text-3xl md:text-4xl lg:text-5xl mb-8 text-gray-900 dark:text-gray-100">
        NEW ARRIVALS
      </h1>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((element) => (
              <div
                key={element._id || element.id}
                className="cursor-pointer transition-transform hover:scale-[1.02] duration-300"
              >
                <Link to={`/productDetails/${element._id || element.id}`}>
                  <CustomCard ImageData={element} />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              onClick={() => navigate("/products")}
              className="font-medium text-base w-full sm:w-64 border border-border-subtle rounded-[64px] py-4 px-6 sm:px-14 hover:bg-black hover:text-white transition-colors duration-300 block text-center"
            >
              View All
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No new products available at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default FirstCard;
