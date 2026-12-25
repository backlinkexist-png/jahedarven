declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './components/HomePage';
import LeadFormPage from './components/LeadFormPage';
import {
  AboutPage,
  BlogDetailPage,
  BlogIndexPage,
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
  const cleaned = rawPath.replace(/\/+$/, '');
  return ALL_VALID_ROUTES.has(cleaned) ? cleaned : '/';
}

function getSeoMetaForPath(path: string): PageSeoMeta {
  if (path === '/') return HOME_SEO_META;

  if (path === '/about') {
    return {
      title: `About ${BRAND.name} | WordPress & SEO Consultant`,
      description:
        'Meet Jahed Arven, an independent WordPress developer and technical SEO consultant serving Brighton & Hove, Sussex, and UK businesses.',
      canonicalPath: '/about',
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

  if (path === '/industry/plumbing-heating') {
    return {
      title: 'Plumbing & Heating Web Design & SEO | Jahed Arven',
      description:
        'Specialist WordPress web design and local SEO for plumbers, heating engineers, and Gas Safe firms in Brighton, Sussex, and across the UK.',
      canonicalPath: '/industry/plumbing-heating',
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

  if (path === '/portfolio' || path === '/portfolio/case-studies') {
    return {
      title: 'WordPress & SEO Project Blueprints | Jahed Arven',
      description:
        'Review representative WordPress site architectures, technical SEO audit frameworks, and redesign scopes built for UK businesses.',
      canonicalPath: path,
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
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
        { name: blogMatch.title, href: blogMatch.href },
      ],
      pageType: 'Article',
      articleHeadline: blogMatch.title,
      articleDate: '2026-03-14',
    };
  }

  if (path === '/free-seo-audit') {
    return {
      title: 'Free WordPress & SEO Audit | Jahed Arven Brighton',
      description:
        'Request a free manual review of your WordPress speed, crawlability, and local SEO gaps across Brighton & Hove, Sussex, and the UK.',
      canonicalPath: '/free-seo-audit',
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
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Contact', href: '/contact' },
      ],
      pageType: 'ContactPage',
    };
  }

  return HOME_SEO_META;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const seoMeta = useMemo(() => getSeoMetaForPath(currentPath), [currentPath]);

  useEffect(() => {
    document.title = seoMeta.title;

    // Track client-side route changes in GA4 without sending duplicate initial page views.
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: seoMeta.title,
        page_location: window.location.href,
        page_path: currentPath,
      });
    }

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
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seoMeta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seoMeta.description);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${seoMeta.canonicalPath === '/' ? '' : seoMeta.canonicalPath}`;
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
    if (currentPath === '/industry' || currentPath === '/industry/plumbing-heating') {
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
    if (currentPath === '/portfolio' || currentPath === '/portfolio/case-studies') {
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
    return <HomePage onNavigate={handleNavigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#052A44]">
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
      <ScrollToTop />
    </div>
  );
}
