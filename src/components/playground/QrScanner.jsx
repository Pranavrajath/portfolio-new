import { useCallback, useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';

function decode(source, width, height) {
  const scale = Math.min(1, 900 / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(data.data, data.width, data.height)?.data ?? null;
}

export default function QrScanner() {
  const video = useRef(null);
  const stream = useRef(null);
  const timer = useRef(0);
  const alive = useRef(true);
  const [camera, setCamera] = useState(false);
  const [result, setResult] = useState('');
  const [message, setMessage] = useState('');

  const stop = useCallback(() => {
    clearInterval(timer.current);
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    setCamera(false);
  }, []);
  useEffect(() => { alive.current = true; return () => { alive.current = false; stop(); }; }, [stop]);

  const fromFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setResult(''); setMessage('');
    try {
      const bitmap = await createImageBitmap(file);
      const text = decode(bitmap, bitmap.width, bitmap.height);
      bitmap.close();
      if (text) setResult(text); else setMessage('No QR code found. Try a sharper or closer image.');
    } catch {
      setMessage('That file could not be read as an image.');
    }
  };

  const start = async () => {
    setResult(''); setMessage('');
    try {
      const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (!alive.current) { media.getTracks().forEach((t) => t.stop()); return; }
      stream.current = media;
      setCamera(true);
      video.current.srcObject = media;
      await video.current.play();
      timer.current = setInterval(() => {
        const v = video.current;
        if (!v?.videoWidth) return;
        const text = decode(v, v.videoWidth, v.videoHeight);
        if (text) { setResult(text); stop(); }
      }, 250);
    } catch {
      stop();
      setMessage('The camera is unavailable or permission was refused. You can upload an image instead.');
    }
  };

  const isLink = /^https?:\/\//i.test(result);
  return (
    <div className="toy">
      <label className="field">Choose an image
        <input type="file" accept="image/*" onChange={fromFile} />
      </label>
      <video ref={video} muted playsInline className="scan-video" hidden={!camera} />
      <button type="button" className="btn btn-ghost" onClick={camera ? stop : start}>{camera ? 'Stop camera' : 'Use camera'}</button>
      <p aria-live="polite">{message}</p>
      {result && (
        <div className="scan-result">
          <p>Found:</p>
          <p className="mono">{result}</p>
          {isLink && <a className="link" href={result} target="_blank" rel="noreferrer noopener">Open link</a>}
        </div>
      )}
    </div>
  );
}
