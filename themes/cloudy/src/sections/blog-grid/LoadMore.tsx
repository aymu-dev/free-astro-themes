import { useRef } from 'react';
import { useLoadMore } from './use-load-more';

/**
 * Runs the "Load More" button (see use-load-more.ts). It renders only a hidden
 * marker; the cards and the button stay server-rendered Astro markup.
 */
export default function LoadMore() {
  const ref = useRef<HTMLSpanElement>(null);
  useLoadMore(ref);
  return <span ref={ref} hidden data-load-more-anchor="" />;
}
