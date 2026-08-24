import { useEffect, useRef, useState } from 'react';
import { aboutContent } from '@/data/content';

const aboutImages = [
  {
    src: '/about-hospitality-hotel-exterior.jpg',
    alt: 'Modern hospitality hotel exterior at sunset',
  },
  {
    src: '/about-resort-pool.jpeg',
    alt: 'Luxury tropical resort overlooking mountains with an infinity pool',
  },
];

export default function About() {
  const [activeImage, setActiveImage] = useState(0);
  const [pentagonVisible, setPentagonVisible] = useState(false);
  const pentagonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % aboutImages.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const element = pentagonRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPentagonVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative bg-sand-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Intro */}
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <div className="reveal-fade">
              <span className="section-kicker text-forest-700">About 22Yards</span>
            </div>
            {/* Heading with mask reveal — overflow hidden wraps rising text */}
            <div className="mt-4 overflow-hidden">
              <h2 className="section-title reveal-text text-ink-900 text-balance">
                A hospitality real estate platform building destination led assets.
              </h2>
            </div>
            <div className="section-intro reveal-blur mt-4 space-y-5 text-ink-700" style={{ transitionDelay: '0.2s' }}>
              <p>{aboutContent.intro}</p>
              <p>{aboutContent.description}</p>
            </div>

          </div>

          {/* Automatic image slideshow, matching the project cards. */}
          <div className="reveal-right">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
              {aboutImages.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    index === activeImage ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
            </div>
          </div>
        </div>

        {/* The Pentagon Symbol */}
        <div className="reveal mt-12 rounded-2xl border border-ink-100 bg-white p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[4rem_minmax(0,1fr)] lg:items-start lg:gap-10">
            <div
              ref={pentagonRef}
              className={`pentagon-build reveal-scale flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ${
                pentagonVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: '0.1s' }}
              role="img"
              aria-label="22Yards bronze and green pentagon symbol"
            >
              <div className="relative h-full w-full" aria-hidden="true">
                <img src="/22yards-bronze-green-symbol.png" alt="" className="pentagon-piece pentagon-piece-orange" />
                <img src="/22yards-bronze-green-symbol.png" alt="" className="pentagon-piece pentagon-piece-light-orange" />
                <img src="/22yards-bronze-green-symbol.png" alt="" className="pentagon-piece pentagon-piece-yellow" />
                <img src="/22yards-bronze-green-symbol.png" alt="" className="pentagon-piece pentagon-piece-cyan" />
                <img src="/22yards-bronze-green-symbol.png" alt="" className="pentagon-piece pentagon-piece-blue" />
                <img src="/22yards-bronze-green-symbol.png" alt="" className="pentagon-complete" />
              </div>
            </div>
            <div className="reveal-fade min-w-0 w-full" style={{ transitionDelay: '0.2s' }}>
              <h3 className="font-display text-2xl font-medium text-ink-900">The Pentagon Symbol</h3>
              <p className="mt-3 max-w-4xl text-justify text-sm leading-relaxed text-ink-600">{aboutContent.symbol}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
