import { useEffect, useState } from "react";
import "./App.css";

const diceImages = [
  "/images/dice1.png",
  "/images/dice2.png",
  "/images/dice3.png",
  "/images/dice4.png",
  "/images/dice5.png",
  "/images/dice6.png",
];

function App() {
  const [dice, setDice] = useState(1);
  const [rollCount, setRollCount] = useState(0);
  const [highScore, setHighScore] = useState(
    Number(localStorage.getItem("highScore")) || 0
  );
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  const rollDice = () => {
    const random = Math.floor(Math.random() * 6) + 1;

    setDice(random);

    const newCount = rollCount + 1;
    setRollCount(newCount);

    if (random > highScore) {
      setHighScore(random);
      localStorage.setItem("highScore", random);
    }
  };

  const resetGame = () => {
    setDice(1);
    setRollCount(0);
  };

  return (
    <div className="container">
      <h1>🎲 Dice Roller</h1>

      <img
        src={diceImages[dice - 1]}
        alt="Dice"
        className="dice"
      />

      <h2>Dice Value : {dice}</h2>

      <div className="score">
        <p>🎯 Roll Count : {rollCount}</p>
        <p>🏆 High Score : {highScore}</p>
      </div>

      <div className="buttons">
        <button onClick={rollDice}>🎲 Roll Dice</button>

        <button onClick={resetGame}>🔄 Reset</button>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </div>
  );
}

export default App;