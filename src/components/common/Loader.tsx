import { cn } from '@/utils/helpers';

interface LoaderProps {
  size?: number;
  /** White spinner for use on olive buttons. */
  light?: boolean;
  label?: string;
  className?: string;
}

export default function Loader({ size = 36, light = false, label = 'Loading', className }: LoaderProps) {
  return (
    <span role="status" aria-live="polite" className={className} style={{ display: 'inline-flex', lineHeight: 0 }}>
      <span
        className={cn('loader', light && 'loader--light')}
        style={{ width: size, height: size, borderWidth: Math.max(2, Math.round(size / 9)), boxSizing: 'border-box' }}
        aria-hidden
      />
      <span className="vh">{label}</span>
    </span>
  );
}
