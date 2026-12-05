import { useRef } from 'react';
import { useBillingToggle } from './use-billing-toggle';

/**
 * Runs the monthly / yearly switch (see use-billing-toggle.ts). It renders
 * only a hidden marker; the switch and the prices stay server-rendered Astro
 * markup, and the hook finds the section root from the marker.
 */
export default function BillingToggle() {
  const ref = useRef<HTMLSpanElement>(null);
  useBillingToggle(ref);
  return <span ref={ref} hidden data-billing-anchor="" />;
}
