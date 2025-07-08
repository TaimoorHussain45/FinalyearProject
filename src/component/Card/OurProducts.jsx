import React from "react";

import FirstCard from "./FirstCard";
import SecondCrad from "./SecondCrad";

const OurProducts = () => {
  return (
    <>
      <div className="mt-10">
        <div className=" m-8">
          <FirstCard />
        </div>
        <div className="m-8">
          <SecondCrad />
        </div>
      </div>
    </>
  );
};

export default OurProducts;
