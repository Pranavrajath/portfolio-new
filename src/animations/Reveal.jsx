import { useEffect, useRef, useState } from 'react';

/** Masked line reveal for section headings, played once. */
export default function Reveal({ as = 'h2', lines, className = '', ...props }) {
  const Tag = as;
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'is-shown' : ''} ${className}`} {...props}>
      {lines.map((line, i) => (
        <span className="reveal-line" key={line}>
          <span style={{ transitionDelay: `${i * 90}ms` }}>{line}{i < lines.length - 1 ? ' ' : ''}</span>
        </span>
      ))}
    </Tag>
  );
}
