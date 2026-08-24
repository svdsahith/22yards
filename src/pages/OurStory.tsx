import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { aboutContent } from '@/data/content';
import { useSEO } from '@/hooks/useSEO';

export default function OurStory() {
  useSEO({
    title: 'Our Story | 22Yards',
    description: 'Discover how 22Yards grew from a conversation between two friends into an integrated hospitality real estate platform.',
    path: '/our-story',
    image: '/about-hospitality-hotel-exterior.jpg',
  });

  return (
    <div className="bg-sand-50">
      <PageHero
        badge="Our Story"
        title="From an idea between friends to a hospitality real estate platform."
        subtitle="A shared belief in the potential of destination-led hospitality became the foundation for 22Yards."
        image="/about-hospitality-hotel-exterior.jpg"
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link to="/#about" className="group inline-flex items-center gap-2 text-sm font-medium text-forest-700 hover:text-forest-900">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to About 22Yards
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <span className="text-sm font-medium uppercase tracking-wide-ish text-forest-700">How it began</span>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl">
                Building India’s next generation of destination hotels
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-ink-700">
              {aboutContent.originStory}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-sm font-medium uppercase tracking-wide-ish text-forest-700">Our Direction</h2>
          <h3 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">Vision and mission</h3>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-forest-50 p-8 lg:p-10">
              <h4 className="font-display text-2xl font-medium text-forest-800">Our Vision</h4>
              <p className="mt-4 leading-relaxed text-ink-700">{aboutContent.vision}</p>
            </article>
            <article className="rounded-2xl bg-clay-50 p-8 lg:p-10">
              <h4 className="font-display text-2xl font-medium text-clay-800">Our Mission</h4>
              <p className="mt-4 leading-relaxed text-ink-700">{aboutContent.mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-sm font-medium uppercase tracking-wide-ish text-forest-700">Leadership</span>
          <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">Meet the founders</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {aboutContent.founders.map((founder, index) => (
              <article
                key={founder.name}
                data-stagger={(index * 120).toString()}
                className="rounded-2xl border border-ink-100 bg-sand-50 p-8 lg:p-10"
              >
                <span className="text-xs font-semibold uppercase tracking-wide-ish text-forest-600">{founder.role}</span>
                <h3 className="mt-2 font-display text-2xl font-medium text-ink-900">{founder.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-600">{founder.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-800 py-14 text-sand-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <h2 className="font-display text-2xl font-medium sm:text-3xl">Explore the people behind 22Yards.</h2>
          <Link to="/team" className="group inline-flex items-center gap-2 text-sm font-medium text-sand-100 hover:text-white">
            Meet Our Team
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
