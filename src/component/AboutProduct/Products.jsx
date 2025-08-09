import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import { useCart } from "../../Context/CartContext";
import { toast } from "react-toastify";

const Products = ({ Data }) => {
  const [selectedColor, setSelectedColor] = useState(
    Data?.colors?.length > 0 ? Data.colors[0] : null
  );
  const [selectedSize, setSelectedSize] = useState(
    Data?.sizes?.length > 0 ? Data.sizes[0] : null
  );
  const [count, setCount] = useState(1);
  const [adding, setAdding] = useState(false);

  const { cartItems, addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please sign in to add items to your cart", {
        position: "top-right",
        autoClose: 2000,
      });
      setTimeout(() => {
        navigate("/SignIn");
      }, 2000);
      return;
    }

    if (!selectedColor || !selectedSize) {
      toast.warning("Please select both color and size before adding to cart", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    setAdding(true);
    try {
      addToCart({
        product: Data._id || Data.id,
        quantity: count,
        selectedColor: selectedColor.name || selectedColor,
        selectedSize: selectedSize.size || selectedSize,
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="border-t pt-6 mt-6">
      {/* Color Selection */}
      {Data?.colors && Data.colors.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Select Color</h3>
          <div className="flex gap-2">
            {Data.colors.map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedColor(color)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg transition-all ${
                  selectedColor?.name === color.name
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 hover:border-blue-500"
                }`}
              >
                <div
                  className="w-6 h-6 rounded-full border"
                  style={{ backgroundColor: color.hexCode }}
                ></div>
                <span className="text-sm">{color.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size Selection */}
      {Data?.sizes && Data.sizes.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Select Size</h3>
          <div className="flex gap-2">
            {Data.sizes.map((size, index) => (
              <button
                key={index}
                onClick={() => setSelectedSize(size)}
                disabled={!size.available}
                className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                  selectedSize?.size === size.size
                    ? "border-blue-500 bg-blue-50"
                    : size.available
                    ? "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                    : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                {size.size} {!size.available && "(Out of Stock)"}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity Selection */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Quantity</h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCount(Math.max(1, count - 1))}
            className="p-2 border rounded-lg hover:bg-gray-50"
            disabled={count <= 1}
          >
            <FaMinus className="w-4 h-4" />
          </button>
          <span className="text-lg font-medium min-w-[3rem] text-center">{count}</span>
          <button
            onClick={() => setCount(count + 1)}
            className="p-2 border rounded-lg hover:bg-gray-50"
          >
            <FaPlus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <div className="flex gap-4">
        <button
          onClick={handleAddToCart}
          disabled={adding || !selectedColor || !selectedSize}
          className="flex-1 bg-black text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {adding ? "Adding..." : "Add to Cart"}
        </button>
        
        <button 
          onClick={() => navigate("/cart")}
          className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
          title="View Cart"
        >
          <LuShoppingCart className="w-6 h-6" />
          {cartItems.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.length}
            </span>
          )}
        </button>
      </div>

      {/* Cart Items Count */}
      {cartItems.length > 0 && (
        <div className="mt-4 text-sm text-gray-600">
          {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in cart
        </div>
      )}
    </div>
  );
};

export default Products;
