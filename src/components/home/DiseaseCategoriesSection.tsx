import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { diseases } from '../../data/diseases';

export function DiseaseCategoriesSection() {
  return (
    <section className="bg-sand-light py-14 sm:py-18" aria-labelledby="disease-categories-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Conditions We Support
          </span>
          <h2
            id="disease-categories-heading"
            className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl"
          >
            Explore Ayurvedic Treatments by Health Category
          </h2>
          <p className="mt-3 text-sm text-[#55524D] sm:text-base">
            Select a condition to learn about our personalized Ayurvedic diet, lifestyle, and online yoga guidance.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {diseases.map((disease) => (
            <Link
              key={disease.slug}
              to={`/diseases/${disease.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-pine/10 bg-white shadow-sm transition hover:-translate-y-1 hover:border-pine/30 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-mint/40">
                <img
                  src={disease.imageUrl}
                  alt={disease.name}
                  title={disease.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 px-3.5 py-3">
                <span className="font-display text-sm font-semibold text-pine transition group-hover:text-herbal sm:text-base">
                  {disease.name}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-pine/40 transition group-hover:translate-x-0.5 group-hover:text-herbal"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
