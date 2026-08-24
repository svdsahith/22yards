import { Users, Building2, Sparkles, Handshake, Compass, Hotel, ArrowRight } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/PageHero';
import { aboutContent } from '@/data/content';

const teamCategories = [
  {
    label: 'Leadership',
    icon: Users,
    description: 'We are expanding our leadership team with experienced hospitality and real estate professionals.',
  },
  {
    label: 'Development Team',
    icon: Building2,
    description: 'Our development team manages projects from concept through construction to opening.',
  },
  {
    label: 'Hospitality Advisors',
    icon: Sparkles,
    description: 'Experienced hospitality advisors guide our destination selection and guest experience design.',
  },
  {
    label: 'Strategic Partners',
    icon: Handshake,
    description: 'We collaborate with financial institutions, consultants, and specialists across the hospitality value chain.',
  },
  {
    label: 'Project Consultants',
    icon: Compass,
    description: 'Architects, designers, and project management consultants shape every asset we develop.',
  },
  {
    label: 'Brand & Operating Relationships',
    icon: Hotel,
    description: 'We work with established hotel brands and operators to deliver professional hospitality experiences.',
  },
];

export default function Team() {
  useSEO({
    title: 'Team & Partners | 22Yards',
    description:
      '22Yards is supported by a multidisciplinary ecosystem of founders, leaders, advisors, and partners — not just a property sales team.',
    path: '/team',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600',
  });

  return (
    <div>
      <PageHero
        badge="Our People"
        title="Team & Partners"
        subtitle="22Yards is supported by a multidisciplinary ecosystem of founders, leaders, advisors, and partners who shape our hospitality vision."
        image="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      {/* Founders */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">Founders</span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              The vision behind 22Yards
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {aboutContent.founders.map((founder, i) => (
              <div
                key={founder.name}
                className={`${i % 2 === 0 ? 'reveal-left' : 'reveal-right'} rounded-2xl border border-ink-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-lg lg:p-10`}
              >
                <span className="text-xs font-semibold uppercase tracking-wide-ish text-forest-600">
                  {founder.role}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium text-ink-900 lg:text-3xl">
                  {founder.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-600">{founder.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Categories */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">
              Our Ecosystem
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              A multidisciplinary platform
            </h2>
            <p className="mt-4 text-ink-600">
              22Yards is supported by a multidisciplinary ecosystem — not just a property sales
              team. As our platform grows, this page will feature the leaders, advisors, and
              partners who shape our hospitality vision.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.label}
                  data-stagger={(i * 120).toString()}
                  className="group rounded-2xl border border-ink-100 bg-sand-50 p-7 transition-all duration-500 hover:border-forest-200 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700 transition-colors duration-500 group-hover:bg-forest-700 group-hover:text-sand-50">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-medium text-ink-900">{cat.label}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{cat.description}</p>
                  <p className="mt-4 text-xs font-medium text-ink-400">
                    We are building our team in this area. Please check back as we grow.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-sand-50 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <h2 className="reveal-text font-display text-3xl font-medium text-ink-900 sm:text-4xl text-balance">
            Interested in joining the 22Yards ecosystem?
          </h2>
          <p className="reveal-blur mt-4 text-base leading-relaxed text-ink-600" style={{ transitionDelay: '0.15s' }}>
            Whether you are a hospitality professional, a consultant, or a strategic partner,
            we would welcome the conversation.
          </p>
          <a
            href="/partner-with-us/financial-strategic-partners"
            className="btn-premium reveal-scale mt-8 inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-medium text-sand-50 hover:bg-forest-800"
          >
            Speak With Our Team
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
