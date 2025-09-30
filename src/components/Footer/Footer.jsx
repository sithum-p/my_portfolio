import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-10 px-6 md:px-10 lg:px-16 xl:px-[15vw] bg-[#18122B] border-t border-purple-900">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
        {/* Name / Logo */}
        <h2 className="text-2xl font-bold text-purple-400 tracking-wide">Sithum Himsara</h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-4 text-sm sm:text-base">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-400 transition-colors"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex gap-5 mt-2">
          {[
            { icon: <FaFacebook />, link: "https://web.facebook.com/sithum.himsara.2025/" },
        
            { icon: <FaLinkedin />, link: "https://web.facebook.com/sithum.himsara.2025/" },
            { icon: <FaInstagram />, link: "" },
            { icon: <FaYoutube />, link: "" },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-purple-400 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-400 mt-2 text-center">
          © 2025 Sithum Himsara. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
