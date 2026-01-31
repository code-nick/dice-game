import React, { useState } from "react";

const RoleDice = ({ currentDice, setCurrentDice,roleDice }) => {
 
  return (
    <div className=" ">
      <div
        className="flex items-center justify-center flex-col pt-3"
        onClick={roleDice}
      >
        <img
          src={`/public/images/dice_${currentDice}.png`}
          alt=""
          className="cursor-pointer w-full max-w-48"
        />
        <p>Click on Dice to roll</p>
      </div>
    </div>
  );
};

export default RoleDice;
