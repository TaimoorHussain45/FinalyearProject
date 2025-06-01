import React from "react";
import Star from "./Star";

const CoustomCard = ({ ImageData }) => {
  return (
    <div className="">
      <div className="mt-5">
        <img
          src={ImageData.images[0]?.path}
          alt={ImageData.title}
          className="w-[295px] h-[298px] rounded-[20px]"
        />
      </div>
      <div className="mt-5">
        <h1 className="font-bold text-xl font-satoshi leading-none tracking-normal align-middle ">
          {ImageData.title}
        </h1>
        <div className="mt-5">
          <div className=" flex justify-between">
            <Star starValue={ImageData.Rating} />
            <p className="font-normal text-sm">
              {" "}
              <b>{ImageData.Rating} </b>/5
            </p>
          </div>
        </div>
      </div>
      <div className="my-3">
        <p className="font-bold text-2xl leading-none">${ImageData.price}</p>
      </div>
    </div>
  );
};

export default CoustomCard;
