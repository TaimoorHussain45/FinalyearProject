import React, { useEffect } from "react";
import CoustomCard from "../component/Card/CoustomCard";
import { AllProducts } from "../constant/data";

const Men = () => {
  return (
    <div className="flex justify-evenly flex-wrap">
      {AllProducts.map((element) => (
        <div key={element.id} className="cursor-pointer">
          <a
            href={`/productDetails/${element.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CoustomCard ImageData={element} />
          </a>
        </div>
      ))}
    </div>
  );
};

export default Men;
