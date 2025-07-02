import React from "react";


 const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 px-6 md:px-20">
      <div className="flex flex-col md:flex-row justify-between items-center text-center gap-4">
        <p>© 2025 GS3. All rights reserved.</p>
        <div className="space-x-4">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Facebook</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;