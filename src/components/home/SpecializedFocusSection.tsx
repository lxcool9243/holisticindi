import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { programs, specializedSlugs } from '../../data/programs';
import { ProgramIcon } from '../ProgramIcon';

export function SpecializedFocusSection() {
  const specialized = specializedSlugs
    .map((slug) => programs.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
              Targeted Care
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
              Specialized Organ &amp; Metabolic Programs
            </h2>
            <p className="mt-3 text-base text-[#55524D]">
              Structured nutritional and gentle yoga protocols built to complement medical care with sustainable daily habits.
            </p>
          </div>
          <Link
            to="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine transition hover:text-herbal"
          >
            <span>View all programs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {specialized.map((program) => (
            <div
              key={program.slug}
              className="group grid overflow-hidden rounded-2xl border border-pine/10 bg-sand-light shadow-sm transition hover:shadow-md sm:grid-cols-5"
            >
              <div className="relative min-h-56 sm:col-span-2">
                <img
                  src={program.imageUrl}
                  alt={program.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-pine">
                      <ProgramIcon name={program.iconName} className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-herbal">
                      {program.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-pine">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55524D]">
                    {program.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#3A3835]">
                    {program.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/programs/${program.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-pine px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-pine-dark"
                  >
                    <span>View Program</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/book?program=${program.slug}`}
                    className="inline-flex items-center rounded-full border border-pine/25 px-5 py-2.5 text-xs font-semibold text-pine transition hover:bg-pine/5"
                  >
                    Free Consult
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
