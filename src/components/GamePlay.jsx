import React from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RoleDice from "./RoleDice";
import { useState } from "react";
import Rules from "./Rules";

const GamePlay = () => {
  const [Score, setScore] = useState(0);
  const [selectNumber, setSelectNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState();
  const [showRules, setShowRules] = useState(false);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const roleDice = () => {
    if (!selectNumber) {
      setError("You have not selected any number");
      return;
    }

    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice((prev) => randomNumber);

    if (selectNumber === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 2);
    }
    setSelectNumber(undefined);
  };

  const resetScore = () => {
    setScore(0);
  };

  return (
    <main>
      <div className="flex justify-around items-center ">
        <TotalScore Score={Score} />
        <NumberSelector
          selectNumber={selectNumber}
          setSelectNumber={setSelectNumber}
          error={error}
          setError={setError}
        />
      </div>
      <RoleDice currentDice={currentDice} roleDice={roleDice} />
      <div className="flex items-center flex-col gap-2 pt-4">
        <button
          onClick={resetScore}
          className="text-black p-1.5 min-w-48 bg-transparent  
        border-2 rounded-sm hover:bg-black hover:text-white   transition-colors 
        duration-300 ease-in cursor-pointer hover:transition-colors
         hover:duration-300 hover:ease-in"
        >
          Reset Score
        </button>
        <button
          className="text-white p-1.5 min-w-48 bg-black border-transparent
         rounded-sm hover:bg-white hover:border-black hover:border hover:text-black 
         transition-colors duration-300 ease-in cursor-pointer hover:transition-colors 
         hover:duration-300 hover:ease-in"
          onClick={() => setShowRules((prev) => !prev)}
        >
          {showRules ? "Hide" : "Show Rules"}
        </button>
      </div>
      <div className="flex justify-center items-center pt-4 md:p-2 p-2">
        {showRules && <Rules />}
      </div>
    </main>
  );
};

export default GamePlay;
