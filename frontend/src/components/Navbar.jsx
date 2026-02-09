import React from "react";
import { FaLocationDot } from 'react-icons/fa6';
import letris from "../assets/letris.png";

const Navbar = () => {
  return (
    <>
      <div className="bg-[#9c0908] h-20 w-full flex justify-between items-center px-20 sticky top-0 z-50">
        <a 
          href="https://maps.app.goo.gl/BCFPGoiRGRUC8ZtN9" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white flex items-center gap-2 hover:text-gray-200 transition cursor-pointer delay-150 duration-300 ease-in-out"
        >
          <FaLocationDot className="text-xl" />
          <p className="font-medium">Pamulang, Tangerang Selatan</p>
        </a>
        <div>
          <img 
            width={60} 
            height={60} 
            src={letris} 
            alt="Letris Logo" 
            className="object-contain"
          />
        </div>
        
      </div>
    </>
  );
};

export default Navbar;