import React from "react";
import vid1 from "../assets/videos/2627bbed9d6c068e50d2aadcca11ddbb1743095810.mp4";
import Button from "./Button"
import playStore from "../assets/images/playstore.png"
import apple from "../assets/images/apple.png"
const Vid = () => {
  return (
    <div className="flex relative h-screen w-full ">
      <video
        src={vid1}
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      ></video>

      <div className="flex absolute gap-2.5  text-center flex-col text-white font-bold   bottom-20 left-130">
        <h1 className="text-5xl gap-1 ">Zomato </h1>
        <h1 className="text-5xl gap-1 "> India's #1</h1>
        <h1 className="text-5xl gap-1 "> food delivery app</h1>

        <h2 className="text-2xl mt-1.5">
          Experience fast & easy online ordering <br />
          on the Zomato app
        </h2>
        <div className="flex gap-10 w-full h-[20%] items-center justify-center mt-5"> 
          <Button image={playStore} Uppertext="GET IT ON" invert={false} Lowertext="Google Play"/>
           <Button image={apple} Uppertext="Download on the" invert={true} Lowertext="App Store" />
           </div>
      </div>
    </div>
  );
};

export default Vid;
