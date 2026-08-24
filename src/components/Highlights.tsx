import { Compass, Sparkles, Handshake, Building2, Layers, TrendingUp } from 'lucide-react';
import { highlights } from '@/data/content';

const iconMap = { Compass, Sparkles, Handshake, Building2, Layers, TrendingUp };

export default function Highlights() {
  return (
    <section id="highlights" className="bg-forest-950 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl reveal">
          <span className="section-kicker text-sand-300">Strategic Pillars</span>
          <h2 className="section-title mt-4 text-sand-50 text-balance">
            Destination-led development, experience-first design, and partnership-driven growth.
          </h2>
          <p className="section-intro mt-4 text-sand-100/70">
            Our platform brings together destination intelligence, development capability,
            hospitality partnerships, and flexible capital structures to build assets that last.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <div
                key={item.title}
                data-stagger-x={(i * 110).toString()}
                className="group rounded-2xl border border-sand-400/15 bg-forest-900/60 p-7 transition-all duration-500 hover:border-sand-400/40 hover:bg-forest-900 hover:-translate-y-1"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sand-400/10 text-sand-300 transition-colors duration-500 group-hover:bg-sand-300 group-hover:text-forest-900">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-sand-50">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-sand-100/60">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
