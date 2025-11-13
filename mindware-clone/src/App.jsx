import React from "react";
import Navbar from "../src/components/Navbar";
import Hero from "../src/components/Hero";
import About from "../src/components/About";
import WhyChoose from "../src/components/WhyChoose";
import Footer from "../src/components/Footer";
import Featuredsoftware from '../src/components/FeaturedSoftware';
import GraphicDesignSoftware from '../src/components/GraphicDesignSoftware';
import Tesrimonial from '../src/components/Testimonials';
import Contact from '../src/components/Contact';
import Floation from '../src/components/Floation'

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <Navbar />
      <Hero />
      <Featuredsoftware />
      <GraphicDesignSoftware />
      <Tesrimonial />
      <About />
      <WhyChoose />
      <Contact />
      <Floation />
    </div>
  );
}
