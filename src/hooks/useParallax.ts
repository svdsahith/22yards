import { useEffect, useRef } from 'react';

/**
 * Subtle parallax — translates element on Y axis based on viewport position.
 * Uses rAF + transform only. Intensity is fraction of element travel.
 * Disabled for prefers-reduced-motion and on touch/mobile via intensity scaling.
 */
export function useParallax<T extends HTMLElement>(intensity = 0.15) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Reduce intensity on small / touch screens
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const factor = isMobile ? intensity * 0.4 : intensity;

    let rafId = 0;
    let visible = false;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          visible = e.isIntersecting;
        });
      },
      { threshold: 0 }
    );
    io.observe(el);

    const onScroll = () => {
      if (!visible) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight;
        // -1 (below) → 0 (center) → 1 (above)
        const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
        el.style.transform = `translate3d(0, ${(-progress * factor * 100).toFixed(2)}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [intensity]);

  return ref;
}
