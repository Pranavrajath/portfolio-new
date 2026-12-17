import { useState } from 'react';

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(''));
  const turn = board.filter(Boolean).length % 2 ? 'O' : 'X';
  const line = LINES.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
  const status = line ? `${board[line[0]]} wins` : board.every(Boolean) ? 'Draw' : `${turn} to move`;
  return (
    <div className="toy">
      <p className="toy-status" aria-live="polite">{status}</p>
      <div className="ttt">
        {board.map((v, i) => (
          <button key={i} type="button" className={line?.includes(i) ? 'is-win' : ''} disabled={Boolean(v || line)} aria-label={`Square ${i + 1}${v ? `, ${v}` : ''}`}
            onClick={() => setBoard(board.map((c, j) => (j === i ? turn : c)))}>{v}</button>
        ))}
      </div>
      <button type="button" className="btn btn-ghost" onClick={() => setBoard(Array(9).fill(''))}>New game</button>
    </div>
  );
}
