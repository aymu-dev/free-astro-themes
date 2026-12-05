/**
 * Feature page copy: one export per section instance, in page order.
 */
import type { ComponentProps } from 'astro/types';

// tool-cards instance (feature-02): builder B
import type ToolCards from '../../sections/tool-cards/ToolCards.astro';
import { url as photoB } from '../../data/photos';

export const tools = {
  spacing: 'roomy',
  title: ['Everything you need to scale up fast'],
  cards: [
    { title: 'Automated Campaigns', text: 'Schedule each campaign step in advance so marketers always know what comes next.', mockup: 'people' },
    { title: 'Instant Reporting', text: 'Live numbers on every screen make it easy to choose with confidence.', mockup: 'lines' },
    { title: 'Growth Analysis', text: 'Craft messages that convert with AI-guided copy suggestions.', mockup: 'timeline' },
  ],
  mockupText: {
    people: {
      title: 'Best sellers',
      filter: 'Aug',
      rows: [
        { name: 'Liam Porter', role: 'Accounts', amount: '$18,240' },
        { name: 'Nathan Caldwell', role: 'Outreach', amount: '$13,510' },
        { name: 'Elliot Shaw', role: 'Accounts', amount: '$16,905' },
      ],
    },
    lines: { title: 'Engagement', toggle: 'Swap', yLabels: ['80', '60', '40', '0'], xLabels: ['13.00', '13.30', '14.00', '14.30'] },
    timeline: {
      title: 'Launch plan',
      subtitle: 'Each milestone of the rollout, mapped',
      tasks: ['Discovery', 'Outline', 'Mockups', 'Testing'],
      days: ['03', '04', '05', '06', '07', '08', '09', '10'],
    },
  },
  avatars: [photoB('curly', 42, 42), photoB('lightJacket', 42, 42), photoB('greyShirt', 42, 42)],
} satisfies ComponentProps<typeof ToolCards>;

// feature-split instances (feature-03, feature-04, feature-05): builder C
import type FeatureSplit from '../../sections/feature-split/FeatureSplit.astro';
import { url as photoUrl } from '../../data/photos';

export const splitSkills = {
  media: 'skills',
  mediaSide: 'left',
  tone: 'ink',
  padTop: 0,
  padBottom: 0,
  title: ['Learn How Buyers Think', '& Run Sharper Marketing.'],
  text: 'Healthy money management sits at the heart of every growing company. A strong finance module keeps the numbers clear.',
  points: ['Billing and Invoices.', 'Cost Tracking', 'Plans and Forecasts', 'Cash Flow Overview'],
  cta: { label: 'Try It Free', href: '/pricing' },
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitConnections = {
  media: 'connections',
  mediaSide: 'right',
  tone: 'ink',
  padTop: 120,
  padBottom: 120,
  title: ['Spot What Buyers Need &', 'Build Campaigns That Land.'],
  text: 'Automated selling is a core part of a modern business platform, built to remove busywork and help every rep close deals on time.',
  stats: [
    { title: 'Revenue Tracking', text: 'Online sales rising every week' },
    { title: 'Smart Billing', text: 'Less spent on finding new leads' },
  ],
  cta: { label: 'Try It Free', href: '/pricing' },
  avatars: [photoUrl('glasses', 60, 60)],
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitTasks = {
  media: 'tasks',
  mediaSide: 'right',
  panel: 'grey',
  tone: 'ink',
  padTop: 0,
  padBottom: 0,
  title: ['Clear task tracking for', 'a high-performing team.'],
  text: 'Following each task closely keeps a business at its best, showing how every project is moving and making sure work lands on schedule.',
  points: [],
  stats: [],
  cta: { label: 'Try It Free', href: '/pricing' },
} satisfies ComponentProps<typeof FeatureSplit>;

// analytics-cards (feature-06): builder C
import type AnalyticsCards from '../../sections/analytics-cards/AnalyticsCards.astro';

export const analytics = {
  title: 'The key to growing your business faster.',
  cards: [
    {
      title: 'Deeper audience insight.',
      text: 'Rich audience data sits at the core of smart planning and helps your whole team uncover the business insights that matter.',
    },
    {
      title: 'Clearer sales reporting.',
      text: 'Live sales reports turn your daily numbers into clear trends, so every choice rests on facts you can trust.',
    },
  ],
  avatars: [
    photoUrl('curly', 26, 26),
    photoUrl('beardGlasses', 26, 26),
    photoUrl('tee', 26, 26),
    photoUrl('glasses', 26, 26),
    photoUrl('bald', 26, 26),
    photoUrl('darkBg', 26, 26),
    photoUrl('lightJacket', 26, 26),
  ],
} satisfies ComponentProps<typeof AnalyticsCards>;

// dashboard-hero (feature-01): builder C
import type DashboardHero from '../../sections/dashboard-hero/DashboardHero.astro';
import { site as siteC } from '../../data/site';

export const hero = {
  headingLevel: 'h1',
  title: 'See past every limit',
  text: 'Work side by side with your team and open every project from any device',
  primary: { label: 'Start Your 14-Day Trial', href: '/pricing' },
  secondary: { label: 'Book A Live Demo', href: '/#contact' },
  dashboard: { brand: siteC.name },
  photos: {
    profile: photoUrl('navy', 44, 44),
    contact: photoUrl('glasses', 52, 52),
    updates: [photoUrl('curly', 30, 30), photoUrl('beardBlue', 30, 30), photoUrl('bald', 30, 30), photoUrl('crewNeck', 30, 30)],
  },
} satisfies ComponentProps<typeof DashboardHero>;
