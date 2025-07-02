import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const Click = () => {
    setMenuOpen(false);
  };

  return (
    <div className="bg-white fixed w-full shadow-md top-0 left-0">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold text-blue-600">GS3</h1>

        <ul className="hidden md:flex gap-6 text-gray-700">
          <li><a href="services">Services</a></li>
          <li><a href="work">Work</a></li>
          <li><a href="team">Team</a></li>
          <li><a href="contact">Contact</a></li>
        </ul>

        <button
          className="md:hidden text-gray-700 text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <ul className="md:hidden bg-white text-gray-700 px-4 pb-4 space-y-2">
          <li><a href="#services" onClick={Click}>Services</a></li>
          <li><a href="#work" onClick={Click}>Work</a></li>
          <li><a href="#team" onClick={Click}>Team</a></li>
          <li><a href="#contact" onClick={Click}>Contact</a></li>
        </ul>
      )}
    </div>
  );
};

export default Header;
