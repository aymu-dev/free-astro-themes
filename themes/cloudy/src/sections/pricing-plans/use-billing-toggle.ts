import { useEffect, type RefObject } from 'react';

/**
 * Monthly / yearly switch for the section that contains `ref` (its
 * `[data-section]` root). The markup is server-rendered; this hook only writes
 * the DOM: it shows the switch (`hidden` is removed, so without JavaScript the
 * switch stays hidden and the monthly prices show), and on a click sets
 * `data-billing` on the root and `aria-pressed` on the two buttons. The price
 * cross-fade is plain CSS keyed on `data-billing` (see PlanCard.astro).
 */
export function useBillingToggle(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const group = root?.querySelector<HTMLElement>('[data-billing-toggle]');
    if (!root || !group) return;
    const controller = new AbortController();
    const buttons = [...group.querySelectorAll<HTMLButtonElement>('button[data-value]')];
    const set = (value: string) => {
      root.dataset.billing = value;
      for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.value === value));
    };
    for (const b of buttons)
      b.addEventListener('click', () => set(b.dataset.value ?? 'monthly'), {
        signal: controller.signal,
      });
    group.hidden = false;
    return () => controller.abort();
  }, [ref]);
}
