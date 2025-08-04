import React from "react";
import CoustomCart from "./CoustomCart";
import { useCart } from "../../Context/CartContext";
import TotalBill from "./TotalBill";

const Cart = () => {
  const { cartItems, loading } = useCart();

  return (
    <>
      <h2 className="text-2xl font-bold mx-15">Your Cart</h2>
      <div className="flex justify-evenly flex-wrap">
        <div className=" border border-[#0000001A] rounded-[20px] py-5 px-6 w-xl m-8">
          <div className="">
            <CoustomCart />
          </div>
        </div>
        <div className="my-15">
          <TotalBill />
        </div>
      </div>
      
     
    </>
  );
};

export default Cart;
