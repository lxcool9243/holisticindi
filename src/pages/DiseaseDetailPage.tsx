import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PhysicianBadge } from '../components/PhysicianBadge';
import { diseases } from '../data/diseases';
import { siteConfig } from '../data/siteConfig';

export function DiseaseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const disease = diseases.find((d) => d.slug === slug);

  if (!disease) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-pine">Condition Not Found</h1>
        <p className="mt-3 text-sm text-[#55524D]">
          The condition page you requested does not exist or may have moved.
        </p>
        <Link
          to="/diseases"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="bg-sand-light py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="flex flex-col items-start gap-3">
              <Link
                to="/diseases"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-herbal hover:text-pine"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                All Treatments
              </Link>

              <span className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-pine">
                {disease.category}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl lg:text-5xl">
              Ayurvedic Support for {disease.name}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B4843]">
              {disease.summary}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <PhysicianBadge size="sm" />
              <div className="text-xs leading-snug text-[#4B4843]">
                <span className="block font-semibold text-pine">
                  Guided by {siteConfig.leadPhysician.name}
                </span>
                <span>{siteConfig.leadPhysician.experience}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/book?condition=${disease.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-herbal px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-herbal-hover"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-pine/25 bg-white px-6 py-3.5 text-sm font-semibold text-pine transition hover:bg-pine/5"
              >
                <Phone className="h-4 w-4 text-herbal" aria-hidden="true" />
                <span>Call {siteConfig.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={disease.imageUrl}
              alt={disease.name}
              className="aspect-[4/3] w-full rounded-3xl border border-pine/10 object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-pine sm:text-3xl">
              Our Holistic Approach
            </h2>
            <p className="mt-2 text-sm text-[#55524D]">
              Every plan is individualized around your constitution, digestion, and daily routine.
            </p>
            <ul className="mt-6 space-y-3.5">
              {disease.ayurvedicApproach.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-2xl border border-pine/10 bg-sage/60 p-4 text-sm text-[#3A3835]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-pine/10 bg-sand-light p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-herbal">
                Personal Consultation
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-pine">
                Consult with {siteConfig.leadPhysician.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55524D]">
                Receive a personalized Ayurvedic diet, lifestyle, and supportive care plan for {disease.name}—online via voice call or in-clinic.
              </p>
              <div className="mt-5 flex items-start gap-2 rounded-xl bg-white/80 p-3 text-xs text-[#4B4843]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-herbal" aria-hidden="true" />
                <span>
                  <strong className="text-pine">Clinic:</strong> {siteConfig.address}
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/book?condition=${disease.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-pine px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-pine-dark"
                >
                  <span>Schedule Free Call</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-pine/25 px-5 py-2.5 text-xs font-semibold text-pine transition hover:bg-pine/5"
                >
                  <Phone className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
