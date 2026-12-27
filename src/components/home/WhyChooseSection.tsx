import { Calendar, Compass, Heart, Laptop, MessageCircle, Sparkles } from 'lucide-react';
import { whyChooseItems } from '../../data/siteContent';

const iconMap = {
  sparkles: Sparkles,
  laptop: Laptop,
  compass: Compass,
  heart: Heart,
  calendar: Calendar,
  message: MessageCircle,
} as const;

export function WhyChooseSection() {
  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            The HolisticIndi Difference
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
            Why Choose HolisticIndi?
          </h2>
          <p className="mt-3 text-base text-[#55524D]">
            Compassionate, individualized care built around real life—never one-size-fits-all templates.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-pine/10 bg-sage/50 p-6 transition hover:border-pine/25 hover:bg-white hover:shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-pine">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-pine">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524D]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
