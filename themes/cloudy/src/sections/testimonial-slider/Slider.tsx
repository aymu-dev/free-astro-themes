import { useRef } from 'react';
import { useSlider } from './use-slider';

/**
 * Runs the testimonial slider (see use-slider.ts). It renders only a hidden
 * marker; the slides stay server-rendered Astro markup.
 */
export default function Slider() {
  const ref = useRef<HTMLSpanElement>(null);
  useSlider(ref);
  return <span ref={ref} hidden data-slider-anchor="" />;
}
