import React from "react";
import Photo from "/sitelogo.webp";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <div className=" bg-white min-h-screen sticky font-sans-serif ">
      <div className="p-4 border border-gray-300 shadow-md rounded-tl-lg rounded-tr-lg flex justify-items-start items-center gap-10">
        <div className="relative w-37.75 h-12 items-center">
          <img src={Photo} alt="image" />
          <p className="absolute text-[10px] bottom-0 left-9 ">Software Company</p>
        </div>

        <div className="text-[14px] items-center mt-1 flex  gap-8 font-bold ml-85">
          <div>
            <a href="#">Home</a>
          </div>
          <div className="flex items-center gap-1.5 font-bold">
            Solution
            <ChevronDown className="w-3.5 transition-transform duration-300 hover:rotate-180 " />
          </div>
          <div className="flex items-center gap-1.5">
            Resources
            <ChevronDown className="w-3.5 transition-transform duration-300 hover:rotate-180 " />
          </div>
          <div className="flex items-center gap-1.5">
            About Us
            <ChevronDown className="w-3.5 transition-transform duration-300 hover:rotate-180 " />
          </div>
        </div>

        <div className=" flex items-center gap-8 ">
          <div>
            <a href="#">
              <button className="py-3 px-6 bg-[#ddefff] text-[14px] items-center font-bold text-[#44a5db] uppercase rounded-md">
                Book a demo
              </button>
            </a>
          </div>
          <div>
            <a
              href="#"
              className="py-3 px-6 bg-[#ddefff] text-[14px] items-center font-bold text-[#44a5db] rounded-md "
            >
              Log In
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
