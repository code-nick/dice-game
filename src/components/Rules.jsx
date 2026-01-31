import React from "react";

const Rules = () => {
  return (
    <div className="max-w-3xl  w-full bg-[#FBF1F1] p-4  rounded-sm ">
      <h1 className="font-bold text-2xl ">How to play dice game</h1>
      <div>
        <p className=" text-sm">Select any number</p>
        <p className=" text-sm">Click on dice image</p>
        <p className=" text-sm">
          after click on dice if selected number is equal to dice number you
          will get same point as dice
        </p>
        <p className=" text-sm">
          if you get wrong guess then 2 point will be dedcuted
        </p>
      </div>
    </div>
  );
};

export default Rules;
