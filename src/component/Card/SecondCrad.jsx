import React from "react";
import CoustomCard from "./CoustomCard";
import { AllProducts } from "../../constant/data";
const SecondCrad = () => {
  return (
    <>
      <div className="">
        <h1 className="text-center font-bold text-5xl my-5">TOP SELLING</h1>
        <div className="flex justify-around flex-wrap">
          {AllProducts.map((element, index) => (
            <div key={element.id} className="cursor-pointer">
              {element.id >= 5 && element.id <= 8 && (
                <a
                  href={`/productDetails/${element.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CoustomCard ImageData={element} />
                </a>
              )}
            </div>
          ))}
        </div>
        <div className=" mt-15 flex justify-center">
          <button className="font-medium text-base leading-[100% ] tracking-[0] w-64 border border-[#0000001A] rounded-[64px] py-4 px-14 gap-[12px] ">
            View All
          </button>
        </div>
      </div>
    </>
  );
};

export default SecondCrad;
