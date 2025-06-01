import React, { useState } from "react";
import StarRatings from "react-star-ratings";
import { NavLink, useNavigate } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import Rating from "./Rating";
import Details from "./Details";
import { useCart } from "../../Context/CartContext";

const Products = ({ Data }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState(Data.colors[0]);
  const [selectedSize, setSelectedSize] = useState(Data.sizes[0]);
  const [count, setCount] = useState(1);
  const [activeSection, setActiveSection] = useState(null);
  const [adding, setAdding] = useState(false);

  const { cartItems, addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (adding) return;
    setAdding(true);

    addToCart({
      id: Data.id,
      title: Data.title,
      image: Data.images[1].path,
      price: Data.price,
      selectedColor,
      selectedSize,
      count,
    });

    setTimeout(() => {
      setAdding(false);
      navigate("/cart");
    }, 200);
  };

  const toggleSection = (section) =>
    setActiveSection(activeSection === section ? null : section);

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between p-4 max-w-6xl mx-auto">
        {/* Image Gallery */}
        <div className="flex flex-col md:flex-row gap-6 mb-8 md:mb-0">
          <div className="flex flex-row md:flex-col gap-4 order-2 md:order-1">
            {Data.images.map((image, index) => (
              <div key={image.id} className="cursor-pointer">
                <img
                  src={image.path}
                  // alt={${Data.title} thumbnail ${index + 1}}
                  className="w-16 h-16 object-cover border hover:border-black rounded-2xl"
                  onClick={() => setSelectedImage(image.path)}
                />
              </div>
            ))}
          </div>

          <div className="order-1 md:order-2">
            <img
              src={selectedImage || Data.images[0].path}
              alt={Data.title}
              className="w-full md:w-96 h-auto object-contain"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 px-4">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">{Data.title}</h1>
            <div className="flex items-center gap-1 relative">
              <NavLink to="/cart">
                <LuShoppingCart />
              </NavLink>
              <span className="absolute top-[-10px] right-[-10px] bg-red-800 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {cartItems.length}
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold">${Data.discountPrice}</span>
            <span className="text-gray-500 line-through">${Data.price}</span>
            <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
              -
              {Math.round(
                ((Data.price - Data.discountPrice) / Data.price) * 100
              )}
              %
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <StarRatings
              rating={Data.Rating}
              starRatedColor="#FFC633"
              numberOfStars={5}
              starDimension="20px"
              name="rating"
            />
            <span>{Data.Rating}/5</span>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6">{Data.description}</p>

          {/* Color Selection */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Select Colors</h3>
            <div className="flex flex-wrap gap-2">
              {Data.colors.map((color) => (
                <button
                  key={color}
                  className={`px-4 py-2 border rounded ${
                    selectedColor === color
                      ? "bg-black text-white border-black"
                      : "border-gray-300"
                  }`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8">
            <h3 className="font-medium mb-2">Choose Size</h3>
            <div className="flex flex-wrap gap-2">
              {Data.sizes.map((size) => (
                <button
                  key={size}
                  className={`px-4 py-2 border rounded ${
                    selectedSize === size
                      ? "bg-black text-white border-black"
                      : "border-gray-300"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex justify-around">
            <div className="flex gap-6 bg-[#F0F0F0] rounded-full px-5 m-auto py-1">
              <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>
                <FaMinus />
              </button>
              <span>{count}</span>
              <button onClick={() => setCount(count + 1)}>
                <FaPlus />
              </button>
            </div>
            <button
              className="w-72 rounded-full bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition"
              onClick={handleAddToCart}
              disabled={adding}
            >
              {adding ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Sections */}
      <div className="flex justify-around cursor-pointer my-5">
        <p
          onClick={() => toggleSection("details")}
          className={`hover:underline ${
            activeSection === "details" ? "font-bold underline" : ""
          }`}
        >
          Product Details
        </p>
        <p
          onClick={() => toggleSection("rating")}
          className={`hover:underline ${
            activeSection === "rating" ? "font-bold underline" : ""
          }`}
        >
          Rating & Reviews
        </p>
        <p className="hover:underline">FAQs</p>
      </div>

      {/* Content Section */}
      <div className="mx-auto max-w-6xl px-4">
        {activeSection === "details" && <Details features={Data.Features} />}
        {activeSection === "rating" && <Rating />}
      </div>
    </>
  );
};

export default Products;
