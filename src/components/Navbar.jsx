import { ArrowRight, MoveRight, Zap } from "lucide-react";
import React from "react";

const Navbar = () => {
  return (
    <>
      <div className="top-0 sticky bg-white h-20 w-full px-5 border backdrop-blur-md ">
        <div className="flex justify-between p-6 -mt-2.5">
            <div className="pl-10 flex">
              <Zap className=" container size-12 fill-purple-600 border-none stroke-none pb-2"/>
              <h1 className="font-bold pl-3 text-2xl mt-1.5">Crazy<span className="text-purple-600">App</span></h1>
            </div>

            <div className="flex gap-9 mt-3.5 text-ls text-gray-700 font-normal">
              <a href="">Home</a>
              <a href="">Features</a>
              <a href="">Pricing</a>
              <a href="">About</a>
              <a href="">Contact</a>
            </div>


            <div>
              <button className="bg-purple-800 p-3 text-white rounded-xl flex gap-2 ">Get Started <ArrowRight/></button>
              
            </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
