/**
 * Types and sample copy for the pricing plans section. Pages pass their own
 * props; these defaults only make <PricingPlans /> render a complete section on
 * its own. Prices are sample values: set your real prices here or in the page.
 */

/** A price shown in one billing mode: the big figure and the small line under it. */
export interface PlanPrice {
  amount: string;
  note: string;
}

export interface Plan {
  name: string;
  /** Short line under the plan name. */
  tagline: string;
  /** Price in monthly billing (shown by default and without JavaScript). */
  monthly: PlanPrice;
  /** Price in yearly billing; omit to keep the monthly price in both modes. */
  yearly?: PlanPrice;
  cta: { label: string; href: string };
  featuresTitle: string;
  featuresIntro?: string;
  features: string[];
}

export interface BillingLabels {
  /** Accessible name of the switch. */
  label: string;
  monthly: string;
  yearly: string;
}

export const defaultTitle = 'Pick the plan that fits';
export const defaultText = 'Running your daily work has never felt simpler than with these';
export const defaultBilling: BillingLabels = {
  label: 'Billing period',
  monthly: 'Monthly',
  yearly: 'Yearly',
};

export const defaultPlans: Plan[] = [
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
];
