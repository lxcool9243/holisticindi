import { ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-pine-dark text-white">
      {/* Background image with directional gradient scrim */}
      <img
        src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1800&q=80"
        alt="Peaceful outdoor sunrise yoga practice"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(19,56,45,0.96) 0%, rgba(19,56,45,0.88) 55%, rgba(19,56,45,0.72) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-4 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pt-16">
        {/* Left copy */}
        <div className="space-y-6 pb-8 sm:pb-12 lg:col-span-7 lg:pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-sand/30 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-sand backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Natural Wellness • Ayurveda • Personalized Nutrition • Online Yoga</span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            Ayurvedic Care for Kidney, Liver &amp; Whole-Body Health
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-sand/90 sm:text-lg">
            Thoughtful, 100% online guidance uniting Ayurvedic principles, personalized whole-food nutrition, and restorative yoga—tailored to your body and daily rhythm.
          </p>

          {/* Key stats strip similar to Aksa Ayurveda */}
          <div className="grid max-w-lg grid-cols-3 gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm sm:gap-4 sm:p-4">
            <div>
              <p className="font-display text-xl font-semibold text-white sm:text-2xl">26+ Yrs</p>
              <p className="text-[11px] text-sand/85 sm:text-xs">Ayurvedic Practice</p>
            </div>
            <div className="border-x border-white/15 px-3">
              <p className="font-display text-xl font-semibold text-white sm:text-2xl">100%</p>
              <p className="text-[11px] text-sand/85 sm:text-xs">Online Consults</p>
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-white sm:text-2xl">1-on-1</p>
              <p className="text-[11px] text-sand/85 sm:text-xs">Custom Plans</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 transition hover:bg-herbal-hover"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-sand/50 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <Phone className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>Call {siteConfig.phone}</span>
            </a>
            <Link
              to="/diseases"
              className="inline-flex items-center gap-2 rounded-full border border-sand/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-sand transition hover:bg-white/15 hover:text-white"
            >
              Explore Treatments
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs font-medium text-sand/90 sm:text-sm">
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

        {/* Right column: Big blended cutout portrait of Dr. Vijay Kumar Gupta */}
        <div className="relative flex flex-col items-center justify-end lg:col-span-5 lg:self-end">
          {/* Soft radial glow behind doctor */}
          <div
            className="pointer-events-none absolute bottom-6 h-72 w-72 rounded-full bg-herbal/30 blur-3xl sm:h-96 sm:w-96"
            aria-hidden="true"
          />

          <img
            src={siteConfig.leadPhysician.imageUrl}
            alt={`${siteConfig.leadPhysician.name} — ${siteConfig.leadPhysician.title}`}
            className="relative z-10 max-h-[420px] w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)] sm:max-h-[490px] lg:max-h-[540px]"
          />

          {/* Seamless bottom blend into hero section */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-pine-dark via-pine-dark/65 to-transparent"
            aria-hidden="true"
          />

          {/* Floating physician credential tag */}
          <Link
            to="/about"
            className="relative z-30 -mt-10 mb-5 inline-flex flex-col items-center rounded-2xl border border-white/20 bg-pine-dark/85 px-5 py-2.5 text-center backdrop-blur-md shadow-xl transition hover:border-sand/50"
          >
            <span className="font-display text-base font-semibold text-white sm:text-lg">
              {siteConfig.leadPhysician.name}
            </span>
            <span className="text-xs text-sand/90">
              {siteConfig.leadPhysician.title} • {siteConfig.leadPhysician.experience}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
