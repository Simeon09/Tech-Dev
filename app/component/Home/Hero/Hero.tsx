import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { BsStarHalf } from "react-icons/bs";

const Hero = () => {
  return (
    <div className='relative w-full sm:h-screen h-screen bg-[url("/image/bg.png")] bg-cover bg-center flex justify-center  flex-col'>
      <div className="w-[90%] mt-8 md:w-[80%] items-center mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Text div*/}
        <div data-aos="fade-up">
          <p className="text-sm sm:text-base md:text-xl font-bold text-blue-950">
            {" "}
            Make the Smartest Investment
          </p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl mb-6 mt-6 font-bold text-blue-950 leading-[2.5rem] md:leading-[3.5rem]">
            KickStart, Scale, and Thrive Faster with{" "}
            <span className="text-rose-700"> TechDev</span>
          </h3>

          <p className=" text-sm sm:text-sm md:text-base font-medium text-green-700 ">
            {" "}
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Porro aut
            assumenda nulla omnis illo facere recusandae rem dolor consequuntur
            itaque.
          </p>
          {/* Rating*/}
          <div className="flex sm:flex-row flex-col sm:items-center sm:space-x-10 mt-6">
            <div className=" flex items-center space-x-4">
              <Image
                src="/image/google.png"
                alt="google"
                width={30}
                height={40}
              />
              <div>
                <div className="flex items-center">
                  <h1 className="pr-1.5">4.5</h1>

                  <div className="flex items-center">
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <BsStarHalf className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm sm:text-base">
                  {" "}
                  Best Rated on Google
                </p>
              </div>
            </div>
            <div className=" flex mt-6 sm:mt-0 items-center space-x-4">
              <Image
                src="/image/linkedin.png"
                alt="Linkedin"
                width={30}
                height={40}
              />
              <div>
                <div className="flex items-center">
                  <h1 className="pr-1.5">4.7</h1>

                  <div className="flex items-center">
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <FaStar className="w-4 h-4 text-yellow-500" />
                    <BsStarHalf className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm sm:text-base">
                  {" "}
                  Best Rated on LinkedIn
                </p>
              </div>
            </div>
          </div>
          <div className=" flex flex-col sm:flex-row w-fit sm:items-center space-y-4  sm:space-y-0 sm:space-x-4 mt-8">
            <a
              href="#_"
              className="relative px-10 py-3 font-medium text-white transition duration-300 bg-rose-400 rounded-md hover:bg-rose-500 ease"
            >
              <span className="absolute bottom-0 left-0 h-full -ml-2">
                <svg
                  viewBox="0 0 487 487"
                  className="w-auto h-full opacity-100 object-stretch"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 .3c67 2.1 134.1 4.3 186.3 37 52.2 32.7 89.6 95.8 112.8 150.6 23.2 54.8 32.3 101.4 61.2 149.9 28.9 48.4 77.7 98.8 126.4 149.2H0V.3z"
                    fill="#FFF"
                    fillRule="nonzero"
                    fillOpacity=".1"
                  ></path>
                </svg>
              </span>
              <span className="absolute top-0 right-0 w-12 h-full -mr-3">
                <svg
                  viewBox="0 0 487 487"
                  className="object-cover w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M487 486.7c-66.1-3.6-132.3-7.3-186.3-37s-95.9-85.3-126.2-137.2c-30.4-51.8-49.3-99.9-76.5-151.4C70.9 109.6 35.6 54.8.3 0H487v486.7z"
                    fill="#FFF"
                    fillRule="nonzero"
                    fillOpacity=".1"
                  ></path>
                </svg>
              </span>
              <span className="relative">Get Free Trial</span>
            </a>
            <a
              href="#_"
              className="relative px-10 py-3 font-medium text-white transition duration-300 bg-green-400 rounded-md hover:bg-green-600 ease"
            >
              <span className="absolute bottom-0 left-0 h-full -ml-2">
                <svg
                  viewBox="0 0 487 487"
                  className="w-auto h-full opacity-100 object-stretch"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 .3c67 2.1 134.1 4.3 186.3 37 52.2 32.7 89.6 95.8 112.8 150.6 23.2 54.8 32.3 101.4 61.2 149.9 28.9 48.4 77.7 98.8 126.4 149.2H0V.3z"
                    fill="#FFF"
                    fillRule="nonzero"
                    fillOpacity=".1"
                  ></path>
                </svg>
              </span>
              <span className="absolute top-0 right-0 w-12 h-full -mr-3">
                <svg
                  viewBox="0 0 487 487"
                  className="object-cover w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M487 486.7c-66.1-3.6-132.3-7.3-186.3-37s-95.9-85.3-126.2-137.2c-30.4-51.8-49.3-99.9-76.5-151.4C70.9 109.6 35.6 54.8.3 0H487v486.7z"
                    fill="#FFF"
                    fillRule="nonzero"
                    fillOpacity=".1"
                  ></path>
                </svg>
              </span>
              <span className="relative">Create Account</span>
            </a>
          </div>
        </div>
        {/* Picture */}
        <div
          data-aos="fade-down"
          data-aos-delay="150"
          className="mx-auto  lg:block"
        >
          <Image src="/image/hero.jpg" alt="herojp" width={900} height={900} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
