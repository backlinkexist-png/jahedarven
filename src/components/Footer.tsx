import { Mail, MapPin } from 'lucide-react';
import Logo from './Logo';
import SocialIcons from './SocialIcons';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_CONTACT, getWhatsAppUrl } from '../config/site';
import {
  BRAND,
  INDUSTRY_NAV,
  LOCATION_NAV,
  SERVICES_NAV,
} from '../data/siteData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-white/10 bg-[#052A44] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a
              href="/"
              aria-label="Jahed Arven — Home"
              onClick={(e) => handleLink(e, '/')}
              className="group inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17C3C9]"
            >
              <Logo variant="dark" showTagline />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Independent WordPress developer and technical SEO consultant helping
              Brighton &amp; Hove and UK businesses turn slow websites into steady
              customer enquiries.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#17C3C9]" aria-hidden="true" />
                <span>Service area: Brighton &amp; Hove and Sussex; remote across the UK</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#17C3C9]" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                >
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <WhatsAppIcon variant="badge" className="h-5 w-5 shrink-0" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] hover:underline focus-visible:outline-2 focus-visible:outline-[#25D366]"
                >
                  {WHATSAPP_CONTACT.displayLabel}
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold text-white/70">
                Connect on Social Media
              </p>
              <SocialIcons variant="footer" />
            </div>


          </div>

          {/* Services Column */}
          <div>
            <h2 className="font-heading text-sm font-bold text-white">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {SERVICES_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trade Focus Column */}
          <div>
            <h2 className="font-heading text-sm font-bold text-white">Plumbing &amp; Heating</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {INDUSTRY_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Areas Column */}
          <div>
            <h2 className="font-heading text-sm font-bold text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => handleLink(e, '/portfolio')}
                  className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handleLink(e, '/blog')}
                  className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                >
                  Blog
                </a>
              </li>
              {LOCATION_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/free-seo-audit"
                  onClick={(e) => handleLink(e, '/free-seo-audit')}
                  className="font-semibold text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                >
                  Free SEO Audit
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="transition-colors hover:text-[#17C3C9] hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/65">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
            <nav aria-label="Legal and privacy links" className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="/privacy-policy" onClick={(event) => handleLink(event, '/privacy-policy')} className="hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]">Privacy</a>
              <a href="/cookie-policy" onClick={(event) => handleLink(event, '/cookie-policy')} className="hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]">Cookies</a>
              <a href="/terms-and-conditions" onClick={(event) => handleLink(event, '/terms-and-conditions')} className="hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]">Terms</a>
              <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-preferences'))} className="hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-[#17C3C9]">Cookie settings</button>
            </nav>
          </div>
          <p className="mt-4">
            Google Business Profile optimisation is provided only for eligible
            businesses meeting Google’s location guidelines.
          </p>
        </div>
      </div>
    </footer>
  );
}
