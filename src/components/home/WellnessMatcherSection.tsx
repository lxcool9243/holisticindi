import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../../data/programs';

type GoalOption = 'kidney' | 'liver' | 'yoga' | 'diet' | 'whole';
type FormatOption = '1-on-1' | 'guided';

const goalChoices: { id: GoalOption; label: string; sub: string }[] = [
  { id: 'kidney', label: 'Kidney Health Support', sub: 'Renal-mindful meals & calm routines' },
  { id: 'liver', label: 'Liver & Metabolic Clarity', sub: 'Digestive lightness & steady energy' },
  { id: 'yoga', label: 'Online Yoga & Stress Relief', sub: 'Mobility, breathwork & better sleep' },
  { id: 'diet', label: 'Personalized Diet Plan', sub: 'Ayurvedic whole-food nutrition' },
  { id: 'whole', label: 'Complete Whole-Body Reset', sub: 'Yoga, diet & lifestyle combined' },
];

const slugByGoal: Record<GoalOption, string> = {
  kidney: 'kidney-wellness',
  liver: 'liver-wellness',
  yoga: 'online-yoga',
  diet: 'personalized-diet',
  whole: 'whole-body-wellness',
};

export function WellnessMatcherSection() {
  const [selectedGoal, setSelectedGoal] = useState<GoalOption | null>(null);
  const [experience, setExperience] = useState<'beginner' | 'experienced' | null>(null);
  const [format, setFormat] = useState<FormatOption | null>(null);

  const recommendedProgram = selectedGoal
    ? programs.find((p) => p.slug === slugByGoal[selectedGoal])
    : null;

  const isComplete = Boolean(selectedGoal && experience && format && recommendedProgram);

  const handleReset = () => {
    setSelectedGoal(null);
    setExperience(null);
    setFormat(null);
  };

  return (
    <section className="bg-sand-light py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-pine/10 bg-white p-6 shadow-sm sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 text-xs font-semibold text-pine">
              <Sparkles className="h-3.5 w-3.5 text-herbal" aria-hidden="true" />
              Begin Wellness Matcher
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
              Find Your Personalized Starting Point
            </h2>
            <p className="mt-2 text-sm text-[#55524D] sm:text-base">
              Answer 3 quick prompts to get a tailored program recommendation before your free consultation.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {/* Step 1: Goal */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-pine">
                1. Primary Wellness Goal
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
                  2. Yoga / Wellness Experience
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'beginner' as const, label: 'Beginner' },
                    { id: 'experienced' as const, label: 'Some Experience' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setExperience(opt.id)}
                      className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                        experience === opt.id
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
                  3. Preferred Guidance Style
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    { id: '1-on-1' as const, label: '1-on-1 Coaching' },
                    { id: 'guided' as const, label: 'Structured Plan' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFormat(opt.id)}
                      className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                        format === opt.id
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

          {/* Recommendation result */}
          {isComplete && recommendedProgram ? (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-pine p-6 text-white sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-sand/80">
                  Recommended Match ({experience === 'beginner' ? 'Beginner-Friendly' : 'Adaptive'})
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold">
                  {recommendedProgram.title}
                </h3>
                <p className="mt-1 text-sm text-sand/90">
                  {recommendedProgram.tagline}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/book?program=${recommendedProgram.slug}`}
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
              Select all 3 options above to reveal your matched HolisticIndi program.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
