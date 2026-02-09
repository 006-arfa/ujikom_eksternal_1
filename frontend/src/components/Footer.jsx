import React from 'react';
import { FaYoutube, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#9c0908] text-white py-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="mb-4">© {new Date().getFullYear()} SMK Letris Indonesia 2. All Rights Reserved.</p>
        
        <div className="flex justify-center gap-6">
          <a 
            href="https://www.youtube.com/@letrispamulangofficial" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition delay-150 duration-300 ease-in-out"
            aria-label="YouTube"
          >
            <FaYoutube className="text-3xl" />
          </a>

          <a 
            href="https://www.instagram.com/letrispamulangofficial?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition delay-150 duration-300 ease-in-out"
            aria-label="Instagram"
          >
            <FaInstagram className="text-3xl" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;