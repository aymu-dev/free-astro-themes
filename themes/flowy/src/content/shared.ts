/**
 * Content shared by several pages: the FAQ list (pricing, trial, contact) and the dark CTA
 * banner copy (most inner pages). Spread them into the sections and override what differs:
 *   <Faq {...faq} tone="plain" />   <CtaBanner {...cta} />
 */
import type { ComponentProps } from 'astro/types';
import type Faq from '../sections/faq/Faq.astro';
import type CtaBanner from '../sections/cta-banner/CtaBanner.astro';
import { site } from '../data/site';

export const faq = {
  title: 'Questions people often ask',
  text: 'Quick answers about our plans, setup, billing and the support we give.',
  items: [
    {
      question: `What makes ${site.name} different from other sales apps?`,
      answer:
        'Most teams juggle one app for leads, another for calendars and a third for invoices. Here all three share the same records, so nothing is copied by hand.',
    },
    {
      question: 'Does it connect with the tools we already use?',
      answer: 'Yes. Calendars, inboxes, team chat and payment tools connect in a few clicks, and new links arrive every month.',
    },
    {
      question: 'Do you offer a money-back promise on paid plans?',
      answer: 'Yearly plans get a full refund in the first 14 days, and monthly plans can be cancelled before the next renewal.',
    },
    {
      question: 'Which payment methods can our team use?',
      answer: 'All major cards are accepted, and yearly plans can also be paid by bank transfer against an invoice.',
    },
    {
      question: 'Can we get a refund if it is not a fit?',
      answer: 'Write to support inside the refund window and we return the full amount to the card that paid it.',
    },
    {
      question: 'How does your team help when we get stuck?',
      answer: 'Chat and email support are open every weekday, and each plan includes a guided setup call for new teams.',
    },
  ],
} satisfies ComponentProps<typeof Faq>;

export const cta = {
  title: `Start growing with ${site.name}`,
  text: 'Bring every lead, meeting and payment into one calm workspace, so your team spends less time chasing and far more time closing deals.',
  cta: { label: 'Get Started Now', href: '/pricing' },
} satisfies ComponentProps<typeof CtaBanner>;
