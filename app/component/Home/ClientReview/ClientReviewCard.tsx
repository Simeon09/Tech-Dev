import React from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { BsStarHalf } from "react-icons/bs";

type props = {
  image: string;
  name: string;
  ratings: string;
};

const ClientReviewCard = ({ image, name, ratings }: props) => {
  return (
    <div className="bg-white shadow p-8 sm:flex items-center space-y-4 sm:space-y-0 space-x-6 rounded-lg">
      {/* image */}
      <div>
        <Image
          src={image}
          alt={name}
          width={350}
          height={350}
          className="rounded-lg"
        />
      </div>
      <div>
        <h1 className="text-lg font-bold text-blue-950">{name}</h1>
        <div className="flex items-center space-x-3">
          <p className=" text-2xl font-bold text-orange-500 font-semibold">
            {ratings}
          </p>

          <div className="flex items-center">
            <FaStar className="w-4 h-4 text-yellow-500" />
            <FaStar className="w-4 h-4 text-yellow-500" />
            <FaStar className="w-4 h-4 text-yellow-500" />
            <FaStar className="w-4 h-4 text-yellow-500" />
            <BsStarHalf className="w-4 h-4 text-yellow-500" />
          </div>
        </div>
        <p className="mt-2 text-base text-gray-700 font-medium">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero
          architecto quasi ducimus a
        </p>
      </div>
    </div>
  );
};

export default ClientReviewCard;
