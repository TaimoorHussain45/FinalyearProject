import React, { useState } from "react";
import { IoMdHome } from "react-icons/io";
const CoustomSideBar = ({ Data }) => {
  const [bool, setbool] = useState(false);
  return (
    <>
      <div className="flex justify-items-start">
        <div className="flex justify-evenly gap-15 ">
          <div className="">
            <label htmlFor="" className="flex gap-3 ms-3">
              <span className="text-xl">{Data.icons}</span>
              <span className="text-bleck font-normal text-base leading-0 my-3">
                {Data.title}
              </span>
            </label>
          </div>
          <div className="">
            <button onClick={() => setbool(!bool)}>
              <img
                src={bool ? "./Images/open.png" : "./Images/down.png"}
                alt="Error"
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CoustomSideBar;
