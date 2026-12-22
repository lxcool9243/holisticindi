import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import { PhysicianBadge } from '../PhysicianBadge';

export function PhysicianSpotlightSection() {
  const { leadPhysician } = siteConfig;

  return (
    <section className="bg-sand-light py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-pine/10 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:col-span-8">
            <PhysicianBadge size="lg" />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-pine">
                <Award className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
                {leadPhysician.experience}
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-semibold text-pine sm:text-3xl">
                Guided by {leadPhysician.name}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-herbal">
                {leadPhysician.title}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#55524D] sm:text-base">
                {leadPhysician.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-pine/10 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <ul className="space-y-2 text-xs font-medium text-[#3A3835] sm:text-sm">
              {leadPhysician.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap gap-2.5">
              <Link
                to="/book"
                className="inline-flex items-center gap-1.5 rounded-full bg-herbal px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-herbal-hover"
              >
                <span>Book Free Consult</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center rounded-full border border-pine/20 px-4 py-2.5 text-xs font-semibold text-pine transition hover:bg-pine/5"
              >
                About Dr. Gupta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
