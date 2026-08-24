import { ArrowRight } from 'lucide-react';
import { valueCreationStages } from '@/data/extendedContent';

export default function RealiseValue() {
  return (
    <section id="realise-value" className="bg-forest-950 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl reveal">
          <span className="section-kicker text-sand-300">Asset Lifecycle</span>
          <h2 className="section-title mt-4 text-sand-50 text-balance">
            The full asset lifecycle - from development to value realisation.
          </h2>
          <p className="section-intro mt-4 text-sand-100/70">
            We consider the complete lifecycle of every hospitality asset. From acquisition
            and development through operations and enhancement, to potential refinancing,
            strategic participation, and exit pathways  where appropriate and subject to
            market conditions.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueCreationStages.map((stage, i) => (
            <div
              key={stage.number}
              data-stagger-x={(i * 100).toString()}
              className="group rounded-2xl border border-sand-400/15 bg-forest-900/60 p-7 transition-all duration-500 hover:border-sand-400/40 hover:bg-forest-900 hover:-translate-y-1"
            >
              <span className="font-display text-4xl font-medium text-sand-400/40 transition-colors duration-500 group-hover:text-sand-300">
                {stage.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-medium text-sand-50">{stage.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-sand-100/60">{stage.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="/partner-with-us/investors"
            className="btn-premium group inline-flex items-center gap-2 rounded-full bg-sand-300 px-7 py-3.5 text-sm font-medium text-ink-950 hover:bg-sand-200"
          >
            Explore Investment Opportunities
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
