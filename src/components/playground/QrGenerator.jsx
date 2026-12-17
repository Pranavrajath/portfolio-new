import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';

export default function QrGenerator() {
  const [text, setText] = useState('https://pranavrajath.me/');
  const [result, setResult] = useState({ url: '', error: '' });

  useEffect(() => {
    let alive = true;
    if (!text.trim()) { setResult({ url: '', error: '' }); return undefined; }
    QRCode.toDataURL(text, { width: 512, margin: 2, color: { dark: '#071317', light: '#FFBD65' } }).then(
      (url) => alive && setResult({ url, error: '' }),
      () => alive && setResult({ url: '', error: 'That is too long for one QR code. Shorten the text.' }),
    );
    return () => { alive = false; };
  }, [text]);

  return (
    <div className="toy">
      <label className="field">Text or link
        <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {result.error && <p role="alert">{result.error}</p>}
      {result.url ? (
        <>
          <img className="qr" src={result.url} alt="QR code for the text above" />
          <a className="btn btn-solid" href={result.url} download="qr-code.png">Download PNG <Download size={16} /></a>
        </>
      ) : !result.error && <p>Type something to make a code.</p>}
    </div>
  );
}
