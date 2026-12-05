/**
 * Copy shared by several pages: one export per section instance that repeats
 * (the testimonial slider shows on home, about, feature, pricing and contact).
 */
import type { ComponentProps } from 'astro/types';
import type TestimonialSlider from '../../sections/testimonial-slider/TestimonialSlider.astro';
import { url, alt } from '../../data/photos';
import type FaqAccordion from '../../sections/faq-accordion/FaqAccordion.astro';
import { site } from '../../data/site';

/** FAQ (about, pricing and contact pages). */
export const faq = {
  title: 'Frequently Asked Questions',
  items: [
    {
      question: `What is ${site.name} and how will it help my business?`,
      answer: `${site.name} puts sales, marketing, billing and team tasks in one simple workspace. Sign up, invite your team, connect the tools you already use and follow the short setup guide to get going.`,
    },
    {
      question: `What kind of help does the ${site.name} team offer?`,
      answer: 'Every plan includes chat and email support from real people, a searchable help center, and onboarding calls for teams that want a guided start.',
    },
    {
      question: `Can ${site.name} be shaped around the way we work?`,
      answer: 'Yes. Custom fields, pipelines, views and automations let you match each workspace to your own process, and you can change them at any time.',
    },
    {
      question: 'Is there a free trial before we pick a paid plan?',
      answer: 'Every paid plan starts with a 14-day free trial with all features included. No card is needed to start, and you can cancel in a click.',
    },
    {
      question: `How does ${site.name} help teams make choices from data?`,
      answer: 'Live dashboards bring sales, traffic and revenue together, so you can spot trends early, compare periods and share clear reports with your team.',
    },
    {
      question: 'Can we move our data from the tools we use today?',
      answer: 'Import contacts, deals and tasks from spreadsheets or popular apps in a few steps. Our team can help with larger moves at no extra cost.',
    },
    {
      question: 'What learning resources are there for new users?',
      answer: 'Short video walkthroughs, step-by-step guides, templates and a weekly live session help every new teammate find their way around quickly.',
    },
    {
      question: `How does ${site.name} keep our data private and secure?`,
      answer: 'Data is encrypted in transit and at rest, access is set by role, and you can export or delete your workspace data whenever you choose.',
    },
  ],
} satisfies ComponentProps<typeof FaqAccordion>;

export const testimonials = {
  label: 'Customer stories',
  testimonials: [
    {
      name: 'Daniel Foster',
      role: 'Co-Founder at Zenora',
      photo: url('bald', 364, 418),
      photoAlt: alt('bald'),
      logo: { name: 'Zenora', mark: 'rays' },
      quote:
        '“Sales data broken down by region now steers our biggest calls, from entering new markets to new product launches and the campaigns behind them.”',
      stats: [
        { value: '3.65x', label: 'Annual Revenue', text: 'A quicker route to growth' },
        { value: '98%', label: 'Visitor Conversions', text: 'Across our site' },
      ],
    },
    {
      name: 'Adrian Whitmore',
      role: 'Head of Growth at Lumio',
      photo: url('glasses', 364, 418),
      photoAlt: alt('glasses'),
      logo: { name: 'Lumio', mark: 'knot' },
      quote:
        '“We plan every campaign weeks ahead now, and the reports show which channels pay off before we spend another dollar on them.”',
      stats: [
        { value: '2.00x', label: 'Pipeline Growth', text: 'Within two quarters' },
        { value: '90%', label: 'Customer Retention', text: 'Across all accounts' },
      ],
    },
  ],
} satisfies ComponentProps<typeof TestimonialSlider>;
