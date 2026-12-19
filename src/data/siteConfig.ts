export const siteConfig = {
  brandName: 'HolisticIndi',
  tagline: 'Yoga • Diet • Natural Remedies',
  email: 'info@holisticindi.com',
  websiteUrl: 'https://holisticindi.com',
  copyrightYear: 2026,
  consultationNote: '100% Online Consultations • USA & Global',
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Programs', to: '/programs' },
    { label: 'About', to: '/about' },
    { label: 'Book Consultation', to: '/book' },
    { label: 'Contact', to: '/contact' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Disclaimer', to: '/disclaimer' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
  disclaimer:
    'The wellness programs, yoga sessions, and nutritional guidance offered by HolisticIndi are intended for educational and lifestyle support purposes only. They are not a substitute for professional medical diagnosis, treatment, or emergency care. Always consult your physician or qualified healthcare provider before making changes to your diet, exercise routine, or health regimen.',
} as const;

export function buildMailtoUrl(subject: string, body: string): string {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${siteConfig.email}?${params.toString().replace(/\+/g, '%20')}`;
}
