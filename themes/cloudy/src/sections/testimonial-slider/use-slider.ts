import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from './use-section-motion';

/**
 * Slider behaviour for the section that contains `ref`:
 * - `[data-track]` holds the `[data-slide]` slides side by side; the hook moves
 *   it by one slide width plus the 10px gap per step (--slide), looping at
 *   both ends;
 * - `[data-prev]` / `[data-next]` buttons and the Left/Right arrow keys (with
 *   focus inside the slider) change the slide;
 * - slides out of view get `inert` + `aria-hidden`, and the polite live region
 *   `[data-status]` reads "Slide 2 of 2";
 * - `data-slider="on"` on the root reveals the buttons (hidden without JS);
 *   reduced motion switches slides without the glide.
 */
export function useSlider(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const track = root?.querySelector<HTMLElement>('[data-track]');
    if (!root || !track) return;
    const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')];
    const status = root.querySelector<HTMLElement>('[data-status]');
    if (slides.length < 2) return;
    let index = 0;

    const show = (next: number, announce: boolean) => {
      index = (next + slides.length) % slides.length;
      track.style.setProperty('--slide', String(index));
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.inert = !active;
        slide.setAttribute('aria-hidden', String(!active));
      });
      if (announce && status) status.textContent = `Slide ${index + 1} of ${slides.length}`;
    };

    if (prefersReducedMotion()) track.dataset.instant = 'true';
    show(0, false);
    root.dataset.slider = 'on';

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('[data-prev]')) show(index - 1, true);
      else if (target.closest('[data-next]')) show(index + 1, true);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') show(index - 1, true);
      else if (event.key === 'ArrowRight') show(index + 1, true);
    };
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKey);
    };
  }, [ref]);
}
