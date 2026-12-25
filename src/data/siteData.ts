import { SITE_IMAGES } from '../config/site';

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  summary: string;
  outcome: string;
  painPoints: { title: string; detail: string }[];
  deliverables: string[];
  enquiryImpact: { title: string; detail: string }[];
  steps: StepItem[];
  relatedProjectSlug: string;
  idealFor: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  faqs: FaqItem[];
}

export interface IndustryItem {
  slug: string;
  href: string;
  title: string;
  summary: string;
  outcome: string;
  painPoints: { title: string; detail: string }[];
  deliverables: string[];
  enquiryImpact: { title: string; detail: string }[];
  steps: StepItem[];
  relatedProjectSlug: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  faqs: FaqItem[];
}

export interface ProjectBlueprint {
  slug: string;
  href: string;
  title: string;
  category: 'WordPress Builds' | 'Technical SEO' | 'Plumbing & Heating';
  scopeLabel: string;
  summary: string;
  challenge: string;
  execution: string[];
  outcome: string;
  stack: string[];
  timeline: string;
  image?: string;
  imageAlt?: string;
  visualVariant?: 'local-seo-map' | 'speed-audit' | 'maintenance-shield';
}

export interface BlogPost {
  slug: string;
  href: string;
  title: string;
  category: 'Plumbing & Heating' | 'Technical SEO' | 'Local SEO' | 'WordPress';
  date: string;
  readTime: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  visualVariant?: 'blog-plumbing' | 'blog-tech-seo' | 'blog-gbp';
  takeaways: string[];
  sections: { heading: string; body: string[] }[];
}

export interface TrustCardItem {
  title: string;
  metric: string;
  description: string;
  icon: 'shield' | 'zap' | 'target' | 'users';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  serviceTag: string;
  isEditableTemplate: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
}

export interface LocationDetailData {
  slug: 'hub' | 'brighton' | 'sussex';
  href: string;
  crumb: string;
  h1: string;
  lead: string;
  landscapeHeading: string;
  landscapeParagraphs: string[];
  townsHeading: string;
  towns: string[];
  tradeNote: string;
  faqs: FaqItem[];
}

export interface ExperienceMilestone {
  year: string;
  title: string;
  description: string;
}

export const BRAND = {
  name: 'Jahed Arven',
  role: 'WordPress Developer & Technical SEO Consultant',
  location: 'Brighton & Hove, East & West Sussex, United Kingdom',
  email: 'jaheddetails@gmail.com',
  siteUrl: 'https://jahedarven.vercel.app',
  seoSince: '2022',
  webDevSince: '2023',
  clientsCompleted: '150+',
  availability: 'Currently accepting new website builds and SEO audits (remote across the UK)',
};

export const EXPERIENCE_STATS = [
  { label: 'Client Projects Completed', value: '150+', note: 'SEO & Web Development' },
  { label: 'SEO Specialist Since', value: '2022', note: 'Technical & Local SEO' },
  { label: 'Web Developer Since', value: '2023', note: 'Custom WordPress Builds' },
  { label: 'Direct Delivery Model', value: '1-to-1', note: 'Zero agency handoffs' },
];

export const EXPERIENCE_TIMELINE: ExperienceMilestone[] = [
  {
    year: '2022',
    title: 'Started as an SEO Specialist',
    description:
      'Began working hands-on with technical SEO audits, keyword mapping, on-page optimisation, and local search visibility for small businesses struggling to get noticed in Google.',
  },
  {
    year: '2023',
    title: 'Expanded Into Web Development',
    description:
      'Moved into WordPress and front-end web development so I could fix slow themes, broken mobile layouts, and crawl issues directly instead of handing checklists to third-party developers.',
  },
  {
    year: 'Today',
    title: '150+ Client Projects Completed',
    description:
      'Delivered over 150 client engagements across SEO, redesigns, speed tuning, and WordPress builds—helping service businesses and UK trades turn websites into dependable enquiry channels.',
  },
];

export const SERVICES_NAV: NavLinkItem[] = [
  {
    label: 'WordPress Development',
    href: '/services/wordpress-development',
    description: 'Custom, fast-loading WordPress websites built for enquiries.',
  },
  {
    label: 'Web Design',
    href: '/services/web-design',
    description: 'Conversion-focused mobile-first layouts tailored to your buyers.',
  },
  {
    label: 'SEO Services',
    href: '/services/seo-services',
    description: 'Full-stack search strategy built around commercial intent.',
  },
  {
    label: 'Technical SEO',
    href: '/services/technical-seo',
    description: 'Crawlability, indexing, schema markup, and site architecture.',
  },
  {
    label: 'Local SEO',
    href: '/services/local-seo',
    description: 'Regional landing pages and eligible Google Business Profile guidance.',
  },
  {
    label: 'Speed Optimisation',
    href: '/services/wordpress-speed-optimisation',
    description: 'Core Web Vitals tuning to stop mobile visitors bouncing.',
  },
  {
    label: 'Website Redesign',
    href: '/services/website-redesign',
    description: 'Modernise outdated sites while protecting existing rankings.',
  },
  {
    label: 'Website Maintenance',
    href: '/services/website-maintenance',
    description: 'Security updates, backups, uptime monitoring, and ongoing fixes.',
  },
];

export const INDUSTRY_NAV: NavLinkItem[] = [
  {
    label: 'Plumbing & Heating Hub',
    href: '/industry/plumbing-heating',
    description: 'Overview of web design and SEO for UK heating and plumbing firms.',
  },
  {
    label: 'SEO for Plumbers',
    href: '/industry/plumbing-heating/plumber-seo',
    description: 'Rank for emergency, leak repair, and installation searches locally.',
  },
  {
    label: 'Plumber Website Design',
    href: '/industry/plumbing-heating/plumber-website-design',
    description: 'Mobile-first trade websites designed for phone calls and bookings.',
  },
  {
    label: 'Heating Engineer SEO',
    href: '/industry/plumbing-heating/heating-engineer-seo',
    description: 'Attract boiler servicing, repair, and installation enquiries.',
  },
  {
    label: 'Gas Engineer Website Design',
    href: '/industry/plumbing-heating/gas-engineer-website-design',
    description: 'Clear trust-led websites built around Gas Safe service pages.',
  },
];

export const LOCATION_NAV: NavLinkItem[] = [
  {
    label: 'Brighton & Hove',
    href: '/locations/brighton-and-hove',
    description: 'WordPress development and local SEO for Brighton & Hove firms.',
  },
  {
    label: 'East & West Sussex',
    href: '/locations/sussex',
    description: 'Web design and search visibility across Worthing, Lewes, Crawley & beyond.',
  },
];

export const TRUST_CARDS: TrustCardItem[] = [
  {
    title: '150+ Projects Delivered',
    metric: '150+ Clients',
    description:
      'Hands-on experience across SEO audits, custom WordPress builds, speed fixes, and local trade websites.',
    icon: 'users',
  },
  {
    title: 'SEO Expert Since 2022',
    metric: 'Since 2022',
    description:
      'Deep grounding in crawlability, on-page structure, Core Web Vitals, and compliant local search visibility.',
    icon: 'target',
  },
  {
    title: 'Web Dev Since 2023',
    metric: 'Since 2023',
    description:
      'Lean WordPress builds written cleanly without bloated page builders so pages stay fast on every phone.',
    icon: 'zap',
  },
  {
    title: 'Full Ownership & Honesty',
    metric: 'No Lock-In',
    description:
      'Your domain, hosting, analytics, and WordPress admin remain under your name. Transparent pricing with zero hidden retainers.',
    icon: 'shield',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gsc',
    title: 'Google Search Console & Analytics',
    issuer: 'Technical Measurement Standard',
    detail: 'Indexing coverage, real-user Core Web Vitals, query diagnostics, and conversion tracking.',
  },
  {
    id: 'wp',
    title: 'WordPress Block Architecture',
    issuer: 'Modern CMS Engineering',
    detail: 'Lean custom themes and structured content blocks built without slow multipurpose page builders.',
  },
  {
    id: 'cwv',
    title: 'Core Web Vitals Engineering',
    issuer: 'Performance Discipline',
    detail: 'LCP media sizing, INP script reduction, and CLS layout stability tuned for real mobile buyers.',
  },
  {
    id: 'wcag',
    title: 'WCAG AA Accessibility',
    issuer: 'Usability & Compliance',
    detail: 'High-contrast colour pairings, keyboard focus visibility, semantic HTML5 landmarks, and ARIA states.',
  },
  {
    id: 'schema',
    title: 'Schema.org JSON-LD Graph',
    issuer: 'Structured Data Practice',
    detail: 'Valid BreadcrumbList, ProfessionalService, Service, Article, and FAQPage markup synced to visible copy.',
  },
  {
    id: 'gbp',
    title: 'Compliant Local SEO & GBP',
    issuer: 'Google Policy Adherence',
    detail: 'Google Business Profile guidance offered strictly for eligible, verifiable UK locations and service areas.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    quote:
      'Replace this slot in src/data/siteData.ts with an approved quote from a Brighton & Hove plumbing or trade client describing how the new site improved mobile enquiries.',
    author: 'Verified Client Slot',
    role: 'Director, Plumbing & Heating Firm',
    location: 'Brighton & Hove',
    serviceTag: 'WordPress Build & Local SEO',
    isEditableTemplate: true,
  },
  {
    id: 'review-2',
    quote:
      'Replace this slot with genuine feedback from a Sussex service business highlighting faster mobile load times, clearer navigation, and direct communication during redesign.',
    author: 'Verified Client Slot',
    role: 'Managing Director, Local SME',
    location: 'West Sussex',
    serviceTag: 'Website Redesign & Speed',
    isEditableTemplate: true,
  },
  {
    id: 'review-3',
    quote:
      'Replace this slot with an approved testimonial from a heating or Gas Safe engineer commenting on technical SEO clarity, transparent reporting, and straight answers.',
    author: 'Verified Client Slot',
    role: 'Lead Engineer, Heating Services',
    location: 'East Sussex',
    serviceTag: 'Technical SEO Audit',
    isEditableTemplate: true,
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'wordpress-development',
    href: '/services/wordpress-development',
    title: 'WordPress Development',
    shortTitle: 'Custom WordPress Builds',
    summary:
      'Lean, custom WordPress websites engineered without bloated page-builder themes so your site loads quickly and stays simple to edit.',
    outcome: 'Clean code that helps search engines crawl every service page and helps visitors call you faster.',
    painPoints: [
      {
        title: 'Bloated multipurpose themes',
        detail: 'Heavy pre-made templates load unused scripts and stylesheets that drag down mobile loading times.',
      },
      {
        title: 'Fragile plugin dependency',
        detail: 'Stacking twenty overlapping plugins makes routine updates risky and breaks enquiry forms silently.',
      },
      {
        title: 'Hard-to-edit page builders',
        detail: 'Simple text or phone-number edits often break mobile spacing or leave messy inline code behind.',
      },
    ],
    deliverables: [
      'Custom block-editor theme or lean ACF template architecture',
      'Mobile-first responsive layouts built around click-to-call and enquiry forms',
      'Semantic HTML5 structure with accessible WCAG AA contrast and focus states',
      'SEO-ready URL slugs, XML sitemap, canonical tags, and JSON-LD schema baked in',
      'Private staging preview, launch QA checklist, and plain-English handover',
    ],
    enquiryImpact: [
      {
        title: 'Faster mobile interaction',
        detail: 'Lightweight markup keeps impatient 4G/5G searchers on your page long enough to read your services and call.',
      },
      {
        title: 'Crawl-ready site structure',
        detail: 'Clean H1–H3 nesting and internal links give Google a clear picture of your core commercial pages from day one.',
      },
      {
        title: 'Long-term maintainability',
        detail: 'Structured editing blocks let your team publish updates safely without calling a developer every time.',
      },
    ],
    steps: [
      { title: 'Scope & Architecture', description: 'Map service URLs, enquiry goals, and required custom fields before coding.' },
      { title: 'Template Build', description: 'Develop lean WordPress templates with clean CSS and minimal plugin overhead.' },
      { title: 'SEO & Speed Tuning', description: 'Add structured data, compress imagery, set caching, and verify Core Web Vitals.' },
      { title: 'Staging QA & Launch', description: 'Test forms across devices, deploy safely, and submit your sitemap in Search Console.' },
    ],
    relatedProjectSlug: 'service-business-wordpress-redesign-scope',
    idealFor: 'UK service companies and local trades outgrowing slow template sites or DIY builders.',
    metaTitle: 'WordPress Development Brighton | Jahed Arven',
    metaDescription:
      'Custom WordPress development for Brighton & Hove and UK businesses. Fast, maintainable builds engineered for SEO and enquiries. Request a free audit.',
    image: SITE_IMAGES.projectBusiness,
    imageAlt: 'Custom WordPress website displayed on a modern laptop in a bright UK studio',
    faqs: [
      {
        question: 'Can I edit text and images myself after launch?',
        answer:
          'Yes. Every WordPress site I build uses clearly structured content blocks and fields so you can update copy, photos, and service details safely without breaking the layout.',
      },
      {
        question: 'Do you rely on heavy pre-made themes?',
        answer:
          'No. Bloated multipurpose themes load unnecessary scripts and stylesheets that hurt mobile performance. I build lean WordPress setups using only the code and plugins your site actually needs.',
      },
      {
        question: 'Will I own my WordPress website and hosting outright?',
        answer:
          'Always. Your domain name, hosting account, analytics, and WordPress administrator login stay registered directly under your business name.',
      },
      {
        question: 'How long does a custom WordPress build typically take?',
        answer:
          'Most small-business and trade WordPress builds take three to six weeks from agreed sitemap and copy through staging review and launch.',
      },
    ],
  },
  {
    slug: 'web-design',
    href: '/services/web-design',
    title: 'Web Design',
    shortTitle: 'Web Design Brighton',
    summary:
      'Clear, conversion-focused web design structured around how UK buyers evaluate local businesses on their phones.',
    outcome: 'Less friction between a visitor landing on your page and requesting a quote.',
    painPoints: [
      {
        title: 'Dated visual first impressions',
        detail: 'An outdated or cluttered layout makes credible local companies look less trustworthy than competitors.',
      },
      {
        title: 'Confusing mobile navigation',
        detail: 'Tiny buttons, buried phone numbers, and crowded menus push smartphone visitors back to Google.',
      },
      {
        title: 'Design without conversion structure',
        detail: 'Stock-photo carousels look decorative but fail to answer what you do, where you cover, and how to book.',
      },
    ],
    deliverables: [
      'Wireframes and page hierarchy mapped directly to customer questions',
      'Custom visual system with WCAG AA contrast and crisp Manrope/Inter typography',
      'Dedicated service, trade, and location page templates',
      'Trust signals, FAQs, and clear enquiry pathways positioned above the fold',
      'Cross-device testing across mobile, tablet, and desktop viewports',
    ],
    enquiryImpact: [
      {
        title: 'Immediate clarity above the fold',
        detail: 'Visitors understand your service, coverage area, and next step within three seconds of landing.',
      },
      {
        title: 'Stronger buyer confidence',
        detail: 'Structured credentials, transparent FAQs, and uncluttered layouts reduce hesitation before calling.',
      },
      {
        title: 'Friction-free quote forms',
        detail: 'Short, thumb-friendly forms capture essential job details without driving mobile drop-offs.',
      },
    ],
    steps: [
      { title: 'Buyer Research', description: 'Identify the main objections and decision triggers for your ideal customers.' },
      { title: 'Wireframe & Hierarchy', description: 'Plan page flow, headings, calls to action, and proof placement cleanly.' },
      { title: 'Visual Design System', description: 'Apply consistent colours, spacing, hover feedback, and accessible typography.' },
      { title: 'Responsive Review', description: 'Validate layout balance and tap targets across real phone and desktop sizes.' },
    ],
    relatedProjectSlug: 'brighton-plumbing-heating-blueprint',
    idealFor: 'Businesses whose current site looks dated, feels confusing on mobile, or fails to convert traffic.',
    metaTitle: 'Web Design Brighton | Conversion-Led Sites | Jahed Arven',
    metaDescription:
      'Practical web design in Brighton & Hove built for mobile usability, clear messaging, and more customer enquiries across the UK. Get a free SEO audit.',
    image: SITE_IMAGES.heroWorkspace,
    imageAlt: 'Modern web design workspace overlooking Brighton & Hove coastline',
    faqs: [
      {
        question: 'Will my new design match our existing brand?',
        answer:
          'Yes. If you already have brand colours, fonts, and a logo, I build a sharper digital layout around them. If you need a clean refresh, I propose a straightforward visual direction before coding.',
      },
      {
        question: 'Do you design for mobile screens first?',
        answer:
          'Always. Most local service searches happen on phones, so navigation, tap targets, phone numbers, and quote forms are designed for mobile usability before scaling up to desktop.',
      },
      {
        question: 'Can you help structure the copy for each page?',
        answer:
          'Yes. Every layout is written around clear UK English messaging focused on customer outcomes rather than vague filler text.',
      },
      {
        question: 'Will the design be built into WordPress?',
        answer:
          'Yes. Designs are implemented straight into lean, fast WordPress templates ready for your team to manage.',
      },
    ],
  },
  {
    slug: 'seo-services',
    href: '/services/seo-services',
    title: 'SEO Services',
    shortTitle: 'SEO Services',
    summary:
      'Structured search engine optimisation focused on commercial service terms, strong internal linking, and measurable enquiry growth.',
    outcome: 'Steady organic visibility for the exact services and towns you want more work from.',
    painPoints: [
      {
        title: 'Paying for clicks with zero organic visibility',
        detail: 'Relying solely on ads or paid directories becomes expensive when your own site fails to rank.',
      },
      {
        title: 'Vague monthly SEO reports',
        detail: 'Generic keyword trackers never explain which technical issues were fixed or how pages drive enquiries.',
      },
      {
        title: 'Thin, uncompetitive service pages',
        detail: 'Short catch-all pages rarely outrank focused competitors answering real buyer intent.',
      },
    ],
    deliverables: [
      'Commercial keyword research mapped directly to service and location pages',
      'Technical, on-page, and content gap audit with prioritised action plan',
      'Title tags, meta descriptions, heading structure, and internal linking fixes',
      'Google Search Console setup and plain-English monthly progress notes',
      'Ongoing page optimisation without long lock-in contracts',
    ],
    enquiryImpact: [
      {
        title: 'Higher-intent organic visitors',
        detail: 'Target searches from people actively looking to book your service—not empty blog traffic.',
      },
      {
        title: 'Stronger internal link equity',
        detail: 'Connect supporting guides, trade hubs, and core service pages so priority URLs rank together.',
      },
      {
        title: 'Clearer snippet click-through rates',
        detail: 'Well-written titles and meta descriptions encourage searchers to choose your listing over rivals.',
      },
    ],
    steps: [
      { title: 'Baseline Audit', description: 'Benchmark indexing health, current search queries, and top local competitors.' },
      { title: 'Keyword Mapping', description: 'Assign primary and secondary intent terms cleanly to one URL per topic.' },
      { title: 'On-Page & Technical Fixes', description: 'Update copy, metadata, internal links, schema, and crawl errors directly.' },
      { title: 'Measure & Refine', description: 'Track Search Console impressions, clicks, and enquiries to prioritise next steps.' },
    ],
    relatedProjectSlug: 'wordpress-technical-seo-audit-framework',
    idealFor: 'Growing UK businesses tired of vague SEO reports that never connect to phone calls or bookings.',
    metaTitle: 'SEO Consultant Brighton & Services | Jahed Arven',
    metaDescription:
      'Transparent SEO services in Brighton & Hove focused on technical health, local visibility, and commercial keywords that bring enquiries. Book a free audit.',
    image: SITE_IMAGES.projectTechnicalSeo,
    imageAlt: 'Technical SEO desk showing search growth graphs and website wireframes',
    faqs: [
      {
        question: 'How long does SEO take to show movement?',
        answer:
          'Technical fixes and indexing clean-ups can help within weeks, while competitive local service rankings typically build over three to six months depending on your starting authority and local competition.',
      },
      {
        question: 'Do you guarantee number-one rankings on Google?',
        answer:
          'No honest SEO consultant guarantees a specific ranking position because Google controls the algorithm. I guarantee rigorous execution, transparent reporting, and best-practice work focused on enquiries.',
      },
      {
        question: 'Do you require a 12-month contract?',
        answer:
          'No. You can start with a one-off audit and fix sprint or continue flexibly month to month without being locked in.',
      },
      {
        question: 'Can you optimise my existing website without a rebuild?',
        answer:
          'Yes, whenever the current site architecture is solid enough to support fast loading and clean edits.',
      },
    ],
  },
  {
    slug: 'technical-seo',
    href: '/services/technical-seo',
    title: 'Technical SEO',
    shortTitle: 'Technical SEO',
    summary:
      'Find and fix the crawl errors, duplicate URLs, broken redirects, and indexing bottlenecks holding your pages back in Google.',
    outcome: 'A clean technical foundation so every valuable page is crawled, understood, and indexed properly.',
    painPoints: [
      {
        title: 'Valuable pages stuck unindexed',
        detail: 'Accidental noindex directives, canonical mistakes, or broken links can keep money pages invisible.',
      },
      {
        title: 'Duplicate WordPress archives',
        detail: 'Thin tag, author, date, and attachment pages waste crawl budget and dilute search focus.',
      },
      {
        title: 'Unresolved Core Web Vitals warnings',
        detail: 'Search Console speed flags persist when nobody owns both code and SEO together.',
      },
    ],
    deliverables: [
      'Full site crawl covering status codes, redirect chains, and orphan pages',
      'Canonical tags, robots.txt, and XML sitemap configuration',
      'Core Web Vitals diagnostic covering LCP, INP, and CLS issues',
      'Valid JSON-LD structured data (ProfessionalService, Service, Breadcrumb, FAQ)',
      'Internal linking repair and CSS/JS rendering checks',
    ],
    enquiryImpact: [
      {
        title: 'More efficient crawling',
        detail: 'Search bots spend time evaluating commercial service pages rather than broken URLs or redirect loops.',
      },
      {
        title: 'Rich-result readiness',
        detail: 'Accurate Schema.org markup reinforces your services, breadcrumbs, and genuine service areas.',
      },
      {
        title: 'Protected migration equity',
        detail: 'Clean 301 rules stop hard-earned traffic disappearing after domain or URL changes.',
      },
    ],
    steps: [
      { title: 'Full Site Crawl', description: 'Capture every URL, status code, canonical tag, heading, and redirect path.' },
      { title: 'Search Console Review', description: 'Cross-reference crawl data against real Google indexing and speed reports.' },
      { title: 'Hands-On Implementation', description: 'Apply theme, sitemap, schema, and redirect fixes directly on WordPress.' },
      { title: 'Re-Crawl Verification', description: 'Confirm zero regressions and request re-indexing for priority pages.' },
    ],
    relatedProjectSlug: 'wordpress-technical-seo-audit-framework',
    idealFor: 'Websites with traffic drops, unindexed service pages, migration issues, or slow WordPress setups.',
    metaTitle: 'Technical SEO Brighton | Crawl & Index Fixes | Jahed Arven',
    metaDescription:
      'Fix crawl errors, slow rendering, canonical conflicts, and schema gaps with technical SEO built for WordPress and UK businesses. Claim a free SEO audit.',
    image: SITE_IMAGES.projectTechnicalSeo,
    imageAlt: 'Overhead view of technical SEO crawl diagnostics and schema notes',
    faqs: [
      {
        question: 'Do you implement the technical fixes yourself?',
        answer:
          'Yes. Because I am both a WordPress developer and a technical SEO consultant, I can diagnose issues and apply the fixes directly in your theme, plugins, or server settings—rather than handing over a spreadsheet you cannot implement.',
      },
      {
        question: 'Will technical changes break my live website?',
        answer:
          'All code-level and configuration changes are backed up first and tested on a staging copy or verified immediately after deployment to protect live traffic and forms.',
      },
      {
        question: 'What tools do you use during a technical audit?',
        answer:
          'Full URL crawl diagnostics, Google Search Console inspection reports, Lighthouse/PageSpeed testing, and manual mobile browser verification.',
      },
      {
        question: 'Is technical SEO a one-off project or ongoing?',
        answer:
          'Many businesses begin with a one-off technical audit and fix sprint, then add periodic checks whenever new pages, plugins, or redesigns ship.',
      },
    ],
  },
  {
    slug: 'local-seo',
    href: '/services/local-seo',
    title: 'Local SEO',
    shortTitle: 'Local SEO',
    summary:
      'Improve visibility for town- and county-specific searches across Brighton & Hove, Sussex, and genuine UK service areas.',
    outcome: 'Show up when nearby homeowners and businesses actively search for your trade or service.',
    painPoints: [
      {
        title: 'Invisible outside your exact street',
        detail: 'Without clean service-area pages, nearby towns you genuinely cover never see your website.',
      },
      {
        title: 'Inconsistent business details online',
        detail: 'Mismatched phone numbers or old addresses across directories weaken customer confidence.',
      },
      {
        title: 'Risky Google Business Profile shortcuts',
        detail: 'Virtual offices and keyword-stuffed listings risk suspension and lost customer reviews.',
      },
    ],
    deliverables: [
      'Location and service-area page architecture without doorway spam',
      'Consistent NAP (Name, Address, Phone) audit across core UK directories',
      'Google Business Profile (GBP) optimisation—strictly for eligible businesses with genuine, verifiable locations or service areas',
      'Localised AreaServed schema markup tying services to confirmed coverage',
      'Practical review-collection workflow following Google policies',
    ],
    enquiryImpact: [
      {
        title: 'Higher-relevance local calls',
        detail: 'Attract enquiries specifically from postcodes and towns where you actually want to travel.',
      },
      {
        title: 'Stronger regional credibility',
        detail: 'Honest coverage descriptions and genuine project details help local homeowners choose you quickly.',
      },
      {
        title: 'Policy-safe long-term growth',
        detail: 'Compliant GBP setup protects your reputation and reviews from sudden suspensions.',
      },
    ],
    steps: [
      { title: 'Coverage & Eligibility Check', description: 'Verify genuine locations, service areas, and GBP eligibility guidelines.' },
      { title: 'Regional Page Plan', description: 'Create helpful, unique location pages linked from core service hubs.' },
      { title: 'NAP & Schema Alignment', description: 'Standardise contact details and deploy accurate AreaServed JSON-LD markup.' },
      { title: 'Local Visibility Tracking', description: 'Monitor town-level search queries and enquiry trends inside Search Console.' },
    ],
    relatedProjectSlug: 'brighton-sussex-local-seo-architecture',
    idealFor: 'Service-area trades, clinics, and local SMEs serving Brighton, Hove, East Sussex, and West Sussex.',
    metaTitle: 'Local SEO Brighton & Sussex | Jahed Arven',
    metaDescription:
      'Local SEO for Brighton & Hove and Sussex businesses. Reach genuine nearby customers with service-area pages and compliant GBP guidance. Get a free audit.',
    image: SITE_IMAGES.heroWorkspace,
    imageAlt: 'Brighton & Hove coastal studio representing local Sussex SEO services',
    faqs: [
      {
        question: 'Do you optimise Google Business Profiles for every business?',
        answer:
          'I only offer Google Business Profile (GBP) optimisation when a business meets Google’s eligibility guidelines and has genuine, verifiable location or service-area requirements. I never create fake addresses or virtual office listings.',
      },
      {
        question: 'How many location pages should my website have?',
        answer:
          'Only build pages for towns you genuinely serve and can support with unique, helpful details. Ten thin copy-pasted town pages hurt trust and search quality compared with a few well-written regional pages.',
      },
      {
        question: 'Can service-area businesses working from home use Local SEO?',
        answer:
          'Yes. You can hide your residential street address in GBP while specifying your genuine UK service area cleanly on both your profile and website.',
      },
      {
        question: 'Which Sussex towns do you typically focus on?',
        answer:
          'Brighton & Hove, Shoreham-by-Sea, Worthing, Lewes, Peacehaven, Newhaven, Seaford, Burgess Hill, Haywards Heath, and Eastbourne.',
      },
    ],
  },
  {
    slug: 'wordpress-speed-optimisation',
    href: '/services/wordpress-speed-optimisation',
    title: 'WordPress Speed Optimisation',
    shortTitle: 'Speed Optimisation',
    summary:
      'Strip out render-blocking bloat, compress heavy images, tune caching, and improve Core Web Vitals on mobile and desktop.',
    outcome: 'Faster page loads that keep impatient mobile searchers on your site long enough to get in touch.',
    painPoints: [
      {
        title: 'Slow mobile hero loads',
        detail: 'Uncompressed 4MB images and heavy sliders keep your headline invisible on 4G connections.',
      },
      {
        title: 'Buttons shifting as the page loads',
        detail: 'Missing image dimensions and late-loading fonts cause frustrating layout jumps (poor CLS).',
      },
      {
        title: 'Stacked caching and optimisation plugins',
        detail: 'Conflicting speed plugins often slow websites down or break interactive quote forms.',
      },
    ],
    deliverables: [
      'Before-and-after Lighthouse and real-world Core Web Vitals baseline',
      'Plugin audit to replace or remove overlapping, slow add-ons',
      'Image conversion to WebP/AVIF with explicit width and height attributes',
      'CSS/JS minification, deferral, and local font-loading optimisation',
      'Server-side caching, compression, and database hygiene review',
    ],
    enquiryImpact: [
      {
        title: 'Lower mobile bounce rates',
        detail: 'Visitors see your phone number and core offer immediately instead of tapping back to Google.',
      },
      {
        title: 'Improved Core Web Vitals compliance',
        detail: 'Cleaner LCP, INP, and CLS metrics support a smoother user experience and technical SEO health.',
      },
      {
        title: 'Less server strain during busy periods',
        detail: 'Proper page caching keeps response times stable even during traffic spikes.',
      },
    ],
    steps: [
      { title: 'Performance Baseline', description: 'Record mobile/desktop metrics and pinpoint exact render-blocking bottlenecks.' },
      { title: 'Asset & Media Cleanup', description: 'Resize imagery, add modern formats, preload hero assets, and lock dimensions.' },
      { title: 'Code & Caching Tuning', description: 'Streamline scripts, trim unused CSS, configure caching, and clean databases.' },
      { title: 'Live Verification', description: 'Re-test forms, menus, and real mobile devices to confirm fast, bug-free loading.' },
    ],
    relatedProjectSlug: 'wordpress-speed-maintenance-system',
    idealFor: 'WordPress sites suffering from sluggish mobile loading, layout shift, or failing Core Web Vitals checks.',
    metaTitle: 'WordPress Speed Optimisation Brighton | Jahed Arven',
    metaDescription:
      'Fix slow WordPress loading times and Core Web Vitals issues with practical code, image, and caching optimisation. Request your free website audit today.',
    image: SITE_IMAGES.projectTechnicalSeo,
    imageAlt: 'PageSpeed Insights and Core Web Vitals performance review tablet',
    faqs: [
      {
        question: 'Will you chase a 100/100 score at the expense of my site working?',
        answer:
          'No. Real user speed, responsive forms, and visual stability matter far more than gaming a synthetic score. I prioritise genuine Core Web Vitals improvements—Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift.',
      },
      {
        question: 'Does a faster WordPress site require changing hosts?',
        answer:
          'Not always. Code bloat, unoptimised images, and missing caching often cause most slowdowns. If your hosting server itself is clearly limiting response time, I will explain why before recommending a switch.',
      },
      {
        question: 'Will my forms and menus still work properly?',
        answer:
          'Yes. Every interactive element is checked after script deferral and caching changes so nothing breaks silently.',
      },
      {
        question: 'How fast do you deliver a speed overhaul?',
        answer:
          'Most targeted WordPress speed optimisation projects are completed within five to ten working days.',
      },
    ],
  },
  {
    slug: 'website-redesign',
    href: '/services/website-redesign',
    title: 'Website Redesign',
    shortTitle: 'Website Redesign',
    summary:
      'Replace an outdated or hard-to-use website with a fast, modern WordPress build while safeguarding your existing SEO equity.',
    outcome: 'A stronger first impression and clearer enquiry flow without losing hard-earned Google rankings.',
    painPoints: [
      {
        title: 'Fear of losing existing rankings',
        detail: 'Many businesses delay upgrading because a previous redesign broke URLs and dropped organic traffic.',
      },
      {
        title: 'Outdated design harming credibility',
        detail: 'Old layouts and broken mobile views quietly cost you enquiries against sharper local competitors.',
      },
      {
        title: 'Cluttered legacy pages',
        detail: 'Years of ad-hoc edits leave duplicate pages, confusing navigation, and slow performance.',
      },
    ],
    deliverables: [
      'Pre-redesign URL inventory and search traffic benchmark',
      'Full 301 redirect map protecting every indexed URL',
      'Refreshed mobile-first layouts and streamlined conversion copy',
      'Preserved or improved metadata, internal links, and schema markup',
      'Post-launch crawl verification and Search Console monitoring',
    ],
    enquiryImpact: [
      {
        title: 'Protected organic traffic',
        detail: 'One-to-one redirect mapping keeps Google connected to your highest-value legacy pages.',
      },
      {
        title: 'Higher conversion rate on existing visits',
        detail: 'Sharper hierarchy, readable typography, and clear CTAs turn current traffic into more enquiries.',
      },
      {
        title: 'Clean editing foundation',
        detail: 'Leave tangled legacy builders behind for structured, fast WordPress templates.',
      },
    ],
    steps: [
      { title: 'Audit & URL Inventory', description: 'Export every live URL, ranking page, and backlink target before touching design.' },
      { title: 'Redirect & Sitemap Plan', description: 'Map old pages to upgraded URLs with clean 301 rules to protect search equity.' },
      { title: 'Redesign on Staging', description: 'Build the refreshed WordPress site privately for full mobile and content review.' },
      { title: 'Controlled Launch', description: 'Switch live cleanly, test redirects and forms, and watch Search Console closely.' },
    ],
    relatedProjectSlug: 'service-business-wordpress-redesign-scope',
    idealFor: 'Established businesses whose current website feels embarrassing to share or struggles on phones.',
    metaTitle: 'WordPress Website Redesign Brighton | Jahed Arven',
    metaDescription:
      'Upgrade an outdated WordPress website without losing Google rankings. Safe 301 redirects, faster performance, and clear enquiry paths. Get a free audit.',
    image: SITE_IMAGES.projectBusiness,
    imageAlt: 'Sleek redesigned business website displayed on a silver MacBook Pro',
    faqs: [
      {
        question: 'Will redesigning my website cause my Google traffic to drop?',
        answer:
          'Unplanned redesigns often lose traffic when URLs change without redirects or useful content gets deleted. I map every existing URL, keep high-performing pages intact, and test 301 redirects before launch to minimise risk.',
      },
      {
        question: 'Can you migrate my site from Wix, Squarespace, or an older builder?',
        answer:
          'Yes. I regularly plan structured migrations to clean WordPress builds, transferring core pages, blog posts, images, and redirects carefully.',
      },
      {
        question: 'Will my existing site stay online while the new one is built?',
        answer:
          'Yes. The entire redesign is developed on a private staging link until you approve every page.',
      },
      {
        question: 'Do you improve the copy during a redesign?',
        answer:
          'Yes. We tighten weak headings, clarify services, and rewrite dated paragraphs into crisp UK English.',
      },
    ],
  },
  {
    slug: 'website-maintenance',
    href: '/services/website-maintenance',
    title: 'Website Maintenance',
    shortTitle: 'Website Maintenance',
    summary:
      'Keep your WordPress website secure, backed up, updated, and running smoothly without worrying about broken plugins.',
    outcome: 'Reliable uptime and quick technical support so your enquiry forms never fail silently.',
    painPoints: [
      {
        title: 'Silent contact-form failures',
        detail: 'An outdated plugin or SMTP hiccup can stop quote requests arriving in your inbox for weeks.',
      },
      {
        title: 'Outdated software vulnerabilities',
        detail: 'Neglected WordPress cores and abandoned plugins attract spam injections and downtime.',
      },
      {
        title: 'No reliable off-site backup',
        detail: 'Relying solely on a basic host snapshot leaves your business exposed if an update goes wrong.',
      },
    ],
    deliverables: [
      'Scheduled WordPress core, theme, and plugin updates tested safely',
      'Automated off-site backups with verified restoration process',
      'Uptime monitoring and routine contact-form delivery checks',
      'Security hardening against common brute-force and spam issues',
      'Small content tweaks and technical troubleshooting as needed',
    ],
    enquiryImpact: [
      {
        title: 'Zero lost quote requests',
        detail: 'Proactive form testing catches mail-delivery issues before enquiries slip through the cracks.',
      },
      {
        title: 'Consistent site speed over time',
        detail: 'Database clean-ups and image checks stop gradual bloat eroding your Core Web Vitals.',
      },
      {
        title: 'Peace of mind for busy owners',
        detail: 'One dependable point of contact handles technical fixes promptly without ticket queues.',
      },
    ],
    steps: [
      { title: 'Initial Health Check', description: 'Review plugins, backups, PHP version, security exposure, and form routing.' },
      { title: 'Backup & Hardening', description: 'Configure automated off-site backups and lock down common attack vectors.' },
      { title: 'Routine Update Cycle', description: 'Apply tested core and plugin updates cleanly with visual spot checks.' },
      { title: 'Ongoing Support', description: 'Handle minor text/image tweaks and keep uptime and enquiry forms verified.' },
    ],
    relatedProjectSlug: 'wordpress-speed-maintenance-system',
    idealFor: 'Business owners who want dependable upkeep without hiring a full-time web manager.',
    metaTitle: 'WordPress Maintenance Brighton | Jahed Arven',
    metaDescription:
      'Dependable WordPress maintenance, updates, off-site backups, and security checks for Brighton & Hove and UK businesses. Contact Jahed Arven today.',
    image: SITE_IMAGES.projectHeating,
    imageAlt: 'Clean studio monitor showing well-maintained UK service business website',
    faqs: [
      {
        question: 'Do you test updates before putting them live?',
        answer:
          'Yes. Major WordPress, PHP, and plugin updates are checked carefully so layout glitches or broken quote forms are caught before affecting your visitors.',
      },
      {
        question: 'Can you maintain a WordPress site you did not build?',
        answer:
          'In most cases, yes. I begin with a short technical health check to identify outdated plugins, security risks, or backup gaps before taking over ongoing care.',
      },
      {
        question: 'Am I tied into a long maintenance contract?',
        answer:
          'No. Ongoing care stays flexible so you can pause or cancel whenever you wish.',
      },
      {
        question: 'Are small text or photo edits included?',
        answer:
          'Yes. Routine minor content updates can be handled quickly as part of your care plan.',
      },
    ],
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    slug: 'plumber-seo',
    href: '/industry/plumbing-heating/plumber-seo',
    title: 'SEO for Plumbers',
    summary:
      'Target high-intent plumbing searches—emergency leaks, bathroom installations, pipe repairs, and local call-outs—across the postcodes you genuinely cover.',
    outcome: 'More direct phone calls from local homeowners looking for a reliable plumber today.',
    painPoints: [
      {
        title: 'Paying high fees to lead directories',
        detail: 'Shared-lead platforms send the same enquiry to multiple plumbers and squeeze margins.',
      },
      {
        title: 'One generic services page',
        detail: 'Listing leaks, bathrooms, cylinders, and emergencies on a single short page confuses Google.',
      },
      {
        title: 'Weak mobile visibility in nearby towns',
        detail: 'Homeowners searching “plumber near me” in towns you cover land on better-structured rivals.',
      },
    ],
    deliverables: [
      'Dedicated service pages for repairs, installations, and emergency call-outs',
      'Clean town and service-area structure without thin doorway pages',
      'Mobile click-to-call prominence and fast load speed on 4G/5G',
      'Eligible Google Business Profile guidance for verified plumbing firms',
      'Localised JSON-LD schema linking services to genuine coverage areas',
    ],
    enquiryImpact: [
      {
        title: 'Direct calls instead of shared leads',
        detail: 'Homeowners find your own website and ring your team exclusively.',
      },
      {
        title: 'Better job quality',
        detail: 'Service-specific pages attract the exact plumbing work you prefer taking on.',
      },
      {
        title: 'Steady organic pipeline',
        detail: 'Consistent local optimisation reduces total dependence on paid ads over time.',
      },
    ],
    steps: [
      { title: 'Trade & Town Research', description: 'Identify high-intent plumbing searches across your genuine coverage area.' },
      { title: 'Service Page Build', description: 'Publish clear, helpful pages for each core plumbing job you offer.' },
      { title: 'Local & Technical SEO', description: 'Fix crawl issues, add schema, and align directory NAP details.' },
      { title: 'Call-Ready Polish', description: 'Sharpen mobile buttons, forms, and trust notes so traffic turns into calls.' },
    ],
    relatedProjectSlug: 'brighton-plumbing-heating-blueprint',
    metaTitle: 'SEO for Plumbers UK | Local Search | Jahed Arven',
    metaDescription:
      'Practical SEO for plumbers in Brighton, Sussex, and across the UK. Turn local search visibility into steady plumbing calls and quotes. Free SEO audit.',
    image: SITE_IMAGES.projectPlumbing,
    imageAlt: 'Responsive UK plumbing company website on laptop and mobile phone',
    faqs: [
      {
        question: 'Why do separate plumbing service pages matter?',
        answer:
          'A homeowner searching for burst pipe repair or unvented cylinder servicing is ready to book a specific job. Dedicated pages match that exact intent far better than listing everything on one short homepage.',
      },
      {
        question: 'Do you set up Google Business Profiles for plumbers?',
        answer:
          'Only where the plumbing business meets Google’s eligibility guidelines and has genuine, verifiable location or service-area requirements.',
      },
      {
        question: 'Can you help plumbers outside Brighton & Hove?',
        answer:
          'Yes. I work remotely with plumbing and heating firms across Sussex and throughout the United Kingdom.',
      },
    ],
  },
  {
    slug: 'plumber-website-design',
    href: '/industry/plumbing-heating/plumber-website-design',
    title: 'Plumber Website Design',
    summary:
      'Mobile-first WordPress websites for plumbers built so customers can see your services, coverage area, credentials, and phone number in seconds.',
    outcome: 'Turn visitors comparing quotes on their phone into inbound calls before they tap back to Google.',
    painPoints: [
      {
        title: 'Buried phone numbers on mobile',
        detail: 'Urgent customers will not hunt through menus just to find how to reach you.',
      },
      {
        title: 'Slow DIY templates',
        detail: 'Oversized stock photos make your site stall on mobile data during emergencies.',
      },
      {
        title: 'Missing local trust details',
        detail: 'Unclear coverage areas and zero guarantee information make homeowners hesitate.',
      },
    ],
    deliverables: [
      'Accessible mobile click-to-call button and concise quote form',
      'Clear presentation of accreditations, insurance, guarantees, and genuine work photos',
      'Fast WordPress build engineered for low bounce rates on mobile data',
      'Structured service pages ready to rank organically from day one',
    ],
    enquiryImpact: [
      {
        title: 'Immediate action on phones',
        detail: 'Keep your phone number and quote link easy to tap without intrusive pop-ups.',
      },
      {
        title: 'Higher homeowner confidence',
        detail: 'Clean layout, honest policies, and real qualifications separate you from rogue traders.',
      },
      {
        title: 'Built to grow with your business',
        detail: 'Add new towns, services, or verified customer photos effortlessly in WordPress.',
      },
    ],
    steps: [
      { title: 'Trade Structure Plan', description: 'Agree your priority jobs, coverage towns, and quote process.' },
      { title: 'Mobile-First Design', description: 'Design crisp layouts tailored for homeowners browsing on smartphones.' },
      { title: 'WordPress Build & Speed', description: 'Code lean templates with fast images and structured SEO foundations.' },
      { title: 'Form & Call Testing', description: 'Test phone links, email delivery, and Search Console launch checks.' },
    ],
    relatedProjectSlug: 'brighton-plumbing-heating-blueprint',
    metaTitle: 'Plumber Website Design UK | Jahed Arven',
    metaDescription:
      'Mobile-first WordPress website design for plumbers across Brighton, Sussex, and the UK. Fast layouts built for phone calls and quote requests.',
    image: SITE_IMAGES.projectPlumbing,
    imageAlt: 'Modern plumber website mockup showing mobile click-to-call layout',
    faqs: [
      {
        question: 'Should my plumbing website show pricing?',
        answer:
          'Even if every job varies, clearly stating how you quote—such as call-out policies, fixed-price boiler services, or free written estimates—builds trust and filters out tyre-kickers.',
      },
      {
        question: 'Can you use our own van and job photos?',
        answer:
          'Yes—genuine photos of your team, vans, and tidy workmanship almost always outperform generic stock images.',
      },
      {
        question: 'Will my site be easy to update later?',
        answer:
          'Yes. WordPress blocks let you edit service text, hours, or seasonal notices in minutes.',
      },
    ],
  },
  {
    slug: 'heating-engineer-seo',
    href: '/industry/plumbing-heating/heating-engineer-seo',
    title: 'SEO for Heating Engineers',
    summary:
      'Build steady year-round visibility for boiler servicing, central heating upgrades, power flushing, heat pumps, and landlord safety certificates.',
    outcome: 'More high-value installation and servicing enquiries without relying solely on paid directories.',
    painPoints: [
      {
        title: 'Feast-or-famine winter reliance',
        detail: 'Without ranking for planned upgrades and servicing, diaries go quiet across spring and summer.',
      },
      {
        title: 'Missing high-value installation searches',
        detail: 'Homeowners researching boiler replacements often skip websites that only mention repairs.',
      },
      {
        title: 'Thin technical structure',
        detail: 'Competitors outrank good local engineers simply because their pages are better organised.',
      },
    ],
    deliverables: [
      'Keyword targeting across seasonal boiler repair, servicing, and installation queries',
      'Helpful FAQ and buyer-guide content answering homeowner questions',
      'Technical SEO, structured data, and internal linking across heating services',
      'Local search visibility aligned strictly with genuine coverage areas',
    ],
    enquiryImpact: [
      {
        title: 'Balanced year-round bookings',
        detail: 'Attract planned boiler servicing, radiator upgrades, and landlord CP12 inspections all year.',
      },
      {
        title: 'Higher-value installation leads',
        detail: 'Educated buyers comparing replacement boilers arrive ready for a written survey quote.',
      },
      {
        title: 'Sustainable search equity',
        detail: 'Useful service guides keep bringing local enquiries month after month.',
      },
    ],
    steps: [
      { title: 'Heating Keyword Audit', description: 'Map seasonal breakdown, servicing, and replacement demand in your area.' },
      { title: 'Dedicated Service Pages', description: 'Structure clear pages for boilers, servicing, CP12 checks, and power flushing.' },
      { title: 'On-Page & Schema Work', description: 'Add clear FAQs, internal links, and valid Service/FAQPage markup.' },
      { title: 'Ongoing Optimisation', description: 'Track Search Console queries and refine pages based on real demand.' },
    ],
    relatedProjectSlug: 'boiler-heating-engineer-platform',
    metaTitle: 'SEO for Heating Engineers UK | Jahed Arven',
    metaDescription:
      'SEO for heating engineers targeting boiler installations, servicing, and heating repairs across Brighton, Sussex, and the UK. Request a free SEO audit.',
    image: SITE_IMAGES.projectHeating,
    imageAlt: 'Heating and boiler services website displayed on a studio desktop monitor',
    faqs: [
      {
        question: 'Can SEO help heating engineers outside winter breakdown season?',
        answer:
          'Yes. Ranking for planned boiler replacements, annual servicing, radiator upgrades, and landlord CP12 inspections brings steady work across spring and summer too.',
      },
      {
        question: 'How do you handle manufacturer accreditations?',
        answer:
          'We highlight only genuine accreditations your business holds—such as specific boiler brands or Gas Safe registration—so homeowners can verify credentials cleanly.',
      },
    ],
  },
  {
    slug: 'gas-engineer-website-design',
    href: '/industry/plumbing-heating/gas-engineer-website-design',
    title: 'Gas Engineer Website Design',
    summary:
      'Trust-led websites for Gas Safe registered engineers highlighting safety credentials, servicing options, and fast contact routes.',
    outcome: 'Give homeowners and landlords immediate confidence to book your gas services.',
    painPoints: [
      {
        title: 'Safety credentials hidden in the footer',
        detail: 'Homeowners check Gas Safe credibility immediately before trusting anyone inside their home.',
      },
      {
        title: 'No dedicated landlord CP12 pathway',
        detail: 'Letting agents and landlords often need quick certificate booking rather than a general form.',
      },
      {
        title: 'Sluggish, hard-to-read layouts',
        detail: 'Dense text blocks and slow loading weaken trust when boilers stop working.',
      },
    ],
    deliverables: [
      'Clear Gas Safe registration placement and safety credential sections',
      'Dedicated pages for landlord certificates (CP12), boiler checks, and repairs',
      'Straightforward enquiry forms asking only for essential job details',
      'Accessible, fast-loading WordPress architecture built to last',
    ],
    enquiryImpact: [
      {
        title: 'Instant safety reassurance',
        detail: 'Upfront verification details put cautious homeowners and landlords at ease immediately.',
      },
      {
        title: 'Repeat landlord & agent enquiries',
        detail: 'Clear CP12 servicing pages help build reliable recurring safety-check relationships.',
      },
      {
        title: 'Mobile booking simplicity',
        detail: 'Short forms and visible call links turn urgent checks into booked visits.',
      },
    ],
    steps: [
      { title: 'Credential & Service Audit', description: 'Organise your genuine Gas Safe number, coverage area, and core jobs.' },
      { title: 'Trust-Led Wireframes', description: 'Place safety proof, pricing transparency, and booking buttons prominently.' },
      { title: 'Lean WordPress Build', description: 'Deliver fast, accessible templates tuned for Core Web Vitals.' },
      { title: 'Verification & Launch', description: 'Double-check enquiry forms, schema markup, and Search Console indexing.' },
    ],
    relatedProjectSlug: 'boiler-heating-engineer-platform',
    metaTitle: 'Gas Engineer Website Design UK | Jahed Arven',
    metaDescription:
      'Trust-focused WordPress websites for Gas Safe heating and gas engineers across Brighton, Sussex, and the UK. Request a free website and SEO audit.',
    image: SITE_IMAGES.projectHeating,
    imageAlt: 'Gas Safe heating engineer website interface showcasing boiler services',
    faqs: [
      {
        question: 'What credentials should appear on a gas engineer website?',
        answer:
          'Always display your genuine Gas Safe registration number clearly so customers can verify it independently, alongside your real coverage area, manufacturer accreditations, and verified insurance details.',
      },
      {
        question: 'Can you include a separate landlord CP12 enquiry option?',
        answer:
          'Yes—simple dropdown or page-level routing makes it easy for landlords to specify property checks clearly.',
      },
    ],
  },
];

export const LOCATIONS_DATA: Record<'hub' | 'brighton' | 'sussex', LocationDetailData> = {
  hub: {
    slug: 'hub',
    href: '/locations',
    crumb: 'Locations',
    h1: 'Areas Served: Brighton & Hove, Sussex & UK Remote',
    lead: 'Independent WordPress development, speed optimisation, and technical SEO supporting Brighton & Hove, East & West Sussex, and UK businesses remotely.',
    landscapeHeading: 'Local Search Built Around Real Service Areas',
    landscapeParagraphs: [
      'Homeowners and business buyers compare multiple local websites on their phone before placing a call. Clear coverage details, fast mobile loading, and helpful service pages make the difference between earning the enquiry or losing it to the next search result.',
      'Whether you operate from Brighton & Hove, across Sussex, or anywhere in the United Kingdom, every build follows clean technical SEO standards and transparent remote collaboration.',
    ],
    townsHeading: 'Core UK Regions Covered',
    towns: [
      'Brighton & Hove',
      'Worthing',
      'Shoreham-by-Sea',
      'Lewes',
      'Eastbourne',
      'Burgess Hill',
      'Haywards Heath',
      'Peacehaven',
      'Seaford',
      'UK-Wide Remote',
    ],
    tradeNote:
      'Google Business Profile optimisation is offered strictly when a business meets Google’s eligibility guidelines and has genuine, verifiable location or service-area requirements.',
    faqs: [
      {
        question: 'Do we need to meet in person to build a website?',
        answer:
          'No. Everything runs smoothly over scheduled video calls, private staging previews, and plain-English email updates—saving time while keeping full visibility on progress.',
      },
      {
        question: 'Can you build separate location pages for towns we genuinely cover?',
        answer:
          'Yes. I structure focused, helpful pages for real towns you serve without resorting to duplicate doorway spam.',
      },
    ],
  },
  brighton: {
    slug: 'brighton',
    href: '/locations/brighton-and-hove',
    crumb: 'Brighton & Hove',
    h1: 'WordPress Developer & SEO Consultant in Brighton & Hove',
    lead: 'Helping Brighton & Hove service businesses, trades, and SMEs turn slow websites into fast, search-friendly sources of enquiries.',
    landscapeHeading: 'Competing in the Brighton & Hove Local Search Market',
    landscapeParagraphs: [
      'Brighton & Hove has an active, competitive local service economy—from independent plumbing and heating firms to clinics, consultants, and coastal hospitality. Generic template websites rarely stand out when buyers compare three or four local options on mobile.',
      'Combining custom WordPress development with practical technical SEO helps your website load quickly, clearly explain which postcodes you cover, and convert visitors directly into phone calls and quote requests.',
    ],
    townsHeading: 'Brighton & Hove Neighbourhoods Covered',
    towns: [
      'Kemptown',
      'Seven Dials',
      'Preston Park',
      'Patcham',
      'Hove',
      'Portslade',
      'Hanover',
      'Rottingdean',
    ],
    tradeNote:
      'Strong specialist focus on Brighton & Hove plumbing, heating, and Gas Safe engineering firms alongside local SMEs. GBP optimisation is offered only for eligible, verifiable businesses.',
    faqs: [
      {
        question: 'How do you help Brighton & Hove businesses rank locally?',
        answer:
          'By fixing technical crawl bottlenecks, improving mobile speed, organising clear service pages, keeping business details consistent, and advising on compliant Google Business Profile practices where eligible.',
      },
      {
        question: 'Do you work with Hove and Portslade businesses too?',
        answer:
          'Yes—Brighton, Hove, Portslade, and surrounding BN postcode areas are all core parts of the local coverage focus.',
      },
      {
        question: 'Can you redesign my existing Brighton business website without losing rankings?',
        answer:
          'Yes. I map every live URL and configure tested 301 redirects before launch so existing organic visibility stays protected.',
      },
    ],
  },
  sussex: {
    slug: 'sussex',
    href: '/locations/sussex',
    crumb: 'East & West Sussex',
    h1: 'WordPress Development & Local SEO Across East & West Sussex',
    lead: 'Supporting local trades, heating engineers, and growing SMEs across East and West Sussex with fast WordPress builds and practical SEO.',
    landscapeHeading: 'Reaching Customers Across East & West Sussex Towns',
    landscapeParagraphs: [
      'Many Sussex service companies travel across several towns—covering Worthing, Shoreham, Lewes, Burgess Hill, Haywards Heath, or Eastbourne. Copy-pasting the same thin town page ten times rarely works anymore.',
      'I build clean service-hub and regional-area structures that clarify where you genuinely operate, pair cleanly with mobile click-to-call usability, and stay fully compliant with Google’s local guidelines.',
    ],
    townsHeading: 'Sussex Towns Commonly Covered',
    towns: [
      'Worthing',
      'Shoreham-by-Sea',
      'Lancing',
      'Lewes',
      'Peacehaven',
      'Newhaven',
      'Seaford',
      'Eastbourne',
      'Burgess Hill',
      'Haywards Heath',
    ],
    tradeNote:
      'Ideal for multi-town plumbing, boiler, heating, and home-service businesses across BN, RH, and TN postcodes. GBP optimisation is strictly limited to eligible businesses.',
    faqs: [
      {
        question: 'Should we build a separate page for every town in Sussex?',
        answer:
          'No—only build dedicated pages for priority towns where you genuinely operate and can share helpful, unique service information.',
      },
      {
        question: 'Is all Sussex work delivered remotely?',
        answer:
          'Yes. Video calls, private staging links, and documented checklists keep builds moving smoothly regardless of whether you are in Eastbourne, Worthing, or Haywards Heath.',
      },
    ],
  },
};

export const PROJECT_BLUEPRINTS: ProjectBlueprint[] = [
  {
    slug: 'brighton-plumbing-heating-blueprint',
    href: '/portfolio/case-studies/brighton-plumbing-heating-blueprint',
    title: 'Plumbing & Heating Website Design',
    category: 'Plumbing & Heating',
    scopeLabel: 'Representative Build',
    summary:
      'Mobile-first WordPress architecture built so local homeowners can confirm coverage, view services, and tap to call within seconds.',
    challenge:
      'Many trade sites cram every service into one page with slow sliders, making it hard for mobile visitors—and Google—to tell what jobs they actually cover.',
    execution: [
      'Mapped dedicated service URLs for boiler repair, installation, leak fixes, and landlord CP12 certificates.',
      'Built a lean mobile-first WordPress layout with click-to-call access and a 4-field quote request form.',
      'Added BreadcrumbList, Service, and FAQPage structured data plus clean internal links between trades and areas.',
    ],
    outcome:
      'Clear, enquiry-ready structure built to convert urgent mobile searches and support local organic visibility.',
    stack: ['WordPress', 'Custom Block Theme', 'JSON-LD Schema', 'Mobile UX'],
    timeline: 'Typical delivery: 3–4 weeks',
    image: SITE_IMAGES.projectPlumbing,
    imageAlt: 'Plumbing and heating company website mockup on laptop and smartphone',
  },
  {
    slug: 'boiler-heating-engineer-platform',
    href: '/portfolio/case-studies/boiler-heating-engineer-platform',
    title: 'Boiler & Heating Engineer Portal',
    category: 'Plumbing & Heating',
    scopeLabel: 'Representative Build',
    summary:
      'Clean service hub for heating engineers highlighting Gas Safe credentials, boiler servicing, installations, and seasonal maintenance plans.',
    challenge:
      'Heating firms often rely on winter emergency calls alone when structured servicing and replacement pages can generate steadier year-round work.',
    execution: [
      'Designed clear service comparison blocks for boiler servicing, breakdowns, and new installations.',
      'Placed Gas Safe verification prompts and postcode coverage details cleanly above the fold.',
      'Optimised image sizing and heading hierarchies for fast mobile rendering and organic clarity.',
    ],
    outcome:
      'Trust-led service platform ready to capture planned boiler installs alongside urgent breakdown enquiries.',
    stack: ['WordPress', 'Trade UX', 'On-Page SEO', 'Accessibility'],
    timeline: 'Typical delivery: 3–5 weeks',
    image: SITE_IMAGES.projectHeating,
    imageAlt: 'Heating engineer boiler services website displayed on desktop monitor',
  },
  {
    slug: 'service-business-wordpress-redesign-scope',
    href: '/portfolio/case-studies/service-business-wordpress-redesign-scope',
    title: 'SME WordPress Redesign & SaaS Layout',
    category: 'WordPress Builds',
    scopeLabel: 'Representative Redesign',
    summary:
      'Modern B2B and local SME WordPress overhaul migrating away from heavy themes with zero broken URLs and crisp conversion copy.',
    challenge:
      'Unplanned redesigns frequently drop search traffic because URLs change without 301 redirects and heavy visual builders slow down mobile interaction.',
    execution: [
      'Captured complete pre-launch URL inventory and mapped one-to-one 301 redirects before launch.',
      'Replaced redundant builder plugins with lightweight WordPress blocks and crisp responsive typography.',
      'Built modular service sections, trust cards, and validated enquiry forms tested across devices.',
    ],
    outcome:
      'Sharper brand presentation and maintainable editing workflow protecting hard-earned search equity.',
    stack: ['WordPress', '301 Redirects', 'WebP/AVIF', 'WCAG AA'],
    timeline: 'Typical delivery: 4–6 weeks',
    image: SITE_IMAGES.projectBusiness,
    imageAlt: 'B2B WordPress website redesign showcased on MacBook Pro',
  },
  {
    slug: 'wordpress-technical-seo-audit-framework',
    href: '/portfolio/case-studies/wordpress-technical-seo-audit-framework',
    title: 'Technical SEO Audit & Crawl Cleanup',
    category: 'Technical SEO',
    scopeLabel: 'Diagnostic Scope',
    summary:
      'End-to-end audit uncovering crawl traps, duplicate archives, thin tag URLs, canonical conflicts, and structured data gaps.',
    challenge:
      'Small business websites frequently lose crawl efficiency to unused plugin archives, broken internal links, and duplicate metadata.',
    execution: [
      'Full status-code crawl covering 3xx chains, 404 errors, canonical mismatches, and orphan pages.',
      'Trimmed low-value WordPress taxonomies and verified clean XML sitemap indexing.',
      'Delivered a plain-English priority roadmap with hands-on WordPress implementation support.',
    ],
    outcome:
      'Clean indexing foundation so Google focuses on the commercial service pages that bring enquiries.',
    stack: ['Search Console', 'Crawl Audit', 'Schema Graph', 'Robots Rules'],
    timeline: 'Typical delivery: 5 working days',
    image: SITE_IMAGES.projectTechnicalSeo,
    imageAlt: 'Technical SEO consultant workspace with graphs and audit wireframes',
  },
  {
    slug: 'brighton-sussex-local-seo-architecture',
    href: '/portfolio/case-studies/brighton-sussex-local-seo-architecture',
    title: 'Brighton & Sussex Local SEO Structure',
    category: 'Technical SEO',
    scopeLabel: 'Regional Blueprint',
    summary:
      'Scalable service-area architecture covering Brighton, Hove, Worthing, Lewes, and Shoreham without thin copy-pasted doorway pages.',
    challenge:
      'Cookie-cutter town pages hurt credibility and often fail to rank. Businesses need genuinely useful regional pages aligned with real coverage.',
    execution: [
      'Mapped realistic East & West Sussex service areas linked cleanly from core service hubs.',
      'Aligned NAP details and AreaServed JSON-LD markup strictly to verified operating coverage.',
      'Provided compliant Google Business Profile guidance only for eligible businesses.',
    ],
    outcome:
      'Sustainable local search footprint designed for nearby buyers looking for genuine local providers.',
    stack: ['Local SEO', 'AreaServed Schema', 'Internal Linking', 'GBP Compliance'],
    timeline: 'Typical delivery: 2–3 weeks',
    visualVariant: 'local-seo-map',
  },
  {
    slug: 'wordpress-speed-maintenance-system',
    href: '/portfolio/case-studies/wordpress-speed-maintenance-system',
    title: 'Speed Tuning & WordPress Care System',
    category: 'WordPress Builds',
    scopeLabel: 'Performance Standard',
    summary:
      'Structured Core Web Vitals tuning combined with tested updates, off-site backups, and silent form-failure monitoring.',
    challenge:
      'Even great websites drift into slow loads, outdated plugins, and broken quote forms without disciplined maintenance.',
    execution: [
      'Audited render-blocking CSS/JS, font loading, hero image preloads, and overlapping plugins.',
      'Implemented scheduled core and plugin updates tested safely before affecting live visitors.',
      'Added automated off-site backups and ongoing enquiry-form delivery verification.',
    ],
    outcome:
      'Dependable day-to-day performance and fast mobile pages long after initial launch day.',
    stack: ['Core Web Vitals', 'Caching', 'Security Hardening', 'Backups'],
    timeline: 'Typical delivery: 1–2 weeks + optional care',
    visualVariant: 'speed-audit',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-local-plumber-websites-lose-mobile-calls',
    href: '/blog/why-local-plumber-websites-lose-mobile-calls',
    title: 'Why Local Plumber Websites Lose Mobile Calls (and How to Fix It)',
    category: 'Plumbing & Heating',
    date: '14 March 2026',
    readTime: '5 min read',
    summary:
      'Most emergency plumbing searches happen on a phone. Here are the layout and speed mistakes pushing ready-to-book homeowners back to Google.',
    image: SITE_IMAGES.projectPlumbing,
    imageAlt: 'Responsive plumbing website shown on laptop and mobile phone',
    takeaways: [
      'Slow hero sliders and oversized photos make mobile visitors bounce before reading your services.',
      'Hiding your phone number inside a hamburger menu adds friction during urgent jobs.',
      'Dedicated service pages for boiler repairs, leaks, and installations convert better than one generic list.',
    ],
    sections: [
      {
        heading: 'Put Urgent Contact Details Where Thumbs Reach First',
        body: [
          'When a homeowner has a leaking pipe or a boiler breakdown in Brighton, they want confirmation that you cover their postcode, proof you are properly qualified, and a phone number they can tap immediately.',
          'Keep your mobile header compact and ensure your primary action—calling or requesting a quote—is visible without scrolling past huge banners.',
        ],
      },
      {
        heading: 'Remove Heavy Page-Builder Bloat',
        body: [
          'Many trade sites run outdated multipurpose WordPress themes loaded with scripts they never use. On mobile data, that extra weight delays text from appearing and causes buttons to jump while loading.',
          'Lean WordPress templates paired with properly sized images and explicit height attributes keep pages fast and stable.',
        ],
      },
      {
        heading: 'Separate Services Into Focused Pages',
        body: [
          'Google understands focused pages much more clearly than one catch-all page mentioning fifteen trades. Build dedicated pages for plumbing repairs, boiler servicing, gas safety checks, and heating installations.',
        ],
      },
    ],
  },
  {
    slug: 'wordpress-technical-seo-checklist-uk-smes',
    href: '/blog/wordpress-technical-seo-checklist-uk-smes',
    title: 'A Practical WordPress Technical SEO Checklist for UK Small Businesses',
    category: 'Technical SEO',
    date: '28 February 2026',
    readTime: '6 min read',
    summary:
      'Before spending money on content or ads, verify that Google can crawl, render, and index your important service pages cleanly.',
    image: SITE_IMAGES.projectTechnicalSeo,
    imageAlt: 'Technical SEO checklist desk with performance graphs and tablet',
    takeaways: [
      'Check Google Search Console indexing reports first to catch accidental noindex rules or soft 404s.',
      'Trim duplicate WordPress tag archives, date archives, and thin attachment URLs from your sitemap.',
      'Match one clear H1 per page to your core topic and nest H2/H3 headings in logical order.',
    ],
    sections: [
      {
        heading: 'Start With Crawlability and Indexing',
        body: [
          'Even strong copy cannot rank if search engines are blocked from crawling it or confused by competing URLs. Confirm your XML sitemap only lists clean, canonical 200-status pages you genuinely want appearing in search results.',
        ],
      },
      {
        heading: 'Audit Plugins and Core Web Vitals',
        body: [
          'Every extra WordPress plugin adds potential CSS, JavaScript, and maintenance risk. Remove overlapping tools, compress hero images, and check your real-world Core Web Vitals inside Search Console.',
        ],
      },
      {
        heading: 'Add Accurate Structured Data',
        body: [
          'Clean JSON-LD markup helps clarify your business details, areas served, breadcrumbs, and frequently asked questions. Ensure every FAQ entry in your schema matches visible text word-for-word.',
        ],
      },
    ],
  },
  {
    slug: 'google-business-profile-eligibility-guide',
    href: '/blog/google-business-profile-eligibility-guide',
    title: 'Google Business Profile Eligibility: What UK Service Businesses Must Know',
    category: 'Local SEO',
    date: '9 February 2026',
    readTime: '4 min read',
    summary:
      'Setting up a local profile the wrong way leads to suspensions. Here is how genuine location and service-area businesses stay compliant.',
    image: SITE_IMAGES.heroWorkspace,
    imageAlt: 'Brighton & Hove coastal studio representing genuine UK local businesses',
    takeaways: [
      'Only businesses with genuine, in-person customer contact at a real address or verified service area qualify.',
      'Virtual offices and unstaffed mail-drop addresses breach Google Business Profile guidelines.',
      'Service-area businesses working from home should hide their residential street address and specify genuine areas covered.',
    ],
    sections: [
      {
        heading: 'Why Compliance Protects Your Visibility',
        body: [
          'Shortcuts like renting virtual offices in multiple towns risk permanent suspension and lost reviews. A single accurate profile tied to a real operating business outperforms risky duplicate listings over the long term.',
        ],
      },
      {
        heading: 'Pair GBP With Helpful Local Website Pages',
        body: [
          'Your website should reinforce the exact services and towns you genuinely serve. Clear contact details, honest service-area descriptions, and real photos give both customers and search engines confidence.',
        ],
      },
    ],
  },
  {
    slug: 'wordpress-redesign-without-losing-seo',
    href: '/blog/wordpress-redesign-without-losing-seo',
    title: 'How to Redesign Your WordPress Website Without Losing Google Rankings',
    category: 'WordPress',
    date: '22 January 2026',
    readTime: '5 min read',
    summary:
      'Planning a website overhaul? Follow this redirect, URL-preservation, and staging checklist to protect hard-earned organic traffic.',
    image: SITE_IMAGES.projectBusiness,
    imageAlt: 'WordPress website redesign shown on a modern MacBook screen',
    takeaways: [
      'Export every live URL and top Search Console landing page before changing a single slug.',
      'Map 301 redirects one-to-one rather than dumping every old link onto your homepage.',
      'Keep staging sites blocked from indexing, then verify robots.txt carefully on launch day.',
    ],
    sections: [
      {
        heading: 'Protect Your Highest-Value URLs First',
        body: [
          'Most post-launch traffic drops happen when valuable service URLs are renamed or deleted casually. Before designing a new navigation bar, list every URL currently earning impressions and backlinks.',
        ],
      },
      {
        heading: 'Test 301 Redirects and Forms Before Going Live',
        body: [
          'Check redirect chains so old addresses resolve straight to their new live destination in one hop. Re-test every contact form and click-to-call button immediately after DNS or server switching.',
        ],
      },
    ],
  },
  {
    slug: 'core-web-vitals-explained-for-business-owners',
    href: '/blog/core-web-vitals-explained-for-business-owners',
    title: 'Core Web Vitals Explained Simply for UK Small Business Owners',
    category: 'Technical SEO',
    date: '8 January 2026',
    readTime: '4 min read',
    summary:
      'What LCP, INP, and CLS actually mean for real customers browsing your website on their phones—without developer jargon.',
    image: SITE_IMAGES.projectTechnicalSeo,
    imageAlt: 'Website speed metrics and Core Web Vitals performance review',
    takeaways: [
      'LCP measures how quickly your main headline and hero photo become visible.',
      'INP measures how fast buttons and menus respond when a visitor taps them.',
      'CLS measures whether text and buttons jump unexpectedly while the page loads.',
    ],
    sections: [
      {
        heading: 'Focus on Real Mobile Users Over Lab Scores',
        body: [
          'Chasing a 100/100 score inside a synthetic tool matters far less than keeping your site genuinely snappy on an average UK mobile connection. Fixing oversized hero images and removing redundant scripts usually delivers the biggest wins.',
        ],
      },
    ],
  },
  {
    slug: 'heating-engineer-website-essentials-uk',
    href: '/blog/heating-engineer-website-essentials-uk',
    title: '7 Essentials Every Heating & Gas Engineer Website Needs to Win Bookings',
    category: 'Plumbing & Heating',
    date: '19 December 2025',
    readTime: '5 min read',
    summary:
      'From upfront Gas Safe registration placement to landlord CP12 forms, here is what turns cautious homeowners into booked boiler visits.',
    image: SITE_IMAGES.projectHeating,
    imageAlt: 'Heating and boiler engineering website displayed on desktop monitor',
    takeaways: [
      'Place your verifiable Gas Safe registration number clearly in the header or trust band.',
      'Build separate pages for boiler installation, annual servicing, breakdowns, and CP12 certificates.',
      'Keep your enquiry form short—postcode, service type, and phone number are usually enough.',
    ],
    sections: [
      {
        heading: 'Answer Safety and Coverage Questions Immediately',
        body: [
          'Before inviting an engineer into their property, homeowners want immediate confirmation that you are properly registered, insured, and cover their town. Clear, honest sections remove friction far better than hype.',
        ],
      },
    ],
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Do you only work with businesses in Brighton & Hove?',
    answer:
      'No. While I focus strongly on Brighton & Hove and East & West Sussex, I work remotely with small-to-medium businesses and trades across the United Kingdom using scheduled calls, staging previews, and clear email updates.',
  },
  {
    question: 'How much does a custom WordPress website or SEO audit cost?',
    answer:
      'Your initial SEO and website audit is completely free and covers practical priority fixes. Project pricing depends on page count, design complexity, and technical scope—once I review your current site and goals, I provide a fixed, written quote with no hidden retainers.',
  },
  {
    question: 'Can you improve my existing WordPress site without rebuilding it?',
    answer:
      'Often, yes. If the underlying layout still serves your buyers well, targeted speed optimisation, technical SEO fixes, and stronger service-page copy can improve performance without paying for a full redesign.',
  },
  {
    question: 'Why do you combine WordPress development and SEO?',
    answer:
      'Most ranking and conversion problems sit right between code and content—slow mobile rendering, messy heading hierarchies, broken redirects, or confusing navigation. Handling both directly means recommendations are actually built cleanly instead of lost between separate agencies.',
  },
  {
    question: 'Do you offer Google Business Profile optimisation?',
    answer:
      'Yes, strictly for businesses that meet Google’s eligibility guidelines and have genuine, verifiable location or service-area requirements. I do not set up virtual offices or ineligible listings.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Submit your website URL through the Free SEO Audit form. I will review your mobile speed, technical health, and local visibility manually and reply with straightforward, prioritised next steps.',
  },
];

export const ALL_VALID_ROUTES = new Set<string>([
  '/',
  '/about',
  '/industry',
  '/services',
  ...SERVICES_DATA.map((s) => s.href),
  '/industry/plumbing-heating',
  ...INDUSTRIES_DATA.map((i) => i.href),
  '/locations',
  '/locations/brighton-and-hove',
  '/locations/sussex',
  '/portfolio',
  '/portfolio/case-studies',
  ...PROJECT_BLUEPRINTS.map((p) => p.href),
  '/blog',
  ...BLOG_POSTS.map((b) => b.href),
  '/free-seo-audit',
  '/contact',
]);
