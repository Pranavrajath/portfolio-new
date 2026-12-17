import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '@/animations/Reveal';
import { experiments } from '@/data/experiments';
import { projectsPageUrl } from '@/data/profile';

/** Small CSS drawings of each experiment. */
const PREVIEWS = {
  'tic-tac-toe': <span className="pv pv-ttt">{['X', 'O', '', '', 'X', '', 'O', '', 'X'].map((v, i) => <i key={i}>{v}</i>)}</span>,
  'qr-generator': <span className="pv pv-qr">{Array.from({ length: 49 }, (_, i) => <i key={i} className={(i * 7 + (i % 5) * 3) % 4 < 2 ? 'on' : ''} />)}</span>,
  'qr-scanner': <span className="pv pv-scan"><i /></span>,
  'rock-paper-scissors': <span className="pv pv-rps"><i /><i /><i /></span>,
  'otp-input': <span className="pv pv-otp">{['4', '0', '9', '2', '', ''].map((v, i) => <i key={i}>{v}</i>)}</span>,
  captcha: <span className="pv pv-captcha">{[...'R7KM'].map((v, i) => <i key={i}>{v}</i>)}</span>,
  moviehub: <span className="pv pv-movie"><i /><i /><i /></span>,
};

export default function Playground() {
  return (
    <section id="playground" tabIndex={-1} className="section playground">
      <div className="section-head">
        <Reveal lines={['Small', 'experiments.']} className="display" />
        <p>Little builds for learning one thing at a time. Rebuilt in React so they run right here.</p>
      </div>
      <ul className="toy-grid">
        {experiments.map((x) => {
          const inner = (
            <>
              <span className="toy-preview" aria-hidden="true">{PREVIEWS[x.slug]}</span>
              <span className="toy-name">{x.title}{!x.built && <ArrowUpRight size={16} />}</span>
              <span>{x.text}</span>
            </>
          );
          return (
            <li key={x.slug}>
              {x.built
                ? <Link className="toy-tile" to={`/playground/${x.slug}`}>{inner}</Link>
                : <a className="toy-tile" href={projectsPageUrl} target="_blank" rel="noreferrer">{inner}</a>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
