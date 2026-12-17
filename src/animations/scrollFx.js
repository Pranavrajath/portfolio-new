import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven reveals. `words`: plain-text blocks that light up word by word as you scroll.
 * `items`: blocks and pictures that rise in, top to bottom, in order.
 */
export function initScrollFx({ root = document, scroller, words, items }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const undo = [];
  const ctx = gsap.context(() => {
    root.querySelectorAll(words).forEach((el) => {
      if (el.dataset.fx || [...el.childNodes].some((n) => n.nodeType !== 3)) return;
      const text = el.textContent;
      el.dataset.fx = '1';
      el.setAttribute('aria-label', text);
      el.textContent = '';
      const spans = text.split(/\s+/).filter(Boolean).map((w, i, all) => {
        const s = document.createElement('span');
        s.textContent = w;
        s.setAttribute('aria-hidden', 'true');
        s.style.display = 'inline-block';
        el.append(s, i < all.length - 1 ? ' ' : '');
        return s;
      });
      undo.push(() => { el.textContent = text; el.removeAttribute('aria-label'); delete el.dataset.fx; });
      gsap.fromTo(spans, { opacity: 0.1, y: 12 }, {
        opacity: 1, y: 0, ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: el, scroller, start: 'top 92%', end: 'bottom 55%', scrub: true },
      });
    });

    const targets = [...root.querySelectorAll(items)].filter((el) => !el.dataset.fx);
    targets.forEach((el) => { el.dataset.fx = '1'; });
    undo.push(() => targets.forEach((el) => delete el.dataset.fx));
    gsap.set(targets, { opacity: 0, y: 56, filter: 'blur(8px)' });
    ScrollTrigger.batch(targets, {
      scroller,
      start: 'top 94%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out', stagger: 0.14, overwrite: true, clearProps: 'filter,transform' }),
    });
  }, root === document ? undefined : root);
  ScrollTrigger.refresh();
  return () => { ctx.revert(); undo.forEach((f) => f()); };
}

export const PAGE_FX = {
  words: '.section-head > p, .about-lead, .about-side > p, .intro-tagline, .contact-details > p, .about-experience li > p:not(.mono)',
  items: '.intro-roles, .intro-actions, .intro-art, .work .segmented, .playground-link, .work-more, .about-photo, .about-education, .about-experience li, .about-block h3, .skills-tabs, .skills-layout > :not(.skills-tabs), .skills-all-toggle, .contact-details > :not(p), .contact-form, .footer',
};

export const DIALOG_FX = {
  words: '.detail header p, .detail-grid p, .experiment > p',
  items: '.detail header h2, .detail figure, .detail-grid > section, .detail-actions, .experiment h2, .toy, .toy-grid li',
};
