/**
 * Sample content for the page heading. Pass your own copy as props from the page; these
 * defaults only make the section render on its own.
 */
import type { Props } from './PageHeading.astro';

type Defaults = Required<Props>;

export type Link = { label: string; href: string };

export const defaultTitle: Defaults['title'] = ['Plans & Pricing'];
export const defaultText: Defaults['text'] =
  'Every plan includes the lead lists, booking pages and payment links your team needs to sell with less effort, so you can grow without adding more tools.';
