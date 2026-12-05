import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from './use-section-motion';

/** Duration of one count-up, in milliseconds. */
const DURATION = 1600;

/** Splits "$8.5k" into its prefix "$", number 8.5 (1 decimal) and suffix "k". */
function parse(text: string): { prefix: string; value: number; decimals: number; suffix: string } | null {
  const match = /^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/.exec(text.trim());
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const normal = digits.replace(',', '.');
  return { prefix, value: Number(normal), decimals: normal.split('.')[1]?.length ?? 0, suffix };
}

/**
 * Count-up for the section that contains `ref`: every `[data-count]` element
 * holds its final value as server-rendered text. When it first comes into view
 * the number climbs from 0 to that value (ease-out), keeping the prefix,
 * suffix and decimals. Screen readers read the sr-only final value next to it
 * (the counting element is aria-hidden). Does nothing when motion is reduced.
 */
export function useCountUp(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root || prefersReducedMotion()) return;
    const frames = new Set<number>();

    const run = (element: HTMLElement) => {
      const final = element.textContent ?? '';
      const parts = parse(final);
      if (!parts) return;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        const eased = 1 - Math.pow(1 - t, 3);
        element.textContent = t < 1 ? `${parts.prefix}${(parts.value * eased).toFixed(parts.decimals)}${parts.suffix}` : final;
        if (t < 1) frames.add(requestAnimationFrame(step));
      };
      element.textContent = `${parts.prefix}${(0).toFixed(parts.decimals)}${parts.suffix}`;
      frames.add(requestAnimationFrame(step));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          run(entry.target as HTMLElement);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    for (const element of root.querySelectorAll<HTMLElement>('[data-count]')) observer.observe(element);

    return () => {
      observer.disconnect();
      for (const frame of frames) cancelAnimationFrame(frame);
    };
  }, [ref]);
}
