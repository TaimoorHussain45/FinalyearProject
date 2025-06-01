import React from "react";

const ModelCard = ({ ModelData }) => {
  return (
    <>
      <div className={ModelData.className}>
        <div className="flex justify-between flex-nowrap ">
          <div className="">
            <p className="font-bold text-4xl leading-[100%] p-5 ">
              {" "}
              {ModelData.title}
            </p>
          </div>
          <div className="">
            <img
              src={ModelData.Image}
              alt="Error"
              className={ModelData.imgClassName}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ModelCard;
