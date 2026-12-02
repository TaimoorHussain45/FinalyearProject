import React from "react";

import FirstCard from "./FirstCard";
import SecondCrad from "./SecondCrad";

const Products = () => {
  return (
    <>
      <div className="mt-10 bg-white dark:bg-gray-900">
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

export default Products;
