import React from "react";
import Nav from "../NavBar/Nav";
import Logos from "./Logos";
import Layout from "./layout";
import Products from "../Card/OurProducts";
import Models from "../DressModels/Models";
import Footer from "../Footer/Footer";
import CoustomCarousel from "../Carosouls/CoustomCarousel";
import SubscribeUs from "../Subscribe Page/SubscribeUs";
import OurProducts from "../Card/OurProducts";
const HeroSection = ({ allProducts }) => {
  return (
    <>
      <div className="hero-section-container top-0">
        {/* Added a descriptive class name */}

        <Layout />
        <Logos />
        <OurProducts allProducts={allProducts} />
        <Models />
        <div className="my-20">
          <CoustomCarousel />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
