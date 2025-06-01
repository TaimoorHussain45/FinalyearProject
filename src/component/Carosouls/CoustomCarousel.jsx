import React, { useState } from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import CarouselCard from "./CarosoulCard";

const CustomCarousel = () => {
  const Data = [
    {
      title: "Sarah M.",
      text: "Finding stories that align with my personal rights can be a challenging and fascinating advocate. The range of options they offer is truly remarkable, catering to a variety of tastes and customers.",
    },
    {
      title: "James L.",
      text: "An awesome study shows on the lookout for unique fashion pieces. I'm thrilled to have stumbled about projects. The selection of others is not only unique but also important with the latest trends.",
    },
    {
      title: "Alex K.",
      text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
    },
    {
      title: "Emma S.",
      text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.",
    },
    {
      title: "Michael T.",
      text: "Great customer service and fast shipping. The products are exactly as described.This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.",
    },
    {
      title: "Lisa G.",
      text: "I've been a customer for years and they never disappoint. Always my first choice for fashion.This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (currentIndex < Data.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="px-15 w-full max-w-6xl mx-auto overflow-hidden">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">OUR HAPPY CUSTOMERS</h1>
        <div className="flex gap-4">
          <button
            className={`p-2 rounded-full border ${
              currentIndex === 0
                ? "border-gray-200 text-gray-400"
                : "border-gray-300"
            }`}
            onClick={prevSlide}
            disabled={currentIndex === 0}
          >
            <FaArrowLeftLong />
          </button>
          <button
            className={`p-2 rounded-full border ${
              currentIndex >= Data.length - 3
                ? "border-gray-200 text-gray-400"
                : "border-gray-300"
            }`}
            onClick={nextSlide}
            disabled={currentIndex >= Data.length - 3}
          >
            <FaArrowRightLong />
          </button>
        </div>
      </div>

      <div className="relative">
        <div
          className="flex flex-wrap transition-transform duration-300 justify-center "
          style={{
            transform: `translateX(-${currentIndex * (380 + 24)}px)`,
            width: `${Data.length * (380 + 24)}px`,
          }}
        >
          {Data.map((item, index) => (
            <CarouselCard key={index} data={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomCarousel;
