/**
 * Sample content for the 404 section. Pass your own copy as props from the page; these defaults
 * only make the section render on its own.
 */
import type { Props } from './NotFound.astro';

type Defaults = Required<Props>;

export type Link = { label: string; href: string };

export const defaultCode: Defaults['code'] = '404!';
export const defaultText: Defaults['text'] =
  'We could not find the page you were after. It may have moved or never existed, so head back to the homepage and try again.';
export const defaultCta: Defaults['cta'] = { label: 'Back to the Homepage', href: '/' };
