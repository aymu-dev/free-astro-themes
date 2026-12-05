import { useRef } from 'react';
import { useAccordion } from './use-accordion';
import { useSectionMotion } from './use-section-motion';

/**
 * Runs the FAQ's behaviour: the scroll reveal (use-section-motion.ts) and the height-animated
 * rows (use-accordion.ts). It renders only a hidden marker; the questions stay server-rendered.
 */
export default function FaqMotion() {
  const ref = useRef<HTMLSpanElement>(null);
  useSectionMotion(ref);
  useAccordion(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
