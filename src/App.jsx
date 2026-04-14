import React, { useState } from "react";
import LandingPage from "./LandingPage";
import GamePage from "./GamePage";

function App() {
  const [startGame, setStartGame] = useState(false);

  return (
    <>
      {startGame ? (
        <GamePage setStartGame ={setStartGame}/>
      ) : (
        <LandingPage setStartGame={setStartGame} />
      )}
    </>
  );
}

export default App;