import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgramIcon } from '../components/ProgramIcon';
import { type ProgramItem, programs } from '../data/programs';

const filters: { id: 'all' | ProgramItem['category']; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'specialized', label: 'Kidney & Liver' },
  { id: 'yoga', label: 'Online Yoga' },
  { id: 'nutrition', label: 'Personalized Diet' },
  { id: 'holistic', label: 'Whole-Body' },
];

export function ProgramsPage() {
  const [filter, setFilter] = useState<'all' | ProgramItem['category']>('all');

  const visiblePrograms =
    filter === 'all' ? programs : programs.filter((p) => p.category === filter);

  return (
    <div className="bg-sage py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            HolisticIndi Programs
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-pine sm:text-5xl">
            Wellness Programs Tailored to You
          </h1>
          <p className="mt-3 text-base text-[#55524D]">
            Explore our 1-on-1 specialized organ support, personalized Ayurvedic nutrition, and live online yoga offerings.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === f.id
                  ? 'bg-pine text-white'
                  : 'border border-pine/15 bg-white text-pine hover:bg-pine/5'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrograms.map((program) => (
            <article
              key={program.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-pine/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-48">
                <img
                  src={program.imageUrl}
                  alt={program.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 rounded-full bg-pine/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {program.duration}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-mint text-pine">
                    <ProgramIcon name={program.iconName} className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-herbal">
                    {program.format}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-semibold text-pine">
                  {program.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#55524D]">
                  {program.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2 text-sm text-[#3A3835]">
                  {program.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-3">
                  <Link
                    to={`/programs/${program.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-pine px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-pine-dark"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/book?program=${program.slug}`}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-herbal px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-herbal-hover"
                  >
                    Free Consult
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
