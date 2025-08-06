import { useEffect, useState } from "react";
import "./style.css";

function Square({ value, onclick }) {
  return (
    <button onClick={onclick} className="square">
      {value}
    </button>
  );
}

const TicTacToe = () => {
  const [squares, setSquares] = useState(Array(9).fill(""));
  const [isXturn, setIsXTurn] = useState(true);

  const [status, setStatus] = useState("");

  const handleOnClick = (getvalue) => {
    let currentSquare = [...squares];
    if (getWinner(squares) || currentSquare[getvalue]) return;
    currentSquare[getvalue] = isXturn ? "X" : "O";
    setIsXTurn(!isXturn);
    setSquares(currentSquare);
  };

  const handleResetButton = () => {
    setSquares(Array(9).fill(""));
    setIsXTurn(true);
    setStatus("");
  };
  const getWinner = (square) => {
    const winner = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (let i = 0; i < winner.length; i++) {
      const [x, y, z] = winner[i];

      if (square[x] && square[x] === square[y] && square[x] === square[z]) {
        return square[x];
      } 
    }
    return null
  };
  
  useEffect(() => {
    if (!getWinner(squares) && squares.every((item) => item !== "")) {
      setStatus("match is drow please click the reset button");
    } else if (getWinner(squares)) {
      setStatus(`winner is ${getWinner(squares)}`);
    } else {
      setStatus(`Next turn is ${isXturn ? "X" : "O"}`);
    }
  }, [squares, isXturn]);

  return (
    <div className="tic-tac-toe-container">
      <div className="row">
        <Square value={squares[0]} onclick={() => handleOnClick(0)} />
        <Square value={squares[1]} onclick={() => handleOnClick(1)} />
        <Square value={squares[2]} onclick={() => handleOnClick(2)} />
      </div>
      <div className="row">
        <Square value={squares[3]} onclick={() => handleOnClick(3)} />
        <Square value={squares[4]} onclick={() => handleOnClick(4)} />
        <Square value={squares[5]} onclick={() => handleOnClick(5)} />
      </div>
      <div className="row">
        <Square value={squares[6]} onclick={() => handleOnClick(6)} />
        <Square value={squares[7]} onclick={() => handleOnClick(7)} />
        <Square value={squares[8]} onclick={() => handleOnClick(8)} />
      </div>

      <br />
      <h1>{status}</h1>
      <button onClick={handleResetButton}>reset button</button>
    </div>
  );
};

export default TicTacToe;
