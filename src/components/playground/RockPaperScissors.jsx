import { useState } from 'react';

const MOVES = ['Rock', 'Paper', 'Scissors'];

export default function RockPaperScissors() {
  const [round, setRound] = useState(null);
  const [score, setScore] = useState({ you: 0, cpu: 0 });
  const play = (i) => {
    const cpu = Math.floor(Math.random() * 3);
    const diff = (i - cpu + 3) % 3;
    setRound({ you: MOVES[i], cpu: MOVES[cpu], outcome: diff === 0 ? 'Draw' : diff === 1 ? 'You win' : 'You lose' });
    setScore((s) => ({ you: s.you + (diff === 1), cpu: s.cpu + (diff === 2) }));
  };
  return (
    <div className="toy">
      <p className="toy-status" aria-live="polite">{round ? `${round.outcome}: ${round.you} against ${round.cpu}` : 'Pick a move'}</p>
      <div className="toy-row">{MOVES.map((m, i) => <button key={m} type="button" className="btn btn-ghost" onClick={() => play(i)}>{m}</button>)}</div>
      <p className="mono">You {score.you}, computer {score.cpu}</p>
      <button type="button" className="link" onClick={() => { setScore({ you: 0, cpu: 0 }); setRound(null); }}>Reset score</button>
    </div>
  );
}
