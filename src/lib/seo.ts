import { BRAND, FaqItem, HOME_FAQS } from '../data/siteData';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogImageAlt?: string;
  breadcrumbs: BreadcrumbItem[];
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'Article';
  serviceName?: string;
  serviceDescription?: string;
  faqs?: FaqItem[];
  articleDate?: string;
  articleHeadline?: string;
}

export function buildJsonLdGraph(meta: PageSeoMeta): Record<string, unknown> {
  const origin = BRAND.siteUrl;

  const pageUrl = `${origin}${meta.canonicalPath === '/' ? '' : meta.canonicalPath}`;
  const websiteId = `${origin}/#website`;
  const personId = `${origin}/#person`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: origin,
      name: `${BRAND.name} — WordPress Development & Technical SEO`,
      description:
        'Independent WordPress developer and technical SEO consultant helping Brighton & Hove and UK businesses turn slow websites into enquiries.',
      inLanguage: 'en-GB',
      publisher: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: BRAND.name,
      url: origin,
      email: BRAND.email,
      jobTitle: BRAND.role,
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
      '@type': meta.pageType === 'Article' ? 'WebPage' : meta.pageType ?? 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      ...(meta.articleHeadline ? { mainEntity: { '@id': `${pageUrl}#article` } } : {}),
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
      '@id': `${pageUrl}#service`,
      name: meta.serviceName,
      description: meta.serviceDescription ?? meta.description,
      provider: { '@id': personId },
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
      '@id': `${pageUrl}#article`,
      headline: meta.articleHeadline,
      description: meta.description,
      ...(meta.articleDate ? { datePublished: meta.articleDate } : {}),
      inLanguage: 'en-GB',
      author: {
        '@type': 'Person',
        '@id': personId,
        name: BRAND.name,
      },
      publisher: { '@id': personId },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
    });
  }

  if (meta.faqs && meta.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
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
    'Independent WordPress developer serving Brighton & Hove and UK businesses with fast websites and technical SEO. Request a free SEO audit.',
  canonicalPath: '/',
  ogImage: '/og-jahed-arven.jpg',
  ogImageAlt: 'WordPress and analytics workspace with a coastal view',
  breadcrumbs: [{ name: 'Home', href: '/' }],
  pageType: 'WebPage',
  faqs: HOME_FAQS,
};
