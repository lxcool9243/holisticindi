import { Globe, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-pine/10 bg-sand/95 backdrop-blur-md">
      {/* Top utility micro-bar */}
      <div className="hidden border-b border-pine/10 bg-pine text-xs text-sand/90 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.consultationNote}</span>
          </span>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-lg"
        >
          <BrandLogo variant="dark" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-pine underline decoration-2 underline-offset-8'
                    : 'text-[#3A3835] hover:text-pine'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/book"
            className="rounded-full bg-herbal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-herbal-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2"
          >
            Book Free Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-pine transition hover:bg-pine/10 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-pine/10 bg-sand px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium transition ${
                    isActive
                      ? 'bg-pine text-white'
                      : 'text-[#3A3835] hover:bg-pine/10 hover:text-pine'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-pine"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-pine"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <span className="inline-flex items-center gap-2 px-3 py-1 text-xs text-[#55524D]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-pine" aria-hidden="true" />
              {siteConfig.address}
            </span>
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-full bg-herbal px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-herbal-hover"
            >
              Book Free Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
