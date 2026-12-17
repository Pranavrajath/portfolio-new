import { useState } from 'react';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '@/animations/Reveal';
import Showcase from '@/components/projects/Showcase';
import Gallery from '@/components/projects/Gallery';
import ListView from '@/components/projects/ListView';
import { projectsPageUrl } from '@/data/profile';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Work({ reducedMotion }) {
  const [view, setView] = useState('gallery');
  const change = (next) => {
    setView(next);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  return (
    <section id="work" tabIndex={-1} className="section work">
      <div className="section-head">
        <Reveal lines={['Things I’ve', 'built.']} className="display" />
        <div className="segmented" role="group" aria-label="Project view">
          <button type="button" aria-pressed={view === 'gallery'} onClick={() => change('gallery')}><LayoutGrid size={15} /> Gallery</button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => change('list')}><List size={15} /> List</button>
        </div>
      </div>
      {view === 'gallery' ? (reducedMotion ? <Gallery reducedMotion /> : <Showcase />) : <ListView />}
      <Link to="/playground" className="playground-link">
        <span><b>Playground</b><i>Small experiments built in React. Open the full page.</i></span>
        <ArrowRight size={22} />
      </Link>
      <p className="work-more">
        <a className="link" href={projectsPageUrl} target="_blank" rel="noreferrer">More projects are coming soon. See all on my projects page <ArrowUpRight size={15} /></a>
      </p>
    </section>
  );
}
