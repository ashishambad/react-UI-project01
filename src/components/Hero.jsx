import { Gem } from "lucide-react";
import React from "react";

const Hero = () => {
  return (
    <>
      <div className=" w-full h-80 ">
        {/*premium plan */}
        <div className="flex justify-center ">
          <button className="flex gap-3 mt-6 bg-purple-300 p-3 rounded-3xl w-45 text-purple-900">
            <Gem className="fill-blue-400 "/> Preminum Plans
          </button>
        </div>

        {/* main text */}
        <div className="text-6xl font-bold mt-2">
          <h1 className="flex justify-center">
            Choose the Perfect Plan
          </h1>
          <h1 className="flex justify-center gap-4">
            for  <span className="text-purple-800">Your Needs</span>
          </h1>
        </div>

        {/* small content */}
        <div className="flex justify-center mt-3 text-2xl ">
          <h1 className="text-gray-700">
            Simple, transparent pricing, Start freee and upgrade anytime.
          </h1>
        </div>

        {/* two buttons */}
        <div className="flex justify-center mt-3">
          <button className="bg-purple-700 p-2 w-30 rounded-3xl text-white relative z-10 -mr-5">Monthly</button>
          <button className="bg-purple-200 p-2 w-30 rounded-3xl text-gray-800 relative z-0">Yearly</button>
        </div>
      </div>
    </>
  );
};

export default Hero;
