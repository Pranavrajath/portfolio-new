import { useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '@/data/projects';

function tilt(e) {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
}
function untilt(e) {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
}

export default function Gallery({ reducedMotion }) {
  const map = useRef(null);

  // A short ripple across the image as the pointer arrives.
  const ripple = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const image = e.currentTarget.querySelector('img');
    image.style.filter = 'url(#ripple)';
    gsap.killTweensOf(map.current);
    gsap.fromTo(map.current, { attr: { scale: 26 } }, { attr: { scale: 0 }, duration: 0.7, ease: 'power3.out', onComplete: () => { image.style.filter = ''; } });
  };

  return (
    <div className="gallery">
      <svg width="0" height="0" aria-hidden="true" className="sr-only">
        <filter id="ripple" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.03" numOctaves="1" seed="7" result="noise" />
          <feDisplacementMap ref={map} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {projects.map((p, i) => (
        <div className={`card-slot card-slot-${i + 1}`} key={p.slug}>
          <Link
            to={`/work/${p.slug}`}
            className="project-card"
            style={{ '--tint': p.tint, '--delay': `${i * -1.3}s` }}
            onPointerMove={tilt}
            onPointerLeave={untilt}
            onPointerEnter={ripple}
          >
            <span className="project-shot"><img src={p.image} alt="" loading="lazy" decoding="async" /><b className="project-no">{String(i + 1).padStart(2, '0')}</b></span>
            <span className="project-info">
              <span className="project-title">{p.title}<ArrowUpRight size={18} /></span>
              <span className="project-kind">{p.kind}</span>
              <span className="project-stack">{p.stack.slice(0, 3).map((t) => <i key={t}>{t}</i>)}</span>
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}
