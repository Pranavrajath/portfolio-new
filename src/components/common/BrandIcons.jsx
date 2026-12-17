import { Mail } from 'lucide-react';

// Lucide no longer ships brand marks, so these are simple line glyphs.
const paths = {
  github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.600 4.600 0 0 0-1.3-3.200 4.200 4.200 0 0 0-.1-3.200s-1.1-.3-3.5 1.300a12.300 12.300 0 0 0-6.2 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.500v.01M12 17v-6m0 2.500a2.500 2.500 0 0 1 5 0V17" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.300 6.700v.01" /></>,
  x: <path d="M4 4l11.500 16H20L8.500 4zM4 20l6.800-7.200M20 4l-6.800 7.200" />,
};

export default function BrandIcon({ id, size = 20 }) {
  if (id === 'mail') return <Mail size={size} aria-hidden="true" />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[id]}
    </svg>
  );
}
