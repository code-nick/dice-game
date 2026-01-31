import React from "react";

const TotalScore = ({ Score }) => {
  return (
    <div className="max-w-48 text-center">
      <h1 className="font-medium text-8xl leading-24">
        {Score}
      </h1>
      <p className="font-medium text-2xl">Total Score</p>
    </div>
  );
};

export default TotalScore;
