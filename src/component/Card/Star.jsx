import React, { useState } from "react";
import StarRatings from "react-star-ratings";

const Star = ({ starValue }) => {
  return (
    <>
      <StarRatings
        rating={starValue}
        starRatedColor="#FFC633"
        // changeRating={this.changeRating}
        numberOfStars={5}
        starDimension="18.49px"
        name="rating"
      />
    </>
  );
};

export default Star;
