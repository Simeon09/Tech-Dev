import React from "react";
import Image from "next/image";
import { GoWorkflow } from "react-icons/go";
import { MdAccessAlarm, MdOutlineTouchApp } from "react-icons/md";
import { LuPen } from "react-icons/lu";
import AOS, { init } from "aos";
import "aos/dist/aos.css"; // You

const Feature = () => {
  return (
    <div id="feature" className="pt-16 pb-16 bg-gray-100">
      <div className="w-[80%] mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-950">
          Key Features Of The Product
        </h2>
        <p className="mt-3 text-center text-gray-700 mx-auto sm:w-[70%] md:w-[50%]">
          Our Products Stands-out with its high performance, delivering
          blazing-fast speeds and seamless multitasking.
        </p>
      </div>

      <div className="w-[80%] mx-auto mt-16 grid grid-cols-1  lg:grid-cols-2 gap-10 items-center">
        {/* Card */}
        <div>
          <div className=" grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* first Card*/}
            <div data-aos="fade-right" data-aos-anchor-placement="top-center">
              {/* Sub div */}

              <div className="bg-white p-4 rounded-lg ">
                <div className="flex items-center space-x-3 ">
                  <div className="w-12 h-12 flex items-center justify-center rounded-3xl flex-col bg-pink-500  bg-opacity-20">
                    <MdOutlineTouchApp className="w-6 h-6 text-orange-400" />
                  </div>
                  <h1 className="text-lg font-bold text-gray-400 ">
                    App Integration
                  </h1>
                </div>
                <p className="mt-3 mb-3 text-gray-700 leading-relaxed">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Suscipit deserunt optio impedit repellat hic
                </p>
              </div>
            </div>
            {/* Second subdiv*/}
            <div
              data-aos="fade-right"
              data-aos-anchor-placement="top-center"
              data-aos-delay="100"
              className="bg-white p-4 rounded-lg "
            >
              <div className="flex items-center space-x-3 ">
                <div className="w-12 h-12 flex items-center justify-center rounded-3xl flex-col bg-pink-500  bg-opacity-20">
                  <GoWorkflow className="w-6 h-6 text-orange-400" />
                </div>
                <h1 className="text-lg font-bold text-gray-400 ">Work Flow</h1>
              </div>
              <p className="mt-3 mb-3 text-gray-700 leading-relaxed">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Suscipit deserunt optio impedit repellat hic
              </p>
            </div>
          </div>
          <div className=" mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* 3rd Card*/}
            <div
              data-aos="fade-right"
              data-aos-anchor-placement="top-center"
              data-aos-delay="200"
              className="flex justify-between gap-10"
            >
              {/* Sub div */}

              <div className="bg-white p-4 rounded-lg ">
                <div className="flex items-center space-x-3 ">
                  <div className="w-12 h-12 flex items-center justify-center rounded-3xl flex-col bg-pink-500  bg-opacity-20">
                    <LuPen className="w-6 h-6 text-orange-400" />
                  </div>
                  <h1 className="text-lg font-bold text-gray-400 ">
                    Problem Solution
                  </h1>
                </div>
                <p className="mt-3 mb-3 text-gray-700 leading-relaxed">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Suscipit deserunt optio impedit repellat hic
                </p>
              </div>
            </div>
            {/* forth subdiv*/}
            <div
              data-aos="fade-right"
              data-aos-anchor-placement="top-center"
              data-aos-delay="300"
              className="bg-white p-4 rounded-lg "
            >
              <div className="flex items-center space-x-3 ">
                <div className="w-12 h-12 flex items-center justify-center rounded-3xl flex-col bg-pink-500  bg-opacity-20">
                  <MdAccessAlarm className="w-6 h-6 text-orange-400" />
                </div>
                <h1 className="text-lg font-bold text-gray-400 ">
                  LifeTime Access
                </h1>
              </div>
              <p className="mt-3 mb-3 text-gray-700 leading-relaxed">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Suscipit deserunt optio impedit repellat hic
              </p>
            </div>
          </div>
        </div>

        {/*  picture  */}
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay="400"
        >
          <Image src="/image/f1.png" alt="shop" width={700} height={700} />
        </div>
      </div>
    </div>
  );
};

export default Feature;
