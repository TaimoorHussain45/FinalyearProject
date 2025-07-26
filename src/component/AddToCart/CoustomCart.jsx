import React from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { useCart } from "../../Context/CartContext";

const CoustomCart = () => {
  const { cartItems, toggleCart, removeFromCart } = useCart();

  return (
    <div className="mt-0">
      <div className="h-full w-full bg-white p-6 overflow-y-auto">
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center">Your cart is empty</p>
        ) : (
          cartItems.map((item, index) => (
            <div
              key={index}
              className="flex justify-between flex-wrap gap-4 border-b border-[#0000001A] py-4"
            >
              <div className="flex gap-3">
                <div className="">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-35 h-43 rounded"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm">
                    Color: {item.selectedColor?.name || "N/A"}
                  </p>
                  <p className="text-sm">
                    Size: {item.selectedSize?.size || "N/A"}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <p className="font-bold">
                      $
                      {(
                        Number(item.price || 0) * Number(item.count || 1)
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-8 items-end">
                <button
                  onClick={() =>
                    removeFromCart(
                      item.id,
                      item.selectedColor,
                      item.selectedSize
                    )
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  <RiDeleteBinLine size={24} />
                </button>
                <span className="text-sm font-medium">
                  Qty: {item.count || 1}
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
