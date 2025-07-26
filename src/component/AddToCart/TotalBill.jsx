import React from "react";
import { useCart } from "../../Context/CartContext";

const TotalBill = () => {
  const { cartItems } = useCart();

  // Helper function to parse price strings safely
  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    const num = parseFloat(String(price).replace(/[^0-9.-]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const price = parsePrice(item.price || 0);
    const quantity =
      item.count !== undefined ? Math.max(0, Number(item.count)) : 1;
    return acc + price * quantity;
  }, 0);

  const totalDiscount = cartItems.reduce((acc, item) => {
    const originalPrice = parsePrice(item.price || 0);
    const discountedPrice = parsePrice(item.discountPrice || originalPrice);
    const quantity =
      item.count !== undefined ? Math.max(0, Number(item.count)) : 1;
    return acc + (originalPrice - discountedPrice) * quantity;
  }, 0);

  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal - totalDiscount + deliveryFee;

  return (
    <div className="border border-[#0000001A] rounded-[20px] py-5 px-6 w-xl m-8">
      <h1 className="font-bold text-2xl">Order Summary</h1>

      <div className="flex justify-between mt-5 pt-5">
        <p className="text-[#00000099] text-2xl">Subtotal</p>
        <p>${subtotal.toFixed(2)}</p>
      </div>

      {totalDiscount > 0 && (
        <div className="flex justify-between mt-5 pt-5">
          <p className="text-[#00000099] text-2xl">Discount</p>
          <p className="text-green-600">-${totalDiscount.toFixed(2)}</p>
        </div>
      )}

      {deliveryFee > 0 && (
        <div className="flex justify-between mt-5 pt-5">
          <p className="text-[#00000099] text-2xl">Delivery Fee</p>
          <p>+${deliveryFee.toFixed(2)}</p>
        </div>
      )}

      <hr className="text-[#0000001A] mt-5 pt-5" />

      <div className="flex justify-between mt-5">
        <p className="text-[#00000099] text-2xl font-bold">Total</p>
        <p className="font-bold text-2xl">${Math.max(0, total).toFixed(2)}</p>
      </div>

      <div className="flex justify-between mt-5 pt-5">
        <input
          type="text"
          placeholder="Add promo code"
          className="border px-3 py-1 rounded-lg w-full mr-2"
        />
        <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800 transition">
          Apply
        </button>
      </div>

      <button className="mt-5 w-full bg-black text-white text-center py-3 rounded-lg cursor-pointer hover:bg-gray-800 transition">
        Go to checkout
      </button>
    </div>
  );
};

export default TotalBill;
