import React, { useState, useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import Products from "./ProductS";
import CoustomCart from "../AddToCart/CoustomCart";
import { AllProducts } from "../../constant/data";

const ProductDetails = () => {
  const { productId } = useParams();

  const product = AllProducts.find((item) => item.id === parseInt(productId));

  if (!product)
    return <p className="text-center mt-10 text-red-500">Product not found</p>;

  return (
    <>
      <Products Data={product} />
    </>
  );
};

export default ProductDetails;
