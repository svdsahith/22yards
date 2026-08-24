import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Check } from 'lucide-react';
import { projects, ownershipModels } from '@/data/content';
import type { ProjectItem } from '@/data/content';

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
}

export default function Projects() {
  return (
    <section id="properties" className="bg-sand-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <div className="max-w-2xl">
          <div className="reveal-fade">
              <span className="section-kicker text-forest-700">Our Portfolio</span>
          </div>
          <div className="mt-4 overflow-hidden">
            <h2 className="section-title reveal-text text-ink-900 text-balance">
              Our Growth Portfolio
            </h2>
          </div>
          <p className="section-intro reveal-blur mt-4 text-ink-700" style={{ transitionDelay: '0.15s' }}>
            At 22Yards, we develop distinctive hospitality assets that begin with a
            destination and end with an experience. Each project is a story shaped by its
            location, culture, and the people who will experience it.
          </p>
        </div>

        {/* Featured projects — filters + cards */}
        <div className="reveal mt-10 flex items-center gap-3">
          <span className="text-sm font-semibold uppercase tracking-wide-ish text-clay-700">Featured Projects</span>
          <span className="h-px flex-1 bg-ink-200" />
        </div>

        {/* Project cards */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <ProjectCard key={project.name} project={project} index={idx} />
          ))}
        </div>

        {/* Partnership & Investment Models */}
        <div className="mt-14">
          <div className="reveal max-w-2xl">
            <h3 className="font-display text-2xl font-medium text-ink-900 sm:text-4xl">
              Partner With 22Yards
            </h3>
            <p className="mt-3 text-ink-600">
              Whether you are a landowner with a destination, an investor seeking hospitality
              exposure, or a hotel brand looking for a development partner, there are multiple
              ways to participate in our portfolio.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ownershipModels.map((model, i) => (
              <div
                key={model.name}
                className={`${i % 2 === 0 ? 'reveal-left' : 'reveal-right'} rounded-2xl border border-ink-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-lg`}
              >
                <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-800">
                  {model.name === 'Partnership Opportunities' ? 'For Partners' : 'For Investors'}
                </span>
                <h4 className="mt-4 font-display text-2xl font-medium text-ink-900">
                  {model.name}
                </h4>
                <p className="mt-1 font-display text-lg italic text-forest-700">
                  {model.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-700">
                  {model.description}
                </p>

                <div className="mt-5 rounded-xl bg-clay-50 px-4 py-3">
                  <p className="text-sm font-medium text-clay-700">{model.highlight}</p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {model.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm text-ink-700">
                      <Check className="h-4 w-4 shrink-0 text-forest-600" strokeWidth={2} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={model.name === 'Partnership Opportunities' ? '/partner-with-us/landowners' : '/partner-with-us/investors'}
                  className="group/btn mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest-700 transition-colors hover:text-forest-900"
                >
                  Speak With Our Team
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const revealClass = index % 2 === 0 ? 'reveal-left' : 'reveal-right';
  const projectSlug = slugify(project.name);
  const slideshowImages = project.slideshowImages ?? [project.cardImage ?? project.image];
  const [activeCardImage, setActiveCardImage] = useState(0);

  useEffect(() => {
    if (slideshowImages.length < 2) return;
    const interval = window.setInterval(() => {
      setActiveCardImage((current) => (current + 1) % slideshowImages.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, [slideshowImages.length]);

  return (
    <Link
      to={`/projects/${projectSlug}`}
      className={`${revealClass} hover-zoom-image group flex flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-sm transition-all duration-500 hover:shadow-xl`}
      style={{ transition: 'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.5s ease, border-color 0.3s ease' }}
    >
      {/* Image */}
      <div className="relative h-64 shrink-0 overflow-hidden">
        {slideshowImages.map((image, imageIndex) => (
          <img
            key={image}
            src={image}
            alt={imageIndex === 0 ? project.name : ''}
            className={`project-img absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              imageIndex === activeCardImage ? 'opacity-100' : 'opacity-0'
            }`}
            loading="eager"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" />
        <div className="absolute top-5 left-5">
          <span className="inline-block rounded-full border border-clay-200 bg-clay-100/90 px-3.5 py-1.5 text-xs font-medium text-clay-800 backdrop-blur-sm">
            {project.status}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <span className="text-sm text-white/90">{project.category}</span>
        </div>
        {slideshowImages.length > 1 && (
          <div className="absolute bottom-5 right-5 flex gap-1.5" aria-hidden="true">
            {slideshowImages.map((image, imageIndex) => (
              <span
                key={image}
                className={`h-1 rounded-full transition-all duration-500 ${
                  imageIndex === activeCardImage ? 'w-5 bg-white' : 'w-2 bg-white/45'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <div className="flex items-center gap-2 text-sm text-ink-500">
          <MapPin className="h-4 w-4" />
          {project.destination}
        </div>
        <h3 className="mt-2 font-display text-2xl font-medium text-ink-900 lg:text-3xl">
          {project.name}
        </h3>

        {/* View detail link */}
        <div className="btn-premium group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-medium text-sand-50 transition-all group-hover:bg-forest-800">
          View Project Details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
