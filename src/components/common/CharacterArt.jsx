import { useEffect, useRef } from 'react';
import { GOLD, IVORY, TEAL, NAVY, mix } from '@/utils/palette';

const GLYPHS = '0123456789PRANAV<>{}/;=+*';
const pick = () => Math.floor(Math.random() * GLYPHS.length);
const FOCAL = 900;

function drawMonogram(ctx, w, h) {
  const size = Math.min(w / 54, h / 46);
  ctx.translate(w / 2, h / 2);
  ctx.scale(size, size);
  ctx.translate(-32, -33);
  ctx.lineWidth = 8;
  ctx.lineCap = 'square';
  ctx.strokeStyle = '#000';
  ctx.stroke(new Path2D('M11 50V15h7a9 9 0 0 1 0 18h-7 M36 50V15h7a9 9 0 0 1 0 18h-7 M45 34l9 16'));
}

function atlas(colour, cell, dpr) {
  const c = document.createElement('canvas');
  const s = Math.ceil(cell * dpr);
  c.width = s * GLYPHS.length;
  c.height = s;
  const g = c.getContext('2d');
  g.font = `500 ${s * 0.95}px "IBM Plex Mono", monospace`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = colour;
  [...GLYPHS].forEach((ch, i) => g.fillText(ch, i * s + s / 2, s / 2));
  return { canvas: c, size: s };
}

/**
 * A portrait made of sand. Grains carry depth, the picture tilts with the pointer,
 * and moving across it blows the grains into numbers and letters that settle back.
 */
export default function CharacterArt({ src, started, reducedMotion, label }) {
  const ref = useRef(null);
  const assembled = useRef(false);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // 0 rim and highlights, 1 mid tones, 2 shadows
    const tones = [GOLD, TEAL, mix(TEAL, NAVY, 0.4), IVORY];
    const glyphSheet = { colour: GOLD };
    let P = [];
    let sheet;
    let cell = 4;
    let grain = 2;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let alive = true;
    let image = null;
    const view = { yaw: 0, pitch: 0, ty: 0, tp: 0 };
    const pointer = { x: -999, y: -999, active: false };

    const project = (p) => {
      const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw);
      const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
      const x = p.x - width / 2, y = p.y - height / 2;
      const x1 = x * cy + p.z * sy;
      const z1 = -x * sy + p.z * cy;
      const y1 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const k = FOCAL / (FOCAL - z2);
      p.sx = width / 2 + x1 * k;
      p.sy = height / 2 + y1 * k;
      p.k = k;
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of P) project(p);
      for (let t = 0; t < 4; t += 1) {
        ctx.fillStyle = tones[t];
        for (const p of P) {
          if (p.tone !== t || p.hot) continue;
          const s = grain * p.k * dpr;
          ctx.globalAlpha = p.alpha;
          ctx.fillRect(p.sx * dpr - s / 2, p.sy * dpr - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      for (const p of P) {
        if (!p.hot) continue;
        const size = sheet.size * 1.9 * p.k;
        ctx.drawImage(sheet.canvas, p.glyph * sheet.size, 0, sheet.size, sheet.size, p.sx * dpr - size / 2, p.sy * dpr - size / 2, size, size);
      }
    };

    const step = () => {
      frame = 0;
      if (!alive || !visible) return;
      const radius = Math.max(50, width * 0.15);
      let moving = false;
      view.ty = pointer.active ? view.ty : 0;
      view.tp = pointer.active ? view.tp : 0;
      view.yaw += (view.ty - view.yaw) * 0.08;
      view.pitch += (view.tp - view.pitch) * 0.08;
      if (Math.abs(view.ty - view.yaw) > 0.001 || Math.abs(view.tp - view.pitch) > 0.001) moving = true;
      for (const p of P) {
        const dx = p.sx - pointer.x, dy = p.sy - pointer.y;
        const d = Math.hypot(dx, dy);
        if (pointer.active && d < radius) {
          const f = (1 - d / radius) ** 2 * 7;
          const ux = dx / (d || 1), uy = dy / (d || 1);
          p.vx += (ux - uy * 0.5) * f * (0.6 + p.r);
          p.vy += (uy + ux * 0.5) * f * (0.6 + p.r);
          p.vz += (p.r - 0.4) * f * 14;
        }
        p.vx = (p.vx + (p.hx - p.x) * p.pull) * 0.84;
        p.vy = (p.vy + (p.hy - p.y) * p.pull) * 0.84;
        p.vz = (p.vz + (p.hz - p.z) * p.pull) * 0.84;
        p.x += p.vx; p.y += p.vy; p.z += p.vz;
        const away = Math.hypot(p.x - p.hx, p.y - p.hy);
        const was = p.hot;
        p.hot = assembled.current && away > cell * 2.2 && p.glyphy;
        if (p.hot && (!was || Math.random() < 0.1)) p.glyph = pick();
        if (away > 0.3 || Math.abs(p.vx) > 0.05) moving = true;
      }
      if (!moving) assembled.current = true;
      render();
      if (moving || pointer.active) frame = requestAnimationFrame(step);
    };
    const wake = () => { if (!frame && !reducedMotion && visible) frame = requestAnimationFrame(step); };

    const build = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cell = Math.max(2.8, width / 210);
      grain = cell * 0.72;
      const cols = Math.floor(width / cell), rows = Math.floor(height / cell);
      const sample = document.createElement('canvas');
      sample.width = cols;
      sample.height = rows;
      const s = sample.getContext('2d', { willReadFrequently: true });
      if (image) {
        const k = Math.min(cols / image.width, rows / image.height) * 0.9;
        const w = image.width * k, h = image.height * k;
        s.drawImage(image, (cols - w) / 2, rows - h, w, h);
      } else {
        drawMonogram(s, cols, rows);
      }
      const data = s.getImageData(0, 0, cols, rows).data;
      sheet = atlas(glyphSheet.colour, cell, dpr);
      P = [];
      const offX = (width - cols * cell) / 2, offY = (height - rows * cell) / 2;
      const L = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows);
      for (let i = 0; i < L.length; i += 1) {
        L[i] = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
        inside[i] = !image || data[i * 4 + 3] > 110 ? 1 : 0;
      }
      const blur = (src, rad) => {
        const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
        for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) {
          let a = 0, n = 0;
          for (let k = -rad; k <= rad; k += 1) { const xx = x + k; if (xx >= 0 && xx < cols) { a += src[y * cols + xx]; n += 1; } }
          tmp[y * cols + x] = a / n;
        }
        for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) {
          let a = 0, n = 0;
          for (let k = -rad; k <= rad; k += 1) { const yy = y + k; if (yy >= 0 && yy < rows) { a += tmp[yy * cols + x]; n += 1; } }
          out[y * cols + x] = a / n;
        }
        return out;
      };
      const soft = image ? blur(L, Math.max(3, Math.round(cols / 28))) : L;
      const D = L.map((v, i) => v + (v - soft[i]) * 1.8);
      let lo = 0, hi = 1;
      if (image) {
        const vals = [];
        for (let j = 0; j < L.length; j += 1) if (inside[j]) vals.push(D[j]);
        vals.sort((p, q) => p - q);
        lo = vals[(vals.length * 0.03) | 0] ?? 0;
        hi = vals[(vals.length * 0.97) | 0] ?? 1;
      }
      const at = (x, y) => (x < 0 || y < 0 || x >= cols || y >= rows ? 0 : inside[y * cols + x]);
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const j = y * cols + x;
          if (!inside[j]) continue;
          let ink = 1;
          let z = 0;
          let density = 1;
          let tone = 0;
          if (image) {
            const n = Math.min(1, Math.max(0, (D[j] - lo) / (hi - lo || 1)));
            const rim = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1) || !at(x - 2, y) || !at(x + 2, y) || !at(x, y - 2);
            ink = n ** 0.8;
            // Shadows stay visible: dark hair and shirt are dense turquoise sand, light is orange.
            density = 0.62 + 0.38 * ink;
            const nx = (x / cols - 0.5) / 0.5, ny = (y / rows - 0.4) / 0.6;
            z = (n - 0.4) * 80 + (1 - Math.min(1, nx * nx + ny * ny)) * 70;
            tone = rim ? 3 : ink > 0.5 ? 0 : ink > 0.2 ? 1 : 2;
            if (rim) density = 1;
            if (Math.random() > density) continue;
          } else {
            tone = Math.random() < 0.2 ? 2 : 0;
          }
          const jitter = cell * 0.5;
          const hx = offX + (x + 0.5) * cell + (Math.random() - 0.5) * jitter;
          const hy = offY + (y + 0.5) * cell + (Math.random() - 0.5) * jitter;
          const scatter = !assembled.current && !reducedMotion;
          P.push({
            hx, hy, hz: z,
            x: scatter ? Math.random() * width : hx,
            y: scatter ? -Math.random() * height * 0.6 : hy,
            z: scatter ? (Math.random() - 0.5) * 300 : z,
            vx: 0, vy: 0, vz: 0, r: Math.random(),
            pull: 0.02 + Math.random() * 0.05,
            glyph: pick(), tone, alpha: tone === 3 ? 1 : Math.min(1, 0.6 + density * 0.45), hot: false,
            glyphy: Math.random() < 0.55, sx: hx, sy: hy, k: 1,
          });
        }
      }
      render();
      if (started) wake();
    };

    const locate = (e) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      view.ty = (pointer.x / box.width - 0.5) * 0.5;
      view.tp = -(pointer.y / box.height - 0.5) * 0.3;
    };
    const move = (e) => { if (reducedMotion) return; locate(e); pointer.active = true; wake(); };
    const leave = () => { pointer.active = false; wake(); };
    const burst = (e) => {
      if (reducedMotion) return;
      locate(e);
      for (const p of P) {
        const dx = p.sx - pointer.x, dy = p.sy - pointer.y, d = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - d / (width * 0.6)) * 22 * (0.5 + p.r);
        p.vx += (dx / d) * f; p.vy += (dy / d) * f; p.vz += (p.r - 0.5) * f * 8;
      }
      wake();
    };
    const release = (e) => { if (e.pointerType !== 'mouse') leave(); };

    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', burst);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', leave);

    const resize = new ResizeObserver(build);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });

    const ready = Promise.all([
      document.fonts.load('500 20px "IBM Plex Mono"'),
      new Promise((done) => {
        if (!src) { done(); return; }
        const img = new Image();
        img.onload = () => { image = img; done(); };
        img.onerror = () => done();
        img.src = src;
      }),
    ]);
    ready.finally(() => { if (alive) { resize.observe(canvas); io.observe(canvas); } });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', burst);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointerup', release);
      canvas.removeEventListener('pointercancel', leave);
    };
  }, [src, started, reducedMotion]);

  return <canvas ref={ref} className="char-art" role="img" aria-label={label} />;
}
