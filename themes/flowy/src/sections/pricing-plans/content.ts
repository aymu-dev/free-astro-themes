/**
 * Sample content and item types for the pricing plans section. Pass your own
 * copy as props from the page; these defaults only make the section render on
 * its own.
 */
import type { Props } from './PricingPlans.astro';

type Defaults = Required<Props>;
export type Plan = Defaults['plans'][number];

export const defaultPeriods: Defaults['periods'] = {
  monthly: 'Billed Monthly',
  yearly: 'Billed Yearly',
  note: '(20% off)',
};

const features = ['All Flowy Lead Tools', '100 GB File Storage', 'Unlimited Bookings', '10 Team Seats', 'Real-time Chat Help'];
const cta = { label: 'Start Your Plan', href: '/contact' };

/* Yearly prices are the yearly figures: 20% off the monthly price, rounded down to a whole dollar. */
export const defaultPlans: Defaults['plans'] = [
  {
    name: 'Free',
    text: 'Capture leads and book your first meetings with the core tools you need',
    monthly: '$0',
    yearly: '$0',
    unit: '/mo/seat',
    cta,
    listTitle: 'Free to start',
    features,
  },
  {
    name: 'Growth',
    text: 'Grow faster with routing, reminders and payments built into each booking',
    monthly: '$49',
    yearly: '$39',
    unit: '/mo/seat',
    cta,
    listTitle: 'All of Free, and also:',
    features,
    featured: true,
  },
  {
    name: 'Scale',
    text: 'Run the whole pipeline with advanced reports, seats and priority support',
    monthly: '$99',
    yearly: '$79',
    unit: '/mo/seat',
    cta,
    listTitle: 'All of Growth, and also:',
    features,
  },
];
