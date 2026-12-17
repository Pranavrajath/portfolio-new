import { useEffect, useRef } from 'react';
import { GOLD, IVORY, TEAL } from '@/utils/palette';

/** A medium-density spiral galaxy of sand grains. Spins slowly, faster as you scroll. */
export default function Galaxy({ progress, reducedMotion }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const colours = [TEAL, TEAL, GOLD, IVORY];
    let w = 0, h = 0, raf = 0, visible = true, spin = 0, last = 0;
    let grains = [];

    const build = () => {
      const box = canvas.getBoundingClientRect();
      w = box.width; h = box.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      const count = w < 700 ? 800 : 1400;
      const arms = 3;
      grains = Array.from({ length: count }, () => {
        const r = Math.pow(Math.random(), 0.7);
        const arm = Math.floor(Math.random() * arms);
        const a = (arm / arms) * Math.PI * 2 + r * 5.2 + (Math.random() - 0.5) * (0.9 - r * 0.5);
        return { r, a, y: (Math.random() - 0.5) * 0.12 * (1 - r), s: 1.3 + Math.random() * 2.2, c: colours[(Math.random() * colours.length) | 0], o: 0.55 + Math.random() * 0.45 };
      });
    };

    const draw = (t) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min(60, t - last) : 16;
      last = t;
      spin += dt * 0.00004 + (reducedMotion ? 0 : Math.abs(progress.current - (draw.p ?? 0)) * 0.4);
      draw.p = progress.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const R = Math.min(w * 0.58, h * 1.1);
      const cx = w / 2, cy = h / 2, tilt = 0.5;
      for (const g of grains) {
        const a = g.a + spin * (1.4 - g.r);
        const x = Math.cos(a) * g.r * R, z = Math.sin(a) * g.r * R;
        const px = cx + x, py = cy + z * tilt + g.y * R;
        const size = g.s * dpr * (0.8 + (z / R) * 0.25);
        ctx.globalAlpha = g.o * (0.65 + (z / R) * 0.35);
        ctx.fillStyle = g.c;
        ctx.fillRect(px * dpr, py * dpr, size, size);
      }
      ctx.globalAlpha = 1;
      if (!reducedMotion) raf = requestAnimationFrame(draw);
    };

    build();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => { build(); if (!raf) raf = requestAnimationFrame(draw); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; if (visible && !raf) raf = requestAnimationFrame(draw); });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [progress, reducedMotion]);

  return <canvas ref={ref} className="galaxy" aria-hidden="true" />;
}
