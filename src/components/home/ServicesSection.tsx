import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homepageServiceSlugs, programs } from '../../data/programs';
import { ProgramIcon } from '../ProgramIcon';

export function ServicesSection() {
  const serviceCards = homepageServiceSlugs
    .map((slug) => programs.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="bg-sage py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Core Offerings
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-3 text-base text-[#55524D]">
            Personalized wellness programs designed to help you achieve a healthier, calmer, and more balanced lifestyle.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {serviceCards.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-pine/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {/* Green card header */}
              <div className="bg-pine px-6 py-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-sand">
                    <ProgramIcon name={service.iconName} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-sand">
                    {service.format}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  {service.title}
                </h3>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-relaxed text-[#55524D]">
                  {service.description}
                </p>

                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-pine">
                  What&apos;s Included
                </h4>
                <ul className="mt-3 flex-1 divide-y divide-pine/10 text-sm text-[#3A3835]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 py-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-herbal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/programs/${service.slug}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-herbal px-5 py-3 text-sm font-semibold text-white transition hover:bg-herbal-hover"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
