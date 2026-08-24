import { useEffect, useRef, useState } from 'react';

interface CountUpOptions {
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

/**
 * Count-up animation that runs once when element enters viewport.
 * Parses numeric value from `end` and animates 0 → end over duration.
 */
export function useCountUp(end: string | number, options: CountUpOptions = {}) {
  const { duration = 2000, decimals = 0, suffix = '', prefix = '' } = options;
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  const target = typeof end === 'number' ? end : parseFloat(end);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || isNaN(target)) {
      setDisplay(`${prefix}${target.toLocaleString('en-IN', { maximumFractionDigits: decimals })}${suffix}`);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const start = performance.now();

            const tick = (now: number) => {
              const elapsed = now - start;
              const p = Math.min(elapsed / duration, 1);
              // easeOutExpo for elegant deceleration
              const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
              const current = target * eased;
              setDisplay(
                `${prefix}${current.toLocaleString('en-IN', {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals,
                })}${suffix}`
              );
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, decimals, prefix, suffix]);

  return { display, ref };
}
