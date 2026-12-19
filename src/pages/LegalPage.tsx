import { siteConfig } from '../data/siteConfig';

interface LegalPageProps {
  type: 'privacy' | 'disclaimer' | 'terms';
}

const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective 2026',
    sections: [
      {
        heading: 'Information You Share',
        body: `When you contact ${siteConfig.brandName} at ${siteConfig.email} or request a consultation, we use the details you voluntarily provide solely to respond to your inquiry and coordinate wellness sessions.`,
      },
      {
        heading: 'Static Website & Cookies',
        body: 'This website is hosted as a static site on GitHub Pages. We do not sell your personal information or run third-party advertising trackers.',
      },
      {
        heading: 'Contact for Privacy Requests',
        body: `For questions or data removal requests, email ${siteConfig.email}.`,
      },
    ],
  },
  disclaimer: {
    title: 'Wellness Disclaimer',
    updated: 'Effective 2026',
    sections: [
      {
        heading: 'Educational & Lifestyle Guidance Only',
        body: siteConfig.disclaimer,
      },
      {
        heading: 'No Doctor-Patient Relationship',
        body: 'Participation in online yoga, Ayurvedic nutrition coaching, or discovery calls does not establish a medical doctor-patient relationship. Never disregard professional medical advice based on information from this website.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective 2026',
    sections: [
      {
        heading: 'Use of Services',
        body: `By accessing ${siteConfig.brandName} programs and resources, you agree to use our educational wellness services responsibly and provide accurate personal context during consultations.`,
      },
      {
        heading: 'Scheduling & Rescheduling',
        body: `Online consultations and yoga sessions are arranged directly via ${siteConfig.email}. Please notify us in advance if you need to reschedule a confirmed session.`,
      },
    ],
  },
} as const;

export function LegalPage({ type }: LegalPageProps) {
  const doc = legalContent[type];

  return (
    <div className="bg-sage py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-pine/10 border-l-4 border-l-pine bg-white p-8 shadow-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-herbal">
            {doc.updated}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
            {doc.title}
          </h1>

          <div className="mt-8 space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-semibold text-pine">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4B4843] sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
