import { useEffect } from 'react';

const REVEAL_SELECTOR = '.reveal, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur, .reveal-clip-left, .reveal-clip-right, .reveal-clip-top, .reveal-clip-center, .reveal-text, .reveal-img-zoom, [data-stagger], [data-stagger-x]';

export function useReveal(dep?: unknown) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = document.querySelectorAll(REVEAL_SELECTOR);

    if (prefersReduced) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return () => observer.disconnect();
    }

    elements.forEach((el) => {
      const elStyle = (el as HTMLElement).style;
      const stagger = el.getAttribute('data-stagger');
      if (stagger !== null) elStyle.setProperty('--stagger', stagger);
      const staggerX = el.getAttribute('data-stagger-x');
      if (staggerX !== null) elStyle.setProperty('--stagger', staggerX);
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [dep]);
}
