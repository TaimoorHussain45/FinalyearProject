import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { promoCodeService } from "../../services/apiService";

const TotalBill = () => {
  const navigate = useNavigate();
  const { cartItems, loading } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  // Helper function to parse price strings safely
  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    const num = parseFloat(String(price).replace(/[^0-9.-]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const price = parsePrice(item.product?.price || 0);
    const quantity = item.quantity !== undefined ? Math.max(0, Number(item.quantity)) : 1;
    return acc + price * quantity;
  }, 0);

  const totalDiscount = cartItems.reduce((acc, item) => {
    const originalPrice = parsePrice(item.product?.price || 0);
    const discountedPrice = parsePrice(item.product?.discountPrice || originalPrice);
    const quantity = item.quantity !== undefined ? Math.max(0, Number(item.quantity)) : 1;
    return acc + (originalPrice - discountedPrice) * quantity;
  }, 0);

  const deliveryFee = subtotal > 0 ? 15 : 0;
  const promoDiscount = appliedPromo ? appliedPromo.discount : 0;
  const total = subtotal - totalDiscount - promoDiscount + deliveryFee;

  const handleApplyPromoCode = async () => {
    if (!promoCode.trim()) {
      return;
    }

    setIsValidating(true);
    try {
      const response = await promoCodeService.validatePromoCode(promoCode, subtotal);
      setAppliedPromo(response.promoCode);
      setPromoCode(""); // Clear input after successful application
    } catch {
      // Error is already handled by the service
    } finally {
      setIsValidating(false);
    }
  };

  const handleRemovePromoCode = () => {
    setAppliedPromo(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleApplyPromoCode();
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-[20px] py-5 px-6 w-xl m-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-[20px] py-5 px-6 w-xl m-8">
      <h1 className="font-bold text-2xl text-gray-900 dark:text-gray-100">Order Summary</h1>

      <div className="flex justify-between mt-5 pt-5">
        <p className="text-gray-500 dark:text-gray-400 text-2xl">Subtotal</p>
        <p className="text-gray-900 dark:text-gray-100">${subtotal.toFixed(2)}</p>
      </div>

      {totalDiscount > 0 && (
        <div className="flex justify-between mt-5 pt-5">
          <p className="text-gray-500 dark:text-gray-400 text-2xl">Product Discount</p>
          <p className="text-green-600">-${totalDiscount.toFixed(2)}</p>
        </div>
      )}

      {appliedPromo && (
        <div className="flex justify-between mt-5 pt-5">
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-2xl">Promo Code</p>
            <p className="text-sm text-green-600">{appliedPromo.code} - {appliedPromo.description}</p>
          </div>
          <div className="text-right">
            <p className="text-green-600">-${promoDiscount.toFixed(2)}</p>
            <button
              onClick={handleRemovePromoCode}
              className="text-red-500 text-sm hover:text-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {deliveryFee > 0 && (
        <div className="flex justify-between mt-5 pt-5">
          <p className="text-gray-500 dark:text-gray-400 text-2xl">Delivery Fee</p>
          <p className="text-gray-900 dark:text-gray-100">+${deliveryFee.toFixed(2)}</p>
        </div>
      )}

      <hr className="border-gray-200 dark:border-gray-700 mt-5 pt-5" />

      <div className="flex justify-between mt-5">
        <p className="text-gray-500 dark:text-gray-400 text-2xl font-bold">Total</p>
        <p className="font-bold text-2xl text-gray-900 dark:text-gray-100">${Math.max(0, total).toFixed(2)}</p>
      </div>

      {!appliedPromo && (
        <div className="flex justify-between mt-5 pt-5">
          <input
            type="text"
            placeholder="Add promo code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            onKeyPress={handleKeyPress}
            className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-3 py-1 rounded-lg w-full mr-2"
            disabled={isValidating}
          />
          <button 
            onClick={handleApplyPromoCode}
            disabled={!promoCode.trim() || isValidating}
            className="bg-primary-600 text-white px-4 py-1 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isValidating ? 'Applying...' : 'Apply'}
          </button>
        </div>
      )}

      <button 
        onClick={handleCheckout}
        className="mt-5 w-full bg-primary-600 text-white text-center py-3 rounded-lg cursor-pointer hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={cartItems.length === 0}
      >
        {cartItems.length === 0 ? 'Cart is empty' : 'Go to checkout'}
      </button>
    </div>
  );
};

export default TotalBill;
