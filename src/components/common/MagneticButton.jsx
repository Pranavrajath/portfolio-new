import { useMagnetic } from '@/animations/useMagnetic';

export default function MagneticButton({ as: Tag = 'button', variant = 'ghost', className = '', children, ...props }) {
  const ref = useMagnetic();
  return (
    <Tag ref={ref} className={`btn btn-${variant} ${className}`} {...(Tag === 'button' ? { type: 'button' } : {})} {...props}>
      {children}
    </Tag>
  );
}
