import React, { useState, useEffect } from "react";
import StarRatings from "react-star-ratings";
import { NavLink, useNavigate } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import Rating from "./Rating";
import Details from "./Details";
import { useCart } from "../../Context/CartContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Products = ({ Data }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState(
    Data?.colors?.length > 0 ? Data.colors[0] : null
  );
  const [selectedSize, setSelectedSize] = useState(
    Data?.sizes?.length > 0 ? Data.sizes[0] : null
  );
  const [count, setCount] = useState(1);
  const [activeSection, setActiveSection] = useState(null);
  const [adding, setAdding] = useState(false);

  const { cartItems, addToCart } = useCart();
  const navigate = useNavigate();

  const toggleSection = (section) =>
    setActiveSection(activeSection === section ? null : section);

  const handleAddToCart = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to add items to cart", {
        position: "top-right",
        autoClose: 3000,
      });
      navigate("/login");
      return;
    }

    if (!selectedColor || !selectedSize) {
      toast.warning("Please select both color and size before adding to cart", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    setAdding(true);
    try {
      addToCart({
        ...Data,
        selectedColor,
        selectedSize,
        quantity: count,
      });
      toast.success("Item added to cart successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setAdding(false);
    }
  };
  // Set first image as selected if none selected
  useEffect(() => {
    if (!selectedImage && Data?.images?.length > 0) {
      setSelectedImage(Data.images[0].path);
    }
  }, [Data?.images, selectedImage]);

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="flex flex-col md:flex-row justify-between p-4 max-w-6xl mx-auto">
        {/* Image Gallery */}
        <div className="flex flex-col md:flex-row gap-6 mb-8 md:mb-0">
          <div className="flex flex-row md:flex-col gap-4 order-2 md:order-1">
            {Data?.images?.map((image, index) => (
              <div key={image.id || index} className="cursor-pointer">
                <img
                  src={image.path}
                  alt={`Product thumbnail ${index + 1}`}
                  className="w-16 h-16 object-cover border hover:border-black rounded-2xl"
                  onClick={() => setSelectedImage(image.path)}
                  onError={(e) => {
                    e.target.src = "/placeholder-image.jpg";
                  }}
                />
              </div>
            ))}
          </div>

          <div className="order-1 md:order-2">
            <img
              src={
                selectedImage ||
                Data?.images?.[0]?.path ||
                "/placeholder-image.jpg"
              }
              alt={Data?.title || "Product image"}
              className="w-full md:w-96 h-auto object-contain"
              onError={(e) => {
                e.target.src = "/placeholder-image.jpg";
              }}
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 px-4">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">
              {Data?.title || "Product"}
            </h1>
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
            <span className="text-2xl font-bold">
              ${Data?.discountPrice || "0.00"}
            </span>
            {Data?.price && (
              <span className="text-gray-500 line-through">${Data.price}</span>
            )}
            {Data?.price && Data?.discountPrice && (
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
                -
                {Math.round(
                  ((Data.price - Data.discountPrice) / Data.price) * 100
                )}
                %
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <StarRatings
              rating={Data?.Rating || 0}
              starRatedColor="#FFC633"
              numberOfStars={5}
              starDimension="20px"
              name="rating"
            />
            <span>{Data?.Rating || 0}/5</span>
          </div>

          {/* Description */}
          {Data?.description && (
            <p className="text-gray-600 mb-6">{Data.description}</p>
          )}

          {/* Color Selection - Updated to match schema */}
          {Data?.colors?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-medium mb-2">Select Color</h3>
              <div className="flex gap-2">
                {Data.colors.map((colorObj) => {
                  const colorName = colorObj.name;
                  const hexCode = colorObj.hexCode;
                  const isAvailable = colorObj.available !== false;

                  return (
                    <button
                      key={colorName}
                      className={`w-8 h-8 rounded-full border-2 ${
                        selectedColor?.name === colorName
                          ? "border-black scale-110"
                          : "border-gray-300"
                      } transition-transform relative group ${
                        !isAvailable ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      onClick={() => isAvailable && setSelectedColor(colorObj)}
                      aria-label={`Select color ${colorName}`}
                      disabled={!isAvailable}
                      style={{ backgroundColor: hexCode }}
                      title={colorName}
                    >
                      <span className="absolute -bottom-7 left-1/2 transform -translate-x-1/2 bg-white text-black text-xs px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {colorName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selection - Updated to match schema */}
          {Data?.sizes?.length > 0 && (
            <div className="mb-8">
              <h3 className="font-medium mb-2">Choose Size</h3>
              <div className="flex flex-wrap gap-2">
                {Data.sizes.map((sizeObj) => {
                  const size = sizeObj.size;
                  const isAvailable =
                    sizeObj.available !== false && sizeObj.stock > 0;

                  return (
                    <button
                      key={size}
                      className={`px-4 py-2 border rounded ${
                        selectedSize?.size === size
                          ? "bg-black text-white border-black"
                          : "border-gray-300"
                      } ${!isAvailable ? "opacity-50 cursor-not-allowed" : ""}`}
                      onClick={() => isAvailable && setSelectedSize(sizeObj)}
                      disabled={!isAvailable}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {/* Quantity and Add to Cart */}
          <div className="flex justify-around">
            <div className="flex gap-6 bg-[#F0F0F0] rounded-full px-5 m-auto py-1">
              <button
                onClick={() => setCount(count > 1 ? count - 1 : 1)}
                aria-label="Decrease quantity"
              >
                <FaMinus />
              </button>
              <span>{count}</span>
              <button
                onClick={() => setCount(count + 1)}
                aria-label="Increase quantity"
              >
                <FaPlus />
              </button>
            </div>
            <button
              className="w-72 rounded-full bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition"
              disabled={adding || !selectedColor || !selectedSize}
              onClick={handleAddToCart}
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
        {activeSection === "details" && <Details features={Data?.Features} />}
        {activeSection === "rating" && <Rating />}
      </div>
    </>
  );
};

export default Products;
