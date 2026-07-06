import React from "react";


const BigCard = ({
  image,
  title,
  description,
  borderColor,
  gradient,
}) => {
  return (
    <div
      className={`w-[20%] h-[100%] rounded-[40px] p-[2px] ${borderColor} shadow-[0_0_30px_rgba(0,0,0,0.4)] ransition-transform duration-300 ease-in-out hover:scale-110 cursor-pointer   `} >
      <div
        className={`w-full h-full rounded-[38px] ${gradient} flex flex-col items-center px-2 py-2`} >
        {/* Logo */}
        <div
          className={`w-[60%] h-[50%] rounded-2xl  flex items-center justify-center`}
        >
          <img 
            src={image}
            alt={title}
            className=" rounded-2xl object-cover"
          />
        </div>

        {/* Title */}
        <h2 className="mt-2 text-3xl font-bold text-slate-800">
          {title}
        </h2>

        {/* Description */}
        <p className="mt-2  text-center text-xl opacity-70 text-slate-500 ">
          {description}
        </p>

        {/* Button */}
        <button className="mt-auto flex items-center gap-2 text-xl font-medium text-slate-900">
          Check it out
          
        </button>
      </div>
    </div>
  );
};

export default BigCard;