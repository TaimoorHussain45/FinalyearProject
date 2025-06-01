import React from "react";
import { useNavigate } from "react-router-dom";

const HeaderBanner = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#000000] text-center text-white py-2  shadow-md">
      <p>
        Sign up and get 20% off your first order.{" "}
        <span
          onClick={() => navigate("/SignUp")}
          className="font-bold cursor-pointer"
        >
          Sign Up Now
        </span>
      </p>
    </div>
  );
};

export default HeaderBanner;
