import React from "react";
import { RiTwitterFill } from "react-icons/ri";
import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa6";
import { Link } from "react-router-dom"; // Corrected import
import SubscribeUs from "../Subscribe Page/SubscribeUs";

const Footer = () => {
  const footerData = [
    {
      sectionTitle: "COMPANY",
      links: [
        { label: "About Us", path: "/about" },
        { label: "Key Features", path: "/features" },
        { label: "Our Work", path: "/portfolio" },
        { label: "Careers", path: "/careers" },
      ],
    },
    {
      sectionTitle: "HELP",
      links: [
        { label: "Customer Support", path: "/support" }, // Fixed typo "Coustomer"
        { label: "Delivery Details", path: "/delivery" },
        { label: "Terms & Conditions", path: "/terms" },
        { label: "Privacy Policy", path: "/privacy" },
      ],
    },
    {
      sectionTitle: "FAQ",
      links: [
        { label: "Account", path: "/account" }, // Removed extra space
        { label: "Manage Deliveries", path: "/manage-deliveries" },
        { label: "Orders", path: "/orders" },
        { label: "Payments", path: "/payments" },
      ],
    },
    {
      sectionTitle: "RESOURCES",
      links: [
        { label: "Free eBooks", path: "/ebooks" }, // Removed extra space
        { label: "Development Tutorial", path: "/tutorials" },
        { label: "How to - Blog", path: "/blog" },
        { label: "Youtube Playlist", path: "/youtube" },
      ],
    },
  ];
  const socialImage = [
    {
      img: "./Images/VISA.png",
    },
    {
      img: "./Images/MASTER.png",
    },
    {
      img: "./Images/PayPal.png",
    },
    {
      img: "./Images/ApplePay.png",
    },
    {
      img: "./Images/G Pay.png",
    },
  ];

  return (
    <>
      <div className="py-40 ">
        <footer className="bg-[#F0F0F0] py-30 m-0 w-full absolute">
          {" "}
          <div className="max-w-7xl mx-auto mb-5">
            {" "}
            {/* Added container for better layout */}
            <div className="flex flex-col md:flex-row md:justify-between sm:justify-around gap-8 mx-10">
              {/* Brand Info Section */}
              <div className="max-w-xs ">
                <h2 className="font-bold text-4xl mb-4 md:mx-1 mx-7 my-3">
                  SHOP.CO
                </h2>
                <p className="text-gray-600 mb-6 md:mx-1 mx-6">
                  We have clothes that suits your style and which you're proud
                  to wear. From women to men.
                </p>
                <div className="flex sm:gap-3 gap-1 ">
                  {[
                    { icon: <RiTwitterFill />, bg: "bg-white" },
                    {
                      icon: <FaFacebook className="text-white" />,
                      bg: "bg-black",
                    },
                    { icon: <FaInstagram />, bg: "bg-white" },
                    { icon: <FaGithub />, bg: "bg-white" },
                  ].map((social, index) => (
                    <div
                      key={index}
                      className={`border border-gray-200 mx-4 md:mx-2 rounded-full p-3 ${social.bg} hover:bg-gray-100 transition-colors`}
                    >
                      {social.icon}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 mx-5 gap-8 mt-5">
                {footerData.map((section) => (
                  <div key={section.sectionTitle}>
                    <h3 className="font-semibold text-lg mb-4">
                      {section.sectionTitle}
                    </h3>
                    <ul className="space-y-2">
                      {section.links.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            className="text-gray-600 hover:text-black transition-colors mt-2"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-15">
            <hr className=" border border-[#0000001A] w-[90%] m-auto" />
          </div>
          <div className="mt-15 flex justify-between flex-wrap mx-18">
            <div className="">
              <p className="font-normal text-[14px] leading-[100%]">
                Shop.co © 2000-2023, All Rights Reserved
              </p>
            </div>
            <div className="">
              <div className="flex justify-around">
                {socialImage.map((element, index) => (
                  <img src={element.img} alt="" key={index} />
                ))}
              </div>
            </div>
          </div>
        </footer>
        <div className="relative md:bottom-30 bottom-60">
          <SubscribeUs />
        </div>
      </div>
    </>
  );
};

export default Footer;
