/**
 * Pricing page copy: one export per section instance, in page order.
 * Prices are sample values: replace them with your real plans.
 */
import type { ComponentProps } from 'astro/types';
import type PricingPlans from '../../sections/pricing-plans/PricingPlans.astro';
import type CompareTable from '../../sections/compare-table/CompareTable.astro';

export const pricingPlans = {
  headingLevel: 'h1',
  title: 'Pick the plan that fits',
  text: 'Running your daily work has never felt simpler than with these',
  billing: { label: 'Billing period', monthly: 'Monthly', yearly: 'Yearly' },
  plans: [
    {
      name: 'Free',
      tagline: 'A free plan for every user',
      monthly: { amount: '$0', note: 'No credit card needed' },
      cta: { label: 'Start 14 Days Free Trial', href: '/#contact' },
      featuresTitle: 'Features',
      featuresIntro: 'Everything in the free plan:',
      features: ['Up to 10 live projects', 'Simple reports and analytics', '5 GB of storage per user', 'Help by email'],
    },
    {
      name: 'Pro',
      tagline: 'Full access to every tool',
      monthly: { amount: '$29', note: 'per month, billed monthly' },
      yearly: { amount: '$24', note: 'per month, billed yearly' },
      cta: { label: 'Start 14 Days Free Trial', href: '/#contact' },
      featuresTitle: 'Features',
      featuresIntro: 'Everything in the free plan:',
      features: ['50 GB of storage per user', 'Unlimited projects', 'Everything in the free plan', 'Priority email and chat help'],
    },
    {
      name: 'Enterprise',
      tagline: 'Wider access for big teams',
      monthly: { amount: 'Custom', note: 'ask us for a custom price' },
      cta: { label: 'Talk to Sales', href: '/#contact' },
      featuresTitle: 'Features',
      featuresIntro: 'Everything in the free plan:',
      features: ['Custom dashboards', 'A dedicated account manager', 'Unlimited storage', 'Phone help around the clock'],
    },
  ],
} satisfies ComponentProps<typeof PricingPlans>;

export const compareTable = {
  caption: 'Compare what each plan includes',
  plans: [
    { name: 'Free', price: '$0', note: 'per user / month' },
    { name: 'Pro', price: '$24', note: 'per user / month' },
    { name: 'Enterprise', price: 'Custom', note: 'per user / month' },
  ],
  rows: [
    { label: 'Core Project Planning', values: [true, true, true] },
    { label: 'Live Projects', values: [false, true, true] },
    { label: 'Reports and Analytics', values: [true, true, true] },
    { label: 'File Storage', values: [true, true, true] },
    { label: 'Data Protection', values: [false, false, true] },
    { label: 'Daily Backups', values: [true, true, true] },
    { label: 'App Integrations', values: [false, false, true] },
    { label: 'Success Manager', values: [true, true, true] },
    { label: 'Advanced Security', values: [false, false, true] },
  ],
} satisfies ComponentProps<typeof CompareTable>;
