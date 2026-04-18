import React from "react";
import Boxtext from "../../Helper/Boxtext";
import {
  FaBriefcase,
  FaChair,
  FaChess,
  FaRocket,
  FaShoppingCart,
} from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import { IoColorPaletteOutline } from "react-icons/io5";
import AOS, { init } from "aos";
import "aos/dist/aos.css"; // You

const Services = () => {
  return (
    <div className="pt-16 pb-16 ">
      <div className="w-[80%] mx-auto">
        <Boxtext> Our Services </Boxtext>
        <h2 className="mt-4 text-2xl md:text-3xl font-bold text-gray-800">
          Our Services Made For You ?
        </h2>
        <p className="mt-4 w-[full] sm:w-[80%] md:w-[70%] lg:w-[60%] xl:w-[50%] text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum deserunt
          assumenda reiciendis laudantium sed voluptatibus eius
        </p>

        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-center gap-y-12  mt-16">
          {/*First containar */}
          <div
            data-aos=" fade-right"
            data-aos-anchor-placement="top-center"
            data-aos-delay="300"
            className="flex items-center space-x-5"
          >
            {/* 1st sub card */}

            <div className="w-16  h-14 flex items-center justify-center rounded-md flex-col bg-pink-500  bg-opacity-20">
              <FaRocket className="w-6 h-6 text-orange-400" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-700">Start Up</h1>
              <p className="text-sm text-gray-600">
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            {/* 2nd sub card */}

            <div className="w-16  h-14 flex items-center justify-center rounded-md flex-col bg-pink-500  bg-opacity-20">
              <FaBriefcase className="w-6 h-6 text-orange-400" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-700">Buisness</h1>
              <p className="text-sm text-gray-600">
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            {/* 3rd sub card */}

            <div className="w-16  h-14 flex items-center justify-center rounded-md flex-col bg-pink-500  bg-opacity-20">
              <FaShoppingCart className="w-6 h-6 text-orange-400" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-700">E-commerce</h1>
              <p className="text-sm text-gray-600">
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            {/* 4th sub card */}

            <div className="w-16  h-14 flex items-center justify-center rounded-md flex-col bg-pink-500  bg-opacity-20">
              <MdOutlineDesignServices className="w-6 h-6 text-orange-400" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-700">
                Digital Design
              </h1>
              <p className="text-sm text-gray-600">
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            {/* 5th sub card */}

            <div className="w-16  h-14 flex items-center justify-center rounded-md flex-col bg-pink-500  bg-opacity-20">
              <IoColorPaletteOutline className="w-6 h-6 text-orange-400" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-700">
                Unlimited Colours
              </h1>
              <p className="text-sm text-gray-600">
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            {/* 6th sub card */}

            <div className="w-16  h-14 flex items-center justify-center rounded-md flex-col bg-pink-500  bg-opacity-20">
              <FaChess className="w-6 h-6 text-orange-400" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-700">
                Strategy Solution
              </h1>
              <p className="text-sm text-gray-600">
                {" "}
                Lorem ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
