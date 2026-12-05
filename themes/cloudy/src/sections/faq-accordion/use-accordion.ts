import { useEffect, type RefObject } from 'react';

/**
 * FAQ accordion, run once by Accordion.tsx on the section root
 * (`ref.current.closest('[data-section]')`). One item open at a time. The
 * markup is server-rendered with the first item `data-state="open"` and every
 * answer visible; this hook writes `data-state="closed"` on the other items
 * (the utility classes collapse their answers) and keeps each question
 * button's `aria-expanded` in step. A click opens that item and closes the
 * others, or closes it when it was open.
 */
export function useAccordion(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root) return;
    const controller = new AbortController();
    const items = [...root.querySelectorAll<HTMLElement>('[data-item="faq"]')];
    const isOpen = (item: HTMLElement) => item.dataset.state === 'open';
    const sync = () =>
      items.forEach((item) => {
        if (!isOpen(item)) item.dataset.state = 'closed';
        item.querySelector('[data-q]')?.setAttribute('aria-expanded', String(isOpen(item)));
      });
    items.forEach((item) => {
      item.querySelector('[data-q]')?.addEventListener(
        'click',
        () => {
          const willOpen = !isOpen(item);
          items.forEach((other) => (other.dataset.state = 'closed'));
          if (willOpen) item.dataset.state = 'open';
          sync();
        },
        { signal: controller.signal },
      );
    });
    sync();
    return () => controller.abort();
  }, [ref]);
}
