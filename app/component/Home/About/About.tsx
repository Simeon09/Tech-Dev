import React from "react";
import Image from "next/image";
import Boxtext from "../../Helper/Boxtext";
import AOS, { init } from "aos";
import "aos/dist/aos.css"; // You

const About = () => {
  return (
    <div id="about" className="pt-16 pb-16 bg-gray-50">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 ">
        {/* Picture */}
        <div data-aos="zoom-in" data-aos-anchor-placement="top-center">
          <Image src="/image/about.png" alt="about" width={600} height={600} />
        </div>
        {/* content*/}
        <div className="mt-8 sm:mt-0">
          <Boxtext>About us</Boxtext>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-3 leading-5 sm:leading-13">
            Everything You Need To Grow Your Buisness{" "}
          </h3>
          <p className="mt-3 leading-relaxed text-sm sm:text-base text-gray-700">
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat enim
            veritatis aut dolore deleniti ipsa, eius dolores laboriosam delectus
            nulla quisquam itaque, doloribus cum expedita a sit beatae corporis
            quia!
          </p>
          <button className="mt-5 pb-1 border-b-2 font-bold text-[#f68967] border-[#f68967]">
            Learn More &#8594;
          </button>
          <div className="mt-5  border-gray-200 border-l-2">
            <div className="ml-6">
              <p className="text-gray-700 mt-1.5 font-medium">
                {" "}
                &quot; The many integration that can be linked really help me
                see data from other tools i also use &quot;{" "}
              </p>
              <div className=" flex items-center space-x-6 mt-6">
                <Image
                  src="/image/u1.jpg"
                  alt="developer"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="font-medium">Jessica Doe</p>
                  <p className="text-gray-700 text-sm ">
                    Web Developer @TechDev
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
