import { useState, useEffect } from "react";
import "./TicTacToe.css";

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState("");
  const [winLine, setWinLine] = useState([]);
  const [mode, setMode] = useState("BOT");

  const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const handleClick = (index) => {
    if (board[index] || gameOver) return;

    if (mode === "BOT" && turn !== "X") return;

    makeMove(index, turn);
  };

  const makeMove = (index, currentTurn) => {
    const newBoard = [...board];
    newBoard[index] = currentTurn;
    setBoard(newBoard);

    if (checkWin(newBoard, currentTurn)) return;
    if (checkDraw(newBoard)) return;

    setTurn(currentTurn === "X" ? "O" : "X");
  };

  useEffect(() => {
    if (mode === "BOT" && turn === "O" && !gameOver) {
      const timeout = setTimeout(aiMove, 500);
      return () => clearTimeout(timeout);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, gameOver, mode]);

  const aiMove = () => {
    const move = findBestMove();
    if (move !== null) makeMove(move, "O");
  };

  const findBestMove = () => {
    for (let combo of winConditions) {
      const move = checkCombo(combo, "O");
      if (move !== null) return move;
    }
    for (let combo of winConditions) {
      const move = checkCombo(combo, "X");
      if (move !== null) return move;
    }
    const empty = board
      .map((v, i) => (v === "" ? i : null))
      .filter((v) => v !== null);
    return empty[Math.floor(Math.random() * empty.length)];
  };

  const checkCombo = (combo, player) => {
    const values = combo.map((i) => board[i]);
    if (
      values.filter((v) => v === player).length === 2 &&
      values.includes("")
    ) {
      return combo[values.indexOf("")];
    }
    return null;
  };

  const checkWin = (board, currentTurn) => {
    for (let combo of winConditions) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setGameOver(true);
        setResult(`${currentTurn} win`);
        setWinLine(combo);
        return true;
      }
    }
    return false;
  };

  const checkDraw = (board) => {
    if (!board.includes("") && !gameOver) {
      setGameOver(true);
      setResult("Draw");
      return true;
    }
    return false;
  };

  const resetGame = (newMode = mode) => {
    setBoard(Array(9).fill(""));
    setTurn("X");
    setGameOver(false);
    setResult("");
    setWinLine([]);
    setMode(newMode);
  };

  return (
    <div className="game-wrapper">
      <h1 className="text-5xl pb-10 text-center font-light">
      <span className="text-blue-700">X</span> <span className="text-blue-600 font-semibold font-serif">or</span> <span className="text-blue-700">O</span>
      </h1>
      <div className="mode-switch">
        <button
          className={mode === "PVP" ? "active" : ""}
          onClick={() => resetGame("PVP")}
        >
          Player
        </button>
        <button
          className={mode === "BOT" ? "active" : ""}
          onClick={() => resetGame("BOT")}
        >
          Bot
        </button>
      </div>

      <div className="turn-container">
        <h3>Turn For</h3>
        <div className="turn-box align">X</div>
        <div className="turn-box align">O</div>
        <div className="bg" style={{ left: turn === "X" ? "0" : "85px" }}></div>
      </div>

      <div className="main-grid">
        {board.map((val, i) => (
          <div
            key={i}
            className={`box align ${winLine.includes(i) ? "win" : ""}`}
            onClick={() => handleClick(i)}
          >
            {val}
          </div>
        ))}
      </div>

      <h2 className="results">{result}</h2>

      {gameOver && (
        <button className="play-again" onClick={() => resetGame(mode)}>
          Play Again
        </button>
      )}
    </div>
  );
}
