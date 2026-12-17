/** Original PR monogram: two stems with matching bowls; the lime leg turns the second P into an R. */
export default function Logo({ size = 40, className = '', draw = false }) {
  return (
    <svg width={size} height={size} viewBox="6 8 52 48" className={`${draw ? 'logo-draw' : ''} ${className}`} aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="6" strokeLinecap="square">
        <path pathLength="1" stroke="currentColor" d="M11 50V15h7a9 9 0 0 1 0 18h-7" />
        <path pathLength="1" stroke="currentColor" d="M36 50V15h7a9 9 0 0 1 0 18h-7" />
        <path pathLength="1" stroke="var(--accent)" d="M45 34l9 16" />
      </g>
    </svg>
  );
}
