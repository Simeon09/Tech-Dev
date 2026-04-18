import React from "react";
import PriceTagcomponent from "./PriceTagcomponent";

const Pricing = () => {
  return (
    <div className="pt-16 pb-16 bg-gray-100">
      <h1 className="text-center text-2xl text-blue-950 font-bold">
        Choose The Plan That&apos;s Right For You
      </h1>
      <p className=" mt-3 font-medium text-center text-gray-700 w-[90%] sm:w-[70%] md:w-[50%] mx-auto">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis non
        fugiat magnam aspernatur recusandae quae! Magnam quod sed nesciunt
      </p>
      <div className=" w-[80%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-center mt-16 mx-auto">
        <div>
          {/* pricetag */}
          <PriceTagcomponent time="6 month" price="39.99" />
        </div>
        <div>
          {/* pricetag */}
          <PriceTagcomponent time="12 month" price="19.99" />
        </div>
        <div>
          {/* pricetag */}
          <PriceTagcomponent time="Life Time" price="9.99" />
        </div>
      </div>
    </div>
  );
};

export default Pricing;
