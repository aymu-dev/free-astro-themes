/**
 * Pricing page content (/pricing). The FAQ and the dark banner come from shared.ts.
 */
import type { ComponentProps } from 'astro/types';
import type PageHeading from '../sections/page-heading/PageHeading.astro';
import type PricingPlans from '../sections/pricing-plans/PricingPlans.astro';
import type CompareTable from '../sections/compare-table/CompareTable.astro';
import { site } from '../data/site';

const features = [`All ${site.name} Lead Tools`, '100 GB File Storage', 'Unlimited Bookings', '10 Team Seats', 'Real-time Chat Help'];
const cta = { label: 'Start Your Plan', href: '/#contact' };

export const pricing = {
  seo: {
    title: 'Pricing',
    description: `Simple per-seat plans for ${site.name}: start free, then add routing, payments and reports as your team grows.`,
  },
  heading: {
    title: ['Plans & Pricing'],
    text: 'Pick the plan that matches your team today and switch whenever you like. Every tier includes lead capture, booking pages and the support you need to get going fast.',
  } satisfies ComponentProps<typeof PageHeading>,
  plans: {
    periods: { monthly: 'Billed Monthly', yearly: 'Billed Yearly', note: '(20% off)' },
    /* Yearly prices are 20% off monthly, rounded down. */
    plans: [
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
    ],
  } satisfies ComponentProps<typeof PricingPlans>,
  compare: {
    title: 'Plan comparison',
    intro: `See what each ${site.name} tier includes, from lead capture to paid bookings, and pick the plan that fits your growing team best.`,
    plans: [
      { name: 'Launch', price: '$99/mo' },
      { name: 'Growth', price: '$199/mo' },
      { name: 'Scale', price: '$349/mo' },
    ],
    rows: [
      { label: 'Shared Lead Inbox', values: [true, true, true] },
      { label: 'File Storage', values: ['50GB', '100GB', '500GB'] },
      { label: 'Campaign Tracking', values: [true, true, true] },
      { label: 'Live Pipeline Sync', values: [false, true, true] },
      { label: 'Team Seats', values: ['2', '5', '10'] },
      { label: 'Revenue Reports', values: [false, true, true] },
    ],
  } satisfies ComponentProps<typeof CompareTable>,
};
