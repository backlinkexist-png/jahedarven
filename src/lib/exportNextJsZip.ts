import JSZip from 'jszip';
import { SITE_IMAGES, SOCIAL_LINKS, WHATSAPP_CONTACT } from '../config/site';
import {
  BLOG_POSTS,
  BRAND,
  EXPERIENCE_STATS,
  EXPERIENCE_TIMELINE,
  INDUSTRIES_DATA,
  PROJECT_BLUEPRINTS,
  SERVICES_DATA,
} from '../data/siteData';

const IMAGE_ASSET_MAP: Record<string, string> = {
  'hero-workspace.jpg': SITE_IMAGES.heroWorkspace,
  'about-portrait.jpg': SITE_IMAGES.aboutPortrait,
  'project-plumbing.jpg': SITE_IMAGES.projectPlumbing,
  'project-heating.jpg': SITE_IMAGES.projectHeating,
  'project-business.jpg': SITE_IMAGES.projectBusiness,
  'project-technical-seo.jpg': SITE_IMAGES.projectTechnicalSeo,
};

function makeServicePageCode(slug: string, title: string): string {
  return `import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import { buildMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';

const item = services.find((s) => s.slug === '${slug}');

export const metadata: Metadata = item
  ? buildMetadata({
      title: item.metaTitle,
      description: item.metaDescription,
      path: item.href,
    })
  : { title: '${title}' };

export default function ServicePage() {
  if (!item) notFound();
  const schema = buildServiceSchema({
    name: item.title,
    description: item.summary,
    path: item.href,
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services' },
      { name: item.title, href: item.href },
    ],
    faqs: item.faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: item.title, href: item.href },
        ]}
      />
      <section className="bg-[#052A44] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">Brighton &amp; Hove · Sussex · UK Remote</p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              {item.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/85">{item.summary}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/free-seo-audit"
                className="inline-flex min-h-[48px] items-center rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Me
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={item.image}
              alt={item.imageAlt}
              className="aspect-[4/3] w-full rounded-xl border border-white/15 object-cover"
            />
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">Common Problems This Fixes</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {item.painPoints.map((p) => (
              <div key={p.title} className="rounded-xl border border-[#052A44]/15 bg-[#EAF3F8] p-6">
                <h3 className="font-heading text-lg font-bold text-[#052A44]">{p.title}</h3>
                <p className="mt-2 text-sm text-[#052A44]/80">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#DFFBFA]/55 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">What Is Included</h2>
          <p className="mt-3 text-[#052A44]/80">{item.outcome}</p>
          <ul className="mt-6 space-y-3">
            {item.deliverables.map((d) => (
              <li key={d} className="rounded-lg border border-[#052A44]/15 bg-[#EAF3F8] p-4 text-[#052A44]/90">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-[#052A44] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold">How Delivery Works</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {item.steps.map((step, i) => (
              <div key={step.title} className="rounded-xl border border-[#17C3C9]/20 bg-[#073352] p-6">
                <p className="text-sm font-bold text-[#17C3C9]">0{i + 1}.</p>
                <h3 className="mt-2 font-heading text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-white/75">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {item.faqs.length > 0 && <FAQ items={item.faqs} />}
      <CTA />
    </>
  );
}
`;
}

function makeIndustrySubPageCode(slug: string, title: string): string {
  return `import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { industries } from '@/data/industries';
import { buildMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';

const item = industries.find((i) => i.slug === '${slug}');

export const metadata: Metadata = item
  ? buildMetadata({
      title: item.metaTitle,
      description: item.metaDescription,
      path: item.href,
    })
  : { title: '${title}' };

export default function IndustryDetailPage() {
  if (!item) notFound();
  const schema = buildServiceSchema({
    name: item.title,
    description: item.summary,
    path: item.href,
    breadcrumbs: [
      { name: 'Home', href: '/' },
      { name: 'Industry', href: '/industry' },
      { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' },
      { name: item.title, href: item.href },
    ],
    faqs: item.faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', href: '/' },
          { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' },
          { name: item.title, href: item.href },
        ]}
      />
      <section className="bg-[#052A44] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              {item.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/85">{item.summary}</p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={item.image}
              alt={item.imageAlt}
              className="aspect-[4/3] w-full rounded-xl border border-white/15 object-cover"
            />
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">Key Deliverables</h2>
          <p className="mt-3 text-[#052A44]/80">{item.outcome}</p>
          <ul className="mt-6 space-y-3">
            {item.deliverables.map((d) => (
              <li key={d} className="border-b border-[#052A44]/10 pb-3 text-[#052A44]/85">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {item.faqs.length > 0 && <FAQ items={item.faqs} />}
      <CTA />
    </>
  );
}
`;
}

export async function downloadNextJsProjectZip(): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder('jahedarven');
  if (!root) return;

  // Fetch & bundle all 6 real generated image files into public/images/
  const imgFolder = root.folder('public/images');
  root.folder('public/icons');

  await Promise.all(
    Object.entries(IMAGE_ASSET_MAP).map(async ([filename, url]) => {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const blob = await res.blob();
          imgFolder?.file(filename, blob);
        }
      } catch {
        // Skip binary fetch gracefully if offline
      }
    })
  );

  // Include llms.txt, llms-full.txt & logo.svg in public/
  await Promise.all(
    ['llms.txt', 'llms-full.txt', 'logo.svg'].map(async (filename) => {
      try {
        const res = await fetch(`/${filename}`);
        if (res.ok) {
          const text = await res.text();
          root.file(`public/${filename}`, text);
        }
      } catch {
        // Skip gracefully if unavailable
      }
    })
  );

  // Root config files
  root.file(
    'package.json',
    JSON.stringify(
      {
        name: 'jahedarven-website',
        version: '1.0.0',
        private: true,
        scripts: {
          dev: 'next dev',
          build: 'next build',
          start: 'next start',
          lint: 'eslint',
        },
        dependencies: {
          'lucide-react': '^0.546.0',
          next: '^15.3.0',
          react: '^19.0.0',
          'react-dom': '^19.0.0',
        },
        devDependencies: {
          '@tailwindcss/postcss': '^4.1.0',
          '@types/node': '^22.0.0',
          '@types/react': '^19.0.0',
          '@types/react-dom': '^19.0.0',
          eslint: '^9.0.0',
          'eslint-config-next': '^15.3.0',
          tailwindcss: '^4.1.0',
          typescript: '^5.8.0',
        },
      },
      null,
      2
    )
  );

  root.file(
    'tsconfig.json',
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          lib: ['dom', 'dom.iterable', 'esnext'],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: 'esnext',
          moduleResolution: 'bundler',
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: 'preserve',
          incremental: true,
          plugins: [{ name: 'next' }],
          paths: { '@/*': ['./src/*'] },
        },
        include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
        exclude: ['node_modules'],
      },
      null,
      2
    )
  );

  root.file(
    'next.config.ts',
    `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
`
  );

  root.file(
    'eslint.config.mjs',
    `import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [...compat.extends('next/core-web-vitals', 'next/typescript')];
export default eslintConfig;
`
  );

  root.file(
    '.env.example',
    `NEXT_PUBLIC_SITE_URL=${BRAND.siteUrl}
CONTACT_EMAIL=${BRAND.email}
`
  );

  root.file(
    '.env.local',
    `NEXT_PUBLIC_SITE_URL=${BRAND.siteUrl}
CONTACT_EMAIL=${BRAND.email}
`
  );

  root.file(
    '.gitignore',
    `node_modules
.next
out
.env.local
.DS_Store
*.log
`
  );

  root.file(
    'README.md',
    `# Jahed Arven — Next.js App Router Website

Run locally:

\`\`\`bash
npm install
npm run dev
\`\`\`

Edit social media links, brand details, and image paths inside \`src/config/site.ts\`.
All generated photographs are bundled inside \`public/images/\`.
`
  );

  // Types
  root.file(
    'src/types/content.ts',
    `export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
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
  steps: { title: string; description: string }[];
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
  steps: { title: string; description: string }[];
  relatedProjectSlug: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  faqs: FaqItem[];
}

export interface LocationItem {
  slug: string;
  href: string;
  name: string;
  title: string;
  description: string;
  towns: string[];
}

export interface CaseStudyItem {
  slug: string;
  href: string;
  title: string;
  category: string;
  scopeLabel: string;
  summary: string;
  challenge: string;
  execution: string[];
  outcome: string;
  stack: string[];
  timeline: string;
  image: string;
  imageAlt: string;
}

export interface BlogPostItem {
  slug: string;
  href: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  image: string;
  imageAlt: string;
  takeaways: string[];
  sections: { heading: string; body: string[] }[];
}
`
  );

  // Config
  root.file(
    'src/config/site.ts',
    `export const siteConfig = {
  name: '${BRAND.name}',
  role: '${BRAND.role}',
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || '${BRAND.siteUrl}',
  email: '${BRAND.email}',
  location: '${BRAND.location}',
  seoSince: '${BRAND.seoSince}',
  webDevSince: '${BRAND.webDevSince}',
  experienceStats: ${JSON.stringify(EXPERIENCE_STATS, null, 2)},
  experienceTimeline: ${JSON.stringify(EXPERIENCE_TIMELINE, null, 2)},
  socialLinks: ${JSON.stringify(SOCIAL_LINKS, null, 2)},
  whatsapp: ${JSON.stringify(WHATSAPP_CONTACT, null, 2)},
  images: {
    heroWorkspace: '/images/hero-workspace.jpg',
    aboutPortrait: '/images/about-portrait.jpg',
    projectPlumbing: '/images/project-plumbing.jpg',
    projectHeating: '/images/project-heating.jpg',
    projectBusiness: '/images/project-business.jpg',
    projectTechnicalSeo: '/images/project-technical-seo.jpg',
  },
};
`
  );

  // Data files (mapping image paths cleanly to /images/*.jpg)
  const mapExportImage = (url?: string): string => {
    if (!url) return '/images/project-technical-seo.jpg';
    if (url.includes('hero_wordpress_seo')) return '/images/hero-workspace.jpg';
    if (url.includes('jahedarvenn')) return '/images/about-portrait.jpg';
    if (url.includes('web_project_plumbing')) return '/images/project-plumbing.jpg';
    if (url.includes('web_project_heating')) return '/images/project-heating.jpg';
    if (url.includes('web_project_business')) return '/images/project-business.jpg';
    return '/images/project-technical-seo.jpg';
  };

  root.file(
    'src/data/services.ts',
    `import type { ServiceItem } from '@/types/content';\n\nexport const services: ServiceItem[] = ${JSON.stringify(
      SERVICES_DATA.map((s) => ({ ...s, image: mapExportImage(s.image) })),
      null,
      2
    )};\n`
  );

  root.file(
    'src/data/industries.ts',
    `import type { IndustryItem } from '@/types/content';\n\nexport const industries: IndustryItem[] = ${JSON.stringify(
      INDUSTRIES_DATA.map((i) => ({ ...i, image: mapExportImage(i.image) })),
      null,
      2
    )};\n`
  );

  root.file(
    'src/data/locations.ts',
    `import type { LocationItem } from '@/types/content';

export const locations: LocationItem[] = [
  {
    slug: 'brighton-and-hove',
    href: '/locations/brighton-and-hove',
    name: 'Brighton & Hove',
    title: 'WordPress Developer & SEO Consultant in Brighton & Hove',
    description: 'Fast WordPress websites, technical SEO, and eligible local search support for Brighton & Hove businesses.',
    towns: ['Kemptown', 'Seven Dials', 'Preston Park', 'Patcham', 'Hove', 'Portslade'],
  },
  {
    slug: 'sussex',
    href: '/locations/sussex',
    name: 'East & West Sussex',
    title: 'WordPress Development & Local SEO Across East & West Sussex',
    description: 'Supporting trades and growing SMEs across East and West Sussex remotely.',
    towns: ['Worthing', 'Shoreham-by-Sea', 'Lewes', 'Eastbourne', 'Burgess Hill', 'Haywards Heath'],
  },
];
`
  );

  root.file(
    'src/data/case-studies.ts',
    `import type { CaseStudyItem } from '@/types/content';\n\nexport const caseStudies: CaseStudyItem[] = ${JSON.stringify(
      PROJECT_BLUEPRINTS.map((p) => ({
        slug: p.slug,
        href: p.href,
        title: p.title,
        category: p.category,
        scopeLabel: p.scopeLabel,
        summary: p.summary,
        challenge: p.challenge,
        execution: p.execution,
        outcome: p.outcome,
        stack: p.stack,
        timeline: p.timeline,
        image: mapExportImage(p.image),
        imageAlt: p.imageAlt || p.title,
      })),
      null,
      2
    )};\n`
  );

  root.file(
    'src/data/blog.ts',
    `import type { BlogPostItem } from '@/types/content';\n\nexport const blogPosts: BlogPostItem[] = ${JSON.stringify(
      BLOG_POSTS.map((b) => ({ ...b, image: mapExportImage(b.image) })),
      null,
      2
    )};\n`
  );

  // Lib files
  root.file(
    'src/lib/seo.ts',
    `import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = \`\${siteConfig.baseUrl}\${path === '/' ? '' : path}\`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
`
  );

  root.file(
    'src/lib/schema.ts',
    `import { siteConfig } from '@/config/site';
import type { FaqItem } from '@/types/content';

export function buildServiceSchema({
  name,
  description,
  path,
  breadcrumbs,
  faqs = [],
}: {
  name: string;
  description: string;
  path: string;
  breadcrumbs: { name: string; href: string }[];
  faqs?: FaqItem[];
}) {
  const url = \`\${siteConfig.baseUrl}\${path === '/' ? '' : path}\`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': \`\${siteConfig.baseUrl}/#website\`,
      url: siteConfig.baseUrl,
      name: siteConfig.name,
      inLanguage: 'en-GB',
      publisher: { '@id': \`\${siteConfig.baseUrl}/#person\` },
    },
    {
      '@type': 'Person',
      '@id': \`\${siteConfig.baseUrl}/#person\`,
      name: siteConfig.name,
      url: siteConfig.baseUrl,
      email: siteConfig.email,
      jobTitle: siteConfig.role,
    },
    {
      '@type': 'WebPage',
      '@id': \`\${url}#webpage\`,
      url,
      name,
      description,
      inLanguage: 'en-GB',
    },
    {
      '@type': 'Service',
      '@id': \`\${url}#service\`,
      name,
      description,
      provider: { '@id': \`\${siteConfig.baseUrl}/#person\` },
      areaServed: ['Brighton and Hove', 'Sussex', 'United Kingdom'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: \`\${siteConfig.baseUrl}\${b.href === '/' ? '' : b.href}\`,
      })),
    },
  ];
  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
`
  );

  // UI & Layout & Section components
  root.file(
    'src/components/ui/Button.tsx',
    `import Link from 'next/link';
import type { ReactNode } from 'react';

export function Button({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  const cls =
    variant === 'primary'
      ? 'bg-[#17C3C9] text-[#052A44] hover:bg-[#0D9FA8]'
      : 'border border-white/30 text-white hover:bg-white/10';
  return (
    <Link
      href={href}
      className={\`inline-flex min-h-[48px] items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-colors \${cls}\`}
    >
      {children}
    </Link>
  );
}
`
  );

  root.file(
    'src/components/ui/Card.tsx',
    `import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={\`rounded-xl border border-[#052A44]/10 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#17C3C9]/70 hover:shadow-lg \${className}\`}
    >
      {children}
    </div>
  );
}
`
  );

  root.file(
    'src/components/ui/AuditForm.tsx',
    `'use client';
import { useState } from 'react';

export function AuditForm({ endpoint }: { endpoint: '/api/seo-audit' | '/api/contact' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, website, message }),
    });
    setStatus(res.ok ? 'done' : 'error');
  }

  if (status === 'done') {
    return (
      <div className="rounded-xl border border-[#17C3C9] bg-[#DFFBFA]/60 p-6">
        <h2 className="font-heading text-xl font-bold text-[#052A44]">Request received</h2>
        <p className="mt-2 text-sm text-[#052A44]/85">Thank you, {name}. I will reply shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-[#052A44]/12 bg-white p-6">
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="w-full rounded-lg border border-[#052A44]/20 px-4 py-3 text-sm"
      />
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="w-full rounded-lg border border-[#052A44]/20 px-4 py-3 text-sm"
      />
      <input
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        placeholder="Website URL (https://...)"
        className="w-full rounded-lg border border-[#052A44]/20 px-4 py-3 text-sm"
      />
      <textarea
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell me about your goals"
        className="w-full rounded-lg border border-[#052A44]/20 px-4 py-3 text-sm"
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
      >
        {status === 'sending' ? 'Sending...' : 'Submit'}
      </button>
    </form>
  );
}
`
  );

  root.file(
    'src/components/layout/Breadcrumbs.tsx',
    `import Link from 'next/link';

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#052A44]/10 bg-white">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2.5 text-xs text-[#052A44]/75 sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <li key={item.href} className="inline-flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span className="font-semibold text-[#052A44]">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:underline">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
`
  );

  root.file(
    'src/components/ui/Logo.tsx',
    `export function Logo({ variant = 'light', showTagline = false }: { variant?: 'light' | 'dark'; showTagline?: boolean }) {
  const isDark = variant === 'dark';
  const badgeBg = isDark ? '#17C3C9' : '#052A44';
  const markStroke = isDark ? '#052A44' : '#17C3C9';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg width={showTagline ? 42 : 36} height={showTagline ? 42 : 36} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="10" fill={badgeBg} />
        <path d="M15.2 11.5V23.1C15.2 26.05 13.3 28 10.7 28C9.5 28 8.55 27.6 7.9 27" stroke={markStroke} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M19.4 27.5L25.4 12.1C25.65 11.45 26.55 11.45 26.8 12.1L32.6 27.5" stroke={markStroke} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22.2 22.8H29.8" stroke={markStroke} strokeWidth="2.9" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[19px] font-extrabold tracking-tight whitespace-nowrap">
          <span className={isDark ? 'text-white' : 'text-[#052A44]'}>Jahed</span>
          <span className="ml-1 text-[#17C3C9]">Arven</span>
        </span>
        {showTagline && (
          <span className={\`mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase \${isDark ? 'text-[#17C3C9]/85' : 'text-[#052A44]/70'}\`}>
            Web &amp; SEO
          </span>
        )}
      </span>
    </span>
  );
}
`
  );

  root.file(
    'src/components/layout/Navbar.tsx',
    `'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/industry/plumbing-heating', label: 'Industry' },
  { href: '/about', label: 'About' },
  { href: '/locations/brighton-and-hove', label: 'Location' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-[90] h-16 border-b border-[#052A44]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Jahed Arven — Home" onClick={() => setOpen(false)}>
            <Logo variant="light" />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-5 text-sm font-medium xl:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="whitespace-nowrap text-[#052A44]/85 hover:text-[#052A44]">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/free-seo-audit"
              className="hidden rounded-lg bg-[#17C3C9] px-4 py-2 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8] sm:inline-flex"
            >
              Free SEO Audit
            </Link>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#052A44]/15 text-[#052A44] xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-[95] xl:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#052A44]/45 backdrop-blur-[2px]"
          />
          <div className="relative z-10 h-full max-h-[calc(100dvh-4rem)] w-full overflow-y-auto border-t border-[#052A44]/10 bg-white px-4 pb-10 pt-3 shadow-2xl sm:ml-auto sm:max-w-md sm:border-l sm:px-6">
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#052A44]/10">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3.5 text-base font-semibold text-[#052A44]"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/free-seo-audit"
                onClick={() => setOpen(false)}
                className="mt-5 flex min-h-[48px] items-center justify-center rounded-lg bg-[#17C3C9] px-5 py-3 text-base font-semibold text-[#052A44]"
              >
                Get a Free SEO Audit
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
`
  );

  root.file(
    'src/components/layout/Footer.tsx',
    `import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Logo } from '@/components/ui/Logo';

export function Footer() {
  return (
    <footer className="bg-[#052A44] py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row lg:px-8">
        <div>
          <Link href="/" aria-label="Jahed Arven — Home">
            <Logo variant="dark" showTagline />
          </Link>
          <p className="mt-3 max-w-sm text-sm text-white/75">{siteConfig.role}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#17C3C9]">
            {siteConfig.socialLinks.map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-white/80">
          <Link href="/services">Services</Link>
          <Link href="/industry/plumbing-heating">Plumbing &amp; Heating</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
`
  );

  root.file(
    'src/components/sections/Hero.tsx',
    `import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="bg-[#052A44] py-16 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            WordPress Development &amp; SEO Services for Growing Businesses
          </h1>
          <p className="mt-5 text-base text-white/85">
            Fast, custom WordPress websites and technical SEO built for Brighton &amp; Hove and UK businesses.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Button href="/free-seo-audit">Get a Free SEO Audit</Button>
            <Button href="/contact" variant="secondary">Contact Me</Button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <img
            src={siteConfig.images.heroWorkspace}
            alt="Brighton web developer and SEO workspace"
            className="aspect-[16/10] w-full rounded-2xl border border-white/15 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
`
  );

  root.file(
    'src/components/sections/ServiceGrid.tsx',
    `import Link from 'next/link';
import { services } from '@/data/services';
import { Card } from '@/components/ui/Card';

export function ServiceGrid() {
  return (
    <section className="bg-[#DFFBFA] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">
          Professional WordPress Development &amp; SEO Services
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.slug}>
              <h3 className="font-heading text-lg font-bold text-[#052A44]">{s.title}</h3>
              <p className="mt-2 text-sm text-[#052A44]/75">{s.summary}</p>
              <Link href={s.href} className="mt-4 inline-block text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9]">
                Learn more
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
`
  );

  root.file(
    'src/components/sections/FAQ.tsx',
    `import type { FaqItem } from '@/types/content';

export function FAQ({ items }: { items: FaqItem[] }) {
  return (
    <section className="bg-[#DFFBFA]/45 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">Frequently Asked Questions</h2>
        <div className="mt-8 divide-y divide-[#052A44]/12 border-y border-[#052A44]/12">
          {items.map((f) => (
            <div key={f.question} className="py-5">
              <h3 className="font-heading text-lg font-bold text-[#052A44]">{f.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`
  );

  root.file(
    'src/components/sections/CTA.tsx',
    `import { Button } from '@/components/ui/Button';

export function CTA() {
  return (
    <section className="bg-[#052A44] py-16 text-center text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold">
          Ready to Improve Your Website and Google Visibility?
        </h2>
        <div className="mt-7 flex justify-center gap-4">
          <Button href="/free-seo-audit">Get a Free SEO Audit</Button>
          <Button href="/contact" variant="secondary">Contact Me</Button>
        </div>
      </div>
    </section>
  );
}
`
  );

  // Core App Router files
  root.file(
    'src/app/globals.css',
    `@import "tailwindcss";

@theme {
  --color-navy: #052A44;
  --color-teal: #17C3C9;
  --color-teal-hover: #0D9FA8;
  --color-aqua-mist: #DFFBFA;
  --color-sky-wash: #C8E8F3;
}
`
  );

  root.file(
    'src/components/ui/ScrollToTop.tsx',
    `'use client';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const digits = siteConfig.whatsapp.number.replace(/\\D/g, '');
  const whatsappUrl = \`https://wa.me/\${digits}?text=\${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}\`;

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={siteConfig.whatsapp.displayLabel}
        title={siteConfig.whatsapp.displayLabel}
        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full ring-2 ring-white/95 shadow-[0_6px_20px_rgba(37,211,102,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_10px_26px_rgba(37,211,102,0.6)]"
      >
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="waBadgeGrad" x1="24" y1="0" x2="24" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5DF87A" />
              <stop offset="52%" stopColor="#25D366" />
              <stop offset="100%" stopColor="#1CA950" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="24" fill="url(#waBadgeGrad)" />
          <path d="M18.78 34.92 A12.6 12.6 0 1 0 12.98 29.12 L10.7 37.2 Z" fill="#FFFFFF" fillOpacity="0.06" stroke="#FFFFFF" strokeWidth="2.55" strokeLinejoin="round" />
          <path d="M18.6 17.9C19.35 17.1 20.15 16.82 20.85 17.08C21.25 17.24 21.65 18.08 22.05 19.05C22.28 19.62 22.18 20.02 21.75 20.48L20.82 21.46C20.54 21.76 20.56 22.12 20.82 22.58C21.46 23.72 22.42 24.78 23.56 25.56C24.22 26.02 24.92 26.36 25.54 26.58C25.96 26.74 26.3 26.64 26.58 26.32L27.46 25.3C27.86 24.84 28.28 24.74 28.88 24.98C29.74 25.34 30.52 25.78 30.94 26.2C31.34 26.6 31.28 27.48 30.62 28.34C29.96 29.2 28.76 29.88 27.54 29.94C25.84 30.02 23.48 29.12 21.18 27.18C18.88 25.24 17.56 22.74 17.42 20.82C17.34 19.68 17.86 18.7 18.6 17.9Z" fill="#FFFFFF" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        title="Back to top"
        className={\`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#17C3C9]/60 bg-[#052A44] text-[#17C3C9] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17C3C9] hover:text-[#052A44] \${visible ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-3 opacity-0 pointer-events-none'}\`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
`
  );

  root.file(
    'src/app/layout.tsx',
    `import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { siteConfig } from '@/config/site';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-heading', weight: ['600', '700', '800'] });
const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'WordPress Developer Brighton | Jahed Arven Web & SEO',
  description:
    'Independent WordPress developer in Brighton building fast websites with technical SEO for UK businesses and trades. Request your free SEO audit today.',
  metadataBase: new URL(siteConfig.baseUrl),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={\`\${manrope.variable} \${inter.variable}\`}>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-white font-sans text-[#052A44] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
`
  );

  root.file(
    'src/app/page.tsx',
    `import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { ServiceGrid } from '@/components/sections/ServiceGrid';
import { CTA } from '@/components/sections/CTA';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { caseStudies } from '@/data/case-studies';
import { blogPosts } from '@/data/blog';
import Link from 'next/link';

export const metadata: Metadata = buildMetadata({
  title: 'WordPress Developer Brighton | Jahed Arven Web & SEO',
  description:
    'Independent WordPress developer in Brighton building fast websites with technical SEO for UK businesses and trades. Request your free SEO audit today.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceGrid />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">
            My Recent WordPress &amp; SEO Projects
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((p) => (
              <article key={p.slug} className="overflow-hidden rounded-xl border border-[#052A44]/10 bg-white">
                <img src={p.image} alt={p.imageAlt} className="aspect-[4/3] w-full object-cover" />
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-[#052A44]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#052A44]/75">{p.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <img src={siteConfig.images.aboutPortrait} alt="Jahed Arven" className="aspect-[3/4] w-full rounded-2xl object-cover object-top" />
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">
              Why Choose Me for WordPress Development and SEO?
            </h2>
            <p className="mt-4 text-base text-[#052A44]/80">
              SEO specialist since {siteConfig.seoSince} and WordPress developer since {siteConfig.webDevSince}, combining both disciplines without agency layers or bloated page builders.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {siteConfig.experienceStats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="rounded-xl bg-[#052A44] p-4 text-center text-white">
                  <p className="font-heading text-2xl font-extrabold text-[#17C3C9]">{stat.value}</p>
                  <p className="mt-1 text-xs text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">Latest WordPress &amp; SEO Guides</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="overflow-hidden rounded-xl border border-[#052A44]/10 bg-white">
                <img src={post.image} alt={post.imageAlt} className="aspect-[16/10] w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs text-[#052A44]/70">{post.category} · {post.readTime}</p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#052A44]">
                    <Link href={post.href}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#052A44]/75">{post.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
`
  );

  root.file(
    'src/app/loading.tsx',
    `export default function Loading() {
  return <div className="mx-auto max-w-7xl px-4 py-20 text-sm text-[#052A44]/70">Loading page...</div>;
}
`
  );

  root.file(
    'src/app/error.tsx',
    `'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-heading text-2xl font-bold text-[#052A44]">Something went wrong</h1>
      <button onClick={reset} className="mt-5 rounded-lg bg-[#17C3C9] px-5 py-2.5 text-sm font-semibold text-[#052A44]">
        Try again
      </button>
    </div>
  );
}
`
  );

  root.file(
    'src/app/global-error.tsx',
    `'use client';
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en-GB">
      <body className="p-12 text-center">
        <h1 className="text-2xl font-bold">Application error</h1>
        <button onClick={reset} className="mt-4 rounded bg-[#17C3C9] px-4 py-2 font-semibold">
          Reload
        </button>
      </body>
    </html>
  );
}
`
  );

  root.file(
    'src/app/not-found.tsx',
    `import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">Page Not Found</h1>
      <p className="mt-3 text-[#052A44]/75">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-[#17C3C9] px-5 py-2.5 text-sm font-semibold text-[#052A44]">
        Back to Home
      </Link>
    </div>
  );
}
`
  );

  root.file(
    'src/app/robots.ts',
    `import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: \`\${siteConfig.baseUrl}/sitemap.xml\`,
  };
}
`
  );

  root.file(
    'src/app/sitemap.ts',
    `import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { services } from '@/data/services';
import { industries } from '@/data/industries';
import { locations } from '@/data/locations';
import { caseStudies } from '@/data/case-studies';
import { blogPosts } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/industry',
    '/industry/plumbing-heating',
    '/locations',
    '/portfolio',
    '/portfolio/case-studies',
    '/blog',
    '/free-seo-audit',
    '/contact',
  ];
  const dynamicRoutes = [
    ...services.map((s) => s.href),
    ...industries.map((i) => i.href),
    ...locations.map((l) => l.href),
    ...caseStudies.map((c) => c.href),
    ...blogPosts.map((b) => b.href),
  ];
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: \`\${siteConfig.baseUrl}\${route}\`,
    lastModified: new Date(),
  }));
}
`
  );

  // About
  root.file(
    'src/app/about/page.tsx',
    `import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }]} />
      <section className="bg-[#052A44] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              SEO Since {siteConfig.seoSince} · Web Dev Since {siteConfig.webDevSince}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold sm:text-5xl">About {siteConfig.name}</h1>
            <p className="mt-4 max-w-2xl text-white/85">
              I started working as an SEO specialist in {siteConfig.seoSince} and expanded into WordPress web development in {siteConfig.webDevSince}, combining technical SEO, local search, and fast service-business websites.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img src={siteConfig.images.aboutPortrait} alt={siteConfig.name} className="mx-auto aspect-[3/4] max-w-xs rounded-2xl object-cover object-top" />
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {siteConfig.experienceStats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-[#17C3C9]/20 bg-[#073352] p-5">
              <p className="font-heading text-3xl font-extrabold text-[#17C3C9]">{stat.value}</p>
              <p className="mt-1 text-sm font-bold text-white">{stat.label}</p>
              <p className="mt-0.5 text-xs text-white/70">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">Career Journey</h2>
          <div className="mt-8 space-y-5">
            {siteConfig.experienceTimeline.map((m) => (
              <div key={m.year} className="rounded-xl border border-[#052A44]/15 bg-[#EAF3F8] p-6">
                <p className="text-sm font-extrabold text-[#0D9FA8]">{m.year}</p>
                <h3 className="mt-1 font-heading text-lg font-bold text-[#052A44]">{m.title}</h3>
                <p className="mt-2 text-sm text-[#052A44]/80">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
`
  );

  // Services hub + all 8 sub-pages
  root.file(
    'src/app/services/page.tsx',
    `import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ServiceGrid } from '@/components/sections/ServiceGrid';
import { CTA } from '@/components/sections/CTA';

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }]} />
      <ServiceGrid />
      <CTA />
    </>
  );
}
`
  );

  for (const s of SERVICES_DATA) {
    root.file(`src/app/services/${s.slug}/page.tsx`, makeServicePageCode(s.slug, s.title));
  }

  // Industry hub + plumbing-heating + 4 sub-pages + [slug]
  root.file(
    'src/app/industry/page.tsx',
    `import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function IndustryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Industry', href: '/industry' }]} />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">Industries Served</h1>
        <Link href="/industry/plumbing-heating" className="mt-6 inline-block rounded-lg bg-[#052A44] px-6 py-3 text-sm font-semibold text-white">
          Explore Plumbing &amp; Heating Hub
        </Link>
      </section>
      <CTA />
    </>
  );
}
`
  );

  root.file(
    'src/app/industry/plumbing-heating/page.tsx',
    `import Link from 'next/link';
import { industries } from '@/data/industries';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function PlumbingHeatingHubPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Industry', href: '/industry' }, { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' }]} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">Plumbing &amp; Heating Web Design &amp; SEO</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {industries.map((i) => (
            <article key={i.slug} className="overflow-hidden rounded-xl border border-[#052A44]/10 bg-white">
              <img src={i.image} alt={i.imageAlt} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <h2 className="font-heading text-2xl font-bold">{i.title}</h2>
                <p className="mt-2 text-sm text-[#052A44]/75">{i.summary}</p>
                <Link href={i.href} className="mt-4 inline-block text-sm font-semibold underline">Explore</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
`
  );

  for (const ind of INDUSTRIES_DATA) {
    root.file(
      `src/app/industry/plumbing-heating/${ind.slug}/page.tsx`,
      makeIndustrySubPageCode(ind.slug, ind.title)
    );
  }

  root.file(
    'src/app/industry/[slug]/page.tsx',
    `import { notFound } from 'next/navigation';
export default function FutureIndustryRoute() {
  notFound();
}
`
  );

  // Locations
  root.file(
    'src/app/locations/page.tsx',
    `import Link from 'next/link';
import { locations } from '@/data/locations';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Locations', href: '/locations' }]} />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">Areas Served</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {locations.map((loc) => (
            <div key={loc.slug} className="rounded-xl border border-[#052A44]/10 p-6">
              <h2 className="font-heading text-2xl font-bold">{loc.name}</h2>
              <p className="mt-2 text-sm text-[#052A44]/75">{loc.description}</p>
              <Link href={loc.href} className="mt-4 inline-block text-sm font-semibold underline">View location</Link>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
`
  );

  root.file(
    'src/app/locations/brighton-and-hove/page.tsx',
    `import { locations } from '@/data/locations';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function BrightonPage() {
  const loc = locations[0];
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Locations', href: '/locations' }, { name: loc.name, href: loc.href }]} />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">{loc.title}</h1>
        <p className="mt-4 text-[#052A44]/80">{loc.description}</p>
      </section>
      <CTA />
    </>
  );
}
`
  );

  root.file(
    'src/app/locations/sussex/page.tsx',
    `import { locations } from '@/data/locations';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function SussexPage() {
  const loc = locations[1];
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Locations', href: '/locations' }, { name: loc.name, href: loc.href }]} />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">{loc.title}</h1>
        <p className="mt-4 text-[#052A44]/80">{loc.description}</p>
      </section>
      <CTA />
    </>
  );
}
`
  );

  root.file(
    'src/app/locations/[slug]/page.tsx',
    `import { notFound } from 'next/navigation';
export default function FutureLocationRoute() {
  notFound();
}
`
  );

  // Portfolio & Case Studies
  const portfolioCode = `import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { caseStudies } from '@/data/case-studies';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Portfolio', href: '/portfolio' }]} />
      <section className="bg-[#052A44] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">WordPress &amp; SEO Portfolio</h1>
          <p className="mt-4 max-w-2xl text-white/85">
            These representative project blueprints illustrate possible SEO and web development scopes; they are not claimed client case studies.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.experienceStats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-[#17C3C9]/20 bg-[#073352] p-5">
                <p className="font-heading text-2xl font-extrabold text-[#17C3C9]">{stat.value}</p>
                <p className="mt-1 text-sm font-bold text-white">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((p) => (
            <article key={p.slug} className="flex flex-col overflow-hidden rounded-xl border border-[#052A44]/15 bg-[#EAF3F8]">
              <img src={p.image} alt={p.imageAlt} className="aspect-[4/3] w-full object-cover" />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold text-[#0D9FA8]">{p.category} · {p.scopeLabel}</p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-[#052A44]">{p.title}</h2>
                  <p className="mt-2 text-sm text-[#052A44]/80">{p.summary}</p>
                  <p className="mt-3 text-xs text-[#052A44]/75"><strong>Challenge:</strong> {p.challenge}</p>
                  <p className="mt-2 text-xs text-[#052A44]/70"><strong>Stack:</strong> {p.stack.join(' · ')}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#052A44]/12 pt-3 text-xs">
                  <span className="text-[#052A44]/70">{p.timeline}</span>
                  <Link href={p.href} className="font-semibold text-[#052A44] underline decoration-[#17C3C9]">View scope</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
`;
  root.file('src/app/portfolio/page.tsx', portfolioCode);
  root.file('src/app/portfolio/case-studies/page.tsx', portfolioCode);
  root.file(
    'src/app/portfolio/case-studies/[slug]/page.tsx',
    `import { notFound } from 'next/navigation';
import { caseStudies } from '@/data/case-studies';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = caseStudies.find((c) => c.slug === slug);
  if (!item) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Portfolio', href: '/portfolio' }, { name: item.title, href: item.href }]} />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <img src={item.image} alt={item.imageAlt} className="aspect-[4/3] w-full rounded-xl object-cover" />
        <p className="mt-6 text-xs font-semibold text-[#0D9FA8]">{item.category} · {item.scopeLabel} · {item.timeline}</p>
        <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#052A44]">{item.title}</h1>
        <p className="mt-4 text-[#052A44]/85">{item.summary}</p>
        <h2 className="mt-8 font-heading text-2xl font-bold text-[#052A44]">Common Challenge</h2>
        <p className="mt-2 text-[#052A44]/80">{item.challenge}</p>
        <h2 className="mt-8 font-heading text-2xl font-bold text-[#052A44]">Execution Checklist</h2>
        <ul className="mt-3 space-y-2 text-[#052A44]/85">
          {item.execution.map((step) => (
            <li key={step} className="rounded-lg bg-[#EAF3F8] p-3 text-sm">{step}</li>
          ))}
        </ul>
        <p className="mt-6 rounded-xl bg-[#EAF3F8] p-5 text-sm text-[#052A44]/85"><strong>Intended Outcome:</strong> {item.outcome}</p>
      </section>
      <CTA />
    </>
  );
}
`
  );

  // Blog
  root.file(
    'src/app/blog/page.tsx',
    `import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { blogPosts } from '@/data/blog';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }]} />
      <section className="bg-[#052A44] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#17C3C9]">Practical guides · WordPress, technical SEO &amp; local visibility</p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold sm:text-5xl">WordPress &amp; Technical SEO Blog</h1>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="flex flex-col overflow-hidden rounded-xl border border-[#052A44]/15 bg-[#EAF3F8]">
              <img src={post.image} alt={post.imageAlt} className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#052A44]/70">{post.category} · {post.date} · {post.readTime}</p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-[#052A44]">
                    <Link href={post.href}>{post.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-[#052A44]/80">{post.summary}</p>
                </div>
                <Link href={post.href} className="mt-4 inline-block text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9]">
                  Read guide ({post.takeaways.length} takeaways)
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
`
  );

  root.file(
    'src/app/blog/[slug]/page.tsx',
    `import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { blogPosts } from '@/data/blog';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CTA } from '@/components/sections/CTA';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((b) => b.slug === slug);
  if (!post) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: post.title, href: post.href }]} />
      <article className="mx-auto max-w-3xl px-4 py-16">
        <img src={post.image} alt={post.imageAlt} className="aspect-[16/10] w-full rounded-xl object-cover" />
        <p className="mt-6 text-xs font-semibold text-[#0D9FA8]">{post.category} · {post.date} · {post.readTime}</p>
        <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#052A44]">{post.title}</h1>
        <p className="mt-4 text-[#052A44]/85">{post.summary}</p>
        <div className="mt-8 rounded-xl bg-[#EAF3F8] p-6">
          <h2 className="font-heading text-lg font-bold text-[#052A44]">Key takeaways</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#052A44]/85">
            {post.takeaways.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="mt-8 space-y-6">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-heading text-2xl font-bold text-[#052A44]">{sec.heading}</h2>
              {sec.body.map((p) => <p key={p} className="mt-2 text-[#052A44]/85">{p}</p>)}
            </section>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-[#052A44]/15 bg-[#EAF3F8] p-5">
          <p className="font-heading text-sm font-bold text-[#052A44]">Written by {siteConfig.name}</p>
          <p className="mt-1 text-xs text-[#052A44]/80">
            SEO specialist since {siteConfig.seoSince} and WordPress developer since {siteConfig.webDevSince}, working across technical SEO and WordPress development.
          </p>
        </div>
      </article>
      <CTA />
    </>
  );
}
`
  );

  // Forms & API routes
  root.file(
    'src/app/free-seo-audit/page.tsx',
    `import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { AuditForm } from '@/components/ui/AuditForm';

export default function FreeSeoAuditPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Free SEO Audit', href: '/free-seo-audit' }]} />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">Get a Free SEO Audit</h1>
        <div className="mt-8">
          <AuditForm endpoint="/api/seo-audit" />
        </div>
      </section>
    </>
  );
}
`
  );

  root.file(
    'src/app/contact/page.tsx',
    `import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { AuditForm } from '@/components/ui/AuditForm';

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }]} />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-heading text-4xl font-extrabold text-[#052A44]">Contact Jahed Arven</h1>
        <div className="mt-8">
          <AuditForm endpoint="/api/contact" />
        </div>
      </section>
    </>
  );
}
`
  );

  root.file(
    'src/app/api/contact/route.ts',
    `import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  if (!body?.email || !body?.name) {
    return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
`
  );

  root.file(
    'src/app/api/seo-audit/route.ts',
    `import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  if (!body?.email || !body?.name) {
    return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
`
  );

  root.file(
    'src/app/api/health/route.ts',
    `import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ status: 'ok' });
}
`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = 'jahedarven-nextjs-app.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
}
