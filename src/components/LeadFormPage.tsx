import { useState } from 'react';
import { ArrowRight, CheckCircle2, LoaderCircle, Mail, ShieldCheck } from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import FaqAccordion from './FaqAccordion';
import { SmartImage } from './ProjectVisual';
import WhatsAppIcon from './WhatsAppIcon';
import { SITE_IMAGES, WHATSAPP_CONTACT, getWhatsAppUrl } from '../config/site';
import { BRAND, FaqItem } from '../data/siteData';

interface LeadFormPageProps {
  mode: 'audit' | 'contact';
  onNavigate: (href: string) => void;
}

const AUDIT_FAQS: FaqItem[] = [
  {
    question: 'Is the SEO audit really free?',
    answer:
      'Yes. I review your website manually and send prioritised recommendations covering mobile speed, indexing, technical issues, and local visibility—with no obligation to hire me.',
  },
  {
    question: 'How long will it take to hear back?',
    answer:
      'I typically reply within two working days with clear notes and practical next steps tailored to your website.',
  },
  {
    question: 'Do I need to give you WordPress login access?',
    answer:
      'No. Your initial audit is completed using publicly visible pages, performance checks, and search results. Passwords are never needed to review your site.',
  },
];

const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'Can we discuss a website rebuild before requesting an audit?',
    answer:
      'Of course. Share a brief note about your business, what is frustrating you about your current site, and your ideal timeline.',
  },
  {
    question: 'Where do you work with clients?',
    answer:
      'I focus on Brighton & Hove and East & West Sussex, and collaborate smoothly online with businesses throughout the United Kingdom.',
  },
];

export default function LeadFormPage({ mode, onNavigate }: LeadFormPageProps) {
  const isAudit = mode === 'audit';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [businessType, setBusinessType] = useState('Plumbing, Heating or Gas');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (isAudit) {
      const cleanedUrl = website.trim();
      if (!cleanedUrl || !/^https?:\/\/.+\..+|^[\w-]+\.[\w.-]+/.test(cleanedUrl)) {
        nextErrors.website = 'Please enter your website URL (e.g. yourbusiness.co.uk).';
      }
    } else if (message.trim().length < 10) {
      nextErrors.message = 'Please add a short note about how I can help.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');
    const companyWebsite = new FormData(event.currentTarget).get('companyWebsite');
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, name, email, website, businessType, message, companyWebsite }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? 'Your message could not be sent. Please try again.');
      }

      setSubmitted(true);
      if (window.analyticsAllowed) {
        window.gtag?.('event', 'generate_lead', {
          form_name: isAudit ? 'free_seo_audit' : 'contact',
        });
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Your message could not be sent. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setWebsite('');
    setBusinessType('Plumbing, Heating or Gas');
    setMessage('');
    setErrors({});
    setSubmitted(false);
    setSubmitError('');
  };

  const pageTitle = isAudit
    ? 'Get a Free WordPress & SEO Audit'
    : 'Contact Jahed Arven';
  const crumbLabel = isAudit ? 'Free SEO Audit' : 'Contact';
  const faqs = isAudit ? AUDIT_FAQS : CONTACT_FAQS;

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: crumbLabel, href: isAudit ? '/free-seo-audit' : '/contact' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="bg-[#052A44] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#17C3C9]">
              Brighton &amp; Hove &middot; Sussex &middot; UK Remote
            </p>
            <h1 className="mt-3 max-w-2xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {pageTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {isAudit
                ? 'Send your website address and I will manually check crawlability, mobile speed, service-page structure, and local SEO gaps—then reply with plain-English priorities.'
                : 'Questions about a custom WordPress build, redesign, speed fix, or SEO support? Send a short message below and I will respond personally.'}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15">
              <SmartImage
                src={isAudit ? SITE_IMAGES.projectTechnicalSeo : SITE_IMAGES.heroWorkspace}
                alt={
                  isAudit
                    ? 'Manual technical SEO and Core Web Vitals audit workspace'
                    : 'WordPress development and SEO workspace'
                }
                aspectClass="aspect-[16/10]"
                loading="eager"
                fetchPriority="high"
                fallbackTitle={pageTitle}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div
                  role="status"
                  className="rounded-xl border border-[#17C3C9] bg-[#DFFBFA]/55 p-8"
                >
                  <div className="flex items-center gap-3 text-[#052A44]">
                    <CheckCircle2 className="h-6 w-6 text-[#0D9FA8]" aria-hidden="true" />
                    <h2 className="font-heading text-2xl font-bold">
                      {isAudit ? 'Audit request sent' : 'Message sent'}
                    </h2>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#052A44]/85">
                    Thank you, <span className="font-semibold">{name}</span>. Your{' '}
                    {isAudit ? 'audit request' : 'message'} has been sent. Jahed will reply
                    to {email}. You can also email{' '}
                    <a href={`mailto:${BRAND.email}`} className="font-semibold underline">
                      {BRAND.email}
                    </a>{' '}
                    if you need to add anything.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[44px] rounded-lg border border-[#052A44]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#052A44] hover:bg-[#DFFBFA]/60 focus-visible:outline-2 focus-visible:outline-[#17C3C9]"
                    >
                      Submit another enquiry
                    </button>
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/');
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#052A44] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16405E]"
                    >
                      Back to Home
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl border border-[#052A44]/12 bg-white p-6 sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[10000px] h-px w-px overflow-hidden"
                  >
                    <label htmlFor="company-website">Leave this field blank</label>
                    <input id="company-website" name="companyWebsite" tabIndex={-1} autoComplete="off" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-[#052A44]">
                    {isAudit ? 'Tell me about your website' : 'Send a message'}
                  </h2>
                  <p className="mt-2 text-sm text-[#052A44]/75">
                    All fields marked required help me give you a relevant, useful reply.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-sm font-semibold text-[#052A44]"
                      >
                        Your name *
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'lead-name-error' : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#052A44]/20 bg-white px-3.5 py-2.5 text-sm text-[#052A44] placeholder:text-[#052A44]/40 focus:border-[#052A44] focus:outline-2 focus:outline-offset-0 focus:outline-[#17C3C9]"
                        placeholder="e.g. Mark Davies"
                      />
                      {errors.name && (
                        <p id="lead-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-email"
                        className="block text-sm font-semibold text-[#052A44]"
                      >
                        Email address *
                      </label>
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'lead-email-error' : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#052A44]/20 bg-white px-3.5 py-2.5 text-sm text-[#052A44] placeholder:text-[#052A44]/40 focus:border-[#052A44] focus:outline-2 focus:outline-offset-0 focus:outline-[#17C3C9]"
                        placeholder="you@company.co.uk"
                      />
                      {errors.email && (
                        <p id="lead-email-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-website"
                        className="block text-sm font-semibold text-[#052A44]"
                      >
                        Website URL {isAudit ? '*' : '(optional)'}
                      </label>
                      <input
                        id="lead-website"
                        name="website"
                        type="url"
                        required={isAudit}
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        aria-invalid={Boolean(errors.website)}
                        aria-describedby={errors.website ? 'lead-website-error' : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#052A44]/20 bg-white px-3.5 py-2.5 text-sm text-[#052A44] placeholder:text-[#052A44]/40 focus:border-[#052A44] focus:outline-2 focus:outline-offset-0 focus:outline-[#17C3C9]"
                        placeholder="https://yourbusiness.co.uk"
                      />
                      {errors.website && (
                        <p id="lead-website-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.website}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-type"
                        className="block text-sm font-semibold text-[#052A44]"
                      >
                        Business type
                      </label>
                      <select
                        id="lead-type"
                        name="businessType"
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#052A44]/20 bg-white px-3.5 py-2.5 text-sm text-[#052A44] focus:border-[#052A44] focus:outline-2 focus:outline-offset-0 focus:outline-[#17C3C9]"
                      >
                        <option>Plumbing, Heating or Gas</option>
                        <option>Local Trade / Home Services</option>
                        <option>Professional Services / B2B</option>
                        <option>Brighton &amp; Hove Local Business</option>
                        <option>Other UK SME</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="lead-message"
                      className="block text-sm font-semibold text-[#052A44]"
                    >
                      Main goal or issue {isAudit ? '(optional)' : '*'}
                    </label>
                    <textarea
                      id="lead-message"
                      name="message"
                      rows={4}
                      required={!isAudit}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'lead-message-error' : undefined}
                      className="mt-1.5 w-full rounded-lg border border-[#052A44]/20 bg-white px-3.5 py-2.5 text-sm text-[#052A44] placeholder:text-[#052A44]/40 focus:border-[#052A44] focus:outline-2 focus:outline-offset-0 focus:outline-[#17C3C9]"
                      placeholder={
                        isAudit
                          ? 'e.g. Slow on mobile, redesigning soon, or wanting more boiler servicing calls in Brighton & Hove.'
                          : 'Share a short summary of your website goals and preferred timeline.'
                      }
                    />
                    {errors.message && (
                      <p id="lead-message-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    {submitError && (
                      <p role="alert" className="text-sm font-medium text-red-700 sm:basis-full">
                        {submitError}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-busy={submitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#17C3C9] px-6 py-3 text-sm font-semibold text-[#052A44] whitespace-nowrap transition-colors hover:bg-[#0D9FA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052A44]"
                    >
                      {submitting ? 'Sending...' : isAudit ? 'Request Free SEO Audit' : 'Send Message'}
                      {submitting ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#052A44]/65">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D9FA8]" aria-hidden="true" />
                      <span>Used only to respond to your enquiry; not sold or added to a marketing list.</span>
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Expectation Setting Sidebar */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#052A44]/12 bg-[#DFFBFA]/50 p-6 sm:p-7">
                <h2 className="font-heading text-xl font-bold text-[#052A44]">
                  What to expect
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#052A44]/85">
                  <li>
                    <span className="font-semibold text-[#052A44]">01. Manual check:</span>{' '}
                    I inspect your site directly on mobile and desktop—no generic software exports.
                  </li>
                  <li>
                    <span className="font-semibold text-[#052A44]">02. Clear priorities:</span>{' '}
                    Fixes are ordered by practical impact on speed, indexing, and customer enquiries.
                  </li>
                  <li>
                    <span className="font-semibold text-[#052A44]">03. Zero pressure:</span>{' '}
                    Use the notes yourself or ask for a fixed quote if you want help implementing them.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#052A44]/12 bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#052A44]">
                  <Mail className="h-5 w-5 text-[#0D9FA8]" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold">Direct Email</h2>
                </div>
                <p className="mt-2 text-sm text-[#052A44]/80">
                  Prefer to write straight from your inbox? Email{' '}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-semibold text-[#052A44] underline decoration-[#17C3C9] decoration-2 underline-offset-4"
                  >
                    {BRAND.email}
                  </a>
                  .
                </p>
                <p className="mt-3 text-xs text-[#052A44]/65">{BRAND.availability}</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#33DF72] to-[#1DB954] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#25D366]/25 transition-all hover:from-[#25D366] hover:to-[#189E47]"
                >
                  <WhatsAppIcon className="h-6 w-6 shrink-0" />
                  {WHATSAPP_CONTACT.displayLabel}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#DFFBFA]/40 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#052A44] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
