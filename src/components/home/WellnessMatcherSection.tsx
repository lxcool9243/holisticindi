import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { diseases } from '../../data/diseases';

type GoalOption = 'kidney-disease' | 'liver-disorders' | 'diabetes' | 'pcod' | 'arthritis' | 'asthma';
type ModeOption = 'online' | 'in-clinic';

const goalChoices: { id: GoalOption; label: string; sub: string }[] = [
  { id: 'kidney-disease', label: 'Kidney Health Support', sub: 'Renal-mindful diet & lifestyle care' },
  { id: 'liver-disorders', label: 'Liver & Digestive Care', sub: 'Metabolic clarity & anti-inflammatory meals' },
  { id: 'diabetes', label: 'Diabetes & Blood Sugar', sub: 'Glycemic-friendly nutrition & movement' },
  { id: 'pcod', label: 'PCOD & Hormonal Balance', sub: 'Cycle-aware diet & stress relief' },
  { id: 'arthritis', label: 'Joint & Arthritis Care', sub: 'Anti-inflammatory food & gentle mobility' },
  { id: 'asthma', label: 'Asthma & Breathing Ease', sub: 'Pranayama breathwork & Kapha balance' },
];

export function WellnessMatcherSection() {
  const [selectedGoal, setSelectedGoal] = useState<GoalOption | null>(null);
  const [duration, setDuration] = useState<'recent' | 'chronic' | null>(null);
  const [mode, setMode] = useState<ModeOption | null>(null);

  const matchedDisease = selectedGoal
    ? diseases.find((d) => d.slug === selectedGoal)
    : null;

  const isComplete = Boolean(selectedGoal && duration && mode && matchedDisease);

  const handleReset = () => {
    setSelectedGoal(null);
    setDuration(null);
    setMode(null);
  };

  return (
    <section className="bg-sage py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-pine/10 bg-white p-6 shadow-sm sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 text-xs font-semibold text-pine">
              <Sparkles className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
              Quick Care Finder
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
              Find Your Personalized Ayurvedic Care
            </h2>
            <p className="mt-2 text-sm text-[#55524D] sm:text-base">
              Answer 3 quick prompts to view the right treatment approach before your free consultation.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {/* Step 1: Condition */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-pine">
                1. Primary Health Focus
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {goalChoices.map((choice) => {
                  const active = selectedGoal === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => setSelectedGoal(choice.id)}
                      className={`rounded-xl border p-3.5 text-left transition ${
                        active
                          ? 'border-pine bg-mint/70 ring-2 ring-pine/20'
                          : 'border-pine/15 bg-white hover:border-pine/40'
                      }`}
                    >
                      <span className="block text-sm font-semibold text-pine">
                        {choice.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#615D57]">
                        {choice.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3 */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-pine">
                  2. Condition Duration
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'recent' as const, label: 'Recent Onset' },
                    { id: 'chronic' as const, label: 'Long-Term / Chronic' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDuration(opt.id)}
                      className={`rounded-xl border bg-white px-4 py-3 text-sm font-medium transition ${
                        duration === opt.id
                          ? 'border-pine bg-mint/70 text-pine ring-2 ring-pine/20'
                          : 'border-pine/15 text-[#3A3835] hover:border-pine/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-pine">
                  3. Consultation Preference
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'online' as const, label: 'Online Voice Call' },
                    { id: 'in-clinic' as const, label: 'Burari Clinic Visit' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMode(opt.id)}
                      className={`rounded-xl border bg-white px-4 py-3 text-sm font-medium transition ${
                        mode === opt.id
                          ? 'border-pine bg-mint/70 text-pine ring-2 ring-pine/20'
                          : 'border-pine/15 text-[#3A3835] hover:border-pine/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {isComplete && matchedDisease ? (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-pine p-6 text-white sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-sand/80">
                  Recommended Care ({mode === 'online' ? 'Online Voice Call' : 'In-Clinic, Burari'})
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold">
                  {matchedDisease.name}
                </h3>
                <p className="mt-1 text-sm text-sand/90">
                  {matchedDisease.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to={`/diseases/${matchedDisease.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-pine transition hover:bg-sand"
                >
                  <span>View Treatment</span>
                </Link>
                <Link
                  to={`/book?condition=${matchedDisease.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-herbal px-6 py-3 text-sm font-semibold text-white transition hover:bg-herbal-hover"
                >
                  <span>Book Free Consult</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-3 text-xs font-medium text-sand transition hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-center text-xs text-[#6E6A63]">
              Select all 3 options above to view your matched Ayurvedic treatment path.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
