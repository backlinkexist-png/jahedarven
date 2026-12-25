import { BRAND, FaqItem, HOME_FAQS } from '../data/siteData';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs: BreadcrumbItem[];
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'Article';
  serviceName?: string;
  serviceDescription?: string;
  faqs?: FaqItem[];
  articleDate?: string;
  articleHeadline?: string;
}

export function buildJsonLdGraph(meta: PageSeoMeta): Record<string, unknown> {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : BRAND.siteUrl;

  const pageUrl = `${origin}${meta.canonicalPath === '/' ? '' : meta.canonicalPath}`;
  const websiteId = `${origin}/#website`;
  const businessId = `${origin}/#professional-service`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: origin,
      name: `${BRAND.name} — WordPress Development & Technical SEO`,
      description:
        'Independent WordPress developer and technical SEO consultant helping Brighton & Hove and UK businesses turn slow websites into enquiries.',
      inLanguage: 'en-GB',
      publisher: { '@id': businessId },
    },
    {
      '@type': 'ProfessionalService',
      '@id': businessId,
      name: BRAND.name,
      url: origin,
      email: BRAND.email,
      description:
        'Independent WordPress development, website speed optimisation, technical SEO, and local SEO for UK businesses and plumbing & heating firms.',
      areaServed: [
        { '@type': 'City', name: 'Brighton and Hove' },
        { '@type': 'AdministrativeArea', name: 'Sussex' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      knowsAbout: [
        'WordPress Development',
        'Web Design',
        'Technical SEO',
        'Local SEO',
        'Core Web Vitals',
        'Plumbing and Heating Website Design',
      ],
    },
    {
      '@type': meta.pageType ?? 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': websiteId },
      about: { '@id': businessId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${origin}${crumb.href === '/' ? '' : crumb.href}`,
      })),
    },
  ];

  if (meta.serviceName) {
    graph.push({
      '@type': 'Service',
      name: meta.serviceName,
      description: meta.serviceDescription ?? meta.description,
      provider: { '@id': businessId },
      areaServed: [
        { '@type': 'City', name: 'Brighton and Hove' },
        { '@type': 'AdministrativeArea', name: 'Sussex' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
    });
  }

  if (meta.articleHeadline) {
    graph.push({
      '@type': 'Article',
      headline: meta.articleHeadline,
      description: meta.description,
      datePublished: meta.articleDate ?? '2026-03-14',
      inLanguage: 'en-GB',
      author: {
        '@type': 'Person',
        name: BRAND.name,
      },
      publisher: { '@id': businessId },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
    });
  }

  if (meta.faqs && meta.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export const HOME_SEO_META: PageSeoMeta = {
  title: 'WordPress Developer Brighton | Jahed Arven Web & SEO',
  description:
    'Independent WordPress developer in Brighton building fast websites with technical SEO for UK businesses and trades. Request your free SEO audit today.',
  canonicalPath: '/',
  breadcrumbs: [{ name: 'Home', href: '/' }],
  pageType: 'WebPage',
  faqs: HOME_FAQS,
};
