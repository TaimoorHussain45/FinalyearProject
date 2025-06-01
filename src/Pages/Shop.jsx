import React from "react";
import HeroSection from "../component/layout/HeroSection";

const Shop = ({ allProducts }) => {
  return (
    <div>
      <HeroSection allProducts={allProducts} />
    </div>
  );
};

export default Shop;
