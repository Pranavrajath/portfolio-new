import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export default function Cursor() {
  const enabled = useMediaQuery('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;
    const loop = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      root.classList.add('has-cursor');
      target.x = e.clientX; target.y = e.clientY;
      dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const t = e.target;
      ring.current.dataset.state = t.closest?.('input,textarea') ? 'text' : t.closest?.('a,button,[role="tab"],label') ? 'link' : 'idle';
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const leave = () => root.classList.remove('has-cursor');
    window.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', leave);
      root.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-ring" data-state="idle"><i /></div>
      <div ref={dot} className="cursor-dot"><i /></div>
    </div>
  );
}
