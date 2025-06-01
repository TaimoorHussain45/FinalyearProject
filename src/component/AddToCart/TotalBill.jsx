import React from "react";
import { useCart } from "../../Context/CartContext";

const TotalBill = () => {
  const { cartItems } = useCart();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + (Number(item.price) || 0) * item.count,
    0
  );

  const totalDiscount = 20;

  const deliveryFee = 15;

  // Calculate the final total: subtotal minus the total savings, plus delivery fee
  const total = Math.max(0, subtotal - totalDiscount + deliveryFee);

  return (
    <div className="border border-[#0000001A] rounded-[20px] py-5 px-6 w-xl m-8">
      <h1 className="font-bold text-2xl">Order Summary</h1>

      <div className="flex justify-between mt-5 pt-5">
        <p className="text-[#00000099] text-2xl">Subtotal</p>
        <p>${subtotal.toFixed(2)}</p>
      </div>

      <div className="flex justify-between mt-5 pt-5">
        <p className="text-[#00000099] text-2xl">Discount</p>
        <p>-${totalDiscount}</p>
      </div>

      <div className="flex justify-between mt-5 pt-5">
        <p className="text-[#00000099] text-2xl">Delivery Fee</p>
        <p>+${deliveryFee.toFixed(2)}</p>
      </div>

      <hr className="text-[#0000001A] mt-5 pt-5" />

      <div className="flex justify-between mt-5">
        <p className="text-[#00000099] text-2xl font-bold">Total</p>
        <p className="font-bold text-2xl">${total.toFixed(2)}</p>
      </div>

      <div className="flex justify-between mt-5 pt-5">
        <input
          type="text"
          placeholder="Add promo code"
          className="border px-3 py-1 rounded-lg w-full mr-2"
        />
        <button className="bg-black text-white px-4 py-1 rounded-lg">
          Apply
        </button>
      </div>

      <div className="mt-5 bg-black text-white text-center py-3 rounded-lg cursor-pointer">
        Go to checkout
      </div>
    </div>
  );
};

export default TotalBill;
