import React from "react";
import CoustomSideBar from "./CoustomsideBar";
import { IoMdHome } from "react-icons/io"; // Add this import
import { FaFileAlt } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import { BsFillCollectionFill } from "react-icons/bs";
import { FaShoppingBasket } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";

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
      title: "Pages",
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
      title: "E-commerce",
      icons: (
        <>
          <img src="./Images/Vector.png" alt="" className="text-xl" />
        </>
      ),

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
    <div className="bg-white w-56 h-[1024px]">
      {Data.map((Element, index) => (
        <div className="my-15">
          <CoustomSideBar Data={Element} key={index} />
        </div>
      ))}
    </div>
  );
};

export default SideBar;
