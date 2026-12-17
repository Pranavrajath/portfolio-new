import { useRef, useState } from 'react';

const LENGTH = 6;

export default function OtpInput() {
  const [digits, setDigits] = useState(Array(LENGTH).fill(''));
  const inputs = useRef([]);
  const focus = (i) => inputs.current[Math.max(0, Math.min(LENGTH - 1, i))]?.focus();

  const fill = (start, text) => {
    const clean = text.replace(/\D/g, '');
    if (!clean) return;
    const next = [...digits];
    clean.slice(0, LENGTH - start).split('').forEach((d, k) => { next[start + k] = d; });
    setDigits(next);
    focus(start + clean.length);
  };

  const onKeyDown = (i) => (e) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const at = digits[i] ? i : Math.max(0, i - 1);
      setDigits(digits.map((d, j) => (j === at ? '' : d)));
      focus(at);
    }
    if (e.key === 'ArrowLeft') focus(i - 1);
    if (e.key === 'ArrowRight') focus(i + 1);
  };

  const code = digits.join('');
  return (
    <div className="toy">
      <p className="toy-status">Enter any six digits</p>
      <div className="otp" role="group" aria-label="One-time code">
        {digits.map((d, i) => (
          <input key={i} ref={(n) => { inputs.current[i] = n; }} value={d} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} aria-label={`Digit ${i + 1}`}
            onChange={(e) => fill(i, e.target.value.length > 1 ? e.target.value.replace(d, '') : e.target.value)}
            onPaste={(e) => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); }}
            onKeyDown={onKeyDown(i)} onFocus={(e) => e.target.select()} />
        ))}
      </div>
      <p aria-live="polite">{code.length === LENGTH ? `Code entered: ${code}` : `${LENGTH - code.length} to go`}</p>
      <button type="button" className="btn btn-ghost" onClick={() => { setDigits(Array(LENGTH).fill('')); focus(0); }}>Clear</button>
    </div>
  );
}
