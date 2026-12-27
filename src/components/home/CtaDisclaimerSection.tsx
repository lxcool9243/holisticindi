import { ArrowRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

export function CtaDisclaimerSection() {
  return (
    <>
      <section className="bg-pine py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Begin Your Wellness Journey Today
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-sand/90">
            Schedule your free 15-minute discovery consultation with HolisticIndi and receive a clear path tailored to your health goals.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sand transition hover:bg-white/20 hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sand transition hover:bg-white/20 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sand">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sand">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.consultationNote}</span>
            </span>
          </div>

          <div className="mt-8">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-pine shadow-md transition hover:bg-sand"
            >
              <span>Book Your FREE Consultation Today</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-pine/10 bg-sand-light py-8">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-pine">
            Wellness Disclaimer
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#5E5A54] sm:text-sm">
            {siteConfig.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
