import React from "react";
import { Link } from "react-router-dom";
import { RiTwitterFill } from "react-icons/ri";
import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa6";
import SubscribeUs from "../Subscribe Page/SubscribeUs";

const PAYMENT_ICONS = [
  { src: "/assets/payments/visa.svg", alt: "Visa" },
  { src: "/assets/payments/mastercard.svg", alt: "Mastercard" },
  { src: "/assets/payments/paypal.svg", alt: "PayPal" },
  { src: "/assets/payments/apple-pay.svg", alt: "Apple Pay" },
  { src: "/assets/payments/google-pay.svg", alt: "Google Pay" },
];

const linkClass =
  "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors";

const Footer = () => {
  const socialLinks = [
    { icon: <RiTwitterFill />, bg: "bg-white dark:bg-gray-800" },
    { icon: <FaFacebook className="text-white" />, bg: "bg-black" },
    { icon: <FaInstagram />, bg: "bg-white dark:bg-gray-800" },
    { icon: <FaGithub />, bg: "bg-white dark:bg-gray-800" },
  ];

  return (
    <div className="mt-16 lg:mt-20">
      {/* Newsletter banner — above footer with overlap into footer top padding */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mb-12 md:-mb-16">
        <SubscribeUs />
      </div>

      <footer className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-200 pt-20 md:pt-24 pb-10 md:pb-12 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:justify-between gap-12 lg:gap-16 xl:gap-20">
            {/* Brand */}
            <div className="max-w-sm lg:max-w-xs shrink-0">
              <h2 className="font-bold text-3xl md:text-4xl mb-4 text-gray-900 dark:text-white">
                SHOP.CO
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                We have clothes that suits your style and which you&apos;re proud
                to wear. From women to men.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <div
                    key={index}
                    className={`border border-gray-200 dark:border-gray-700 rounded-full p-3 ${social.bg} hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer`}
                  >
                    {social.icon}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-12 lg:gap-16 flex-1 lg:max-w-3xl">
              {/* COMPANY */}
              <div>
                <h3 className="font-semibold text-lg mb-5 text-gray-900 dark:text-gray-100">
                  COMPANY
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/about" className={linkClass}>
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/Features" className={linkClass}>
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link to="/Blog" className={linkClass}>
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>

              {/* HELP */}
              <div>
                <h3 className="font-semibold text-lg mb-5 text-gray-900 dark:text-gray-100">
                  HELP
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/CustomerSupport" className={linkClass}>
                      Customer Support
                    </Link>
                  </li>
                  <li>
                    <Link to="/DeliveryDetails" className={linkClass}>
                      Delivery Details
                    </Link>
                  </li>
                  <li>
                    <Link to="/TermsConditions" className={linkClass}>
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link to="/PrivacyPolicy" className={linkClass}>
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              {/* ACCOUNT */}
              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-semibold text-lg mb-5 text-gray-900 dark:text-gray-100">
                  ACCOUNT
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/Account" className={linkClass}>
                      Account
                    </Link>
                  </li>
                  <li>
                    <Link to="/ManageDeliveries" className={linkClass}>
                      Manage Deliveries
                    </Link>
                  </li>
                  <li>
                    <Link to="/Orders" className={linkClass}>
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link to="/Payments" className={linkClass}>
                      Payments
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <hr className="border-gray-300 dark:border-gray-700 my-10 md:my-12" />

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Shop.co © 2000-2023, All Rights Reserved
            </p>

            <div className="flex flex-wrap items-center gap-3 py-2">
              {PAYMENT_ICONS.map(({ src, alt }) => (
                <div
                  key={alt}
                  className="flex items-center justify-center rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 min-w-[3.5rem]"
                >
                  <img src={src} alt={alt} className="h-5 w-auto max-w-[3rem] object-contain dark:brightness-110" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
