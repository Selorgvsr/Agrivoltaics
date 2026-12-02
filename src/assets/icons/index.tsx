import type { CSSProperties, ReactNode, SVGProps } from 'react';

/**
 * Icons transcribed path-for-path from the HTML design's inline SVGs.
 * All are decorative (aria-hidden) unless a label is passed.
 */
export interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: CSSProperties;
  className?: string;
  title?: string;
}

function a11y(title?: string): SVGProps<SVGSVGElement> {
  return title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
}

/** Line icon on a 24×24 grid with round caps and joins. */
function StrokeIcon({
  size = 26,
  color = 'currentColor',
  strokeWidth = 1.6,
  style,
  className,
  title,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      {...a11y(title)}
    >
      {children}
    </svg>
  );
}

/** Solid icon on a 24×24 grid. */
function FillIcon({
  size = 20,
  color = 'currentColor',
  style,
  className,
  title,
  d,
}: IconProps & { d: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={style} className={className} {...a11y(title)}>
      <path fill={color} d={d} />
    </svg>
  );
}

/* ---------- Bullets ---------- */

export function CheckCircleIcon({ size = 22, style, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden style={style} className={className}>
      <circle cx="12" cy="12" r="11" fill="#2E8B3E" />
      <path
        d="M7 12.5l3.2 3.2L17 9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Feature card icons ---------- */

export function ScrollIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M8 4h10a2 2 0 0 1 2 2v1h-4" />
      <path d="M16 7v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h10" />
      <path d="M8 4a2 2 0 0 0-2 2v11" />
      <path d="M9.5 9h4M9.5 12h4" />
    </StrokeIcon>
  );
}

export function PersonIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="7" r="3" />
      <path d="M12 10v4" />
      <path d="M4 19c2-2.2 4.5-3.2 8-3.2s6 1 8 3.2" />
    </StrokeIcon>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7z" />
    </StrokeIcon>
  );
}

export function FocusIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
    </StrokeIcon>
  );
}

export function BarnIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 11l7-6 7 6" />
      <path d="M7 10v4" />
      <path d="M3 16c3-1.5 6-1.5 9 0s6 1.5 9 0" />
      <path d="M3 19.5c3-1.5 6-1.5 9 0s6 1.5 9 0" />
    </StrokeIcon>
  );
}

export function SunPanelIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="6" r="2.2" />
      <path d="M12 1.5v1M7.5 6h-1M17.5 6h-1M8.8 2.8l.7.7M15.2 2.8l-.7.7" />
      <path d="M5 12h14l2 7H3z" />
      <path d="M4 15.5h16M10 12l-1 7M14 12l1 7" />
    </StrokeIcon>
  );
}

export function SproutIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 21V9" />
      <path d="M12 9c-1-3-4-4-7-3 1 2 3 3.5 7 3z" />
      <path d="M12 9c1-3 4-4 7-3-1 2-3 3.5-7 3z" />
      <path d="M12 9c-3-.5-6 1-7 4 3 .5 5-1 7-4z" />
      <path d="M12 9c3-.5 6 1 7 4-3 .5-5-1-7-4z" />
    </StrokeIcon>
  );
}

export function SolarStandIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="5" r="1.8" />
      <path d="M12 1.5v.8M8.5 5h-.8M16.3 5h-.8M9.5 2.6l.5.5M14.5 2.6l-.5.5" />
      <path d="M5 10h14l2 7H3z" />
      <path d="M4 13.5h16M10 10l-1 7M14 10l1 7" />
      <path d="M12 17v4M9 21h6" />
    </StrokeIcon>
  );
}

export function RenewablePowerIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M6 5.5A8 8 0 0 1 19.5 9M18 18.5A8 8 0 0 1 4.5 15" />
      <path d="M19.5 5v4h-4M4.5 19v-4h4" />
      <path d="M12.8 7.5 9.5 12.5h3l-.8 4 3.3-5h-3z" />
    </StrokeIcon>
  );
}

export function NetworkIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 3 21 12 12 21 3 12z" />
      <circle cx="12" cy="7.5" r="1.4" />
      <circle cx="7.5" cy="12" r="1.4" />
      <circle cx="16.5" cy="12" r="1.4" />
      <circle cx="12" cy="16.5" r="1.4" />
      <path d="M12 9v6M9 12h6" />
    </StrokeIcon>
  );
}

/* ---------- Husbandry benefit icons ---------- */

export function CowIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 5c0 2 1 3 3 3M19 5c0 2-1 3-3 3" />
      <path d="M3 9h18" />
      <path d="M7 9v6a5 5 0 0 0 10 0V9" />
      <circle cx="10" cy="15" r="0.6" />
      <circle cx="14" cy="15" r="0.6" />
      <path d="M10 12h.01M14 12h.01" />
    </StrokeIcon>
  );
}

export function WindIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M3 8h10a3 3 0 1 0-3-3" />
      <path d="M3 12h15a3 3 0 1 1-3 3" />
      <path d="M3 16h7" />
    </StrokeIcon>
  );
}

/* ---------- Small round-badge icons ---------- */

export function CopyIcon(props: IconProps) {
  return (
    <StrokeIcon size={18} strokeWidth={1.8} {...props}>
      <rect x="8" y="3" width="12" height="15" rx="2" />
      <path d="M5 7v11a3 3 0 0 0 3 3h8" />
      <path d="M11 8h6M11 12h6" />
    </StrokeIcon>
  );
}

export function DeviceIcon(props: IconProps) {
  return (
    <StrokeIcon size={18} strokeWidth={1.8} {...props}>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M9 7h6" />
    </StrokeIcon>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <StrokeIcon size={18} strokeWidth={1.8} {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </StrokeIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <StrokeIcon size={18} strokeWidth={2.2} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </StrokeIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <StrokeIcon size={22} strokeWidth={2} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </StrokeIcon>
  );
}

/* ---------- Contact icons (solid) ---------- */

const PHONE_PATH =
  'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z';
const MAIL_PATH =
  'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z';
const PIN_PATH = 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z';

export function PhoneIcon(props: IconProps) {
  return <FillIcon size={18} {...props} d={PHONE_PATH} />;
}

export function MailIcon(props: IconProps) {
  return <FillIcon size={18} {...props} d={MAIL_PATH} />;
}

export function PinIcon(props: IconProps) {
  return <FillIcon size={20} {...props} d={PIN_PATH} />;
}

export function MapPinBadgeIcon({ size = 34, style, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden style={style} className={className}>
      <circle cx="17" cy="17" r="17" fill="#7B9540" />
      <path
        fill="#FFFFFF"
        d="M17 8a6 6 0 0 0-6 6c0 4.5 6 11 6 11s6-6.5 6-11a6 6 0 0 0-6-6zm0 8.3a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6z"
      />
    </svg>
  );
}

/* ---------- Social ---------- */

export function FacebookIcon(props: IconProps) {
  return (
    <FillIcon
      size={20}
      color="#FFFFFF"
      {...props}
      d="M14 8V6.5c0-.7.5-1 1-1h2V2h-3c-2.8 0-4 2-4 4.3V8H8v3.5h2V22h4V11.5h2.7L17 8h-3z"
    />
  );
}

export function TwitterIcon(props: IconProps) {
  return (
    <FillIcon
      size={22}
      color="#FFFFFF"
      {...props}
      d="M23 5.1c-.8.4-1.7.6-2.6.7a4.5 4.5 0 0 0 2-2.5c-.9.5-1.9.9-2.9 1.1a4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.5 3.8a4.5 4.5 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.6v.1c0 2.2 1.5 4 3.6 4.4a4.6 4.6 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1A9 9 0 0 1 1 18.8 12.8 12.8 0 0 0 7.9 21c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.7 1.7-1.5 2.3-2.5z"
    />
  );
}

export function InstagramIcon({ size = 20, style, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden style={style} className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#FFFFFF" />
      <circle cx="12" cy="12.5" r="4.2" fill="none" stroke="#7B9540" strokeWidth="2.2" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="#7B9540" />
    </svg>
  );
}

/* ---------- Media ---------- */

export function PlayIcon({ size = 30, color = '#7B9540', style, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden style={style} className={className}>
      <path d="M8 5v14l11-7z" fill={color} />
    </svg>
  );
}

/* ---------- Decorative sparks around "Our Contribution to Clean Energy" ---------- */

export function SparkLeftIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#7B9540" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M4 10l10 2M8 22l7-6" />
    </svg>
  );
}

export function SparkRightIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#7B9540" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M14 4l-3 8M24 14l-10 1" />
    </svg>
  );
}
