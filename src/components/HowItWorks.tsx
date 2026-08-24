import { howItWorks } from '@/data/content';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-sand-100 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="reveal-fade">
              <span className="section-kicker text-forest-700">Our Approach</span>
          </div>
          <div className="mt-4 overflow-hidden">
            <h2 className="section-title reveal-text text-ink-900 text-balance">
              The 22Yards Approach
            </h2>
          </div>
          <p className="section-intro reveal-blur mt-4 text-ink-700" style={{ transitionDelay: '0.2s' }}>
            At 22Yards, we combine destination intelligence, development capability,
            and hospitality partnerships to build assets that endure.
          </p>
          <br />
        </div>

        {/* Steps grid with progressive connecting line */}
        <div className="relative mt-10">
          {/* Connecting line — hidden on mobile, draws progressively on desktop */}
          <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-ink-200 lg:block">
            <div className="step-line reveal h-full bg-gradient-to-r from-forest-300 via-forest-500 to-forest-700" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorks.map((step, i) => (
              <div
                key={step.number}
                data-stagger={(i * 130).toString()}
                className="step-card relative rounded-2xl border border-ink-100 bg-white p-7 transition-all duration-300 hover:shadow-lg"
              >
                {/* Node dot on the line */}
                <span className="absolute left-7 top-0 hidden h-3 w-3 -translate-y-[calc(3.25rem+1.5px)] rounded-full border-2 border-forest-600 bg-sand-100 lg:block" />
                <span className="font-display text-5xl font-medium text-forest-200">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
