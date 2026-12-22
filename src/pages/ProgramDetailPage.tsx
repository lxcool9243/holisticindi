import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Video } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PhysicianBadge } from '../components/PhysicianBadge';
import { ProgramIcon } from '../components/ProgramIcon';
import { programs } from '../data/programs';
import { siteConfig } from '../data/siteConfig';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const program = programs.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-pine">Program Not Found</h1>
        <p className="mt-3 text-sm text-[#55524D]">
          The program you requested does not exist or may have moved.
        </p>
        <Link
          to="/programs"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Header band */}
      <section className="bg-sand-light py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-herbal hover:text-pine"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Programs
            </Link>

            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pine text-sand">
                <ProgramIcon name={program.iconName} className="h-5 w-5" />
              </span>
              <h1 className="font-display text-3xl font-semibold text-pine sm:text-4xl lg:text-5xl">
                {program.title}
              </h1>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#4B4843] sm:text-lg">
              {program.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-pine sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 shadow-sm">
                <Video className="h-4 w-4 text-herbal" aria-hidden="true" />
                {program.format}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 shadow-sm">
                <Clock className="h-4 w-4 text-herbal" aria-hidden="true" />
                {program.duration}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/book?program=${program.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-herbal-hover"
              >
                <span>Schedule Free Discovery Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-pine/25 px-6 py-3.5 text-sm font-semibold text-pine transition hover:bg-pine/5"
              >
                Ask a Question
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-pine/10 bg-white/80 p-3.5 sm:max-w-lg">
              <PhysicianBadge size="sm" />
              <div className="text-xs leading-snug text-[#4B4843]">
                <p className="font-semibold text-pine">
                  Guided by {siteConfig.leadPhysician.name}
                </p>
                <p>
                  {siteConfig.leadPhysician.experience} •{' '}
                  <Link to="/about" className="font-medium text-herbal underline">
                    Learn more
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={program.imageUrl}
              alt={program.title}
              className="h-72 w-full rounded-2xl object-cover shadow-md sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Details grid */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="rounded-2xl border border-pine/10 bg-sage/40 p-6">
          <h2 className="font-display text-xl font-semibold text-pine">What&apos;s Included</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#3A3835]">
            {program.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-pine/10 bg-sage/40 p-6">
          <h2 className="font-display text-xl font-semibold text-pine">Who It&apos;s For</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#3A3835]">
            {program.whoIsItFor.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-pine/10 bg-sage/40 p-6">
          <h2 className="font-display text-xl font-semibold text-pine">Program Journey</h2>
          <div className="mt-4 space-y-4">
            {program.weeklyStructure.map((stage) => (
              <div key={stage.phase} className="border-l-2 border-herbal pl-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-herbal">
                  {stage.phase}
                </p>
                <p className="mt-1 text-sm text-[#3A3835]">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
