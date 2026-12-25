import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Flame,
  Gauge,
  Globe,
  Layers,
  MapPin,
  Quote,
  RefreshCw,
  Search,
  ShieldCheck,
  Target,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import FaqAccordion from './FaqAccordion';
import { EditorialVisualCard, SmartImage } from './ProjectVisual';
import { SITE_IMAGES } from '../config/site';
import {
  BLOG_POSTS,
  BRAND,
  CERTIFICATIONS,
  EXPERIENCE_STATS,
  HOME_FAQS,
  PROJECT_BLUEPRINTS,
  ProjectBlueprint,
  TESTIMONIALS,
  TRUST_CARDS,
  TrustCardItem,
} from '../data/siteData';

interface HomePageProps {
  onNavigate: (href: string) => void;
}

type FilterCategory = 'All' | ProjectBlueprint['category'];

function TrustIcon({ icon }: { icon: TrustCardItem['icon'] }) {
  const cls = 'h-5 w-5 text-[#17C3C9]';
  switch (icon) {
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All');

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  const filteredProjects =
    selectedFilter === 'All'
      ? PROJECT_BLUEPRINTS
      : PROJECT_BLUEPRINTS.filter((project) => project.category === selectedFilter);

  const filterOptions: FilterCategory[] = [
    'All',
    'WordPress Builds',
    'Technical SEO',
    'Plumbing & Heating',
  ];

  /* Card background blended subtly with the #052A44 Hero Deep Navy */
  const heroMixedCard =
    'group border border-[#052A44]/15 bg-gradient-to-br from-[#EAF3F8] via-[#E1EEF5] to-[#D4E6F1] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#17C3C9] hover:from-[#F0F7FB] hover:to-[#DCECF4] hover:shadow-xl hover:shadow-[#052A44]/12';

  const heroDarkCard =
    'border border-[#17C3C9]/20 bg-gradient-to-br from-[#073352] to-[#042136] transition-all duration-200 hover:-translate-y-1 hover:border-[#17C3C9]/70 hover:shadow-xl hover:shadow-black/25';

  return (
    <>
      {/* 1. Hero Section with Brighton Workspace Photograph (no Home breadcrumb bar above) */}
      <section
        id="hero"
        className="relative overflow-hidden bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#17C3C9]/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#17C3C9]">
                Independent WordPress Developer Brighton &middot; Hove &middot; UK Remote
              </p>
              <h1 className="mt-4 max-w-2xl font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl sm:leading-[1.08] lg:text-[52px]">
                WordPress Development &amp; SEO Services for Growing Businesses
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
                Slow, cluttered websites cost UK service companies enquiries every
                week. I build lean WordPress websites and technical SEO foundations
                that help Brighton &amp; Hove and UK businesses rank clearly and
                win more direct calls.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="/free-seo-audit"
                  onClick={(e) => handleLink(e, '/free-seo-audit')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] whitespace-nowrap shadow-md shadow-[#17C3C9]/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0D9FA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
                >
                  Get a Free SEO Audit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9] sm:text-base"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/75 sm:text-sm">
                <span>Direct senior consultant</span>
                <span aria-hidden="true">&middot;</span>
                <span>No bloated page builders</span>
                <span aria-hidden="true">&middot;</span>
                <span>UK English standards</span>
              </div>
            </div>

            {/* Right Hero Image Frame */}
            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-white/15 bg-[#031D30] shadow-2xl shadow-black/30">
                <SmartImage
                  src={SITE_IMAGES.heroWorkspace}
                  alt="Brighton coastal studio workspace displaying a custom WordPress website and search analytics monitor"
                  aspectClass="aspect-[16/10]"
                  fallbackTitle="Brighton WordPress & SEO Workspace"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#031D30] px-5 py-3.5 text-xs text-white/80">
                  <span className="font-semibold text-white">
                    WordPress Engineering &amp; Technical SEO
                  </span>
                  <span className="text-[#17C3C9]">
                    Brighton &amp; Hove &middot; Remote UK
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 SaaS-Style Hover Trust Cards */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_CARDS.map((card) => (
              <div
                key={card.title}
                className={`rounded-xl p-5 backdrop-blur-sm ${heroDarkCard}`}
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#17C3C9]/15 text-[#17C3C9]">
                    <TrustIcon icon={card.icon} />
                  </div>
                  <span className="text-xs font-semibold text-[#17C3C9] tabular-nums">
                    {card.metric}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WordPress Development and SEO Solutions */}
      <section id="solutions" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                WordPress Development and SEO Solutions
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#052A44]/80">
                Hiring one company for web design Brighton businesses trust and a
                separate agency for search engine optimisation creates costly gaps.
                Pages look sharp on desktop yet fail to load quickly on mobile or
                answer what buyers actually type into Google.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#052A44]/80">
                I unite clean website development Brighton firms can maintain with
                practical technical SEO—so speed, structure, and enquiry pathways
                are engineered together from the very first wireframe.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3 lg:col-span-7">
              {[
                {
                  num: '01.',
                  title: 'Faster Mobile Loads',
                  desc: 'Lightweight WordPress builds strip away bloated theme scripts so visitors on 4G and 5G can read your offer without waiting.',
                },
                {
                  num: '02.',
                  title: 'Clearer Search Visibility',
                  desc: 'Logical URL structures, semantic headings, and accurate schema help Google understand every service and area you cover.',
                },
                {
                  num: '03.',
                  title: 'More Direct Enquiries',
                  desc: 'Every page guides buyers toward one plain action—tapping to call or sending a concise quote request without distractions.',
                },
              ].map((item) => (
                <div key={item.num} className={`rounded-xl p-6 ${heroMixedCard}`}>
                  <span className="font-heading text-xs font-bold text-[#0D9FA8] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#052A44]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Professional WordPress Development Services */}
      <section id="wordpress-services" className="bg-[#DFFBFA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                Professional WordPress Development Services
              </h2>
              <p className="mt-3 text-base text-[#052A44]/80">
                Built cleanly for business owners across Brighton, Hove, and the UK
                who need a fast site that is straightforward to update.
              </p>
            </div>
            <a
              href="/services"
              onClick={(e) => handleLink(e, '/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 whitespace-nowrap shrink-0 hover:text-[#0D9FA8]"
            >
              View all 8 services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Marquee Card */}
            <article className={`flex flex-col justify-between rounded-xl p-7 lg:col-span-6 ${heroMixedCard}`}>
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold text-[#052A44]">
                  Custom WordPress Website Development
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#052A44]/80">
                  Off-the-shelf themes pack in dozens of layouts and scripts your
                  business never uses. As an independent WordPress developer Hove
                  and Brighton SMEs rely on, I build tailored block-editor sites
                  using clean, maintainable code and minimal plugin dependency.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#052A44]/85">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>Lean custom templates tuned for Core Web Vitals</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>Safe, structured editing without breaking layouts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>Accessible WCAG AA contrast and mobile-first navigation</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 border-t border-[#052A44]/12 pt-4">
                <a
                  href="/services/wordpress-development"
                  onClick={(e) => handleLink(e, '/services/wordpress-development')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                >
                  Explore WordPress Development
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Stacked Cards */}
            <div className="grid gap-6 lg:col-span-6">
              <article className={`flex flex-col justify-between rounded-xl p-7 ${heroMixedCard}`}>
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#052A44]">
                    Business Website Development
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#052A44]/80">
                    Structured service sites designed around real customer questions,
                    dedicated landing pages, and clear enquiry forms—ideal for
                    trades, local specialists, and growing UK SMEs.
                  </p>
                </div>
                <div className="mt-5">
                  <a
                    href="/services/web-design"
                    onClick={(e) => handleLink(e, '/services/web-design')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                  >
                    Explore Web Design
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className={`flex flex-col justify-between rounded-xl p-7 ${heroMixedCard}`}>
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                    <RefreshCw className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#052A44]">
                    WordPress Website Redesign
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#052A44]/80">
                    Modernise an ageing, sluggish website while safeguarding your
                    existing Google rankings with full URL inventory checks, tested
                    301 redirect maps, and cleaner mobile layouts.
                  </p>
                </div>
                <div className="mt-5">
                  <a
                    href="/services/website-redesign"
                    onClick={(e) => handleLink(e, '/services/website-redesign')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                  >
                    Explore Website Redesign
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEO Services to Grow Your Online Visibility */}
      <section id="seo-services" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
              SEO Services to Grow Your Online Visibility
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#052A44]/80">
              As a practical SEO consultant Brighton businesses work with directly,
              I focus on technical health, buyer-intent pages, and measurable
              progress—without vanity metrics or long lock-in contracts.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Search,
                title: 'Technical SEO',
                body: 'Resolve crawl errors, redirect chains, duplicate archives, canonical conflicts, and missing JSON-LD schema directly inside WordPress so every valuable service page can be indexed cleanly.',
                href: '/services/technical-seo',
                label: 'Explore Technical SEO',
              },
              {
                icon: MapPin,
                title: 'Local SEO',
                body: 'Reach genuine nearby customers with focused Brighton & Hove and Sussex service pages and consistent directory details. Google Business Profile (GBP) optimisation is offered only where a business meets Google’s eligibility guidelines and verifiable location requirements.',
                href: '/services/local-seo',
                label: 'Explore Local SEO',
              },
              {
                icon: Globe,
                title: 'On-Page SEO',
                body: 'Sharpen title tags, meta descriptions, heading hierarchies, internal links, and plain-English service copy so each page answers commercial search intent clearly and prompts enquiries.',
                href: '/services/seo-services',
                label: 'Explore SEO Services',
              },
              {
                icon: Gauge,
                title: 'Website Speed Optimisation',
                body: 'Cut render-blocking assets, compress oversized images to modern formats, streamline plugins, and tune caching to improve mobile Core Web Vitals—keeping impatient buyers on your page.',
                href: '/services/wordpress-speed-optimisation',
                label: 'Explore Speed Optimisation',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`flex flex-col justify-between rounded-xl p-7 ${heroMixedCard}`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#052A44]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#052A44]/80">
                      {item.body}
                    </p>
                  </div>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Plumbing and Heating Specialist Section */}
      <section id="plumbing-heating" className="bg-[#C8E8F3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#052A44]/75">
                Specialist Trade Focus
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                Website Design &amp; SEO for Plumbing and Heating Businesses
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#052A44]/85">
                When a boiler stops working or a pipe bursts, homeowners call the
                first credible, fast-loading local website they find. I help UK
                plumbers, heating engineers, and Gas Safe firms capture those
                high-intent enquiries directly.
              </p>
            </div>
            <a
              href="/industry/plumbing-heating"
              onClick={(e) => handleLink(e, '/industry/plumbing-heating')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#052A44] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#16405E]"
            >
              Visit Trade Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Wrench,
                title: 'SEO for Plumbers',
                desc: 'Dedicated pages for emergency call-outs, leak repairs, cylinders, and bathroom work—structured around the towns you actually cover.',
                href: '/industry/plumbing-heating/plumber-seo',
              },
              {
                icon: ShieldCheck,
                title: 'Plumber Website Design',
                desc: 'Fast mobile-first websites with prominent click-to-call access, clear coverage areas, and simple quote forms that convert urgent visitors.',
                href: '/industry/plumbing-heating/plumber-website-design',
              },
              {
                icon: Flame,
                title: 'SEO for Heating Engineers',
                desc: 'Attract year-round boiler installations, annual servicing, power flushing, and landlord CP12 safety checks instead of relying on winter breakdowns alone.',
                href: '/industry/plumbing-heating/heating-engineer-seo',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`flex flex-col justify-between rounded-xl p-6 ${heroMixedCard}`}
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-[#052A44]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#052A44]/80">
                      {item.desc}
                    </p>
                  </div>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-sm text-[#052A44]/80">
            Need a Gas Safe focused build? Explore{' '}
            <a
              href="/industry/plumbing-heating/gas-engineer-website-design"
              onClick={(e) => handleLink(e, '/industry/plumbing-heating/gas-engineer-website-design')}
              className="font-semibold text-[#052A44] underline decoration-[#052A44]/40 underline-offset-4 hover:decoration-[#052A44]"
            >
              Gas Engineer Website Design
            </a>
            .
          </p>
        </div>
      </section>

      {/* 6. My Recent WordPress & SEO Projects (6 Image Cards + Interactive Filter) */}
      <section id="projects" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                My Recent WordPress &amp; SEO Projects
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#052A44]/80">
                Explore six representative web design, WordPress development,
                and technical SEO builds showcasing the exact structure, speed
                standards, and conversion layouts applied to every engagement.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#052A44]/15 bg-[#EAF3F8] p-1"
              role="group"
              aria-label="Filter recent projects"
            >
              {filterOptions.map((option) => {
                const active = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedFilter(option)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9] ${
                      active
                        ? 'bg-[#052A44] text-white'
                        : 'text-[#052A44]/80 hover:bg-white/70 hover:text-[#052A44]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
                className={`flex flex-col overflow-hidden rounded-xl ${heroMixedCard}`}
              >
                {project.image ? (
                  <SmartImage
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    aspectClass="aspect-[4/3]"
                    fallbackTitle={project.title}
                  />
                ) : (
                  <EditorialVisualCard
                    variant={project.visualVariant ?? 'speed-audit'}
                    title={project.title}
                  />
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#052A44]/70">
                      {project.category} <span aria-hidden="true">&middot;</span>{' '}
                      {project.scopeLabel}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#052A44]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#052A44]/80">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#052A44]/12 pt-4 text-sm">
                    <span className="text-xs text-[#052A44]/70 tabular-nums">
                      {project.timeline}
                    </span>
                    <a
                      href={project.href}
                      onClick={(e) => handleLink(e, project.href)}
                      className="inline-flex items-center gap-1 font-semibold text-[#052A44] hover:text-[#0D9FA8] whitespace-nowrap"
                    >
                      View scope
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="/portfolio"
              onClick={(e) => handleLink(e, '/portfolio')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
            >
              Browse full portfolio &amp; project scopes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Me + Editable Portrait Section */}
      <section id="why-choose-me" className="bg-[#DFFBFA]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className={`overflow-hidden rounded-2xl ${heroMixedCard}`}>
                <SmartImage
                  src={SITE_IMAGES.aboutPortrait}
                  alt="Jahed Arven, independent WordPress developer and technical SEO consultant in Brighton"
                  aspectClass="aspect-[3/4]"
                  objectPosition="object-top"
                  fallbackTitle="Jahed Arven"
                />
                <div className="border-t border-[#052A44]/12 bg-[#052A44] px-5 py-4 text-white">
                  <p className="font-heading text-base font-bold text-white">
                    {BRAND.name}
                  </p>
                  <p className="text-xs text-[#17C3C9]">
                    WordPress Developer &amp; Technical SEO Consultant
                  </p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                Why Choose Me for WordPress Development and SEO?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#052A44]/80">
                When you hire a large agency, your project is pitched by one
                person, designed by another, built by a junior developer, and
                audited by an SEO account manager you rarely speak to. Working
                directly with me means clear accountability, practical priorities,
                and code that actually gets updated.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:gap-4">
                {EXPERIENCE_STATS.slice(0, 3).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#052A44]/15 bg-[#052A44] px-3 py-3.5 text-center sm:px-4"
                  >
                    <p className="font-heading text-xl font-extrabold text-[#17C3C9] tabular-nums sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium leading-tight text-white/85 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    title: 'One Specialist, Both Disciplines',
                    desc: 'I write the WordPress templates and audit the crawl logs myself, eliminating the blame game between developers and SEOs.',
                  },
                  {
                    title: 'Honest Scope & Transparent Claims',
                    desc: 'No fake ranking guarantees, inflated metrics, or unnecessary retainers. You see every deliverable in writing before work starts.',
                  },
                  {
                    title: 'Outcome-First UK Copy',
                    desc: 'Messaging is written in plain UK English aimed at homeowners and decision-makers ready to call—never padded filler text.',
                  },
                  {
                    title: 'Full Ownership on Handover',
                    desc: 'Your domain, hosting, WordPress admin access, and analytics stay under your name. Ongoing maintenance is always optional.',
                  },
                ].map((item) => (
                  <div key={item.title} className={`rounded-xl p-5 ${heroMixedCard}`}>
                    <h3 className="font-heading text-base font-bold text-[#052A44]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="/about"
                onClick={(e) => handleLink(e, '/about')}
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
              >
                Read full About profile
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Certifications & Technical Standards */}
      <section id="certifications" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
              Technical Standards &amp; Certifications
            </h2>
            <p className="mt-3 text-base text-[#052A44]/80">
              Every WordPress build and SEO programme is delivered against modern
              web performance, accessibility, and search-engine quality standards.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#0D9FA8]">
                  {cert.issuer}
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-[#052A44]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                  {cert.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials (Editable Verified Client Feedback Slots) */}
      <section id="testimonials" className="bg-[#C8E8F3]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
              Client Feedback &amp; Testimonials
            </h2>
            <p className="mt-3 text-base text-[#052A44]/80">
              Real client testimonials are added strictly with permission. The
              cards below are ready-to-edit slots you can update with verified
              quotes inside your site data file.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className={`flex flex-col justify-between rounded-xl p-7 ${heroMixedCard}`}
              >
                <div>
                  <Quote className="h-6 w-6 text-[#0D9FA8]" aria-hidden="true" />
                  <p className="mt-4 text-[15px] leading-relaxed text-[#052A44]/85">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-[#052A44]/12 pt-4">
                  <p className="font-heading text-sm font-bold text-[#052A44]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#052A44]/70">
                    {review.role} &middot; {review.location}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0D9FA8]">
                    {review.serviceTag}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. How I Work With Businesses */}
      <section id="process" className="bg-[#052A44] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How I Work With Businesses
            </h2>
            <p className="mt-3 text-base text-white/80">
              A clear four-stage workflow so you always know what is being built,
              what it costs, and when your website goes live.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01.',
                title: 'Discovery & Research',
                desc: 'Review your current website, search visibility, local competitors, and the exact services bringing your best enquiries.',
              },
              {
                num: '02.',
                title: 'Strategy & Planning',
                desc: 'Agree sitemap, keyword mapping, mobile wireframes, redirect plan (if redesigning), and a fixed written scope before coding begins.',
              },
              {
                num: '03.',
                title: 'Development & Optimisation',
                desc: 'Build lean WordPress templates, add structured data and metadata, compress imagery, and optimise page speed on a private staging link.',
              },
              {
                num: '04.',
                title: 'Testing & Launch',
                desc: 'Check forms, mobile tap targets, redirects, and Search Console indexing immediately on launch—followed by a plain-English handover.',
              },
            ].map((step) => (
              <div key={step.num} className={`rounded-xl p-6 ${heroDarkCard}`}>
                <p className="font-heading text-sm font-bold text-[#17C3C9] tabular-nums">
                  {step.num}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Home Page Blog Section (3 Illustrated Articles) */}
      <section id="blog" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                Latest WordPress &amp; SEO Guides
              </h2>
              <p className="mt-3 text-base text-[#052A44]/80">
                Practical advice on mobile conversion, technical WordPress SEO,
                and compliant local search visibility.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleLink(e, '/blog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 whitespace-nowrap shrink-0 hover:text-[#0D9FA8]"
            >
              View all articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className={`flex flex-col overflow-hidden rounded-xl ${heroMixedCard}`}
              >
                <SmartImage
                  src={post.image ?? SITE_IMAGES.projectTechnicalSeo}
                  alt={post.imageAlt ?? post.title}
                  aspectClass="aspect-[16/10]"
                  fallbackTitle={post.title}
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#052A44]/70">
                      {post.category} <span aria-hidden="true">&middot;</span>{' '}
                      {post.date} <span aria-hidden="true">&middot;</span>{' '}
                      {post.readTime}
                    </p>
                    <h3 className="mt-2.5 font-heading text-lg font-bold leading-snug text-[#052A44]">
                      <a
                        href={post.href}
                        onClick={(e) => handleLink(e, post.href)}
                        className="hover:text-[#0D9FA8]"
                      >
                        {post.title}
                      </a>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#052A44]/80">
                      {post.summary}
                    </p>
                  </div>
                  <a
                    href={post.href}
                    onClick={(e) => handleLink(e, post.href)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Supporting Businesses in Brighton & Hove and Across the UK */}
      <section id="areas-served" className="bg-[#DFFBFA]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
                Supporting Businesses in Brighton &amp; Hove and Across the UK
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#052A44]/80">
                I partner closely with businesses across Brighton &amp; Hove,
                East Sussex, and West Sussex—including Worthing, Lewes, Shoreham,
                Burgess Hill, Haywards Heath, and Eastbourne—while working
                smoothly online with service companies anywhere in the UK.
              </p>
              <div className="mt-6 flex flex-wrap gap-6">
                <a
                  href="/locations/brighton-and-hove"
                  onClick={(e) => handleLink(e, '/locations/brighton-and-hove')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
                >
                  Brighton &amp; Hove SEO &amp; Web Design
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/locations/sussex"
                  onClick={(e) => handleLink(e, '/locations/sussex')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
                >
                  East &amp; West Sussex Coverage
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={`rounded-xl p-7 lg:col-span-6 ${heroMixedCard}`}>
              <h3 className="font-heading text-lg font-bold text-[#052A44]">
                Key Regions Covered
              </h3>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="border-t border-[#052A44]/12 pt-3">
                  <dt className="text-sm font-semibold text-[#052A44]">
                    Brighton &amp; Hove
                  </dt>
                  <dd className="mt-1 text-sm text-[#052A44]/80">
                    Kemptown, Seven Dials, Preston Park, Patcham, Hove, Portslade
                  </dd>
                </div>
                <div className="border-t border-[#052A44]/12 pt-3">
                  <dt className="text-sm font-semibold text-[#052A44]">
                    East Sussex
                  </dt>
                  <dd className="mt-1 text-sm text-[#052A44]/80">
                    Lewes, Peacehaven, Newhaven, Seaford, Eastbourne, Uckfield
                  </dd>
                </div>
                <div className="border-t border-[#052A44]/12 pt-3">
                  <dt className="text-sm font-semibold text-[#052A44]">
                    West Sussex
                  </dt>
                  <dd className="mt-1 text-sm text-[#052A44]/80">
                    Shoreham-by-Sea, Lancing, Worthing, Burgess Hill, Haywards Heath
                  </dd>
                </div>
                <div className="border-t border-[#052A44]/12 pt-3">
                  <dt className="text-sm font-semibold text-[#052A44]">
                    UK-Wide Remote
                  </dt>
                  <dd className="mt-1 text-sm text-[#052A44]/80">
                    Independent trades and SMEs across England, Scotland &amp; Wales
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Frequently Asked Questions */}
      <section id="faq" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#052A44] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#052A44]/80">
            Straight answers on working together, WordPress ownership, timelines,
            and Google Business Profile eligibility.
          </p>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 14. Final Conversion CTA */}
      <section id="get-started" className="bg-[#052A44] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Improve Your Website and Google Visibility?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Send over your website address and I will review your mobile speed,
            crawlability, and local search gaps manually—then reply with honest,
            prioritised next steps. No obligation and no pushy sales scripts.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="/free-seo-audit"
              onClick={(e) => handleLink(e, '/free-seo-audit')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#17C3C9] px-7 py-3 text-base font-semibold text-[#052A44] whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0D9FA8]"
            >
              Get a Free SEO Audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 px-7 py-3 text-base font-semibold text-white whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
