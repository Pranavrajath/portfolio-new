import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useDialog } from '@/hooks/useDialog';
import { scrollToSection } from '@/utils/scroll';
import { socials } from '@/data/profile';
import { NAV_ITEMS } from './items';

export default function MobileMenu({ open, onClose, active }) {
  const ref = useDialog(open, onClose);
  const go = (id) => {
    onClose();
    // Wait for the scroll lock to lift before moving.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
  };
  return createPortal(
    <div id="mobile-menu" ref={ref} className={`menu ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1} inert={!open}>
      <button type="button" className="icon-btn menu-close" onClick={onClose} aria-label="Close menu"><X size={22} /></button>
      <ul>
        {NAV_ITEMS.map(([id, label], i) => (
          <li key={id} style={{ transitionDelay: open ? `${80 + i * 55}ms` : '0ms' }}>
            <button type="button" onClick={() => go(id)} aria-current={active === id ? 'true' : undefined}>{label}</button>
          </li>
        ))}
      </ul>
      <p>
        {socials.map((s) => <a key={s.id} className="link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
      </p>
    </div>,
    document.body,
  );
}
