import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '@/data/projects';
import Galaxy from './Galaxy';

gsap.registerPlugin(ScrollTrigger);

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);

/** One project at a time: each comes forward, holds, then recedes as the next arrives. */
export default function Showcase() {
  const box = useRef(null);
  const cards = useRef([]);
  const progress = useRef(0);
  const [index, setIndex] = useState(0);
  const N = projects.length;

  useEffect(() => {
    const place = (p) => {
      cards.current.forEach((el, i) => {
        if (!el) return;
        const d = p - i;
        const k = ease(clamp((Math.abs(d) - 0.15) / 0.5));
        const scale = 1 - 0.5 * k;
        el.style.opacity = String(1 - k);
        const side = i % 2 ? 1 : -1;
        const wide = window.innerWidth >= 900;
        const x = wide ? side * (window.innerWidth * 0.075 + (-d) * 170) : 0;
        el.style.transform = `perspective(1400px) translate3d(${x}px, ${d * -70}px, 0) rotateY(${wide ? side * d * 16 : 0}deg) scale(${scale})`;
        el.style.filter = k > 0.02 ? `blur(${k * 6}px)` : 'none';
        el.style.pointerEvents = k < 0.35 ? 'auto' : 'none';
        el.style.visibility = k > 0.98 ? 'hidden' : 'visible';
        el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      });
      setIndex(Math.min(N - 1, Math.max(0, Math.round(p))));
    };
    place(0);
    const st = ScrollTrigger.create({
      trigger: box.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => { progress.current = self.progress * (N - 1); place(progress.current); },
    });
    return () => st.kill();
  }, [N]);

  return (
    <div ref={box} className="showcase" style={{ height: `${(N - 1) * 95 + 100}svh` }}>
      <div className="showcase-stage">
        <Galaxy progress={progress} />
        {projects.map((p, i) => (
          <article key={p.slug} ref={(el) => { cards.current[i] = el; }} className={`show-card ${i % 2 ? 'is-flip' : ''}`}>
            <Link to={`/work/${p.slug}`} className="show-shot" tabIndex={i === index ? 0 : -1}>
              <img src={p.image} alt="" loading="lazy" decoding="async" />
            </Link>
            <div className="show-info">
              <p className="mono show-no">{String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</p>
              <h3>{p.title}</h3>
              <p className="show-kind">{p.kind}</p>
              <p className="show-desc">{p.description}</p>
              <p className="project-stack">{p.stack.slice(0, 5).map((t) => <i key={t}>{t}</i>)}</p>
              <Link to={`/work/${p.slug}`} className="btn btn-solid" tabIndex={i === index ? 0 : -1}>View project <ArrowUpRight size={16} /></Link>
            </div>
          </article>
        ))}
        <ol className="show-dots" aria-hidden="true">
          {projects.map((p, i) => <li key={p.slug} data-on={i === index} />)}
        </ol>
      </div>
    </div>
  );
}
