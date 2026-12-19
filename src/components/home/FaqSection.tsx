import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { type FaqItem, faqItems } from '../../data/programs';

const categories: ('All' | FaqItem['category'])[] = [
  'All',
  'Consultations',
  'Diet Plans',
  'Yoga',
  'Programs',
];

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  const visibleFaqs =
    activeCategory === 'All'
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-sage py-16 sm:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Common Questions
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Category filter pills */}
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'bg-pine text-white'
                  : 'border border-pine/15 bg-white text-pine hover:bg-pine/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {visibleFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-pine/10 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-sage/40"
                >
                  <span className="font-display text-base font-semibold text-pine sm:text-lg">
                    {item.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint text-pine">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-pine/10 px-6 py-4 text-sm leading-relaxed text-[#55524D]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
