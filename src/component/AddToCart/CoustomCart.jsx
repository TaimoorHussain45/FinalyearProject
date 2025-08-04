import React from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { useCart } from "../../Context/CartContext";
import { IMAGE_BASE_URL } from "../../constant/api";

const CoustomCart = () => {
  const { cartItems, removeFromCart, loading } = useCart();

  if (loading) {
    return (
      <div className="mt-0">
        <div className="h-full w-full bg-white p-6 overflow-y-auto">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading cart...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-0">
      <div className="h-full w-full bg-white p-6 overflow-y-auto">
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center">Your cart is empty</p>
        ) : (
          cartItems.map((item, index) => (
            <div
              key={item._id || index}
              className="flex justify-between flex-wrap gap-4 border-b border-[#0000001A] py-4"
            >
              <div className="flex gap-3">
                <div className="">
                  <img
                    src={
                      item.product?.images?.[0]?.url 
                        ? `${IMAGE_BASE_URL}Images/${item.product.images[0].url}` 
                        : '/placeholder-image.jpg'
                    }
                    alt={item.product?.title || 'Product'}
                    className="w-35 h-43 rounded object-cover"
                    onError={(e) => {
                      e.target.src = '/placeholder-image.jpg';
                    }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{item.product?.title || 'Product Title'}</h3>
                  <p className="text-sm text-gray-600">
                    Color: {item.selectedColor || "N/A"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Size: {item.selectedSize || "N/A"}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <p className="font-bold text-lg">
                      $
                      {(
                        Number(item.product?.price || 0) * Number(item.quantity || 1)
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-8 items-end">
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Remove from cart"
                >
                  <RiDeleteBinLine size={24} />
                </button>
                <span className="text-sm font-medium bg-gray-100 px-2 py-1 rounded">
                  Qty: {item.quantity || 1}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CoustomCart;
