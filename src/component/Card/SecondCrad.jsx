import React from "react";
import { Link } from "react-router-dom";
import CoustomCard from "./CoustomCard";
import { AllProducts } from "../../constant/data";

const SecondCrad = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-center font-bold text-3xl md:text-4xl lg:text-5xl mb-8">
        TOP SELLING
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {AllProducts.filter(
          (element) => element.id >= 5 && element.id <= 8
        ).map((element) => (
          <div
            key={element.id}
            className="cursor-pointer transition-transform hover:scale-105"
          >
            <Link to={`/productDetails/${element.id}`} className="block h-full">
              <CoustomCard ImageData={element} />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button className="font-medium text-base w-full sm:w-64 border border-[#0000001A] rounded-[64px] py-4 px-6 sm:px-14 hover:bg-black hover:text-white transition-colors duration-300">
          View All
        </button>
      </div>
    </div>
  );
};

export default SecondCrad;
