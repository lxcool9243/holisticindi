import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../data/programs';
import { buildMailtoUrl, siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;

    const mailto = buildMailtoUrl(
      'Newsletter Subscription — HolisticIndi',
      `Please subscribe me to HolisticIndi wellness updates.\n\nEmail: ${newsletterEmail.trim()}`
    );
    window.location.href = mailto;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-charcoal text-[#D6CFC7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-[#B9B0A6]">
              Personalized Ayurveda, mindful nutrition, and therapeutic online yoga—supporting kidney, liver, and whole-body vitality.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-sand transition hover:border-sand hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Programs */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Programs</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {programs.map((program) => (
                <li key={program.slug}>
                  <Link to={`/programs/${program.slug}`} className="transition hover:text-white">
                    {program.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Stay Connected</h3>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-sand transition hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>

            <form onSubmit={handleSubscribe} className="mt-5 space-y-2.5">
              <label htmlFor="footer-newsletter" className="block text-xs font-medium uppercase tracking-wider text-[#B9B0A6]">
                Wellness Newsletter
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-[#9B9188] focus:border-sand focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-herbal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-herbal-hover"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {subscribed && (
                <p className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Email draft opened to complete your subscription.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom legal & copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9B9188] sm:flex-row">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            {siteConfig.legalLinks.map((link) => (
              <Link key={link.to} to={link.to} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
