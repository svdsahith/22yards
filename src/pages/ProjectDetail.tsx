import { useEffect, useState, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MapPin, ArrowLeft, ChevronLeft, ChevronRight, Check, FileText, Download } from 'lucide-react';
import { projects } from '@/data/content';
import { projectStages, projectDocuments } from '@/data/extendedContent';
import { useSEO } from '@/hooks/useSEO';
import { PartnerForm } from '@/components/PartnerForm';

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

const projectGalleries: Record<string, { src: string; alt: string }[]> = {
  'lemon-tree-hotel-shirdi': [
    { src: '/lemon-tree-shirdi-bathroom.png', alt: 'Contemporary guest bathroom at Lemon Tree Hotel Shirdi' },
    { src: '/lemon-tree-shirdi-room-workspace.png', alt: 'Guest room with workspace at Lemon Tree Hotel Shirdi' },
    { src: '/lemon-tree-shirdi-guest-room.png', alt: 'Spacious guest room at Lemon Tree Hotel Shirdi' },
  ],
  'whistling-woods': [
    { src: '/whistling-woods-bedroom-one.jpg', alt: 'Warm brick and timber bedroom at Whistling Woods' },
    { src: '/whistling-woods-dining-one.jpg', alt: 'Contemporary dining space at Whistling Woods' },
    { src: '/whistling-woods-bedroom-two.jpg', alt: 'Sunlit bedroom with natural materials at Whistling Woods' },
    { src: '/whistling-woods-dining-two.jpg', alt: 'Dining and kitchen space overlooking greenery at Whistling Woods' },
    { src: '/whistling-woods-living-media.jpg', alt: 'Living room and media wall at Whistling Woods' },
    { src: '/whistling-woods-living-room.jpg', alt: 'Bright living room overlooking the landscape at Whistling Woods' },
  ],
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => slugify(p.name) === slug);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [activeHeroImage, setActiveHeroImage] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [galleryInView, setGalleryInView] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const gallery = project ? projectGalleries[slugify(project.name)] ?? [] : [];
  const heroImages = project?.slideshowImages ?? (project ? [project.image] : []);

  useSEO({
    title: project ? `${project.name} | 22Yards Projects` : 'Project | 22Yards',
    description: project
      ? `${project.tagline} ${project.destination}. ${project.description.slice(0, 150)}`
      : '22Yards hospitality real estate project.',
    path: `/projects/${slug ?? ''}`,
    image: project?.image,
  });

  useEffect(() => {
    if (!project) return;
    const slugKey = slugify(project.name);
    const stages = projectStages[slugKey];
    if (!stages) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const completedCount = stages.filter((s) => s.status === 'completed').length;
            const currentIdx = stages.findIndex((s) => s.status === 'current');
            const progress = currentIdx >= 0
              ? ((currentIdx + 0.5) / stages.length) * 100
              : (completedCount / stages.length) * 100;
            setTimelineProgress(progress);
          }
        });
      },
      { threshold: 0.3 }
    );
    if (timelineRef.current) observer.observe(timelineRef.current);
    return () => observer.disconnect();
  }, [project]);

  useEffect(() => {
    setActiveImage(0);
    setActiveHeroImage(0);
  }, [slug]);

  useEffect(() => {
    if (heroImages.length < 2) return;
    const interval = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % heroImages.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    if (gallery.length < 2 || galleryPaused || !galleryInView) return;
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % gallery.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [gallery.length, galleryPaused, galleryInView]);

  useEffect(() => {
    const galleryElement = galleryRef.current;
    if (!galleryElement) return;
    const observer = new IntersectionObserver(
      ([entry]) => setGalleryInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(galleryElement);
    return () => observer.disconnect();
  }, [gallery.length]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const slugKey = slugify(project.name);
  const stages = projectStages[slugKey] ?? [];
  const docs = projectDocuments[slugKey] ?? [];

  return (
    <div className="bg-sand-50">
      {/* Hero */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((image, imageIndex) => (
            <img
              key={image}
              src={image}
              alt={imageIndex === 0 ? project.name : ''}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ${
                imageIndex === activeHeroImage ? 'opacity-100' : 'opacity-0'
              }`}
              loading="eager"
            />
          ))}
          <div className="hero-overlay absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/40 to-ink-950/60" />
          <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-ink-950/70 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
          <Link
            to="/projects"
            className="hero-rise mb-6 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            style={{ animationDelay: '0.2s' }}
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>
          <div className="hero-rise inline-block rounded-full border border-clay-200 bg-clay-100/90 px-3.5 py-1.5 text-xs font-medium text-clay-800 backdrop-blur-sm" style={{ animationDelay: '0.3s' }}>
            {project.status}
          </div>
          <h1 className="hero-rise mt-5 font-display text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: '0.4s' }}>
            {project.name}
          </h1>
          <p className="hero-rise mt-3 font-display text-xl italic text-sand-200" style={{ animationDelay: '0.5s' }}>
            {project.tagline}
          </p>
          <div className="hero-rise mt-4 flex items-center gap-2 text-sm text-white/80" style={{ animationDelay: '0.6s' }}>
            <MapPin className="h-4 w-4" />
            {project.destination}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <div className="reveal-fade">
                <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">
                  Project Vision
                </span>
              </div>
              <div className="mt-4 overflow-hidden">
                <h2 className="reveal-text font-display text-3xl font-medium leading-tight text-ink-900 sm:text-4xl text-balance">
                  {project.category}
                </h2>
              </div>
              <p className="reveal-blur mt-4 text-base leading-relaxed text-ink-700" style={{ transitionDelay: '0.15s' }}>
                {project.description}
              </p>
              <p className="reveal-blur mt-4 text-base leading-relaxed text-ink-600" style={{ transitionDelay: '0.25s' }}>
                {project.story}
              </p>
            </div>

            {/* Key Facts */}
            <div className="reveal-right rounded-2xl border border-ink-100 bg-white p-8 shadow-sm">
              <h3 className="font-display text-xl font-medium text-ink-900">Key Facts</h3>
              <dl className="mt-6 grid grid-cols-2 gap-4">
                {project.keyFacts.map((fact) => (
                  <div key={fact.label} className="border-b border-ink-100 pb-3">
                    <dt className="text-[11px] uppercase tracking-wide-ish text-ink-400">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink-800">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      {gallery.length > 0 && (
        <section ref={galleryRef} className="overflow-hidden bg-ink-950 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-end justify-between gap-6">
              <div>
                <span className="text-sm font-medium uppercase tracking-wide-ish text-clay-300">
                  {slugKey === 'whistling-woods' ? 'Inside the retreat' : 'Inside the hotel'}
                </span>
                <h2 className="mt-3 font-display text-3xl font-medium text-white sm:text-4xl">
                  Designed for a comfortable stay
                </h2>
              </div>
              <div className="hidden gap-3 sm:flex">
                <button
                  type="button"
                  onClick={() => setActiveImage((current) => (current - 1 + gallery.length) % gallery.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-white hover:bg-white hover:text-ink-950"
                  aria-label="Show previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((current) => (current + 1) % gallery.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-white hover:bg-white hover:text-ink-950"
                  aria-label="Show next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              className="mt-10 overflow-hidden rounded-2xl"
              onMouseEnter={() => setGalleryPaused(true)}
              onMouseLeave={() => setGalleryPaused(false)}
              onFocus={() => setGalleryPaused(true)}
              onBlur={() => setGalleryPaused(false)}
              aria-roledescription="carousel"
              aria-label="Lemon Tree Hotel Shirdi interiors"
            >
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: `translateX(-${activeImage * 100}%)` }}
              >
                {gallery.map((image) => (
                  <figure key={image.src} className="min-w-full">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-[55vw] max-h-[680px] min-h-[340px] w-full object-cover"
                      loading="eager"
                    />
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2" role="tablist" aria-label="Choose gallery image">
                {gallery.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      index === activeImage ? 'w-10 bg-clay-300' : 'w-4 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Show image ${index + 1}`}
                    aria-selected={index === activeImage}
                    role="tab"
                  />
                ))}
              </div>
              <p className="font-display text-sm text-white/60">
                {String(activeImage + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Amenities */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">
              Amenities & Features
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              What this destination offers
            </h2>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.amenities.map((amenity, i) => (
              <li
                key={amenity}
                data-stagger={(i * 80).toString()}
                className="flex items-center gap-2.5 rounded-xl border border-ink-100 bg-sand-50 px-5 py-4 text-sm text-ink-700"
              >
                <Check className="h-4 w-4 shrink-0 text-forest-600" strokeWidth={2} />
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      {stages.length > 0 && (
        <section ref={timelineRef} className="bg-sand-50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="reveal max-w-2xl">
              <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">
                Development Timeline
              </span>
              <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
                Project journey
              </h2>
            </div>

            <div className="mt-12">
              {/* Progress bar */}
              <div className="relative mb-4 hidden h-1 rounded-full bg-ink-200 lg:block">
                <div
                  className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-forest-300 via-forest-500 to-forest-700 transition-all duration-[1.5s] ease-out"
                  style={{ width: `${timelineProgress}%` }}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {stages.map((stage, i) => (
                  <div
                    key={stage.label}
                    data-stagger={(i * 150).toString()}
                    className={`relative rounded-2xl border p-6 transition-all duration-500 ${
                      stage.status === 'current'
                        ? 'border-forest-400 bg-white shadow-md'
                        : stage.status === 'completed'
                        ? 'border-ink-100 bg-white'
                        : 'border-dashed border-ink-200 bg-transparent'
                    }`}
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                      stage.status === 'completed'
                        ? 'bg-forest-600 text-sand-50'
                        : stage.status === 'current'
                        ? 'bg-clay-500 text-white'
                        : 'bg-ink-100 text-ink-400'
                    }`}>
                      {stage.status === 'completed' ? (
                        <Check className="h-4 w-4" strokeWidth={3} />
                      ) : (
                        i + 1
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-medium text-ink-900">{stage.label}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-500">{stage.description}</p>
                    {stage.status === 'current' && (
                      <span className="mt-3 inline-block rounded-full bg-clay-100 px-3 py-1 text-[10px] font-medium uppercase tracking-wide-ish text-clay-700">
                        In Progress
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Project Documents */}
      {docs.length > 0 && (
        <section className="bg-sand-50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="reveal max-w-2xl">
              <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">
                Project Documents
              </span>
              <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
                Downloadable resources
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {docs.map((doc, i) => (
                <div
                  key={doc.name}
                  data-stagger={(i * 100).toString()}
                  className="flex items-center justify-between rounded-2xl border border-ink-100 bg-white p-6 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <FileText className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-ink-900">{doc.name}</h3>
                      <p className="text-xs text-ink-400">{doc.type}</p>
                    </div>
                  </div>
                  <button className="flex h-9 w-9 items-center justify-center rounded-full bg-sand-100 text-ink-600 transition-colors hover:bg-forest-700 hover:text-sand-50">
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry */}
      <section id="enquiry" className="scroll-mt-24 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="reveal max-w-2xl">
            <span className="text-sm font-medium tracking-wide-ish uppercase text-forest-700">Enquire</span>
            <h2 className="mt-3 font-display text-3xl font-medium text-ink-900 sm:text-4xl">
              Interested in {project.name}?
            </h2>
            <p className="mt-4 text-ink-600">
              Share your details and our team will get back to you with more information about
              this project.
            </p>
          </div>
          <div className="mt-10">
            <PartnerForm
              leadType="GENERAL_ENQUIRY"
              title={`Enquire about ${project.name}`}
              subtitle="Tell us about your interest and our team will be in touch."
              successTitle="Thank you for your enquiry."
              successMessage="Our team will review your interest and get back to you with more information."
              ctaLabel="Submit Enquiry"
              fields={[
                { label: 'Name', name: 'name', required: true, half: true },
                { label: 'Email', name: 'email', type: 'email', required: true, half: true },
                { label: 'Phone', name: 'phone', type: 'tel', required: true, half: true },
                { label: 'Interest', name: 'interest', type: 'select', required: true, half: true, options: ['Partnership', 'Investment', 'General Information', 'Media Enquiry'] },
                { label: 'Message', name: 'message', type: 'textarea', placeholder: `I would like to know more about ${project.name}...` },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Next project link */}
      <div className="bg-sand-50 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-forest-700 transition-colors hover:text-forest-900"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to all projects
          </Link>
        </div>
      </div>
    </div>
  );
}
