export const siteConfig = {
  brandName: 'HolisticIndi',
  tagline: 'Yoga • Diet • Natural Remedies',
  email: 'info@holisticindi.com',
  websiteUrl: 'https://holisticindi.com',
  copyrightYear: 2026,
  consultationNote: '100% Online Consultations • USA & Global',
  leadPhysician: {
    name: 'Dr. Vijay Kumar Gupta',
    initials: 'VG',
    title: 'Lead Ayurveda Physician',
    experience: '26+ Years Practicing Ayurveda',
    summary:
      'With over 26 years of clinical experience in classical Ayurveda, Dr. Vijay Kumar Gupta guides personalized diet, lifestyle, and organ-supportive wellness plans tailored to each individual’s constitution and daily rhythm.',
    focusAreas: [
      'Classical Ayurvedic Lifestyle & Dinacharya',
      'Kidney & Liver Supportive Wellness Guidance',
      'Digestive Balance & Personalized Nutrition',
    ],
  },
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
