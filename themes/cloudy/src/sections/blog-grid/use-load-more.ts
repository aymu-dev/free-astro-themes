import { useEffect, type RefObject } from 'react';

/**
 * "Load More" for the section that contains `ref` (its `[data-section]` root).
 * Every card is server-rendered, so without JavaScript all of them show and the
 * button stays hidden. On mount the hook hides the cards marked `data-more`
 * and shows the button (`[data-load-more]`). Each click reveals the next
 * `data-step` hidden cards (default 3), moves focus to the first new card's
 * link, and removes the button once nothing is left to show.
 */
export function useLoadMore(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const button = root?.querySelector<HTMLButtonElement>('[data-load-more]');
    if (!root || !button) return;
    const extra = [...root.querySelectorAll<HTMLElement>('[data-more]')];
    if (!extra.length) return;
    for (const item of extra) item.hidden = true;
    button.hidden = false;
    const step = Number(button.dataset.step) || 3;
    const onClick = () => {
      const next = extra.filter((item) => item.hidden).slice(0, step);
      for (const item of next) item.hidden = false;
      next[0]?.querySelector<HTMLElement>('a, button')?.focus();
      if (!extra.some((item) => item.hidden)) button.hidden = true;
    };
    button.addEventListener('click', onClick);
    return () => button.removeEventListener('click', onClick);
  }, [ref]);
}
