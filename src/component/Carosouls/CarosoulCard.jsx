import React from "react";
import StarRatings from "react-star-ratings";
import { RATING_GOLD } from "../../config/theme.js";

const CarouselCard = ({ data }) => {
  return (
    <div className="w-[380px] flex-shrink-0 m-3 border border-border-subtle dark:border-gray-700 py-7 px-8 rounded-[20px] bg-white dark:bg-gray-800">
      <div className="m-3">
        <div className="">
          <StarRatings
            rating={5}
            starRatedColor={RATING_GOLD}
            // changeRating={this.changeRating}
            numberOfStars={5}
            starDimension="22.49px"
            name="rating"
          />
        </div>
        <div className="flex gap-3 mt-3 items-center">
          <h1 className="font-bold text-xl leading-5 text-gray-900 dark:text-gray-100">{data.title}</h1>
          <img src="/Images/Check.png" alt="verified" className="h-5 w-5" />
        </div>
        <div className="mt-4">
          <p className="text-left text-gray-600 dark:text-gray-400 text-sm leading-6">
            "{data.text}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default CarouselCard;
