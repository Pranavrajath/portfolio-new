import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { projects } from '@/data/projects';

const MAX_WAIT = 9000;

/**
 * Progress is the share of real work finished: fonts and project images.
 * The 3D desk sits below the first screen and loads in the background.
 */
export default function Loader({ onDone }) {
  const [assets, setAssets] = useState(0);
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const timedOut = useRef(false);
  const total = 1 + projects.length;

  useEffect(() => {
    let alive = true;
    const done = () => { if (alive) setAssets((n) => n + 1); };
    Promise.allSettled([
      document.fonts.load('600 1em "Space Grotesk Variable"'),
      document.fonts.load('400 1em "Manrope Variable"'),
      document.fonts.load('400 1em "IBM Plex Mono"'),
    ]).then(done);
    projects.forEach((p) => {
      const img = new Image();
      img.onload = done;
      img.onerror = done;
      img.src = p.image;
    });
    return () => { alive = false; setAssets(0); };
  }, []);

  const target = Math.min(100, Math.round((assets / total) * 100));

  useEffect(() => {
    let frame = 0;
    const step = () => {
      setShown((v) => {
        const goal = timedOut.current ? 100 : target;
        const next = v + Math.max(1, Math.ceil((goal - v) * 0.18));
        if (next < goal) frame = requestAnimationFrame(step);
        return Math.min(goal, next);
      });
    };
    frame = requestAnimationFrame(step);
    const limit = setTimeout(() => { timedOut.current = true; setShown(100); }, MAX_WAIT);
    return () => { cancelAnimationFrame(frame); clearTimeout(limit); };
  }, [target]);

  useEffect(() => {
    if (shown < 100) return undefined;
    setLeaving(true);
    onDone();
    const id = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(id);
  }, [shown, onDone]);

  if (gone) return null;
  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} role="progressbar" aria-label="Loading portfolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={shown}>
      <Logo size={96} draw />
      <div className="loader-foot">
        <span>Pranav Rajath M</span>
        <span className="loader-count">{shown}%</span>
      </div>
      <div className="loader-bar" style={{ transform: `scaleX(${shown / 100})` }} />
    </div>
  );
}
