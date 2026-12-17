/** The site uses three colours: midnight #071317, turquoise #02A0A0, pastel orange #FFBD65. Everything else is a mix of them. */
export const NAVY = '#071317';
export const IVORY = '#FFE9CC';
export const TEAL = '#02A0A0';
export const GOLD = '#FFBD65';

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** mix(a, b, t): t = 0 gives a, t = 1 gives b. */
export function mix(a, b, t) {
  const x = rgb(a), y = rgb(b);
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}
