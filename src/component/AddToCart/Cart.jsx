import React from "react";
import CoustomCart from "./CoustomCart";
import TotalBill from "./TotalBill";

const Cart = () => {
  return (
    <>
      <h2 className="text-2xl font-bold mx-15 text-gray-900 dark:text-gray-100">Your Cart</h2>
      <div className="flex justify-evenly flex-wrap">
        <div className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-[20px] py-5 px-6 w-xl m-8">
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
