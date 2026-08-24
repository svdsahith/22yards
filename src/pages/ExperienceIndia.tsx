import { useEffect, useRef, useState } from 'react';
import { lensThemes } from '@/data/extendedContent';
import type { LensTheme } from '@/data/extendedContent';
import { useSEO } from '@/hooks/useSEO';
import { ArrowRight } from 'lucide-react';

export default function ExperienceIndia() {
  useSEO({
    title: 'Experience India Through a Different Lens | 22Yards',
    description:
      '22Yards sees possibilities in destinations that others may overlook. Explore the philosophy behind our destination-led hospitality approach across India.',
    path: '/experience-india',
    image: lensThemes[0].image,
  });

  return (
    <div className="bg-ink-950">
      {/* Intro */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1004584/pexels-photo-1004584.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="India landscape"
            className="hero-bg h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-ink-950/90 via-ink-950/60 to-ink-950/95" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <div className="hero-rise inline-flex items-center gap-2 rounded-full border border-sand-300/25 bg-sand-300/10 px-4 py-2 backdrop-blur-md" style={{ animationDelay: '0.2s' }}>
              <span className="text-xs font-medium tracking-wide-ish text-sand-200 uppercase">
                Our Philosophy
              </span>
            </div>
            <h1 className="hero-rise mt-6 font-display text-4xl font-medium leading-[1.1] text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: '0.4s' }}>
              Experience India Through a Different Lens
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg" style={{ animationDelay: '0.6s' }}>
              We do not simply build hotels in destinations. We discover what makes each
              destination worth experiencing and build around that truth. Every project begins
              with a question: what is the real reason people come to this place, and how can
              hospitality help them experience it more meaningfully?
            </p>
          </div>
        </div>
      </section>

      {/* Theme sections with varied layouts */}
      <div>
        {lensThemes.map((theme, idx) => (
          <ThemeSection key={theme.id} theme={theme} index={idx} />
        ))}
      </div>

      {/* Closing CTA */}
      <section className="bg-ink-950 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <h2 className="reveal-text font-display text-3xl font-medium text-sand-50 sm:text-4xl lg:text-5xl text-balance">
            We see possibilities in destinations that others may overlook.
          </h2>
          <p className="reveal-blur mt-4 text-base leading-relaxed text-sand-100/70" style={{ transitionDelay: '0.15s' }}>
            If you have a destination, a property, or a hospitality vision, we would welcome
            the conversation.
          </p>
          <a
            href="/partner-with-us/landowners"
            className="btn-premium reveal-scale mt-8 inline-flex items-center gap-2 rounded-full bg-sand-300 px-7 py-3.5 text-sm font-medium text-ink-950 hover:bg-sand-200"
          >
            Bring Us a Destination
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}

function ThemeSection({ theme, index }: { theme: LensTheme; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;
  const transitionStyle = visible
    ? { opacity: 1, transform: 'translateY(0)' }
    : { opacity: 0, transform: 'translateY(40px)' };

  if (theme.layout === 'full-bleed') {
    return (
      <section
        ref={ref}
        className="relative flex min-h-[80vh] items-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={theme.image}
            alt={theme.title}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out"
            style={visible ? { transform: 'scale(1)' } : { transform: 'scale(1.08)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/40 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-xl" style={{ ...transitionStyle, transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)' }}>
            <h2 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
              {theme.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              {theme.description}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (theme.layout === 'split') {
    return (
      <section
        ref={ref}
        className={`grid min-h-[70vh] grid-cols-1 lg:grid-cols-2 ${isEven ? '' : 'lg:flex-row-reverse'}`}
      >
        <div
          className={`relative overflow-hidden ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
          style={{ ...transitionStyle, transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <img
            src={theme.image}
            alt={theme.title}
            className="h-full min-h-[50vh] w-full object-cover transition-transform duration-[1.4s] ease-out"
            style={visible ? { transform: 'scale(1)' } : { transform: 'scale(1.08)' }}
          />
        </div>
        <div
          className={`flex items-center bg-ink-950 px-8 py-16 lg:px-16 lg:py-24 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
          style={{ ...transitionStyle, transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1)', transitionDelay: '0.2s' }}
        >
          <div className="max-w-lg">
            <h2 className="font-display text-3xl font-medium text-sand-50 sm:text-4xl lg:text-5xl">
              {theme.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-sand-100/70">
              {theme.description}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (theme.layout === 'typography') {
    return (
      <section
        ref={ref}
        className="relative flex min-h-[60vh] items-center overflow-hidden bg-ink-950"
      >
        <div className="absolute inset-0 opacity-30">
          <img
            src={theme.image}
            alt={theme.title}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out"
            style={visible ? { transform: 'scale(1.05)' } : { transform: 'scale(1.15)' }}
          />
          <div className="absolute inset-0 bg-ink-950/60" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-20 text-center lg:px-10 lg:py-28">
          <div style={{ ...transitionStyle, transition: 'opacity 1.2s cubic-bezier(0.16,1,0.3,1), transform 1.2s cubic-bezier(0.16,1,0.3,1)' }}>
            <h2 className="font-display text-4xl font-medium text-sand-50 sm:text-5xl lg:text-7xl text-balance">
              {theme.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sand-100/70">
              {theme.description}
            </p>
          </div>
        </div>
      </section>
    );
  }

  // cinematic
  return (
    <section
      ref={ref}
      className="relative flex min-h-[90vh] items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={theme.image}
          alt={theme.title}
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out"
          style={visible ? { transform: 'scale(1)' } : { transform: 'scale(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="max-w-2xl" style={{ ...transitionStyle, transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)' }}>
          <h2 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            {theme.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            {theme.description}
          </p>
        </div>
      </div>
    </section>
  );
}
