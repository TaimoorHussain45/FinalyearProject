import React from "react";
import CoustomCard from "./CoustomCard";
import { Link } from "react-router-dom";

const FirstCard = ({ allProducts }) => {
  return (
    <div>
      <h1 className="text-center font-bold text-5xl my-5">NEW ARRIVALS</h1>

      <div className="flex justify-around flex-wrap gap-4">
        {allProducts
          .filter((element) => element.id <= 4)
          .map((element) => (
            <div key={element.id} className="cursor-pointer">
              <Link
                to={`/productDetails/${element.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CoustomCard ImageData={element} />
              </Link>
            </div>
          ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Link to="/Shop">
          <button className="font-medium text-base leading-[100%] tracking-[0] w-64 border border-[#0000001A] rounded-[64px] py-4 px-14 gap-[12px]">
            View All
          </button>
        </Link>
      </div>
    </div>
  );
};

export default FirstCard;
