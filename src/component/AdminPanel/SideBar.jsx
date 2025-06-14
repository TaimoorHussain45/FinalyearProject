import React from "react";
import CoustomSideBar from "./CoustomsideBar";
import { IoMdHome } from "react-icons/io"; // Add this import
import { FaFileAlt } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import { BsFillCollectionFill } from "react-icons/bs";
import { FaShoppingBasket } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

const SideBar = () => {
  const Data = [
    {
      title: "Home",
      icons: <IoMdHome />,

      option2: "page1",
      option3: "page2",
      option4: "page3",
      option5: "page4",
    },
    {
      title: "Product",
      icons: <FaFileAlt />,

      option2: "page1",
      option3: "page2",
      option4: "page3",
      option5: "page4",
    },
    {
      title: "Application",
      icons: <BsFillCollectionFill />,

      option2: "page1",
      option3: "page2",
      option4: "page3",
      option5: "page4",
    },
    {
      title: "Authentication",
      icons: <IoShieldCheckmark />,

      option2: "page1",
      option3: "page2",
      option4: "page3",
      option5: "page4",
    },
  ];

  return (
    <>
      <div className="Admin flex p-5">
        <div className="bg-white w-[15%] h-fit shadow-md p-5">
          <div className="text-center">
            <h1 className="font-bold text-[32px] leading-none tracking-normal">
              SHOP.CO
            </h1>
          </div>
          {Data.map((Element, index) => (
            <div className="my-15">
              <CoustomSideBar Data={Element} key={index} />
            </div>
          ))}
        </div>
        <div className="w-[85%]  bg-[#f5f6fa] p-5 flex justify-start">
          <div className="">
            <div className="flex gap-20">
              <h1 className="text-[#6E39CB] font-bold text-3xl leading-[100%]">
                Dashboard
              </h1>
              <div className="">
                <div className="relative me-2">
                  <input
                    type="text"
                    placeholder="Search for products..."
                    className="w-[320px] bg-white border-[#F0F0F0] px-10 py-3 rounded-4xl "
                  />
                  <div className="absolute inset-y-0 right-5 pl-3 flex items-center pointer-events-none">
                    <IoSearch className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
            <div className=""></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideBar;
