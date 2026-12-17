// Single place that knows whether Lenis is running.
let lenis = null;
export const setLenis = (instance) => { lenis = instance; };
export const getLenis = () => lenis;

export function scrollToSection(id, { immediate = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) lenis.scrollTo(el, { immediate: immediate || reduced, duration: 1.2, force: true });
  else el.scrollIntoView({ behavior: immediate || reduced ? 'auto' : 'smooth' });
  el.focus({ preventScroll: true });
}
