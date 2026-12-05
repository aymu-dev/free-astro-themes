/**
 * Sample content for the dark CTA banner. Pass your own copy as props from the page; these
 * defaults only make the section render on its own.
 */
import type { Props } from './CtaBanner.astro';

type Defaults = Required<Props>;

export type Link = { label: string; href: string };

export const defaultTitle: Defaults['title'] = 'Start growing with Flowy';
export const defaultText: Defaults['text'] =
  'Bring every lead, meeting and payment into one calm workspace, so your team spends less time chasing and more time closing deals.';
export const defaultCta: Defaults['cta'] = { label: 'Get Started Now', href: '/sign-up' };
