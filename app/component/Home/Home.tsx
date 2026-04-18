"use client";
import React, { useEffect } from "react";
import Hero from "./Hero/Hero";
import About from "./About/About";
import Feature from "./Feature/Feature";
import Services from "./Services/Services";
import ClientReview from "./ClientReview/ClientReview";
import Team from "./Team/Team";
import Pricing from "./Pricing/Pricing";
import AOS, { init } from "aos";
import "aos/dist/aos.css"; // You can also use <link> for style

const Home = () => {
  useEffect(() => {
    const initAOS = async () => {
      await import("aos");
      AOS.init({
        duration: 1000,
        easing: "ease-in-out",
        once: true,
        anchorPlacement: "top-bottom",
      });
      AOS.refresh();
    };
    initAOS();
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Hero />
      <About />
      <Feature />
      <Services />
      <ClientReview />
      <Team />
      <Pricing />
    </div>
  );
};

export default Home;
