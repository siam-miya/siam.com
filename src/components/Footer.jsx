import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-green-700 text-white py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left - Logo / Name */}
        <div className="text-center md:text-left">
          <h1 className="font-bold text-2xl mb-2">MD Siam Miya</h1>
          <p className="text-sm text-green-100">
            Frontend Developer | React & Tailwind CSS
          </p>
        </div>

        {/* Middle - Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <Link to="/home" className="hover:text-yellow-50 transition-colors duration-300">Home</Link>
          <Link to="/about" className="hover:text-yellow-50 transition-colors duration-300">About</Link>
          <Link to="/services" className="hover:text-yellow-50 transition-colors duration-300">Services</Link>
          <Link to="/skills" className="hover:text-yellow-50 transition-colors duration-300">Skills</Link>
          <Link to="/projects" className="hover:text-yellow-50 transition-colors duration-300">Projects</Link>
          <Link to="/contact" className="hover:text-yellow-50 transition-colors duration-300">Contact</Link>
        </div>
        <div className="flex gap-4 text-xl">
          <Link to="https://www.facebook.com/profile.php?id=61578355676474" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-50 transition-colors duration-300">
            <FaFacebookF />
          </Link>
          <Link to="https://www.linkedin.com/in/md-siam-miya-421442375/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-50 transition-colors duration-300">
            <FaLinkedinIn />
          </Link>
          <Link to="https://github.com/siam-miya" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-50 transition-colors duration-300">
            <FaGithub />
          </Link>
        </div>

      </div>

      {/* Bottom copyright */}
      <div className="text-center text-green-200 text-sm mt-8">
        © 2026 MD Siam Miya. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

