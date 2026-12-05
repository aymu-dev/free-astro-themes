import { useEffect, type RefObject } from 'react';

/**
 * Height animation for the `<details>` rows of the section that contains `ref`. The rows work as
 * native disclosure widgets without JavaScript; this hook intercepts the summary click, animates
 * the answer's height (and its opacity) open or closed, then sets or removes `open`. Under
 * reduced motion it leaves the native behaviour alone.
 */

/** Open and close duration (ms); a calm, quick feel. */
const DURATION_MS = 320;
const EASING = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

export function useAccordion(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ac = new AbortController();

    root.querySelectorAll<HTMLDetailsElement>('details[data-item]').forEach((row) => {
      const summary = row.querySelector('summary');
      const body = row.querySelector<HTMLElement>('[data-answer]');
      if (!summary || !body) return;
      let anim: Animation | null = null;

      summary.addEventListener(
        'click',
        (e) => {
          e.preventDefault();
          anim?.cancel();
          const opening = !row.open;
          if (opening) row.open = true;
          const full = body.scrollHeight;
          const frames = [
            { height: '0px', opacity: 0 },
            { height: `${full}px`, opacity: 1 },
          ];
          anim = body.animate(opening ? frames : [...frames].reverse(), { duration: DURATION_MS, easing: EASING });
          anim.onfinish = () => {
            if (!opening) row.open = false;
            anim = null;
          };
        },
        { signal: ac.signal },
      );
    });

    return () => ac.abort();
  }, [ref]);
}
