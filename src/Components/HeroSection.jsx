import React from "react";
import bgImg from "../assets/Back.jpg";

const Hero = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className=" bg-opacity-60 w-full h-full flex items-center">
        <div className="text-white px-6 md:px-20 w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Professional Web Development
          </h1>
          <p className="text-lg md:text-xl mb-6">
            We build fast, responsive and scalable web applications
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
