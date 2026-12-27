import { howItWorksSteps } from '../../data/siteContent';

export function HowItWorksSection() {
  return (
    <section className="bg-sage py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-herbal">
            Simple Process
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-base text-[#55524D]">
            From your free discovery call to lasting daily habits in four clear steps.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line on desktop */}
          <div
            className="pointer-events-none absolute top-11 left-[12%] right-[12%] hidden h-0.5 bg-pine/15 lg:block"
            aria-hidden="true"
          />

          {howItWorksSteps.map((step) => (
            <div
              key={step.step}
              className="relative flex flex-col items-center rounded-2xl border border-pine/10 bg-white p-6 text-center shadow-sm"
            >
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-herbal font-display text-base font-bold text-white shadow-sm">
                {step.step}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-pine">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55524D]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
