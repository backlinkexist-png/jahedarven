import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Check,
  Clock,
  Flame,
  Layers,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import FaqAccordion from './FaqAccordion';
import { EditorialVisualCard, SmartImage } from './ProjectVisual';
import { SITE_IMAGES } from '../config/site';
import {
  BLOG_POSTS,
  BRAND,
  BlogPost,
  TECHNICAL_STANDARDS,
  EXPERIENCE_STATS,
  EXPERIENCE_TIMELINE,
  INDUSTRY_NAV,
  INDUSTRIES_DATA,
  IndustryItem,
  LOCATIONS_DATA,
  PROJECT_BLUEPRINTS,
  ProjectBlueprint,
  SERVICES_DATA,
  ServiceItem,
} from '../data/siteData';

interface NavHandler {
  onNavigate: (href: string) => void;
}

const heroMixedCard =
  'group border border-[#052A44]/15 bg-gradient-to-br from-[#EAF3F8] via-[#E1EEF5] to-[#D4E6F1] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#17C3C9] hover:from-[#F0F7FB] hover:to-[#DCECF4] hover:shadow-xl hover:shadow-[#052A44]/12';

const heroDarkCard =
  'border border-[#17C3C9]/20 bg-gradient-to-br from-[#073352] to-[#042136] transition-all duration-200 hover:-translate-y-1 hover:border-[#17C3C9]/70';

function ClosingCtaBand({ onNavigate }: NavHandler) {
  return (
    <section className="bg-[#052A44] py-14 text-white sm:py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Ready for a faster website that brings genuine enquiries?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          Request a manual, no-obligation review of your WordPress setup, speed,
          and local search visibility.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/free-seo-audit"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/free-seo-audit');
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0D9FA8]"
          >
            Get a Free SEO Audit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

/* ===========================
   SERVICES HUB
   =========================== */
export function ServicesHubPage({ onNavigate }: NavHandler) {
  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
        ]}
        onNavigate={onNavigate}
      />
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              WordPress &middot; Technical SEO &middot; Local Visibility
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              WordPress Development &amp; SEO Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              Practical development, redesign, speed tuning, and search visibility
              services built for Brighton &amp; Hove and UK small businesses that
              want steady, qualified enquiries.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl">
              <SmartImage
                src={SITE_IMAGES.projectBusiness}
                alt="WordPress development and business website design showcase"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold text-[#052A44]">
              All 8 Specialist Services
            </h2>
            <p className="mt-3 text-base text-[#052A44]/80">
              Choose a focused standalone fix or combine WordPress development
              with ongoing technical and local SEO.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICES_DATA.map((service, index) => (
              <article
                key={service.slug}
                className={`flex flex-col overflow-hidden rounded-xl ${heroMixedCard}`}
              >
                <SmartImage
                  src={service.image}
                  alt={service.imageAlt}
                  aspectClass="aspect-[16/9]"
                  fallbackTitle={service.title}
                />
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="text-xs font-semibold text-[#0D9FA8] tabular-nums">
                      0{index + 1}. Service
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-bold text-[#052A44]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#052A44]/80">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-sm text-[#052A44]/80">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={service.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.href);
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
                  >
                    Explore full deliverables
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   SERVICE DETAIL (Full 9-Section Blueprint)
   =========================== */
export function ServiceDetailPage({
  service,
  onNavigate,
}: { service: ServiceItem } & NavHandler) {
  const relatedProject =
    PROJECT_BLUEPRINTS.find((p) => p.slug === service.relatedProjectSlug) ??
    PROJECT_BLUEPRINTS[0];
  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: service.title, href: service.href },
        ]}
        onNavigate={onNavigate}
      />

      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              Brighton &amp; Hove &middot; Sussex &middot; UK Remote
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {service.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl">
              <SmartImage
                src={service.image}
                alt={service.imageAlt}
                aspectClass="aspect-[4/3]"
                fallbackTitle={service.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Buyer Pain Points */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
              Common Problems This Service Fixes
            </h2>
            <p className="mt-2.5 text-base text-[#052A44]/80">
              Signs your business is losing visibility or enquiries right now.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.painPoints.map((pain) => (
              <div key={pain.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <AlertCircle className="h-5 w-5 text-[#0D9FA8]" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-[#052A44]">
                  {pain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                  {pain.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Exact Deliverables + Ideal For */}
      <section className="bg-[#DFFBFA]/55 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
                Exact Deliverables — What Is Included
              </h2>
              <p className="mt-3 text-base text-[#052A44]/80">{service.outcome}</p>
              <ul className="mt-6 space-y-3.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-3 rounded-lg p-4 text-[15px] text-[#052A44]/90 ${heroMixedCard}`}
                  >
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className={`rounded-xl p-7 lg:col-span-5 ${heroMixedCard}`}>
              <h3 className="font-heading text-xl font-bold text-[#052A44]">
                Who This Service Is Ideal For
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#052A44]/85">
                {service.idealFor}
              </p>
              <div className="mt-6 border-t border-[#052A44]/12 pt-5">
                <h4 className="font-heading text-base font-bold text-[#052A44]">
                  Related Pages
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <a
                      href="/locations/brighton-and-hove"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/locations/brighton-and-hove');
                      }}
                      className="font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4 hover:text-[#0D9FA8]"
                    >
                      Brighton &amp; Hove Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="/locations/sussex"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/locations/sussex');
                      }}
                      className="font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4 hover:text-[#0D9FA8]"
                    >
                      East &amp; West Sussex Coverage
                    </a>
                  </li>
                  <li>
                    <a
                      href="/industry/plumbing-heating"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/industry/plumbing-heating');
                      }}
                      className="font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4 hover:text-[#0D9FA8]"
                    >
                      Plumbing &amp; Heating Trade Hub
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. How It Drives Enquiries */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            How {service.title} Drives Enquiries &amp; Search Visibility
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.enquiryImpact.map((impact) => (
              <div key={impact.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <h3 className="font-heading text-lg font-bold text-[#052A44]">
                  {impact.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#052A44]/80">
                  {impact.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Implementation Steps */}
      <section className="bg-[#052A44] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
            How Delivery Works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, i) => (
              <div key={step.title} className={`rounded-xl p-6 ${heroDarkCard}`}>
                <p className="font-heading text-sm font-bold text-[#17C3C9] tabular-nums">
                  0{i + 1}.
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Related Blueprint / Mini Case Scope */}
      <section className="bg-[#C8E8F3]/40 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Representative Project Blueprint
          </h2>
          <div className={`mt-7 grid items-center overflow-hidden rounded-xl lg:grid-cols-12 ${heroMixedCard}`}>
            <div className="lg:col-span-5">
              {relatedProject.image ? (
                <SmartImage
                  src={relatedProject.image}
                  alt={relatedProject.imageAlt ?? relatedProject.title}
                  aspectClass="aspect-[4/3]"
                  fallbackTitle={relatedProject.title}
                />
              ) : (
                <EditorialVisualCard
                  variant={relatedProject.visualVariant ?? 'speed-audit'}
                  title={relatedProject.title}
                />
              )}
            </div>
            <div className="p-7 lg:col-span-7">
              <p className="text-xs font-semibold text-[#0D9FA8]">
                {relatedProject.category} &middot; {relatedProject.timeline}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-[#052A44]">
                {relatedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#052A44]/85">
                {relatedProject.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#052A44]/80">
                <span className="font-semibold text-[#052A44]">Outcome standard:</span>{' '}
                {relatedProject.outcome}
              </p>
              <a
                href={relatedProject.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(relatedProject.href);
                }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
              >
                Read full blueprint
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Related Services */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
            Related Services
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {otherServices.map((other) => (
              <article key={other.slug} className={`flex flex-col justify-between rounded-xl p-6 ${heroMixedCard}`}>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#052A44]">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#052A44]/80">{other.summary}</p>
                </div>
                <a
                  href={other.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(other.href);
                  }}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      {service.faqs.length > 0 && (
        <section className="bg-[#DFFBFA]/40 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </section>
      )}

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   INDUSTRY HUB (Plumbing & Heating)
   =========================== */
export function IndustryIndexPage({ onNavigate }: NavHandler) {
  const industryPages = INDUSTRY_NAV.filter((item) => item.href !== '/industry');

  return (
    <>
      <Breadcrumb
        items={[{ name: 'Home', href: '/' }, { name: 'Industries', href: '/industry' }]}
        onNavigate={onNavigate}
      />
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#17C3C9]">Industries served remotely</p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            WordPress Development &amp; SEO by Industry
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Explore practical website and search guidance for service businesses, with a dedicated section for plumbing, heating, and gas engineering.
          </p>
        </div>
      </section>
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {industryPages.map((item) => (
            <article key={item.href} className={`rounded-xl p-6 ${heroMixedCard}`}>
              <h2 className="font-heading text-xl font-bold text-[#052A44]">{item.label}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">{item.description}</p>
              <a
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.href);
                }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4"
              >
                Explore this industry <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

export function IndustryHubPage({ onNavigate }: NavHandler) {
  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Industries', href: '/industry' },
          { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' },
        ]}
        onNavigate={onNavigate}
      />

      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">Specialist Trade Sector</p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              Web Design &amp; SEO for Plumbing, Heating &amp; Gas Engineers
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              Fast mobile websites and practical local search visibility engineered
              for homeowners searching urgently for reliable plumbers, heating
              engineers, and Gas Safe professionals across the UK.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free Trade SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl">
              <SmartImage
                src={SITE_IMAGES.projectPlumbing}
                alt="UK plumbing and heating trade website shown on laptop and phone"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Trade Websites Need Specialist Structure */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
              Built for How Homeowners Actually Call Trades
            </h2>
            <p className="mt-3 text-base text-[#052A44]/80">
              Trade buyers behave differently from office software shoppers—clarity,
              trust, and mobile speed decide who gets the ring.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: Wrench, title: 'Urgent Mobile Usability', desc: 'Visible phone numbers and concise quote forms prevent frustrated emergency callers tapping back to Google.' },
              { icon: ShieldCheck, title: 'Visible Safety Proof', desc: 'Genuine Gas Safe numbers, insurance details, and honest guarantees sit right where homeowners check first.' },
              { icon: Flame, title: 'Year-Round Service Mix', desc: 'Target planned boiler servicing, upgrades, and CP12 checks alongside urgent breakdown repairs.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#052A44]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. All 4 Specialist Pages */}
      <section className="bg-[#C8E8F3]/45 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Specialist Plumbing &amp; Heating Services
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {INDUSTRIES_DATA.map((item) => (
              <article
                key={item.slug}
                className={`flex flex-col overflow-hidden rounded-xl ${heroMixedCard}`}
              >
                <SmartImage
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClass="aspect-[16/9]"
                  fallbackTitle={item.title}
                />
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-[#052A44]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#052A44]/80">
                      {item.summary}
                    </p>
                  </div>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4 hover:text-[#0D9FA8]"
                  >
                    Explore full breakdown
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Regional Note */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm leading-relaxed text-[#052A44]/80">
            Covering plumbers and heating engineers across{' '}
            <a
              href="/locations/brighton-and-hove"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/locations/brighton-and-hove');
              }}
              className="font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4"
            >
              Brighton &amp; Hove
            </a>
            ,{' '}
            <a
              href="/locations/sussex"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/locations/sussex');
              }}
              className="font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4"
            >
              East &amp; West Sussex
            </a>
            , and remotely across the UK. Google Business Profile optimisation is
            offered strictly to eligible, verifiable businesses.
          </p>
        </div>
      </section>

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   INDUSTRY DETAIL (Full Blueprint)
   =========================== */
export function IndustryDetailPage({
  industry,
  onNavigate,
}: { industry: IndustryItem } & NavHandler) {
  const relatedProject =
    PROJECT_BLUEPRINTS.find((p) => p.slug === industry.relatedProjectSlug) ??
    PROJECT_BLUEPRINTS[0];
  const siblingIndustries = INDUSTRIES_DATA.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Plumbing & Heating', href: '/industry/plumbing-heating' },
          { name: industry.title, href: industry.href },
        ]}
        onNavigate={onNavigate}
      />

      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              Plumbing, Heating &amp; Gas Safe Specialist
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              {industry.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {industry.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl">
              <SmartImage
                src={industry.image}
                alt={industry.imageAlt}
                aspectClass="aspect-[4/3]"
                fallbackTitle={industry.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pain Points */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Why Trade Businesses Lose Calls Online
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {industry.painPoints.map((pain) => (
              <div key={pain.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <AlertCircle className="h-5 w-5 text-[#0D9FA8]" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-[#052A44]">
                  {pain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                  {pain.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Deliverables & Enquiry Impact */}
      <section className="bg-[#DFFBFA]/55 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
                Key Deliverables
              </h2>
              <p className="mt-3 text-base text-[#052A44]/80">{industry.outcome}</p>
              <ul className="mt-6 space-y-3">
                {industry.deliverables.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-3 rounded-lg p-4 text-[15px] text-[#052A44]/90 ${heroMixedCard}`}
                  >
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
                How It Generates Calls
              </h2>
              {industry.enquiryImpact.map((impact) => (
                <div key={impact.title} className={`rounded-xl p-5 ${heroMixedCard}`}>
                  <h3 className="font-heading text-base font-bold text-[#052A44]">
                    {impact.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#052A44]/80">
                    {impact.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Steps */}
      <section className="bg-[#052A44] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
            Implementation Steps
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industry.steps.map((step, i) => (
              <div key={step.title} className={`rounded-xl p-6 ${heroDarkCard}`}>
                <p className="font-heading text-sm font-bold text-[#17C3C9] tabular-nums">
                  0{i + 1}.
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Related Blueprint + Sibling Pages */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
            Related Trade Blueprint &amp; Services
          </h2>
          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <div className={`overflow-hidden rounded-xl lg:col-span-6 ${heroMixedCard}`}>
              <SmartImage
                src={relatedProject.image ?? SITE_IMAGES.projectPlumbing}
                alt={relatedProject.imageAlt ?? relatedProject.title}
                aspectClass="aspect-[16/9]"
              />
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-[#052A44]">
                  {relatedProject.title}
                </h3>
                <p className="mt-2 text-sm text-[#052A44]/80">{relatedProject.summary}</p>
                <a
                  href={relatedProject.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(relatedProject.href);
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4"
                >
                  View blueprint
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-6">
              {siblingIndustries.map((sib) => (
                <a
                  key={sib.slug}
                  href={sib.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(sib.href);
                  }}
                  className={`flex items-center justify-between rounded-xl p-5 ${heroMixedCard}`}
                >
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#052A44]">
                      {sib.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#052A44]/75">{sib.outcome}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      {industry.faqs.length > 0 && (
        <section className="bg-[#DFFBFA]/40 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
              Common Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={industry.faqs} />
            </div>
          </div>
        </section>
      )}
      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   LOCATION PAGES (Full 7-Section Blueprint)
   =========================== */
export function LocationPage({
  area,
  onNavigate,
}: { area: 'hub' | 'brighton' | 'sussex' } & NavHandler) {
  const data = LOCATIONS_DATA[area];

  return (
    <>
      <Breadcrumb
        items={
          area === 'hub'
            ? [
                { name: 'Home', href: '/' },
                { name: 'Locations', href: '/locations' },
              ]
            : [
                { name: 'Home', href: '/' },
                { name: 'Locations', href: '/locations' },
                { name: data.crumb, href: data.href },
              ]
        }
        onNavigate={onNavigate}
      />

      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              Local Search &middot; WordPress Development &middot; UK Remote
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              {data.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {data.lead}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free Local SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl">
              <SmartImage
                src={SITE_IMAGES.heroWorkspace}
                alt={`Brighton & Hove workspace supporting ${data.crumb} businesses`}
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Local Search Landscape */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
                {data.landscapeHeading}
              </h2>
              {data.landscapeParagraphs.map((para) => (
                <p
                  key={para}
                  className="mt-4 text-[15px] leading-relaxed text-[#052A44]/80"
                >
                  {para}
                </p>
              ))}
              <p className="mt-4 text-sm font-medium text-[#052A44]/75">
                {data.tradeNote}
              </p>
            </div>
            <div className={`rounded-xl p-7 lg:col-span-5 ${heroMixedCard}`}>
              <div className="flex items-center gap-2 text-[#052A44]">
                <MapPin className="h-5 w-5 text-[#0D9FA8]" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold">{data.townsHeading}</h2>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-3 text-sm font-medium text-[#052A44]/85">
                {data.towns.map((town) => (
                  <li key={town} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>{town}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Available Remotely */}
      <section className="bg-[#DFFBFA]/55 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Services Available for {data.crumb} Businesses
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.slug}
                href={service.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(service.href);
                }}
                className={`flex flex-col justify-between rounded-xl p-5 ${heroMixedCard}`}
              >
                <div>
                  <h3 className="font-heading text-base font-bold text-[#052A44]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#052A44]/75">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0D9FA8]">
                  View details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trade Focus & Remote Workflow */}
      <section className="bg-[#052A44] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
            Simple Remote Workflow
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: '01.', t: 'Free Initial Audit', d: 'Manual review of your mobile speed, technical issues, and local visibility.' },
              { n: '02.', t: 'Fixed Written Scope', d: 'Clear pricing, sitemap, and priorities agreed before work begins.' },
              { n: '03.', t: 'Private Staging Build', d: 'Review every layout on phone and desktop without disturbing your live site.' },
              { n: '04.', t: 'Safe Launch & Support', d: 'Verified redirects, Search Console setup, and plain-English handover.' },
            ].map((step) => (
              <div key={step.n} className={`rounded-xl p-6 ${heroDarkCard}`}>
                <p className="font-heading text-sm font-bold text-[#17C3C9]">{step.n}</p>
                <h3 className="mt-2 font-heading text-lg font-bold text-white">{step.t}</h3>
                <p className="mt-2 text-sm text-white/75">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Location FAQs */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
            Local Questions &amp; Answers
          </h2>
          <div className="mt-6">
            <FaqAccordion items={data.faqs} />
          </div>
        </div>
      </section>

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   ABOUT PAGE (Full Trust & Story Blueprint)
   =========================== */
export function AboutPage({ onNavigate }: NavHandler) {
  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
        ]}
        onNavigate={onNavigate}
      />

      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              SEO Since {BRAND.seoSince} &middot; Web Dev Since {BRAND.webDevSince}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              About {BRAND.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              I started working as an SEO specialist in {BRAND.seoSince} and expanded into
              WordPress web development in {BRAND.webDevSince}. I help Brighton &amp; Hove
              and UK businesses build fast, search-ready websites that bring genuine enquiries.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/portfolio');
                }}
                className="inline-flex min-h-[48px] items-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Portfolio
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
              <SmartImage
                src={SITE_IMAGES.aboutPortrait}
                alt="Portrait of Jahed Arven, WordPress developer and SEO consultant"
                aspectClass="aspect-[3/4]"
                objectPosition="object-top"
                fallbackTitle={BRAND.name}
                loading="eager"
                fetchPriority="high"
              />
              <div className="border-t border-white/10 bg-[#031D30] px-5 py-3.5 text-center">
                <p className="font-heading text-sm font-bold text-white">{BRAND.name}</p>
                <p className="text-xs text-[#17C3C9]">{BRAND.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Trust Strip */}
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {EXPERIENCE_STATS.map((stat) => (
            <div key={stat.label} className={`rounded-xl p-5 ${heroDarkCard}`}>
              <p className="font-heading text-3xl font-extrabold text-[#17C3C9] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 font-heading text-sm font-bold text-white">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-white/70">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Career Story & Timeline */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
                Why I Combine WordPress Development &amp; Technical SEO
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#052A44]/85">
                I began my career in {BRAND.seoSince} focusing on technical SEO, keyword
                research, and local visibility. Very quickly I saw the same pattern
                across client sites: strong SEO audits sat unfinished because themes
                were slow, page builders were tangled, or developers ignored search
                structure completely.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#052A44]/85">
                In {BRAND.webDevSince}, I expanded into hands-on WordPress and front-end
                web development so I could diagnose and fix speed, layout, crawl, and
                conversion bottlenecks under one roof. That combined approach brings
                implementation and search considerations together rather than leaving
                audit recommendations with a separate developer.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {EXPERIENCE_TIMELINE.map((milestone) => (
                <article
                  key={milestone.year}
                  className={`flex flex-col gap-3 rounded-xl p-6 sm:flex-row sm:items-start sm:gap-6 ${heroMixedCard}`}
                >
                  <div className="inline-flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-[#052A44] font-heading text-sm font-extrabold text-[#17C3C9] tabular-nums">
                    {milestone.year}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#052A44]">
                      {milestone.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#052A44]/80">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Working Standards & Trust Signals */}
      <section className="bg-[#C8E8F3]/45 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
              Clear Working Standards You Can Rely On
            </h2>
            <p className="mt-2.5 text-base text-[#052A44]/80">
              Straightforward commitments applied across every audit, redesign, and
              WordPress build.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: '100% Asset Ownership',
                desc: 'Your domain, hosting account, analytics, and WordPress administrator login always stay in your business name.',
              },
              {
                title: 'No Long Lock-In Contracts',
                desc: 'Start with a standalone audit or build project. Ongoing SEO or maintenance support stays flexible without forced retainers.',
              },
              {
                title: 'Transparent Reporting',
                desc: 'Plain-English summaries showing exactly what was built, fixed, or optimised—never vague vanity spreadsheets.',
              },
              {
                title: 'Policy-Safe GBP Guidance',
                desc: 'Google Business Profile optimisation is offered strictly for eligible businesses with genuine, verifiable locations or service areas.',
              },
            ].map((item) => (
              <div key={item.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-[#052A44]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technical & SEO Stack */}
      <section className="bg-[#DFFBFA]/55 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Technical Expertise &amp; Working Standards
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TECHNICAL_STANDARDS.map((cert) => (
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

      {/* 5. Solo Consultant vs Agency */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Working With an Independent Consultant vs. an Agency
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Direct Accountability',
                desc: 'You always speak with the specialist editing your code and auditing your search data—no Chinese whispers through account managers.',
              },
              {
                title: 'No Unnecessary Overheads',
                desc: 'Your budget goes directly into faster WordPress engineering, cleaner content, and technical SEO fixes instead of office rent or pitch teams.',
              },
              {
                title: 'Honest, Policy-Safe Advice',
                desc: 'No fake traffic promises, no fabricated testimonials, and practical recommendations centred on genuine customer enquiries.',
              },
            ].map((item) => (
              <div key={item.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <h3 className="font-heading text-lg font-bold text-[#052A44]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#052A44]/80">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   PORTFOLIO & PROJECT DETAIL
   =========================== */
export function PortfolioPage({ onNavigate }: NavHandler) {
  const [filter, setFilter] = useState<'All' | ProjectBlueprint['category']>('All');
  const items =
    filter === 'All'
      ? PROJECT_BLUEPRINTS
      : PROJECT_BLUEPRINTS.filter((p) => p.category === filter);

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Portfolio', href: '/portfolio' },
        ]}
        onNavigate={onNavigate}
      />
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#17C3C9]">
            Representative scopes &middot; WordPress &amp; SEO
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            WordPress &amp; SEO Project Blueprints
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85">
            These six illustrative blueprints show possible SEO and web development
            scopes, mobile structures, and technical checklists. They are examples,
            not claimed client case studies.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCE_STATS.map((stat) => (
              <div key={stat.label} className={`rounded-xl p-5 ${heroDarkCard}`}>
                <p className="font-heading text-2xl font-extrabold text-[#17C3C9] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-bold text-white">{stat.label}</p>
                <p className="mt-0.5 text-xs text-white/70">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {(['All', 'WordPress Builds', 'Technical SEO', 'Plumbing & Heating'] as const).map(
                (opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      filter === opt
                        ? 'bg-[#052A44] text-white'
                        : 'border border-[#052A44]/15 bg-[#EAF3F8] text-[#052A44] hover:bg-[#DFFBFA]'
                    }`}
                  >
                    {opt}
                  </button>
                )
              )}
            </div>
            <p className="text-xs font-medium text-[#052A44]/70 tabular-nums">
              Showing {items.length} of {PROJECT_BLUEPRINTS.length} detailed scopes
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((project) => (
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
                    <p className="text-xs font-semibold text-[#0D9FA8]">
                      {project.category} &middot; {project.scopeLabel}
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-bold text-[#052A44]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#052A44]/85">
                      {project.summary}
                    </p>
                    <p className="mt-3 border-t border-[#052A44]/10 pt-3 text-xs leading-relaxed text-[#052A44]/75">
                      <span className="font-semibold text-[#052A44]">Challenge:</span>{' '}
                      {project.challenge}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-[#052A44]/70">
                      <span className="font-semibold text-[#052A44]">Stack:</span>{' '}
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#052A44]/12 pt-4">
                    <span className="text-xs text-[#052A44]/70 tabular-nums">
                      {project.timeline}
                    </span>
                    <a
                      href={project.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(project.href);
                      }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4 hover:text-[#0D9FA8]"
                    >
                      View full scope
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What Every Project Includes QA Strip */}
      <section className="bg-[#DFFBFA]/55 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
              Quality Checks Included on Every Build
            </h2>
            <p className="mt-2 text-sm text-[#052A44]/80 sm:text-base">
              Practical launch standards completed before your site goes live.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Technical SEO QA', desc: 'Clean canonicals, XML sitemap, schema markup, robots.txt, and heading checks.' },
              { title: 'Mobile Speed Pass', desc: 'Compressed WebP/AVIF media, trimmed scripts, and stable Core Web Vitals.' },
              { title: 'Redirect Protection', desc: 'One-to-one 301 rules safeguarding existing indexed URLs during redesigns.' },
              { title: 'Handover Documentation', desc: 'Plain-English guidance and full ownership of hosting, domain, and admin access.' },
            ].map((qa) => (
              <div key={qa.title} className={`rounded-xl p-6 ${heroMixedCard}`}>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#052A44] text-[#17C3C9]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-[#052A44]">
                  {qa.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#052A44]/80">
                  {qa.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

export function ProjectDetailPage({
  project,
  onNavigate,
}: { project: ProjectBlueprint } & NavHandler) {
  const relatedProjects = PROJECT_BLUEPRINTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Portfolio', href: '/portfolio' },
          { name: project.title, href: project.href },
        ]}
        onNavigate={onNavigate}
      />
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-sm text-[#17C3C9]">
              {project.category} &middot; {project.scopeLabel} &middot; {project.timeline}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base text-white/85">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#17C3C9] px-5 py-2.5 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Request Similar Scope
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/15">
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
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#052A44]">
                  Common Challenge
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#052A44]/80">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#052A44]">
                  Execution Checklist
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.execution.map((step) => (
                    <li
                      key={step}
                      className={`flex items-start gap-3 rounded-lg p-4 text-[15px] text-[#052A44]/85 ${heroMixedCard}`}
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`rounded-xl p-6 ${heroMixedCard}`}>
                <h2 className="font-heading text-lg font-bold text-[#052A44]">
                  Intended Outcome
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#052A44]/85">
                  {project.outcome}
                </p>
              </div>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className={`rounded-xl p-6 ${heroMixedCard}`}>
                <h2 className="font-heading text-lg font-bold text-[#052A44]">
                  Deliverables &amp; Stack
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#052A44]/85">
                  {project.stack.map((tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-[#052A44]/12 pt-4">
                  <p className="text-xs font-semibold text-[#052A44]/70">Timeline</p>
                  <p className="mt-1 text-sm font-bold text-[#052A44]">{project.timeline}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#DFFBFA]/45 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
            Related Project Blueprints
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <article key={rel.slug} className={`flex flex-col justify-between rounded-xl p-6 ${heroMixedCard}`}>
                <div>
                  <p className="text-xs font-semibold text-[#0D9FA8]">{rel.category}</p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#052A44]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#052A44]/80">{rel.summary}</p>
                </div>
                <a
                  href={rel.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.href);
                  }}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                >
                  View scope
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

/* ===========================
   BLOG INDEX & DETAIL
   =========================== */
export function BlogIndexPage({ onNavigate }: NavHandler) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogPost['category']>('All');
  const categories: ('All' | BlogPost['category'])[] = [
    'All',
    'Plumbing & Heating',
    'Technical SEO',
    'Local SEO',
    'WordPress',
  ];

  const featured = BLOG_POSTS[0];
  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog' },
        ]}
        onNavigate={onNavigate}
      />
      <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#17C3C9]">
            Practical guides &middot; WordPress, technical SEO &amp; local visibility
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            WordPress &amp; Technical SEO Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85">
            Practical UK guides covering mobile conversions, technical WordPress SEO,
            website redesign safety, and compliant local visibility, with actionable
            steps rather than unsupported performance claims.
          </p>
        </div>
      </section>

      {/* Featured Guide Spotlight */}
      <section className="bg-[#DFFBFA]/45 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0D9FA8]">
            Featured Guide
          </p>
          <article className={`mt-3 grid items-center overflow-hidden rounded-2xl lg:grid-cols-12 ${heroMixedCard}`}>
            <div className="lg:col-span-6">
              <SmartImage
                src={featured.image ?? SITE_IMAGES.projectPlumbing}
                alt={featured.imageAlt ?? featured.title}
                aspectClass="aspect-[16/10]"
                fallbackTitle={featured.title}
              />
            </div>
            <div className="p-7 lg:col-span-6 lg:p-10">
              <p className="text-xs font-semibold text-[#052A44]/75">
                {featured.category} &middot; {featured.date} &middot; {featured.readTime}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
                <a
                  href={featured.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(featured.href);
                  }}
                  className="hover:text-[#0D9FA8]"
                >
                  {featured.title}
                </a>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#052A44]/85">
                {featured.summary}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-[#052A44]/80">
                {featured.takeaways.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={featured.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(featured.href);
                }}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#052A44] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16405E]"
              >
                Read featured guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Category Filter & Full Article Grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#052A44] text-white'
                      : 'border border-[#052A44]/15 bg-[#EAF3F8] text-[#052A44] hover:bg-[#DFFBFA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs font-medium text-[#052A44]/70 tabular-nums">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'guide' : 'guides'}
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className={`flex flex-col overflow-hidden rounded-xl ${heroMixedCard}`}
              >
                <SmartImage
                  src={post.image ?? SITE_IMAGES.projectTechnicalSeo}
                  alt={post.imageAlt ?? post.title}
                  aspectClass="aspect-[16/10]"
                  fallbackTitle={post.title}
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#052A44]/70">
                      {post.category} &middot; {post.date}
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-bold leading-snug text-[#052A44]">
                      <a
                        href={post.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(post.href);
                        }}
                        className="hover:text-[#0D9FA8]"
                      >
                        {post.title}
                      </a>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#052A44]/80">
                      {post.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#052A44]/12 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#052A44]/70">
                      <Clock className="h-3.5 w-3.5 text-[#0D9FA8]" aria-hidden="true" />
                      {post.readTime} &middot; {post.takeaways.length} takeaways
                    </span>
                    <a
                      href={post.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(post.href);
                      }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4 hover:text-[#0D9FA8]"
                    >
                      Read
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}

export function BlogDetailPage({
  post,
  onNavigate,
}: { post: BlogPost } & NavHandler) {
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog' },
          { name: post.title, href: post.href },
        ]}
        onNavigate={onNavigate}
      />
      <article>
        <section className="bg-gradient-to-br from-[#031D30] via-[#052A44] to-[#083B57] py-14 text-white sm:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#17C3C9]">
                {post.category} &middot; {post.date} &middot; {post.readTime}
              </p>
              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                {post.title}
              </h1>
              <p className="mt-4 text-base text-white/85">{post.summary}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15">
                <SmartImage
                  src={post.image ?? SITE_IMAGES.projectTechnicalSeo}
                  alt={post.imageAlt ?? post.title}
                  aspectClass="aspect-[16/10]"
                  fallbackTitle={post.title}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className={`rounded-xl p-6 ${heroMixedCard}`}>
              <h2 className="font-heading text-lg font-bold text-[#052A44]">
                Key takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#052A44]/85">
                {post.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 space-y-8">
              {post.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="font-heading text-2xl font-bold text-[#052A44]">
                    {sec.heading}
                  </h2>
                  {sec.body.map((para) => (
                    <p
                      key={para}
                      className="mt-3 text-[15px] leading-relaxed text-[#052A44]/85"
                    >
                      {para}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Inline Free SEO Audit Box */}
            <div className={`mt-12 rounded-xl p-7 ${heroDarkCard}`}>
              <h2 className="font-heading text-xl font-bold text-white">
                Want me to check these issues on your own website?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Request a free manual audit covering mobile speed, technical SEO
                blockers, and local search visibility—no obligation.
              </p>
              <a
                href="/free-seo-audit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/free-seo-audit');
                }}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#17C3C9] px-5 py-2.5 text-sm font-semibold text-[#052A44] hover:bg-[#0D9FA8]"
              >
                Get a Free SEO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Upgraded Author Box */}
            <div className={`mt-10 flex flex-col gap-5 rounded-xl p-6 sm:flex-row sm:items-center ${heroMixedCard}`}>
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#052A44]/20">
                <SmartImage
                  src={SITE_IMAGES.aboutPortrait}
                  alt={BRAND.name}
                  aspectClass="aspect-square"
                  objectPosition="object-top"
                />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-[#052A44]">
                  Written by {BRAND.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#052A44]/80">
                  SEO specialist since {BRAND.seoSince} and WordPress developer since{' '}
                    {BRAND.webDevSince}, working across technical SEO, speed optimisation,
                    and UK service-business websites.
                </p>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#052A44] underline decoration-[#17C3C9] underline-offset-4 hover:text-[#0D9FA8]"
                >
                  Learn more about Jahed
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>

      {/* Related Guides */}
      <section className="bg-[#DFFBFA]/45 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44]">
            Related Articles
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {relatedPosts.map((rel) => (
              <article
                key={rel.slug}
                className={`flex flex-col justify-between rounded-xl p-6 ${heroMixedCard}`}
              >
                <div>
                  <p className="text-xs font-semibold text-[#0D9FA8]">
                    {rel.category} &middot; {rel.readTime}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#052A44]">
                    <a
                      href={rel.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(rel.href);
                      }}
                      className="hover:text-[#0D9FA8]"
                    >
                      {rel.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-[#052A44]/80">{rel.summary}</p>
                </div>
                <a
                  href={rel.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.href);
                  }}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#052A44] hover:text-[#0D9FA8]"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand onNavigate={onNavigate} />
    </>
  );
}
