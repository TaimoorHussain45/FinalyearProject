import React, { useState } from "react";
import StarRatings from "react-star-ratings";
import { RATING_GOLD } from "../../config/theme.js";

const Star = ({ starValue }) => {
  return (
    <>
      <StarRatings
        rating={starValue}
        starRatedColor={RATING_GOLD}
        // changeRating={this.changeRating}
        numberOfStars={5}
        starDimension="18.49px"
        name="rating"
      />
    </>
  );
};

export default Star;
