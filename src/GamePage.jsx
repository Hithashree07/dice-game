import React, { useState } from "react";
function Game({setStartGame}) {
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [diceNumber, setDiceNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [showRules, setShowRules] = useState(false);
  const resetScore = () => {
    setScore(0);
    setSelectedNumber(null);
  };
  const rollDice = () => {
    if (selectedNumber == null) {
      alert("Please select a number first!");
      return;
    }
    const random = Math.floor(Math.random() * 6 + 1);
    setDiceNumber(random);
    if (selectedNumber == random) {
      setScore(score + random);
    } else {
      setScore(score - 2);
    }
    setSelectedNumber(null);
  };
  return (
    <>
      <div className="min-h-screen bg-gray-200 flex items-center justify-center">
        <div className="bg-white p-10 rounded-xl shadow-lg w-[800px]">
          <button
            onClick={() => setStartGame(false)}
            className="mb-4 border px-4 py-1 rounded hover:bg-gray-200"
          >
            ← Back
          </button>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-6xl font-bold">{score}</h1>
              <p className="text-lg">Total Score</p>
            </div>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div
                  key={num}
                  onClick={() => {
                    setSelectedNumber(num);
                  }}
                  className={`w-12 h-12 border flex items-center justify-center 
                  cursor-pointer ${selectedNumber == num ? "bg-black text-white" : "big-white"}`}
                >
                  {num}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center mt-10">
            <img
              src={`/images/dice_${diceNumber}.png`}
              onClick={rollDice}
              className="w-40 cursor-pointer"
            />
            <p className="mt-4">Click on dice to play</p>
            <button
              className="mt-6 border px-6 py-2 rounded"
              onClick={resetScore}
            >
              Reset Score
            </button>
            <button
              onClick={() => setShowRules(!showRules)}
              className="mt-4 bg-black text-white px-6 py-2 rounded"
            >
              {showRules ? "Hide rules" : "Show rules"}
            </button>
            {showRules && (
              <div className="mt-6 bg-gray-100 p-4 rounded">
                <p>1. Select a number (1–6)</p>
                <p>2. Click the dice</p>
                <p>3. If matched → score increases</p>
                <p>4. If not → 2 points deducted</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default Game;
