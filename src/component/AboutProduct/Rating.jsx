import React from "react";
import CarouselCard from "../Carosouls/CarosoulCard";
const Rating = () => {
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
  return (
    <>
      <div className="flex justify-between flex-wrap ">
        {Data.map((item, index) => (
          <div className="">
            <CarouselCard key={index} data={item} />
          </div>
        ))}
      </div>
    </>
  );
};

export default Rating;
