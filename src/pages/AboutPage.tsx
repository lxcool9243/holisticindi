import { ArrowRight, Award, CheckCircle2, HeartHandshake, Leaf, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhysicianBadge } from '../components/PhysicianBadge';
import { siteConfig } from '../data/siteConfig';

const pillars = [
  'Personalized Ayurvedic nutrition matched to your digestion and daily schedule',
  'Therapeutic online yoga and breathwork safe for every experience level',
  'Dedicated organ-support guidance for kidney, liver, and metabolic health',
  'Ongoing 1-on-1 check-ins so healthy habits actually stick long-term',
];

const approachPillars = [
  {
    title: 'Ayurvedic Daily Balance',
    subtitle: 'Dinacharya & Rhythm',
    description:
      'Align meals, sleep, and daily routines with your natural constitution for steadier energy and calmer digestion.',
  },
  {
    title: 'Mindful Whole-Food Nutrition',
    subtitle: 'Practical Meal Frameworks',
    description:
      'Clean, anti-inflammatory nutrition tailored around your cultural foods, kitchen schedule, and organ-support goals.',
  },
  {
    title: 'Restorative Yoga & Breathwork',
    subtitle: 'Gentle Movement',
    description:
      'Accessible online postures and Pranayama breathing practices designed to ease tension, improve mobility, and support recovery.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-sand-light py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
              About HolisticIndi
            </span>
            <h1 className="mt-2 font-display text-4xl font-semibold text-pine sm:text-5xl">
              Rooted in Nature. Designed for Modern Life.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4B4843]">
              HolisticIndi was created to make authentic Ayurvedic wisdom, personalized nutrition, and mindful yoga accessible from anywhere—without confusing jargon or extreme routines.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-[#3A3835]">
              {pillars.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-herbal-hover"
              >
                <span>Join Us — Free Consult</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/diseases"
                className="inline-flex items-center rounded-full border border-pine/25 px-6 py-3.5 text-sm font-semibold text-pine transition hover:bg-pine/5"
              >
                Explore Treatments
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80"
              alt="Calm indoor wellness sanctuary with natural plants"
              className="h-80 w-full rounded-3xl object-cover shadow-md sm:h-[26rem]"
            />
            <div className="mt-4 rounded-2xl border border-pine/10 bg-white p-5 shadow-md sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
              <p className="text-sm italic text-[#3A3835]">
                &ldquo;True wellness is built through small, steady daily choices that respect your body&apos;s natural rhythm.&rdquo;
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-herbal">
                — HolisticIndi Philosophy
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-pine/10 bg-sage/50 p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:col-span-7">
              <PhysicianBadge size="lg" />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 text-xs font-semibold text-pine">
                  <Award className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
                  {siteConfig.leadPhysician.experience}
                </span>
                <h2 className="mt-2.5 font-display text-3xl font-semibold text-pine">
                  {siteConfig.leadPhysician.name}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-herbal">
                  {siteConfig.leadPhysician.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B4843] sm:text-base">
                  {siteConfig.leadPhysician.summary}
                </p>
              </div>
            </div>

            <div className="space-y-4 border-t border-pine/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-pine">
                Clinical Focus
              </h3>
              <ul className="space-y-2.5 text-sm text-[#3A3835]">
                {siteConfig.leadPhysician.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-start gap-2 text-xs text-[#55524D]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-herbal" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-herbal px-6 py-3 text-sm font-semibold text-white transition hover:bg-herbal-hover"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-pine/25 px-5 py-3 text-sm font-semibold text-pine transition hover:bg-pine/5"
                >
                  <Phone className="h-4 w-4 text-herbal" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Our Approach
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
            Three Pillars of Whole-Body Wellness
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {approachPillars.map((pillar, idx) => {
            const Icons = [Leaf, HeartHandshake, Award];
            const Icon = Icons[idx % Icons.length];
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-pine/10 bg-sage/50 p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-pine">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-pine">
                  {pillar.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-herbal">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#55524D]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
