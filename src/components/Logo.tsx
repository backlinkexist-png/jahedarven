interface LogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Strictly two-colour Jahed Arven brand logo.
 * Light background: Deep Navy (#052A44) + Electric Teal (#17C3C9).
 * Dark background: Electric Teal (#17C3C9) + Deep Navy (#052A44) / Crisp White (#FFFFFF) wordmark.
 */
export default function Logo({
  variant = 'light',
  showTagline = false,
  className = '',
}: LogoProps) {
  const isDark = variant === 'dark';

  const badgeBg = isDark ? '#17C3C9' : '#052A44';
  const markStroke = isDark ? '#052A44' : '#17C3C9';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Strictly two-colour geometric JA monogram mark */}
      <svg
        width={showTagline ? 42 : 36}
        height={showTagline ? 42 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect width="40" height="40" rx="10" fill={badgeBg} />
        {/* Geometric J */}
        <path
          d="M15.2 11.5V23.1C15.2 26.05 13.3 28 10.7 28C9.5 28 8.55 27.6 7.9 27"
          stroke={markStroke}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Geometric A / Rising Growth Apex */}
        <path
          d="M19.4 27.5L25.4 12.1C25.65 11.45 26.55 11.45 26.8 12.1L32.6 27.5"
          stroke={markStroke}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Clean A crossbar */}
        <path
          d="M22.2 22.8H29.8"
          stroke={markStroke}
          strokeWidth="2.9"
          strokeLinecap="round"
        />
      </svg>

      {/* Two-colour wordmark */}
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[19px] font-extrabold tracking-tight whitespace-nowrap sm:text-[20px]">
          <span className={isDark ? 'text-white' : 'text-[#052A44]'}>Jahed</span>
          <span className="ml-1 text-[#17C3C9]">Arven</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap ${
              isDark ? 'text-[#17C3C9]/85' : 'text-[#052A44]/70'
            }`}
          >
            Web &amp; SEO
          </span>
        )}
      </span>
    </span>
  );
}
