import React from "react";
import { Link } from "react-router-dom";
import { RiTwitterFill } from "react-icons/ri";
import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa6";
import SubscribeUs from "../Subscribe Page/SubscribeUs";

const Footer = () => {
  const socialLinks = [
    { icon: <RiTwitterFill />, bg: "bg-white" },
    { icon: <FaFacebook className="text-white" />, bg: "bg-black" },
    { icon: <FaInstagram />, bg: "bg-white" },
    { icon: <FaGithub />, bg: "bg-white" },
  ];

  return (
      <div className="py-40">
      <footer className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-200 py-20 m-0 w-full absolute">
          <div className="max-w-7xl mx-auto mb-5">
          <div className="flex flex-col md:flex-row md:justify-between sm:justify-around gap-12 mx-10">
              {/* Brand Info Section */}
              <div className="max-w-xs">
                <h2 className="font-bold text-4xl mb-4 md:mx-1 mx-7 my-3 text-gray-900 dark:text-white">
                  SHOP.CO
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 md:mx-1 mx-6">
                  We have clothes that suits your style and which you're proud
                  to wear. From women to men.
                </p>
                <div className="flex sm:gap-3 gap-1">
                {socialLinks.map((social, index) => (
                    <div
                      key={index}
                      className={`border border-gray-200 dark:border-gray-700 mx-4 md:mx-2 rounded-full p-3 ${social.bg} dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer`}
                    >
                      {social.icon}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 mx-5 gap-8 mt-5">
              {/* COMPANY */}
              <div>
                <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">COMPANY</h3>
                <ul className="space-y-2">
                  <li>
                    <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/Features" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link to="/Works" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Works
                    </Link>
                  </li>
                  <li>
                    <Link to="/Career" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Career
                    </Link>
                  </li>
                </ul>
              </div>

              {/* HELP */}
              <div>
                <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">HELP</h3>
                <ul className="space-y-2">
                  <li>
                    <Link to="/CustomerSupport" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Customer Support
                    </Link>
                  </li>
                  <li>
                    <Link to="/DeliveryDetails" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Delivery Details
                    </Link>
                  </li>
                  <li>
                    <Link to="/TermsConditions" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link to="/PrivacyPolicy" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              {/* FAQ */}
              <div>
                <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">FAQ</h3>
                    <ul className="space-y-2">
                  <li>
                    <Link to="/Account" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Account
                    </Link>
                  </li>
                  <li>
                    <Link to="/DeliveryDetails" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Manage Deliveries
                    </Link>
                  </li>
                  <li>
                    <Link to="/Orders" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link to="/Payments" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Payments
                    </Link>
                        </li>
                    </ul>
                  </div>

              {/* RESOURCES */}
              <div>
                <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">RESOURCES</h3>
                <ul className="space-y-2">
                  <li>
                    <Link to="/FreeEbooks" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Free eBooks
                    </Link>
                  </li>
                  <li>
                    <Link to="/DevelopmentTutorial" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Development Tutorial
                    </Link>
                  </li>
                  <li>
                    <Link to="/Blog" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      How to - Blog
                    </Link>
                  </li>
                  <li>
                    <Link to="/YouTubePlaylist" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-2 text-left w-full">
                      Youtube Playlist
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
          <div className="mt-15">
            <hr className="border border-gray-300 dark:border-gray-700 w-[90%] m-auto" />
          </div>
        
          <div className="mt-15 flex justify-between flex-wrap mx-18">
            <div className="">
              <p className="font-normal text-[14px] leading-[100%] text-gray-600 dark:text-gray-400">
                Shop.co © 2000-2023, All Rights Reserved
              </p>
            </div>
            <div className="">
              <div className="flex justify-around">
              <img src="./Images/VISA.png" alt="VISA" className="h-6 w-auto" />
              <img src="./Images/MASTER.png" alt="MASTER" className="h-6 w-auto" />
              <img src="./Images/PayPal.png" alt="PayPal" className="h-6 w-auto" />
              <img src="./Images/ApplePay.png" alt="ApplePay" className="h-6 w-auto" />
              <img src="./Images/G Pay.png" alt="G Pay" className="h-6 w-auto" />
              </div>
            </div>
          </div>
        </footer>
      
      {/* Subscribe Section */}
        <div className="relative md:bottom-30 bottom-60">
          <SubscribeUs />
        </div>
      </div>
  );
};

export default Footer;