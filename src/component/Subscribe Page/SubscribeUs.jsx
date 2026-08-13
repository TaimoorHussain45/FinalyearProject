import React, { useState } from "react";
import { TfiEmail } from "react-icons/tfi";

const SubscribeUs = () => {
  const [userEmail, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log("Subscribed with email:", userEmail);
    alert(`Thank you for subscribing with ${userEmail}!`);
    setEmail(""); // Clear the input after submission
  };

  return (
    <div className="bg-black flex flex-col md:flex-row justify-around items-center w-full md:w-[90%] mx-auto p-5 md:p-0 rounded-[20px]">
      {/* Text Section */}
      <div className="w-full md:w-[40%] p-5 md:p-0 md:my-5 text-center md:text-left">
        <h1 className="font-bold text-2xl md:text-3xl lg:text-[40px] text-white">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h1>
      </div>

      {/* Email Input Section */}
      <form onSubmit={handleSubmit} className="w-full md:w-[40%] my-5 md:my-7">
        <div className="relative w-full max-w-[389px] mx-auto">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <TfiEmail className="text-gray-400 dark:text-gray-500" />
          </div>
          <input
            type="email"
            value={userEmail}
            placeholder="Enter your email address"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white dark:bg-gray-100 text-gray-900 dark:text-gray-900 placeholder:text-gray-500 dark:placeholder:text-gray-500 rounded-2xl h-12 pl-10 pr-4 font-normal text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="w-full max-w-[389px] mx-auto my-7">
          <button
            type="submit"
            className="w-full bg-white dark:bg-gray-100 text-gray-900 dark:text-gray-900 rounded-2xl h-12 font-medium text-base leading-[100%] hover:bg-gray-100 dark:hover:bg-gray-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Subscribe to Newsletter
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubscribeUs;
