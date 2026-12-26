import { useState } from 'react';
import {
  CheckCircle2,
  Gauge,
  Globe,
  Lock,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { SITE_IMAGES } from '../config/site';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  [SITE_IMAGES.heroWorkspace]: { width: 1376, height: 768 },
  [SITE_IMAGES.aboutPortrait]: { width: 864, height: 1157 },
  [SITE_IMAGES.projectPlumbing]: { width: 1200, height: 896 },
  [SITE_IMAGES.projectHeating]: { width: 1200, height: 896 },
  [SITE_IMAGES.projectBusiness]: { width: 1200, height: 896 },
  [SITE_IMAGES.projectTechnicalSeo]: { width: 1200, height: 896 },
};

export function SmartImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  objectPosition = 'object-center',
  fallbackTitle = 'Jahed Arven',
  loading = 'lazy',
  fetchPriority,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const dimensions = IMAGE_DIMENSIONS[src];
  const responsiveBase = src.replace(/\.(?:jpe?g)$/i, '');

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#052A44] via-[#0B3C5D] to-[#0D9FA8] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          srcSet={
            dimensions
              ? `${responsiveBase}-640.webp 640w, ${responsiveBase}-full.webp ${dimensions.width}w`
              : undefined
          }
          sizes={dimensions ? '(max-width: 768px) 100vw, 50vw' : undefined}
          alt={alt}
          width={dimensions?.width}
          height={dimensions?.height}
          loading={loading}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
          <Globe className="h-8 w-8 text-[#17C3C9]" aria-hidden="true" />
          <p className="mt-3 font-heading text-sm font-bold">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}

export type GraphicVariant =
  | 'local-seo-map'
  | 'speed-audit'
  | 'maintenance-shield'
  | 'blog-plumbing'
  | 'blog-tech-seo'
  | 'blog-gbp';

export function EditorialVisualCard({
  variant,
  title,
}: {
  variant: GraphicVariant;
  title: string;
}) {
  if (variant === 'local-seo-map') {
    return (
      <div
        aria-label={title}
        className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#052A44] via-[#083858] to-[#0D5970] p-5 text-white"
      >
        <div className="flex items-center justify-between text-[11px] font-medium text-white/75">
          <span>Local Service Area Architecture</span>
          <span className="text-[#17C3C9]">Brighton &middot; Sussex</span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-2.5 pt-3">
          {['Brighton', 'Hove', 'Worthing', 'Lewes', 'Shoreham', 'Eastbourne'].map((town, i) => (
            <div
              key={town}
              className={`rounded-lg border px-2.5 py-2 text-center text-xs font-semibold ${
                i < 2
                  ? 'border-[#17C3C9]/60 bg-[#17C3C9]/20 text-white'
                  : 'border-white/15 bg-white/[0.06] text-white/85'
              }`}
            >
              <MapPin className="mx-auto mb-1 h-3.5 w-3.5 text-[#17C3C9]" aria-hidden="true" />
              {town}
            </div>
          ))}
        </div>
        <p className="text-[11px] text-white/65">
          Clean town pages without thin doorway spam
        </p>
      </div>
    );
  }

  if (variant === 'speed-audit') {
    return (
      <div
        aria-label={title}
        className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#0E4A64] p-5 text-white"
      >
        <div className="flex items-center justify-between text-[11px] font-medium text-white/75">
          <span>Core Web Vitals Checklist</span>
          <Gauge className="h-4 w-4 text-[#17C3C9]" aria-hidden="true" />
        </div>
        <div className="space-y-3 py-2">
          {[
            { name: 'Largest Contentful Paint (LCP)', bar: 'w-[86%]', tag: 'Image sizing & preload' },
            { name: 'Interaction to Next Paint (INP)', bar: 'w-[92%]', tag: 'Reduced JS bloat' },
            { name: 'Cumulative Layout Shift (CLS)', bar: 'w-[96%]', tag: 'Explicit dimensions' },
          ].map((metric) => (
            <div key={metric.name} className="rounded-lg border border-white/10 bg-white/[0.05] p-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-white">{metric.name}</span>
                <span className="text-[#17C3C9]">{metric.tag}</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full bg-[#17C3C9] ${metric.bar}`} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-white/65">
          Real mobile responsiveness before chasing lab scores
        </p>
      </div>
    );
  }

  if (variant === 'maintenance-shield') {
    return (
      <div
        aria-label={title}
        className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#052A44] to-[#0D6B77] p-5 text-white"
      >
        <div className="flex items-center justify-between text-[11px] text-white/75">
          <span>WordPress Care &amp; Security</span>
          <ShieldCheck className="h-4 w-4 text-[#17C3C9]" aria-hidden="true" />
        </div>
        <div className="space-y-2.5 py-2">
          {[
            'Tested core & plugin updates',
            'Automated off-site backups',
            'Contact form delivery checks',
            'Hardened login & spam protection',
          ].map((row) => (
            <div
              key={row}
              className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-white/[0.07] px-3 py-2 text-xs font-medium text-white"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#17C3C9]" aria-hidden="true" />
              <span>{row}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-white/70">
          <Lock className="h-3.5 w-3.5 text-[#17C3C9]" aria-hidden="true" />
          <span>Full admin ownership stays with you</span>
        </div>
      </div>
    );
  }

  if (variant === 'blog-plumbing') {
    return (
      <div
        aria-label={title}
        className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-[#052A44] via-[#0B3C5D] to-[#11687A] p-5 text-white"
      >
        <span className="text-xs font-semibold text-[#17C3C9]">Mobile Trade UX Guide</span>
        <div className="space-y-2">
          <div className="h-2.5 w-3/4 rounded bg-white/85" />
          <div className="h-2 w-1/2 rounded bg-white/40" />
          <div className="mt-3 inline-flex items-center rounded-md bg-[#17C3C9] px-3 py-1.5 text-[11px] font-bold text-[#052A44]">
            Tap to Call Ready
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'blog-tech-seo') {
    return (
      <div
        aria-label={title}
        className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#0D5970] p-5 text-white"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#17C3C9]">Technical SEO Checklist</span>
          <Search className="h-4 w-4 text-[#17C3C9]" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['200 OK', 'Schema', 'Sitemaps'].map((chip) => (
            <div
              key={chip}
              className="rounded-md border border-white/15 bg-white/[0.08] px-2 py-2 text-center text-[11px] font-semibold"
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={title}
      className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-[#052A44] via-[#08415C] to-[#0D9FA8] p-5 text-white"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#DFFBFA]">Local SEO &amp; GBP Rules</span>
        <MapPin className="h-4 w-4 text-[#DFFBFA]" aria-hidden="true" />
      </div>
      <div className="rounded-lg border border-white/20 bg-white/10 p-3 text-xs leading-snug text-white">
        Compliant visibility for genuine location &amp; service-area UK firms
      </div>
    </div>
  );
}
