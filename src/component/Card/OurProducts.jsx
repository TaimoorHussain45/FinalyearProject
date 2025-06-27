import React from "react";

import FirstCard from "./FirstCard";
import SecondCrad from "./SecondCrad";

const OurProducts = ({ allProducts }) => {
  return (
    <>
      <div className="mt-10">
        <div className=" m-8">
          <FirstCard allProducts={allProducts} />
        </div>
        <div className="m-8">
          <SecondCrad allProducts={allProducts} />
        </div>
      </div>
    </>
  );
};

export default OurProducts;
