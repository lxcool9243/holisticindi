import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { diseases } from '../data/diseases';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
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

          {/* Col 3: Treatments */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Treatments</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {diseases.slice(0, 6).map((disease) => (
                <li key={disease.slug}>
                  <Link to={`/diseases/${disease.slug}`} className="transition hover:text-white">
                    {disease.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/diseases" className="font-medium text-sand transition hover:text-white">
                  View All Treatments →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Clinic */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Stay Connected</h3>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-sm text-sand transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-sand transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <p className="inline-flex items-start gap-2 text-xs leading-relaxed text-[#B9B0A6]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
                <span>Clinic: {siteConfig.address}</span>
              </p>
            </div>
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
