import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext } from './theme';
import { SoundContext } from './sound';
import { SceneContext, MODES } from './scene';

function ThemeProvider({ children }) {
  // Deliberately not persisted: every reload starts in dark mode.
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#071317' : '#071317');
  }, [theme]);

  const toggleTheme = useCallback((event) => {
    const next = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) { next(); return; }
    const root = document.documentElement;
    root.style.setProperty('--vt-x', `${event?.clientX || window.innerWidth - 40}px`);
    root.style.setProperty('--vt-y', `${event?.clientY || 40}px`);
    document.startViewTransition(() => flushSync(next));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const bank = useRef(null);

  const load = useCallback(async () => {
    if (bank.current) return bank.current;
    const { Howl } = await import('howler');
    const make = (name, volume) => new Howl({ src: [`${import.meta.env.BASE_URL}sounds/${name}.wav`], volume });
    bank.current = { hover: make('hover', 0.25), click: make('click', 0.4), switch: make('switch', 0.45) };
    return bank.current;
  }, []);

  const play = useCallback((name) => { if (enabled) bank.current?.[name]?.play(); }, [enabled]);

  const toggleSound = useCallback(async () => {
    if (enabled) { setEnabled(false); return; }
    const sounds = await load();
    setEnabled(true);
    sounds.switch.play();
  }, [enabled, load]);

  useEffect(() => {
    if (!enabled) return undefined;
    let last = null;
    const target = (e) => e.target.closest?.('a,button,[role="tab"]');
    const over = (e) => { const t = target(e); if (t && t !== last && e.pointerType === 'mouse') bank.current?.hover.play(); last = t; };
    const down = (e) => { if (target(e)) bank.current?.click.play(); };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerdown', down);
    return () => { document.removeEventListener('pointerover', over); document.removeEventListener('pointerdown', down); };
  }, [enabled]);

  useEffect(() => () => Object.values(bank.current ?? {}).forEach((h) => h.unload()), []);

  const value = useMemo(() => ({ enabled, toggleSound, play }), [enabled, toggleSound, play]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

function SceneProvider({ children }) {
  const [mode, setMode] = useState('float');
  /** Hero scroll progress, 0..1. A ref so scrolling never re-renders React. */
  const progress = useRef(0);
  const cycleMode = useCallback(() => setMode((m) => MODES[(MODES.indexOf(m) + 1) % MODES.length]), []);
  const reset = useCallback(() => setMode('float'), []);
  const value = useMemo(() => ({ mode, setMode, cycleMode, reset, progress }), [mode, cycleMode, reset]);
  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
}

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <SoundProvider>
        <SceneProvider>{children}</SceneProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}
