import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* 1st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold"> Solution</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Enterprice{" "}
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            By Work Flow
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            By Team{" "}
          </p>
        </div>
        {/* 2nd part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold"> Company</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            About us{" "}
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            News & Press
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Our Customer{" "}
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Our Customer{" "}
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Careers
          </p>
        </div>
        {/* 3st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold"> Resources</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Blog
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Webnar
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Event
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            Podcast
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            E-book & Guides{" "}
          </p>
        </div>{" "}
        {/* 4st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold"> Solution</h1>
          <div className="mt-6">
            <h1 className="text-sm text-gray-600">Mobile</h1>
            <h1 className="text-base mt-1 font-bold text-blue-950">
              +234 90345678
            </h1>
          </div>
          <div className="mt-6">
            <h1 className="text-sm text-gray-600">Our Email</h1>
            <h1 className="text-base mt-1 font-bold text-blue-950">
              Email@gmail.com
            </h1>
          </div>
        </div>
      </div>
      <div className=" w-[80%] mt-10 mx-auto  border-t flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        <div>
          <p className="text-center md:text-left ">
            {" "}
            Copyright o 2024 webdev. All right reserved.{" "}
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4  md:mt-0">
          <span>Social:</span>
          <span className="text-gray-500 hover:text-gray-800">
            <FaFacebook />
          </span>
          <span className="text-gray-500 hover:text-gray-800">
            <FaTwitter />
          </span>
          <span className="text-gray-500 hover:text-gray-800">
            <FaInstagram />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
