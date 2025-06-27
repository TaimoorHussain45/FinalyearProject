import React from "react";
import { Link } from "react-router-dom";
import CoustomCard from "./CoustomCard";
import { AllProducts } from "../../constant/data";

const FirstCard = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-center font-bold text-3xl md:text-4xl lg:text-5xl mb-8">
        NEW ARRIVALS
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {AllProducts.filter((element) => element.id <= 4).map((element) => (
          <div
            key={element.id}
            className="cursor-pointer transition-transform hover:scale-[1.02] duration-300"
          >
            <Link to={`/productDetails/${element.id}`}>
              <CoustomCard ImageData={element} />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          to="/Shop"
          className="font-medium text-base w-full sm:w-64 border border-[#0000001A] rounded-[64px] py-4 px-6 sm:px-14 hover:bg-black hover:text-white transition-colors duration-300 block text-center"
        >
          View All
        </Link>
      </div>
    </div>
  );
};

export default FirstCard;
