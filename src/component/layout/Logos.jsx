import React from "react";

const Logos = () => {
  const imageData = [
    {
      img: "./Images/Versace.png",
    },
    {
      img: "./Images/Zara.png",
    },
    {
      img: "./Images/Gucci.png",
    },
    {
      img: "./Images/Prada.png",
    },
    {
      img: "./Images/Calvin.png",
    },
  ];
  return (
    <>
      <div className="bg-black md:h-32 py-4">
        <div className="flex justify-around ">
          <div className="flex justify-around flex-wrap gap-20 mb-5 md:w-auto sm:w-[20%]  ">
            {imageData.map((Element, index) => (
              <img src={Element.img} alt="" key={index} className="mt-10" />
            ))}
          </div>
        </div>
      </div>
      <h1></h1>
    </>
  );
};

export default Logos;
