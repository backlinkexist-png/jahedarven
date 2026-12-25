import { useId } from 'react';

interface WhatsAppIconProps {
  className?: string;
  variant?: 'glyph' | 'badge';
}

const BUBBLE_RING_PATH =
  'M18.78 34.92 A12.6 12.6 0 1 0 12.98 29.12 L10.7 37.2 Z';

const HANDSET_PATH =
  'M18.6 17.9C19.35 17.1 20.15 16.82 20.85 17.08C21.25 17.24 21.65 18.08 22.05 19.05C22.28 19.62 22.18 20.02 21.75 20.48L20.82 21.46C20.54 21.76 20.56 22.12 20.82 22.58C21.46 23.72 22.42 24.78 23.56 25.56C24.22 26.02 24.92 26.36 25.54 26.58C25.96 26.74 26.3 26.64 26.58 26.32L27.46 25.3C27.86 24.84 28.28 24.74 28.88 24.98C29.74 25.34 30.52 25.78 30.94 26.2C31.34 26.6 31.28 27.48 30.62 28.34C29.96 29.2 28.76 29.88 27.54 29.94C25.84 30.02 23.48 29.12 21.18 27.18C18.88 25.24 17.56 22.74 17.42 20.82C17.34 19.68 17.86 18.7 18.6 17.9Z';

export default function WhatsAppIcon({
  className = 'h-5 w-5',
  variant = 'glyph',
}: WhatsAppIconProps) {
  const gradientId = useId();

  if (variant === 'badge') {
    return (
      <svg
        viewBox="0 0 48 48"
        className={className}
        aria-hidden="true"
        fill="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="24" y1="0" x2="24" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5DF87A" />
            <stop offset="52%" stopColor="#25D366" />
            <stop offset="100%" stopColor="#1CA950" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="24" fill={`url(#${gradientId})`} />
        <path
          d={BUBBLE_RING_PATH}
          fill="#FFFFFF"
          fillOpacity="0.06"
          stroke="#FFFFFF"
          strokeWidth="2.55"
          strokeLinejoin="round"
        />
        <path d={HANDSET_PATH} fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="8 8 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d={BUBBLE_RING_PATH}
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d={HANDSET_PATH} fill="currentColor" />
    </svg>
  );
}
