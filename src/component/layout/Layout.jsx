import React from "react";

const Layout = () => {
  return (
    <>
      <div className="flex mt-5 px-15 bg-gray-100 dark:bg-gray-800 w-full flex-wrap">
        <div className="w-[50%] mt-15">
          <div className="">
            <h1 className="font-bold md:text-[64px] sm:text-3xl md:leading-16 sm:leading-8 text-gray-900 dark:text-gray-100">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>
            <p className="font-normal text-base leading-7 text-gray-600 dark:text-gray-400 max-w-lg my-5">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>
          </div>
          <div className="my-5">
            <button className="bg-black w-48 text-white py-3 rounded-full font-medium text-base leading-[100%] tracking-normal">
              Shop Now
            </button>
          </div>
        </div>
        <div className="">
          <div className="flex">
            <div className=" mt-50">
              <img src="./Images/smallStar.png" alt="" />
            </div>
            <div className="">
              <img src="./Images/ModelImage.png" alt="" />
            </div>
            <div className="mt-5  ">
              <img src="./Images/BigStar.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;