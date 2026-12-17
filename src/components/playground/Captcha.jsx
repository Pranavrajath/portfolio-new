import { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const make = () => Array.from({ length: 6 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('');

export default function Captcha() {
  const canvas = useRef(null);
  const [code, setCode] = useState(make);
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const c = canvas.current.getContext('2d');
    c.fillStyle = '#FFBD65'; c.fillRect(0, 0, 300, 90);
    for (let i = 0; i < 9; i += 1) {
      c.strokeStyle = i % 2 ? '#02A0A0' : '#071317';
      c.beginPath(); c.moveTo(Math.random() * 300, Math.random() * 90); c.bezierCurveTo(Math.random() * 300, Math.random() * 90, Math.random() * 300, Math.random() * 90, Math.random() * 300, Math.random() * 90); c.stroke();
    }
    c.font = '600 42px "Space Grotesk Variable", sans-serif'; c.textBaseline = 'middle'; c.fillStyle = '#071317';
    [...code].forEach((ch, i) => {
      c.save(); c.translate(32 + i * 46, 45 + (Math.random() - 0.5) * 16); c.rotate((Math.random() - 0.5) * 0.7); c.fillText(ch, -12, 0); c.restore();
    });
  }, [code]);

  const renew = useCallback(() => { setCode(make()); setValue(''); setMessage(''); }, []);
  const check = (e) => {
    e.preventDefault();
    if (value.trim().toUpperCase() === code) setMessage('Matches.');
    else { setMessage('That does not match. Here is a new code.'); setCode(make()); setValue(''); }
  };

  return (
    <form className="toy" onSubmit={check}>
      <canvas ref={canvas} width="300" height="90" className="captcha" role="img" aria-label="Distorted code to type" />
      <button type="button" className="link" onClick={renew}><RefreshCw size={14} /> New code</button>
      <label className="field">Type the code
        <input value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" autoCapitalize="characters" required />
      </label>
      <button type="submit" className="btn btn-solid">Check</button>
      <p aria-live="polite">{message}</p>
      <p className="toy-note">A front-end demo. Real bot protection has to be checked on a server.</p>
    </form>
  );
}
