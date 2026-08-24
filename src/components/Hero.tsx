import { useEffect, useRef, useState } from 'react';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { heroContent } from '@/data/content';
import { useParallax } from '@/hooks/useParallax';

export default function Hero() {
  const bgRef = useParallax<HTMLDivElement>(0.12);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrollFade, setScrollFade] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        // 0 at top → 1 when hero fully scrolled past
        setScrollFade(Math.min(y / (vh * 0.8), 1));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div ref={bgRef} className="parallax h-full w-full">
          <img
            src="/hero-hospitality-resort-blue-hour.png"
            alt="Destination-led hospitality experience"
            className="hero-bg h-full w-full object-cover"
          />
        </div>
        {/* Layered overlays for depth */}
        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/40 to-ink-950/90" />
        <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/30 to-transparent" style={{ animationDelay: '0.4s' }} />
        <div className="hero-overlay absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-ink-950/30" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E\")",
        }}
      />

      {/* Decorative accent line */}
      <div className="absolute left-0 top-1/2 hidden h-px w-24 -translate-y-1/2 bg-gradient-to-r from-transparent to-sand-300/40 lg:block" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-28 lg:px-10 lg:pt-32 lg:pb-20"
        style={{
          opacity: 1 - scrollFade * 0.7,
          transform: `translateY(${scrollFade * -40}px)`,
        }}
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Left: Headline + description */}
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="hero-rise inline-flex items-center gap-2 rounded-full border border-sand-300/25 bg-sand-300/10 px-4 py-2 backdrop-blur-md" style={{ animationDelay: '0.2s' }}>
              <Sparkles className="h-3.5 w-3.5 text-sand-300" />
              <span className="text-xs font-medium tracking-wide-ish text-sand-200">
                {heroContent.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-rise mt-6 font-display text-[2.75rem] font-medium leading-[0.98] tracking-[-0.015em] text-white sm:text-[3.75rem] lg:text-[5.25rem]" style={{ animationDelay: '0.4s' }}>
              {heroContent.subtitle}
            </h1>

            {/* Description */}
            <p className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg" style={{ animationDelay: '0.6s' }}>
              {heroContent.description}
            </p>

            {/* CTAs */}
            <div className="hero-rise mt-9 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '0.8s' }}>
              <a
                href="#properties"
                className="btn-premium group inline-flex items-center justify-center gap-2 rounded-full bg-sand-50 px-7 py-3.5 text-sm font-medium text-ink-900 hover:bg-white hover:shadow-2xl hover:shadow-sand-300/20"
              >
                Explore Our Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="btn-premium group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md hover:bg-white/15 hover:border-white/50"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Starting price pill */}
            <div className="hero-rise mt-7" style={{ animationDelay: '1s' }}>
              <span className="inline-flex items-center gap-2 rounded-full bg-clay-500/15 border border-clay-400/20 px-4 py-2 text-sm font-medium text-sand-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-clay-400 animate-pulse" />
                {heroContent.startingPrice}
              </span>
            </div>

          </div>

        </div>

        {/* Stats bar - full width */}
        <div className="hero-rise mt-14 lg:mt-16" style={{ animationDelay: '1.15s' }}>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md sm:grid-cols-3">
            {heroContent.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`group relative px-6 py-6 transition-all duration-500 hover:bg-white/5 ${
                  i < heroContent.stats.length - 1 ? 'sm:border-r sm:border-white/10' : ''
                } ${i % 2 === 0 && i < heroContent.stats.length - 1 ? 'border-r border-white/10' : ''}`}
              >
                <div className="flex items-baseline gap-2">
                  <TrendingUp className="h-4 w-4 text-sand-300/60 transition-colors duration-300 group-hover:text-sand-300" strokeWidth={1.8} />
                  <div className="font-display text-3xl font-semibold text-sand-100 transition-colors duration-300 group-hover:text-white">
                    {stat.value}
                  </div>
                </div>
                <div className="mt-2 text-xs uppercase tracking-wide-ish text-white/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] uppercase tracking-wider-ish text-white/40">Scroll</span>
        <div className="scroll-hint h-10 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
