import { useRef } from 'react';
import { useAccordion } from './use-accordion';

/**
 * The FAQ section's open / close behaviour (see use-accordion.ts). It renders
 * one empty `display: contents` element inside the section and binds to the
 * section root around it; the questions and answers stay server-rendered. No
 * React state, so it never re-renders.
 */
export default function Accordion() {
  const ref = useRef<HTMLDivElement>(null);
  useAccordion(ref);
  return <div ref={ref} className="contents" />;
}
