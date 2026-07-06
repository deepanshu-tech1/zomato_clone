import React from "react";
import img1 from "../assets/images/leave.png";
import burger from "../assets/images/burger.avif";
import pizza from "../assets/images/pizza.png";
// import bg from "../assets/images/line.avif"
import momos from "../assets/images/momo.avif";
import stole from "../assets/images/stole.webp"
import notpad from "../assets/images/notpad.avif"
import location from "../assets/images/location.avif"

const Food = () => {
  return (
    <div className="h-[110vh] w-full flex gap-10 justify-between items-center relative   ">
      <div className="h-full w-[27%] "></div>
      <div className="absolute top-10 left-110 h-10 w-15">
        <img src={img1} className="object-cover" />
      </div>
      <div className="absolute top-58    left-60 h-70 w-70">
        <img src={burger} className="object-cover" />
      </div>

      <div className="h-full w-[27%] flex flex-col items-center justify-center text-center gap-5">
        <h1 className=" text-center text-red-500 text-5xl font-bold mb-1">
          Better food for <br /> more people
        </h1>
        <h3 className="text-2xl opacity-40 font-normal mb-40">
          For over a decade, we’ve enabled our <br /> customers to discover new
          tastes, <br /> delivered right to their doorstep
        </h3>
      </div>
      <div className="absolute top-0 right-60 h-70 w-80">
        <img src={momos} className="object-cover bg-white" />
      </div>

      <div className="absolute top-80 right-30 h-60 w-60">
        <img src={pizza} className="object-cover bg-white" />
      </div>
      <div className="h-full w-[27%]  ">
        <h1></h1>
      </div>
      <div className="absolute flex bottom-20 left-95  h-[15%] w-[45%] shadow-[0_0_20px_rgba(0,0,0,0.5)] rounded-xl gap-1.5 p-2">
        <div className="h-full w-[40%] flex gap-4 items-center justify-center">
          <div className="flex flex-col "><h1 className="text-3xl font-bold opacity-70">3,00,000+</h1>
          <h3 className="text-xl font-medium opacity-70">restaurants</h3>
          </div>
          <div className="h-[40%] w-[25%]"> 
            <img src={stole} alt="" className="object-cover" /></div> <hr  className="border-[1px]  opacity-60 h-[50%]"/>
        </div>
        <div className="h-full w-[40%] flex gap-4 items-center justify-center">
          <div className="flex flex-col "><h1 className="text-3xl font-bold opacity-70">800 +</h1>
          <h3 className="text-xl font-medium opacity-70">cities</h3>
          </div>
          <div className="h-[40%] w-[15%]"> 
            <img src={location} alt="" className="object-cover" /></div> <hr  className="border-[1px]  opacity-60 h-[50%]"/>
        </div>
        <div className="h-full w-[40%] flex gap-4 items-center justify-center">
          <div className="flex flex-col "><h1 className="text-3xl font-bold opacity-70">3 billion +</h1>
          <h3 className="text-xl font-medium opacity-70">order delivered</h3>
          </div>
          <div className="h-[40%] w-[25%]"> 
            <img src={notpad}  className="object-cover" /></div> 
        </div>
        
     



      </div>
    </div>
  );
};

export default Food;
