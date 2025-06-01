import React from "react";
import CoustomCard from "../component/Card/CoustomCard";
import { AllProducts } from "../constant/data";

const Women = () => {
  return (
    <>
      <div className="flex justify-evenly flex-wrap">
        {AllProducts.map(
          (element) =>
            element.Category === "Women" && (
              <div key={element.id} className="cursor-pointer">
                <a
                  href={`/productDetails/${element.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CoustomCard ImageData={element} />
                </a>
              </div>
            )
        )}
      </div>
    </>
  );
};

export default Women;
