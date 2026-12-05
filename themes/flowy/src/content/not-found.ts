/**
 * 404 page content.
 */
import type { ComponentProps } from 'astro/types';
import type NotFound from '../sections/not-found/NotFound.astro';

export const notFound = {
  code: '404!',
  text: 'We could not find the page you were after. It may have moved or never existed, so head back to the homepage and start again.',
  cta: { label: 'Back to the Homepage', href: '/' },
} satisfies ComponentProps<typeof NotFound>;
