export interface SocialLinkItem {
  id: 'linkedin' | 'x' | 'github' | 'facebook' | 'instagram' | 'youtube';
  label: string;
  href: string;
}

export const SITE_IMAGES = {
  heroWorkspace: '/src/assets/images/hero_wordpress_seo_1798063878745.jpg',
  aboutPortrait: '/src/assets/images/about_jahed_portrait_1798063880554.jpg',
  projectPlumbing: '/src/assets/images/web_project_plumbing_1798063880897.jpg',
  projectHeating: '/src/assets/images/web_project_heating_1798063880363.jpg',
  projectBusiness: '/src/assets/images/web_project_business_1798063881763.jpg',
  projectTechnicalSeo: '/src/assets/images/web_project_technical_seo_1798063883190.jpg',
};

/**
 * Update your real social media profile URLs in this single array.
 * Changes automatically sync across both Header and Footer icons.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/jahedarven',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/jahedarven',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/jahedarven',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com/jahedarven',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/jahedarven',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@jahedarven',
  },
];

/**
 * Update your real WhatsApp number (international format, digits only, no '+' or spaces).
 * Example for UK: '447700900123' | Example for Bangladesh: '8801700000000'
 */
export const WHATSAPP_CONTACT = {
  number: '8801856770933',
  displayLabel: 'Chat on WhatsApp',
  defaultMessage: 'Hi Jahed, I would like to discuss a WordPress or SEO project.',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = WHATSAPP_CONTACT.number.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage ?? WHATSAPP_CONTACT.defaultMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

