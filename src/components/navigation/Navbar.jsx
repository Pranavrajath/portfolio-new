import { useCallback, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import Logo from '@/components/common/Logo';
import MobileMenu from './MobileMenu';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useSound } from '@/context/sound';
import { scrollToSection } from '@/utils/scroll';
import { NAV_IDS, NAV_ITEMS } from './items';

export default function Navbar() {
  const active = useActiveSection(NAV_IDS);
  const { enabled, toggleSound } = useSound();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="nav">
      <button type="button" className="nav-logo" onClick={() => scrollToSection('home')} aria-label="Pranav Rajath M, back to top">
        <Logo size={34} />
      </button>

      <nav className="nav-links" aria-label="Main">
        {NAV_ITEMS.map(([id, label]) => (
          <button key={id} type="button" className="nav-link" aria-current={active === id ? 'true' : undefined} onClick={() => scrollToSection(id)}>
            {label}
          </button>
        ))}
      </nav>

      <div className="nav-tools">
        <button type="button" className="icon-btn" data-on={enabled} onClick={toggleSound} aria-pressed={enabled} aria-label="Sound" title={enabled ? 'Sound on' : 'Sound off'}>
          {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <button type="button" className="icon-btn nav-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <MobileMenu open={open} onClose={close} active={active} />
    </header>
  );
}
