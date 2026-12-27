import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useState } from 'react';
import { testimonials } from '../../data/siteContent';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  };

  const next = () => {
    setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  };

  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
              Client Stories
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
              What Our Clients Say
            </h2>
          </div>

          {/* Mobile carousel controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="rounded-full border border-pine/20 p-2 text-pine transition hover:bg-pine/5"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="rounded-full border border-pine/20 p-2 text-pine transition hover:bg-pine/5"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-column grid; mobile single active card */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <blockquote
              key={item.author}
              className={`flex flex-col justify-between rounded-2xl border border-pine/10 bg-sand-light p-6 shadow-sm ${
                idx === activeIndex ? 'block' : 'hidden lg:flex'
              }`}
            >
              <div>
                <div className="flex items-center gap-1 text-gold" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-sm italic leading-relaxed text-[#3A3835] sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-pine/10 pt-4">
                <p className="font-display text-base font-semibold text-pine">
                  — {item.author}
                </p>
                <p className="text-xs font-medium text-herbal">{item.program}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
