import React from "react";
import Admin from "../assets/Admin.jpg";
import Ecommerce from '../assets/E-commerce.jpg';


const WorkExample = () => {
  return (
    <section id="work" className="py-16 px-6 md:px-20 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Our Work
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Project 1 */}
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
          <img
            src={Ecommerce}
            alt="E-commerce Website"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2">E-commerce Website</h3>
            <p className="text-gray-600 text-sm">Built using MERN Stack</p>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
          <img
            src="https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=800&q=60"
            alt="Portfolio Site"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2">Portfolio Site</h3>
            <p className="text-gray-600 text-sm">React + Tailwind CSS</p>
          </div>
        </div>

        {/* Project 3 */}
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
          <img
            src={Admin}
            alt="Admin Dashboard"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2">Admin Dashboard</h3>
            <p className="text-gray-600 text-sm">Responsive Dashboard UI</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WorkExample;
