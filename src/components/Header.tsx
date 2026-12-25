import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import SocialIcons from './SocialIcons';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_CONTACT, getWhatsAppUrl } from '../config/site';
import {
  INDUSTRY_NAV,
  LOCATION_NAV,
  NavLinkItem,
  SERVICES_NAV,
} from '../data/siteData';

interface HeaderProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

type DropdownKey = 'services' | 'industry' | 'location' | null;

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileOpen(false);
        setMobileExpanded(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
    onNavigate(href);
  };

  const toggleDesktopDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const toggleMobileSection = (key: Exclude<DropdownKey, null>) => {
    setMobileExpanded((prev) => (prev === key ? null : key));
  };

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  const renderDropdownPanel = (
    items: NavLinkItem[],
    hubLabel: string,
    hubHref: string,
    wide?: boolean
  ) => (
    <div
      className={`absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-xl border border-[#052A44]/10 bg-white p-3 shadow-xl shadow-[#052A44]/10 ${
        wide ? 'w-[540px]' : 'w-[310px]'
      }`}
    >
      <div className={wide ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-1'}>
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleLinkClick(e, item.href)}
            className={`group rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9] ${
              isActive(item.href) ? 'bg-[#DFFBFA]/85' : 'hover:bg-[#DFFBFA]/60'
            }`}
          >
            <span className="block text-sm font-semibold text-[#052A44]">
              {item.label}
            </span>
            {item.description && (
              <span className="mt-0.5 block text-xs leading-snug text-[#052A44]/70">
                {item.description}
              </span>
            )}
          </a>
        ))}
      </div>
      <div className="mt-2 border-t border-[#052A44]/10 pt-2">
        <a
          href={hubHref}
          onClick={(e) => handleLinkClick(e, hubHref)}
          className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:bg-[#DFFBFA]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9]"
        >
          {hubLabel}
        </a>
      </div>
    </div>
  );

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1.5 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17C3C9] ${
      active
        ? 'text-[#052A44] underline decoration-[#17C3C9] decoration-2'
        : 'text-[#052A44]/80 hover:text-[#052A44] hover:underline hover:decoration-[#17C3C9]'
    }`;

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-[90] h-16 border-b border-[#052A44]/10 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="/"
          aria-label="Jahed Arven — Home"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17C3C9]"
        >
          <Logo variant="light" />
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden xl:flex items-center gap-5">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={navLinkClass(currentPath === '/')}
          >
            Home
          </a>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() => toggleDesktopDropdown('services')}
              className={`inline-flex items-center gap-1 ${navLinkClass(isActive('/services'))}`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'services' &&
              renderDropdownPanel(
                SERVICES_NAV,
                'View all WordPress & SEO services',
                '/services',
                true
              )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'industry'}
              aria-haspopup="true"
              onClick={() => toggleDesktopDropdown('industry')}
              className={`inline-flex items-center gap-1 ${navLinkClass(isActive('/industry'))}`}
            >
              Industry
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'industry' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'industry' &&
              renderDropdownPanel(
                INDUSTRY_NAV,
                'Explore Plumbing & Heating Hub',
                '/industry/plumbing-heating'
              )}
          </div>

          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={navLinkClass(isActive('/about'))}
          >
            About
          </a>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'location'}
              aria-haspopup="true"
              onClick={() => toggleDesktopDropdown('location')}
              className={`inline-flex items-center gap-1 ${navLinkClass(isActive('/locations'))}`}
            >
              Location
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'location' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'location' &&
              renderDropdownPanel(LOCATION_NAV, 'View all UK areas served', '/locations')}
          </div>

          <a
            href="/portfolio"
            onClick={(e) => handleLinkClick(e, '/portfolio')}
            className={navLinkClass(isActive('/portfolio'))}
          >
            Portfolio
          </a>

          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className={navLinkClass(isActive('/blog'))}
          >
            Blog
          </a>

          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={navLinkClass(isActive('/contact'))}
          >
            Contact
          </a>
        </nav>

        {/* Right Zone: Social Icons + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden 2xl:flex items-center border-r border-[#052A44]/12 pr-3">
            <SocialIcons variant="header" compact />
          </div>
          <a
            href="/free-seo-audit"
            onClick={(e) => handleLinkClick(e, '/free-seo-audit')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#17C3C9] px-4 py-2 text-sm font-semibold text-[#052A44] whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0D9FA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052A44]"
          >
            Free SEO Audit
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#052A44]/15 text-[#052A44] transition-colors hover:bg-[#DFFBFA]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9] xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Accessible Full-Viewport Mobile & Tablet Drawer (outside header so backdrop-blur cannot trap fixed positioning) */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 top-16 bottom-0 z-[95] xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Tap-to-close backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setMobileOpen(false);
              setMobileExpanded(null);
            }}
            className="absolute inset-0 bg-[#052A44]/45 backdrop-blur-[2px]"
          />

          {/* Scrollable drawer panel */}
          <div
            id="mobile-navigation-drawer"
            className="relative z-10 h-full max-h-[calc(100dvh-4rem)] w-full overflow-y-auto overscroll-contain border-t border-[#052A44]/10 bg-white px-4 pb-10 pt-3 shadow-2xl sm:ml-auto sm:max-w-md sm:border-l sm:px-6"
          >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-lg flex-col divide-y divide-[#052A44]/10"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="py-3.5 text-base font-semibold text-[#052A44]"
            >
              Home
            </a>

            <div className="py-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'services'}
                onClick={() => toggleMobileSection('services')}
                className="flex w-full items-center justify-between py-2.5 text-left text-base font-semibold text-[#052A44]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'services' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'services' && (
                <div className="mb-2 flex flex-col gap-1 pl-3">
                  <a
                    href="/services"
                    onClick={(e) => handleLinkClick(e, '/services')}
                    className="py-2 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4"
                  >
                    All Services Overview
                  </a>
                  {SERVICES_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="py-2 text-sm text-[#052A44]/80 hover:text-[#052A44]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="py-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'industry'}
                onClick={() => toggleMobileSection('industry')}
                className="flex w-full items-center justify-between py-2.5 text-left text-base font-semibold text-[#052A44]"
              >
                <span>Industry</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'industry' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'industry' && (
                <div className="mb-2 flex flex-col gap-1 pl-3">
                  {INDUSTRY_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="py-2 text-sm text-[#052A44]/80 hover:text-[#052A44]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
              className="py-3.5 text-base font-semibold text-[#052A44]"
            >
              About
            </a>

            <div className="py-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'location'}
                onClick={() => toggleMobileSection('location')}
                className="flex w-full items-center justify-between py-2.5 text-left text-base font-semibold text-[#052A44]"
              >
                <span>Location</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'location' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'location' && (
                <div className="mb-2 flex flex-col gap-1 pl-3">
                  <a
                    href="/locations"
                    onClick={(e) => handleLinkClick(e, '/locations')}
                    className="py-2 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4"
                  >
                    All UK Areas Served
                  </a>
                  {LOCATION_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="py-2 text-sm text-[#052A44]/80 hover:text-[#052A44]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/portfolio"
              onClick={(e) => handleLinkClick(e, '/portfolio')}
              className="py-3.5 text-base font-semibold text-[#052A44]"
            >
              Portfolio
            </a>

            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="py-3.5 text-base font-semibold text-[#052A44]"
            >
              Blog
            </a>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="py-3.5 text-base font-semibold text-[#052A44]"
            >
              Contact
            </a>

            <div className="flex flex-col gap-3 pt-5">
              <a
                href="/free-seo-audit"
                onClick={(e) => handleLinkClick(e, '/free-seo-audit')}
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#17C3C9] px-5 py-3 text-base font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#33DF72] to-[#1DB954] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#25D366]/25 transition-all hover:from-[#25D366] hover:to-[#189E47]"
              >
                <WhatsAppIcon className="h-6 w-6 shrink-0" />
                {WHATSAPP_CONTACT.displayLabel}
              </a>
              <div className="flex justify-center pt-2">
                <SocialIcons variant="header" />
              </div>
            </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
