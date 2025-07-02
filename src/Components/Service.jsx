import React from "react";
import ComputerIcon from "@mui/icons-material/Computer";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import BrushIcon from "@mui/icons-material/Brush";
import CloudQueueIcon from "@mui/icons-material/CloudQueue";

const Services = () => {
  return (
    <section id="services" className="py-16 bg-gray-100 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Our Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Web Development */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition duration-300">
          <ComputerIcon style={{ fontSize: 50 }} className="text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Web Development
          </h3>
          <p className="text-gray-600 text-sm">
            Building fast, responsive and modern websites.
          </p>
        </div>

        {/* Mobile App Development */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition duration-300">
          <PhoneIphoneIcon style={{ fontSize: 50 }} className="text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Mobile App Development
          </h3>
          <p className="text-gray-600 text-sm">
            Cross-platform mobile apps using latest tech.
          </p>
        </div>

        {/* UI/UX Design */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition duration-300">
          <BrushIcon style={{ fontSize: 50 }} className="text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            UI/UX Design
          </h3>
          <p className="text-gray-600 text-sm">
            User-centered designs for great experiences.
          </p>
        </div>

        {/* Cloud Integration */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition duration-300">
          <CloudQueueIcon style={{ fontSize: 50 }} className="text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Cloud Integration
          </h3>
          <p className="text-gray-600 text-sm">
            Deploy and scale apps with cloud platforms.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Services;
