import { ArrowRight } from 'lucide-react';

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle?: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function PageHero({ badge, title, subtitle, image, ctaLabel, ctaHref }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="hero-bg h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/40 to-ink-950/90" />
        <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-20 lg:px-10 lg:pt-32 lg:pb-16">
        <div className="max-w-2xl">
          <div className="hero-rise inline-flex items-center gap-2 rounded-full border border-sand-300/25 bg-sand-300/10 px-4 py-2 backdrop-blur-md" style={{ animationDelay: '0.2s' }}>
            <span className="text-xs font-medium tracking-wide-ish text-sand-200 uppercase">
              {badge}
            </span>
          </div>
          <h1 className="hero-rise mt-6 font-display text-[2.75rem] font-medium leading-[0.98] tracking-[-0.015em] text-white sm:text-[3.75rem] lg:text-[5.25rem]" style={{ animationDelay: '0.4s' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg" style={{ animationDelay: '0.6s' }}>
              {subtitle}
            </p>
          )}
          {ctaLabel && ctaHref && (
            <div className="hero-rise mt-6" style={{ animationDelay: '0.8s' }}>
              <a
                href={ctaHref}
                className="btn-premium group inline-flex items-center justify-center gap-2 rounded-full bg-sand-50 px-7 py-3.5 text-sm font-medium text-ink-900 hover:bg-white hover:shadow-2xl hover:shadow-sand-300/20"
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
