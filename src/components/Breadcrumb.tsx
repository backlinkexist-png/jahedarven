import { ChevronRight } from 'lucide-react';
import { BreadcrumbItem } from '../lib/seo';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (href: string) => void;
  variant?: 'light' | 'mist';
}

export default function Breadcrumb({ items, onNavigate, variant = 'light' }: BreadcrumbProps) {
  const bgClass = variant === 'mist' ? 'bg-[#DFFBFA]' : 'bg-white';

  return (
    <nav
      aria-label="Breadcrumb"
      className={`border-b border-[#052A44]/8 ${bgClass}`}
    >
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-2.5 text-xs text-[#052A44]/75 sm:px-6 lg:px-8">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-[#052A44]/40" aria-hidden="true" />
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-[#052A44]">
                  {item.name}
                </span>
              ) : (
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="transition-colors hover:text-[#052A44] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9]"
                >
                  {item.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
