/**
 * Sample content and item types for the feature trio. Pass your own items as props from the page;
 * these defaults only make the section render on its own.
 */
import type { Props } from './FeatureTrio.astro';
import type { IconName } from './icons';

type Defaults = Required<Props>;

export type FeatureItem = { icon: IconName; title: string; text: string };

export const defaultItems: Defaults['items'] = [
  { icon: 'link', title: 'Smart Lead Lists', text: 'Pull fresh leads into one list and see who is ready to talk in a few short minutes.' },
  { icon: 'launch', title: 'Live in One Day', text: 'Connect your calendar and inbox, pick a booking page and start taking calls today.' },
  { icon: 'chart', title: 'Clear Reports', text: 'Track replies, booked calls and paid invoices on one board that the whole team shares.' },
];
