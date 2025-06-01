import React from "react";

const Details = ({ features }) => {
  return (
    <>
      <div className="mx-5">
        <h1 className="font-bold text-xl mb-2">Product Features</h1>
        {features.map((feature, index) => (
          <p key={index}>{Object.values(feature)[0]}</p>
        ))}
      </div>
    </>
  );
};

export default Details;
