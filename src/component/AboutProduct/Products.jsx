import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import { useCart } from "../../Context/CartContext";
import { toast } from "react-toastify";

const Products = ({ Data }) => {
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [count, setCount] = useState(1);
  const [adding, setAdding] = useState(false);

  const { cartItems, addToCart } = useCart();
  const navigate = useNavigate();

  const hasColors = Boolean(Data?.colors?.length);
  const hasSizes = Boolean(Data?.sizes?.length);

  useEffect(() => {
    if (!Data) return;
    setSelectedColor(Data.colors?.length ? Data.colors[0] : null);
    setSelectedSize(Data.sizes?.length ? Data.sizes[0] : null);
    setCount(1);
  }, [Data?._id]);

  const canAddToCart = () => {
    if (hasColors && !selectedColor) return false;
    if (hasSizes && !selectedSize) return false;
    return Boolean(Data?._id || Data?.id);
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please sign in to add items to your cart");
      setTimeout(() => navigate("/SignIn"), 1500);
      return;
    }

    if (hasColors && !selectedColor) {
      toast.warning("Please select a color");
      return;
    }

    if (hasSizes && !selectedSize) {
      toast.warning("Please select a size");
      return;
    }

    if (adding) return;

    setAdding(true);
    try {
      const { skipped } = await addToCart({
        product: Data._id || Data.id,
        quantity: count,
        selectedColor: selectedColor?.name || selectedColor || undefined,
        selectedSize: selectedSize?.size || selectedSize || undefined,
      });
      if (skipped) return;
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
      {/* Color Selection */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Select Color</h3>
        {hasColors ? (
          <div className="flex flex-wrap gap-2">
            {Data.colors.map((color, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg transition-all ${
                  selectedColor?.name === color.name
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                    : "border-gray-300 dark:border-gray-600 hover:border-blue-500"
                }`}
              >
                <div
                  className="w-6 h-6 rounded-full border border-gray-300 dark:border-gray-600"
                  style={{ backgroundColor: color.hexCode }}
                />
                <span className="text-sm text-gray-900 dark:text-gray-100">{color.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400">No color options for this product</p>
        )}
      </div>

      {/* Size Selection */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Select Size</h3>
        {hasSizes ? (
          <div className="flex flex-wrap gap-2">
            {Data.sizes.map((size, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedSize(size)}
                disabled={size.available === false}
                className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                  selectedSize?.size === size.size
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-gray-900 dark:text-gray-100"
                    : size.available !== false
                    ? "border-gray-300 dark:border-gray-600 hover:border-blue-500 text-gray-900 dark:text-gray-100"
                    : "border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                }`}
              >
                {size.size}
                {size.available === false && " (Out of Stock)"}
                {size.stock != null && size.available !== false && (
                  <span className="ml-1 text-xs text-gray-500">({size.stock} left)</span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400">No size options for this product</p>
        )}
      </div>

      {/* Quantity Selection */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Quantity</h3>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setCount(Math.max(1, count - 1))}
            className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
            disabled={count <= 1}
          >
            <FaMinus className="w-4 h-4" />
          </button>
          <span className="text-lg font-medium min-w-[3rem] text-center text-gray-900 dark:text-gray-100">{count}</span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <FaPlus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding || !canAddToCart()}
          className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {adding ? "Adding..." : "Add to Cart"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors relative text-gray-900 dark:text-gray-100"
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

      {cartItems.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in cart
        </div>
      )}
    </div>
  );
};

export default Products;
