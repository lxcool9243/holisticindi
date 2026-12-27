import { ArrowRight, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { diseases } from '../data/diseases';
import { siteConfig } from '../data/siteConfig';

export function DiseasesPage() {
  const categories = ['All', ...Array.from(new Set(diseases.map((d) => d.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleDiseases =
    selectedCategory === 'All'
      ? diseases
      : diseases.filter((d) => d.category === selectedCategory);

  return (
    <div className="bg-sage py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Ayurvedic Care
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-pine sm:text-5xl">
            Conditions &amp; Treatments
          </h1>
          <p className="mt-3 text-base text-[#55524D]">
            Explore personalized Ayurvedic nutrition, lifestyle, and therapeutic yoga guidance led by {siteConfig.leadPhysician.name}.
          </p>
        </div>

        {/* Category filter pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-pine text-white shadow-sm'
                    : 'border border-pine/15 bg-white text-[#4B4843] hover:border-pine/40 hover:text-pine'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Disease grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDiseases.map((disease) => (
            <article
              key={disease.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-pine/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Link to={`/diseases/${disease.slug}`} className="aspect-[4/3] overflow-hidden bg-mint/30">
                <img
                  src={disease.imageUrl}
                  alt={disease.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-herbal">
                  {disease.category}
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-pine">
                  <Link to={`/diseases/${disease.slug}`} className="hover:text-herbal">
                    {disease.name}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#55524D]">
                  {disease.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link
                    to={`/diseases/${disease.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-pine px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-pine-dark"
                  >
                    <span>View Treatment</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/book?condition=${disease.slug}`}
                    className="inline-flex items-center rounded-full border border-pine/20 px-4 py-2.5 text-xs font-semibold text-pine transition hover:bg-pine/5"
                  >
                    Free Consult
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-pine/10 bg-white p-7 text-center shadow-sm sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-pine sm:text-3xl">
            Need Personalized Guidance?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#55524D]">
            Consult online from anywhere or visit our clinic at {siteConfig.address}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-herbal-hover"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-pine/25 px-6 py-3.5 text-sm font-semibold text-pine transition hover:bg-pine/5"
            >
              <Phone className="h-4 w-4 text-herbal" aria-hidden="true" />
              <span>Call {siteConfig.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
