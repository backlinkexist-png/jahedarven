declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    analyticsAllowed?: boolean;
    enableGoogleTags?: () => void;
    revokeGoogleConsent?: () => void;
  }
}

import { useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import PolicyPage from './components/PolicyPages';
import type { PolicyKind } from './components/PolicyPages';
import { SITE_IMAGES } from './config/site';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './components/HomePage';
import LeadFormPage from './components/LeadFormPage';
import {
  AboutPage,
  BlogDetailPage,
  BlogIndexPage,
  IndustryIndexPage,
  IndustryDetailPage,
  IndustryHubPage,
  LocationPage,
  PortfolioPage,
  ProjectDetailPage,
  ServiceDetailPage,
  ServicesHubPage,
} from './components/InnerPages';
import {
  ALL_VALID_ROUTES,
  BLOG_POSTS,
  BRAND,
  INDUSTRIES_DATA,
  PROJECT_BLUEPRINTS,
  SERVICES_DATA,
} from './data/siteData';
import {
  HOME_SEO_META,
  PageSeoMeta,
  buildJsonLdGraph,
} from './lib/seo';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  return cleaned === '/portfolio/case-studies' ? '/portfolio' : cleaned;
}

function absoluteSiteImage(image?: string): string | undefined {
  if (!image) return undefined;
  return image.startsWith('http') ? image : new URL(image, BRAND.siteUrl).href;
}

function toIsoDate(dateLabel: string): string | undefined {
  const match = dateLabel.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return undefined;
  const months = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december',
  ];
  const month = months.indexOf(match[2].toLowerCase());
  if (month < 0) return undefined;
  return `${match[3]}-${String(month + 1).padStart(2, '0')}-${match[1].padStart(2, '0')}`;
}

const POLICY_META: Record<string, PageSeoMeta> = {
  '/privacy-policy': {
    title: 'Privacy Policy | Jahed Arven',
    description: 'How this website handles enquiry details and optional analytics.',
    canonicalPath: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Privacy Policy', href: '/privacy-policy' },
    ],
    pageType: 'WebPage',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Jahed Arven',
    description: 'How optional analytics and saved cookie preferences work on this website.',
    canonicalPath: '/cookie-policy',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Cookie Policy', href: '/cookie-policy' },
    ],
    pageType: 'WebPage',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Jahed Arven',
    description: 'Terms for using this website and information about separate service agreements.',
    canonicalPath: '/terms-and-conditions',
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Terms and Conditions', href: '/terms-and-conditions' },
    ],
    pageType: 'WebPage',
  },
};

export function getSeoMetaForPath(path: string): PageSeoMeta | null {
  if (path === '/') return HOME_SEO_META;

  if (path === '/about') {
    return {
      title: `About ${BRAND.name} | WordPress & SEO Consultant`,
      description:
        'Meet Jahed Arven, an independent WordPress developer and technical SEO consultant serving Brighton & Hove, Sussex, and UK businesses.',
      canonicalPath: '/about',
      ogImage: SITE_IMAGES.aboutPortrait,
      ogImageAlt: 'Portrait of Jahed Arven',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
      ],
      pageType: 'AboutPage',
    };
  }

  if (path === '/services') {
    return {
      title: 'WordPress & SEO Services Brighton | Jahed Arven',
      description:
        'Explore custom WordPress development, redesign, speed optimisation, technical SEO, and local SEO services across Brighton & Hove and the UK.',
      canonicalPath: '/services',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
      ],
      pageType: 'CollectionPage',
    };
  }

  const serviceMatch = SERVICES_DATA.find((s) => s.href === path);
  if (serviceMatch) {
    return {
      title: serviceMatch.metaTitle,
      description: serviceMatch.metaDescription,
      canonicalPath: serviceMatch.href,
      ogImage: absoluteSiteImage(serviceMatch.image),
      ogImageAlt: serviceMatch.imageAlt,
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: serviceMatch.title, href: serviceMatch.href },
      ],
      pageType: 'WebPage',
      serviceName: serviceMatch.title,
      serviceDescription: serviceMatch.summary,
      faqs: serviceMatch.faqs,
    };
  }

  if (path === '/industry') {
    return {
      title: 'Industries Served | WordPress & SEO | Jahed Arven',
      description:
        'Explore WordPress development and SEO guidance for plumbing, heating, and other UK service businesses.',
      canonicalPath: '/industry',
      ogImage: SITE_IMAGES.projectPlumbing,
      ogImageAlt: 'Illustrative plumbing and heating website design',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Industries', href: '/industry' },
      ],
      pageType: 'CollectionPage',
    };
  }

  if (path === '/industry/plumbing-heating') {
    return {
      title: 'Plumbing & Heating Web Design & SEO | Jahed Arven',
      description:
        'Specialist WordPress web design and local SEO for plumbers, heating engineers, and Gas Safe firms in Brighton, Sussex, and across the UK.',
      canonicalPath: '/industry/plumbing-heating',
      ogImage: SITE_IMAGES.projectPlumbing,
      ogImageAlt: 'Illustrative plumbing and heating website design',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' },
      ],
      pageType: 'CollectionPage',
      serviceName: 'Plumbing & Heating Website Design & SEO',
    };
  }

  const industryMatch = INDUSTRIES_DATA.find((i) => i.href === path);
  if (industryMatch) {
    return {
      title: industryMatch.metaTitle,
      description: industryMatch.metaDescription,
      canonicalPath: industryMatch.href,
      ogImage: absoluteSiteImage(industryMatch.image),
      ogImageAlt: industryMatch.imageAlt,
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' },
        { name: industryMatch.title, href: industryMatch.href },
      ],
      pageType: 'WebPage',
      serviceName: industryMatch.title,
      serviceDescription: industryMatch.summary,
      faqs: industryMatch.faqs,
    };
  }

  if (path === '/locations' || path === '/locations/brighton-and-hove' || path === '/locations/sussex') {
    const label =
      path === '/locations/brighton-and-hove'
        ? 'Brighton & Hove'
        : path === '/locations/sussex'
        ? 'East & West Sussex'
        : 'Locations';
    return {
      title: `WordPress Developer ${label} | Jahed Arven`,
      description: `Independent WordPress development and technical SEO services for businesses in ${label} and remotely across the United Kingdom.`,
      canonicalPath: path,
      ogImage: SITE_IMAGES.heroWorkspace,
      ogImageAlt: 'WordPress and analytics workspace with a coastal view',
      breadcrumbs:
        path === '/locations'
          ? [
              { name: 'Home', href: '/' },
              { name: 'Locations', href: '/locations' },
            ]
          : [
              { name: 'Home', href: '/' },
              { name: 'Locations', href: '/locations' },
              { name: label, href: path },
            ],
      pageType: 'WebPage',
      serviceName: `WordPress Development & SEO — ${label}`,
    };
  }

  if (path === '/portfolio') {
    return {
      title: 'WordPress & SEO Project Blueprints | Jahed Arven',
      description:
        'Review representative WordPress site architectures, technical SEO audit frameworks, and redesign scopes built for UK businesses.',
      canonicalPath: path,
      ogImage: absoluteSiteImage(PROJECT_BLUEPRINTS[0]?.image),
      ogImageAlt: PROJECT_BLUEPRINTS[0]?.imageAlt,
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Portfolio', href: '/portfolio' },
      ],
      pageType: 'CollectionPage',
    };
  }

  const projectMatch = PROJECT_BLUEPRINTS.find((p) => p.href === path);
  if (projectMatch) {
    return {
      title: `${projectMatch.title} | Jahed Arven`,
      description: projectMatch.summary,
      canonicalPath: projectMatch.href,
      ogImage: absoluteSiteImage(projectMatch.image),
      ogImageAlt: projectMatch.imageAlt,
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Portfolio', href: '/portfolio' },
        { name: projectMatch.title, href: projectMatch.href },
      ],
      pageType: 'WebPage',
    };
  }

  if (path === '/blog') {
    return {
      title: 'WordPress & Technical SEO Blog | Jahed Arven',
      description:
        'Practical UK guides on WordPress performance, technical SEO, plumbing websites, and compliant local search visibility.',
      canonicalPath: '/blog',
      ogImage: absoluteSiteImage(BLOG_POSTS[0]?.image),
      ogImageAlt: BLOG_POSTS[0]?.imageAlt,
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
      ],
      pageType: 'CollectionPage',
    };
  }

  const blogMatch = BLOG_POSTS.find((b) => b.href === path);
  if (blogMatch) {
    return {
      title: `${blogMatch.title} | Jahed Arven`,
      description: blogMatch.summary,
      canonicalPath: blogMatch.href,
      ogImage: absoluteSiteImage(blogMatch.image),
      ogImageAlt: blogMatch.imageAlt,
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
        { name: blogMatch.title, href: blogMatch.href },
      ],
      pageType: 'Article',
      articleHeadline: blogMatch.title,
      articleDate: toIsoDate(blogMatch.date),
    };
  }

  if (path === '/free-seo-audit') {
    return {
      title: 'Free WordPress & SEO Audit | Jahed Arven Brighton',
      description:
        'Request a free manual review of your WordPress speed, crawlability, and local SEO gaps across Brighton & Hove, Sussex, and the UK.',
      canonicalPath: '/free-seo-audit',
      ogImage: SITE_IMAGES.projectTechnicalSeo,
      ogImageAlt: 'Technical SEO and Core Web Vitals audit workspace',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Free SEO Audit', href: '/free-seo-audit' },
      ],
      pageType: 'ContactPage',
    };
  }

  if (path === '/contact') {
    return {
      title: 'Contact Jahed Arven | WordPress & SEO Brighton',
      description:
        'Get in touch with Jahed Arven to discuss custom WordPress development, redesign, speed optimisation, or technical SEO for your UK business.',
      canonicalPath: '/contact',
      ogImage: SITE_IMAGES.heroWorkspace,
      ogImageAlt: 'WordPress and analytics workspace with a coastal view',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Contact', href: '/contact' },
      ],
      pageType: 'ContactPage',
    };
  }

  if (POLICY_META[path]) return POLICY_META[path];

  return null;
}

interface AppProps {
  initialPath?: string;
}

function NotFoundPage({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold text-[#0D9FA8]">404</p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#052A44] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#052A44]/75">
        This address does not match a page on the site.
      </p>
      <a
        href="/"
        onClick={(event) => {
          event.preventDefault();
          onNavigate('/');
        }}
        className="mt-7 inline-flex min-h-[44px] items-center rounded-lg bg-[#052A44] px-5 py-3 text-sm font-semibold text-white hover:bg-[#16405E]"
      >
        Return to home
      </a>
    </section>
  );
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(
      initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
    )
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const seoMeta = useMemo(() => getSeoMetaForPath(currentPath), [currentPath]);
  const hasMountedRoute = useRef(false);

  useEffect(() => {
    if (!seoMeta) {
      document.title = `Page not found | ${BRAND.name}`;
      const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (robots) robots.content = 'noindex, nofollow';
      document.querySelector('link[rel="canonical"]')?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
      document.getElementById('jahed-arven-jsonld')?.remove();
      return;
    }

    document.title = seoMeta.title;

    // Track client-side route changes in GA4 without sending duplicate initial page views.
    if (window.gtag && window.analyticsAllowed && hasMountedRoute.current) {
      window.gtag('event', 'page_view', {
        page_title: seoMeta.title,
        page_location: window.location.href,
        page_path: currentPath,
      });
    }
    hasMountedRoute.current = true;

    const setMetaTag = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMetaTag('meta[name="description"]', 'name', 'description', seoMeta.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seoMeta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seoMeta.description);
    setMetaTag(
      'meta[property="og:image"]',
      'property',
      'og:image',
      absoluteSiteImage(seoMeta.ogImage) ?? `${BRAND.siteUrl}/og-jahed-arven.jpg`
    );
    setMetaTag(
      'meta[property="og:image:alt"]',
      'property',
      'og:image:alt',
      seoMeta.ogImageAlt ?? 'WordPress and analytics workspace with a coastal view'
    );
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seoMeta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seoMeta.description);
    setMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      absoluteSiteImage(seoMeta.ogImage) ?? `${BRAND.siteUrl}/og-jahed-arven.jpg`
    );
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');

    const canonicalUrl = `${BRAND.siteUrl}${seoMeta.canonicalPath === '/' ? '' : seoMeta.canonicalPath}`;
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag(
      'meta[property="og:type"]',
      'property',
      'og:type',
      seoMeta.pageType === 'Article' ? 'article' : 'website'
    );
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', seoMeta.title);
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const schemaId = 'jahed-arven-jsonld';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildJsonLdGraph(seoMeta));
  }, [seoMeta]);

  const handleNavigate = (href: string) => {
    const nextPath = normalizePath(href);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const trackLeadClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!window.gtag || !window.analyticsAllowed || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;

    const href = link.getAttribute('href') ?? '';
    let eventName = '';
    if (href.startsWith('mailto:')) {
      eventName = 'email_click';
    } else {
      try {
        const url = new URL(href, BRAND.siteUrl);
        if (url.hostname === 'wa.me' || url.hostname.endsWith('.whatsapp.com')) {
          eventName = 'whatsapp_click';
        } else if (url.pathname === '/contact' || url.pathname === '/free-seo-audit') {
          eventName = 'cta_click';
        }
      } catch {
        return;
      }
    }

    if (eventName) {
      window.gtag('event', eventName, {
        link_text: link.textContent?.replace(/\s+/g, ' ').trim().slice(0, 80) ?? '',
      });
    }
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesHubPage onNavigate={handleNavigate} />;
    }
    const service = SERVICES_DATA.find((s) => s.href === currentPath);
    if (service) {
      return <ServiceDetailPage service={service} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/industry') {
      return <IndustryIndexPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/industry/plumbing-heating') {
      return <IndustryHubPage onNavigate={handleNavigate} />;
    }
    const industry = INDUSTRIES_DATA.find((i) => i.href === currentPath);
    if (industry) {
      return <IndustryDetailPage industry={industry} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/locations') {
      return <LocationPage area="hub" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/locations/brighton-and-hove') {
      return <LocationPage area="brighton" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/locations/sussex') {
      return <LocationPage area="sussex" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/portfolio') {
      return <PortfolioPage onNavigate={handleNavigate} />;
    }
    const project = PROJECT_BLUEPRINTS.find((p) => p.href === currentPath);
    if (project) {
      return <ProjectDetailPage project={project} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogIndexPage onNavigate={handleNavigate} />;
    }
    const post = BLOG_POSTS.find((b) => b.href === currentPath);
    if (post) {
      return <BlogDetailPage post={post} onNavigate={handleNavigate} />;
    }
    if (currentPath === '/free-seo-audit') {
      return <LeadFormPage mode="audit" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/contact') {
      return <LeadFormPage mode="contact" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/privacy-policy') {
      return <PolicyPage kind="privacy" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/cookie-policy') {
      return <PolicyPage kind="cookies" onNavigate={handleNavigate} />;
    }
    if (currentPath === '/terms-and-conditions') {
      return <PolicyPage kind="terms" onNavigate={handleNavigate} />;
    }
    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <div
      className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#052A44]"
      onClick={trackLeadClick}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#17C3C9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#052A44]"
      >
        Skip to main content
      </a>
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <CookieConsent />
      <ScrollToTop />
    </div>
  );
}
