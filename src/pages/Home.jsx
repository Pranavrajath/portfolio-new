import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/navigation/Navbar';
import Loader from '@/components/common/Loader';
import Cursor from '@/components/common/Cursor';
import ProjectDetail from '@/components/projects/ProjectDetail';
import ExperimentPage from '@/components/playground/ExperimentPage';
import Intro from '@/sections/Intro';
import Work from '@/sections/Work';
import About from '@/sections/About';
import Skills from '@/sections/Skills';
import Playground from '@/sections/Playground';
import Dialog from '@/components/common/Dialog';
import Contact from '@/sections/Contact';
import NotFound from './NotFound';
import { initScrollFx, PAGE_FX } from '@/animations/scrollFx';
import { useLenis } from '@/animations/useLenis';
import { useReducedMotion } from '@/hooks/useMediaQuery';

export default function Home() {
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate();

  useLenis(!reducedMotion);

  const onDone = useCallback(() => { setRevealed(true); ScrollTrigger.refresh(); }, []);
  const close = useCallback(() => {
    // Return through history when we can, so Back does not reopen the panel.
    if (window.history.state?.idx > 0) navigate(-1); else navigate('/', { replace: true });
  }, [navigate]);

  useEffect(() => (revealed ? initScrollFx(PAGE_FX) : undefined), [revealed]);

  return (
    <>
      <a className="skip" href="#work" onClick={(e) => { e.preventDefault(); document.getElementById('work')?.focus(); }}>Skip to projects</a>
      <Loader onDone={onDone} />
      <Navbar />
      <main>
        <Intro revealed={revealed} reducedMotion={reducedMotion} />
        <Work reducedMotion={reducedMotion} />
        <About />
        <Skills />
        <Contact />
      </main>
      <Routes>
        <Route path="/" element={null} />
        <Route path="/work/:slug" element={<ProjectDetail onClose={close} />} />
        <Route path="/playground" element={<Dialog label="Playground" onClose={close}><Playground /></Dialog>} />
        <Route path="/playground/:slug" element={<ExperimentPage onClose={close} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <div className="grain" aria-hidden="true" />
      <Cursor />
    </>
  );
}
