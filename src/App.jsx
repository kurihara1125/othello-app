import { useState } from "react";

const initialBoard = Array(8)
  .fill(null)
  .map(() => Array(8).fill(null));

initialBoard[3][3] = "W";
initialBoard[3][4] = "B";
initialBoard[4][3] = "B";
initialBoard[4][4] = "W";

export default function App() {
  const [board, setBoard] = useState(initialBoard);
  const [current, setCurrent] = useState("B");

  const directions = [
    [0, 1], [1, 0], [0, -1], [-1, 0],
    [1, 1], [1, -1], [-1, 1], [-1, -1],
  ];

  const isValid = (r, c) => {
    if (board[r][c]) return false;

    return directions.some(([dr, dc]) => {
      let i = r + dr;
      let j = c + dc;
      let foundOpponent = false;

      while (i >= 0 && i < 8 && j >= 0 && j < 8) {
        if (!board[i][j]) return false;
        if (board[i][j] !== current) {
          foundOpponent = true;
        } else {
          return foundOpponent;
        }
        i += dr;
        j += dc;
      }

      return false;
    });
  };

  const place = (r, c) => {
    if (!isValid(r, c)) return;

    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = current;

    directions.forEach(([dr, dc]) => {
      let i = r + dr;
      let j = c + dc;
      const flips = [];

      while (i >= 0 && i < 8 && j >= 0 && j < 8) {
        if (!newBoard[i][j]) return;
        if (newBoard[i][j] !== current) {
          flips.push([i, j]);
        } else {
          flips.forEach(([fr, fc]) => {
            newBoard[fr][fc] = current;
          });
          return;
        }
        i += dr;
        j += dc;
      }
    });

    setBoard(newBoard);
    setCurrent(current === "B" ? "W" : "B");
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "20px" }}>
      <h1>Othello</h1>
      <h2>{current === "B" ? "Black" : "White"} turn</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 50px)",
          justifyContent: "center",
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              onClick={() => place(r, c)}
              style={{
                width: 50,
                height: 50,
                border: "1px solid black",
                background: "green",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {cell && (
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: cell === "B" ? "black" : "white",
                  }}
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}