/**
 * Sample content and item types for the compare table. Pass your own copy as
 * props from the page; these defaults only make the section render on its own.
 */
import type { Props } from './CompareTable.astro';

type Defaults = Required<Props>;
/** A cell: true draws a check, false a cross, a string shows as text. */
export type Cell = boolean | string;

export const defaultTitle = 'Plan comparison';
export const defaultIntro =
  'See what each Flowy tier includes, from lead capture to paid bookings, and pick the plan that fits your growing team best.';

export const defaultPlans: Defaults['plans'] = [
  { name: 'Launch', price: '$99/mo' },
  { name: 'Growth', price: '$199/mo' },
  { name: 'Scale', price: '$349/mo' },
];

export const defaultRows: Defaults['rows'] = [
  { label: 'Shared Lead Inbox', values: [true, true, true] },
  { label: 'File Storage', values: ['50GB', '100GB', '500GB'] },
  { label: 'Campaign Tracking', values: [true, true, true] },
  { label: 'Live Pipeline Sync', values: [false, true, true] },
  { label: 'Team Seats', values: ['2', '5', '10'] },
  { label: 'Revenue Reports', values: [false, true, true] },
];
