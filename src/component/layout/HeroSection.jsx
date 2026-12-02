import React from "react";
import Nav from "../NavBar/Nav";
import Logos from "./Logos";
import Layout from "./Layout";
import Products from "../Card/OurProducts";
import Models from "../DressModels/Models";
import Footer from "../Footer/Footer";
import CoustomCarousel from "../Carosouls/CoustomCarousel";
import SubscribeUs from "../Subscribe Page/SubscribeUs";
import OurProducts from "../Card/OurProducts"; // If file is renamed
import HeaderBanner from "../Login/HeaderBanner";

const HeroSection = () => {
  return (
    <>
      <div className="hero-section-container top-0 bg-white dark:bg-gray-900">
        {/* Added a descriptive class name */}

        <Layout />
        <Logos />
        <OurProducts />
        <Models />
        <div className="my-20">
          <CoustomCarousel />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
