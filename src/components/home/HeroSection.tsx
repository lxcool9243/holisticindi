import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { programs } from '../../data/programs';
import { siteConfig } from '../../data/siteConfig';
import { PhysicianBadge } from '../PhysicianBadge';
import { ProgramIcon } from '../ProgramIcon';

export function HeroSection() {
  const quickFinderSlugs = [
    'kidney-wellness',
    'liver-wellness',
    'online-yoga',
    'personalized-diet',
  ];
  const quickItems = programs.filter((p) => quickFinderSlugs.includes(p.slug));

  return (
    <section className="relative overflow-hidden bg-pine-dark text-white">
      {/* Background image with directional gradient scrim */}
      <img
        src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1800&q=80"
        alt="Peaceful outdoor sunrise yoga practice"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(19,56,45,0.92) 0%, rgba(19,56,45,0.78) 55%, rgba(19,56,45,0.52) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8 lg:py-28">
        {/* Left copy */}
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <Link
            to="/about"
            className="inline-flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm transition hover:border-sand/40 hover:bg-white/15"
          >
            <PhysicianBadge size="sm" />
            <div className="text-left leading-snug">
              <p className="text-sm font-semibold text-white">
                {siteConfig.leadPhysician.name}
              </p>
              <p className="text-xs text-sand/85">
                {siteConfig.leadPhysician.title} • {siteConfig.leadPhysician.experience}
              </p>
            </div>
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-sand/30 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-sand backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Natural Wellness • Ayurveda • Personalized Nutrition • Online Yoga</span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Holistic Wellness Programs for Kidney, Liver &amp; Whole-Body Health
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-sand/90 sm:text-lg">
            Thoughtful, 100% online guidance uniting Ayurvedic principles, personalized whole-food nutrition, and restorative yoga—tailored to your body and daily rhythm.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-herbal-hover"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-full border border-sand/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore Programs
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-medium text-sand/90 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              Free 15-min discovery call
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              Personalized 1-on-1 plans
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              Live online sessions
            </span>
          </div>
        </div>

        {/* Right glassmorphic quick-finder card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand/80">
              Quick Program Finder
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-white">
              What brings you here today?
            </h2>
            <p className="mt-1 text-sm text-sand/85">
              Select a focus area to explore the program or book directly.
            </p>

            <div className="mt-5 space-y-2.5">
              {quickItems.map((item) => (
                <Link
                  key={item.slug}
                  to={`/programs/${item.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3 transition hover:border-sand/50 hover:bg-white/20"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand text-pine">
                      <ProgramIcon name={item.iconName} className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-white">
                        {item.shortTitle}
                      </span>
                      <span className="block text-xs text-sand/80">
                        {item.format}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-sand/70 transition-transform group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
