import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useEffect } from 'react';
import { initScrollFx, DIALOG_FX } from '@/animations/scrollFx';
import { useDialog } from '@/hooks/useDialog';

export default function Dialog({ label, onClose, children, tint, toolbar, fxKey }) {
  const ref = useDialog(true, onClose);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return initScrollFx({ root: el, scroller: el, ...DIALOG_FX });
  }, [ref, fxKey]);
  return createPortal(
    <div className="dialog" style={{ '--tint': tint }} ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} data-lenis-prevent>
      <div className="dialog-bar">
        <div>{toolbar}</div>
        <button type="button" className="btn btn-ghost" onClick={onClose}>Close <X size={16} /></button>
      </div>
      <div className="dialog-body">{children}</div>
    </div>,
    document.body,
  );
}
