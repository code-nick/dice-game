import React, { useState } from "react";

const NumberSelector = ({ selectNumber, setSelectNumber, error, setError }) => {
  const arr = [1, 2, 3, 4, 5, 6];

  const NumberSelectorHandler = (value) => {
    setSelectNumber(value);
    setError("");
  };

  return (
    <div className="flex  flex-col">
      <p className="text-[#FF0C0C] text-2xl text-end pb-4">{error}</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-6">
        {arr.map((value, i) => (
          <div
            key={i}
            onClick={() => NumberSelectorHandler(value)}
            className={`h-20 w-20 border border-black grid  place-items-center text-2xl font-bold ${value === selectNumber ? "bg-black" : "bg-white"} `}
          >
            <h1 className={`${value === selectNumber ? "text-white" : ""}`}>
              {value}
            </h1>
          </div>
        ))}
      </div>
      <div className="flex justify-end font-bold text-xl sm:text-2xl mt-3">
        <p className="">Select Number</p>
      </div>
    </div>
  );
};

export default NumberSelector;
