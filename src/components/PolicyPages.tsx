import Breadcrumb from './Breadcrumb';
import { BRAND } from '../data/siteData';

export type PolicyKind = 'privacy' | 'cookies' | 'terms';

const POLICIES = {
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    intro: 'This notice explains what information this website handles when you browse it or send an enquiry.',
    sections: [
      {
        title: 'Information you submit',
        paragraphs: [
          'The contact and free-audit forms ask for your name and email address. The audit form also asks for your website; either form may include a business type and message.',
          'Do not submit passwords, payment details, or other sensitive information through these forms.',
        ],
      },
      {
        title: 'How enquiries are handled',
        paragraphs: [
          `When email delivery is configured, form submissions are sent to ${BRAND.email} through Resend so Jahed can respond. This website does not currently write enquiries to a separate database.`,
          'Enquiry email may remain in the recipient mailbox and delivery-provider records according to their retention settings. Contact the email address below to ask about an enquiry or request its deletion.',
        ],
      },
      {
        title: 'Analytics',
        paragraphs: [
          'Google Analytics 4 and Google Tag Manager are optional. Their scripts are loaded only after you accept analytics in the consent panel. Google Tag Manager tags are configured in an external account and may include additional measurement destinations.',
          'You can change your choice using Cookie settings in the footer. No analytics tags are loaded when optional analytics are rejected.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          `For privacy questions about this website, email ${BRAND.email}. This website publishes service coverage, not a physical office address.`,
        ],
      },
    ],
  },
  cookies: {
    path: '/cookie-policy',
    title: 'Cookie Policy',
    intro: 'This website keeps optional analytics off until you choose to allow them.',
    sections: [
      {
        title: 'Your preference',
        paragraphs: [
          'The site stores your analytics choice in this browser using local storage. This preference record remembers whether you accepted or rejected optional analytics; it is not an analytics cookie.',
          'Use Cookie settings in the footer to change your choice. Rejecting optional analytics leaves Google tags unloaded.',
        ],
      },
      {
        title: 'Optional analytics',
        paragraphs: [
          'If you accept, Google Analytics 4 and the Google Tag Manager container are loaded. Google tags may then store or read identifiers according to the tags configured in the container and Google policies.',
          'The Google Tag Manager container ID is GTM-T55SGCTJ. Its GA4 destination is configured in the Google Tag Manager account.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [`For questions, email ${BRAND.email}.`],
      },
    ],
  },
  terms: {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions',
    intro: 'These terms cover use of this informational website. Specific service work is governed by a separate written proposal or agreement.',
    sections: [
      {
        title: 'Website information',
        paragraphs: [
          'Service descriptions and educational articles are general information, not a guarantee of search rankings, traffic, enquiries, or business results. Search engines and third-party platforms make independent decisions.',
          'Project blueprints on the portfolio pages are illustrative scopes, not claims of completed client engagements.',
        ],
      },
      {
        title: 'Service engagements',
        paragraphs: [
          'Any project scope, fees, delivery dates, ownership, support, and cancellation terms will be set out in writing and agreed before paid work begins. A website enquiry alone does not create a service contract.',
          'Do not send confidential credentials through the website forms. Access requirements should be agreed separately and shared through an appropriate secure method.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [`Questions about these website terms can be sent to ${BRAND.email}.`],
      },
    ],
  },
} satisfies Record<PolicyKind, {
  path: string;
  title: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
}>;

export default function PolicyPage({
  kind,
  onNavigate,
}: {
  kind: PolicyKind;
  onNavigate: (href: string) => void;
}) {
  const policy = POLICIES[kind];

  return (
    <>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: policy.title, href: policy.path },
        ]}
        onNavigate={onNavigate}
      />
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-semibold text-[#0D9FA8]">Last updated 26 December 2026</p>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#052A44] sm:text-4xl">
          {policy.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#052A44]/80">
          {policy.intro}
        </p>
        <div className="mt-10 space-y-8">
          {policy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-heading text-xl font-bold text-[#052A44]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-[#052A44]/80">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}