import React from "react";

const StartGame = ({ toggle }) => {
  return (
    <div className="w-full max-w-6xl  items-center justify-center h-screen mx-auto flex-col  flex lg:flex-row">
      <div className="w-full max-w-xl">
        <img
          src="/public/images/dices 1.png"
          alt=""
          className="w-full md:max-w-md lg:max-w-xl"
        />
      </div>
      <div>
        <h1 className="font-bold text-4xl leading-16 md:text-7xl md:leading-28">
          DICE GAME
        </h1>
        <div className="flex justify-end">
          <button
            onClick={toggle}
            className="text-white p-1.5 min-w-48 bg-black border-transparent rounded-sm hover:bg-white hover:border-black hover:border hover:text-black transition-colors duration-300 ease-in cursor-pointer hover:transition-colors hover:duration-300 hover:ease-in"
          >
            Play Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default StartGame;
