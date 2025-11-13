import React from "react";

const Hero = () => {
  return (
    <section
      className="relative h-[550px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-blue-900 bg-opacity-60"></div>
      <div className="relative z-10 text-center text-white max-w-3xl px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-snug">
          Find & Buy the Best Software Solutions for Your Business
        </h2>
        <p className="text-lg mb-6 text-blue-100">
          Empower your enterprise with scalable, smart software — from accounting and ERP to automation and cloud.  
          <br />
          <span className="text-red-400 font-semibold">Trusted by 5000+ Businesses Across India.</span>
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="#about"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-medium"
          >
            Explore Solutions
          </a>
          <a
            href="#contact"
            className="border border-white hover:bg-white hover:text-blue-700 px-6 py-3 rounded-md font-medium"
          >
            Get a Free Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
