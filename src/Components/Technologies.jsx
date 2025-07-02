import React from "react";

const Technologies = () => {
  return (
    <section className="py-16 bg-white px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Technologies We Use
      </h2>

      <div className="flex flex-wrap justify-center gap-8 items-center">

        {/* React */}
        <div className="flex flex-col items-center">
          <img
            src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg"
            alt="React"
            className="w-16 h-16"
          />
          <p className="mt-2 text-gray-700 font-medium">React</p>
        </div>

        {/* Node.js */}
        <div className="flex flex-col items-center">
          <img
            src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg"
            alt="Node.js"
            className="w-16 h-16"
          />
          <p className="mt-2 text-gray-700 font-medium">Node.js</p>
        </div>

        {/* MongoDB */}
        <div className="flex flex-col items-center">
          <img
            src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg"
            alt="MongoDB"
            className="w-16 h-16"
          />
          <p className="mt-2 text-gray-700 font-medium">MongoDB</p>
        </div>

        {/* Tailwind CSS */}
        <div className="flex flex-col items-center">
          <img
            src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg"
            alt="Tailwind CSS"
            className="w-16 h-16"
          />
          <p className="mt-2 text-gray-700 font-medium">Tailwind CSS</p>
        </div>

        {/* Git */}
        <div className="flex flex-col items-center">
          <img
            src="https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg"
            alt="Git"
            className="w-16 h-16"
          />
          <p className="mt-2 text-gray-700 font-medium">Git</p>
        </div>

        

      </div>
    </section>
  );
};

export default Technologies;
