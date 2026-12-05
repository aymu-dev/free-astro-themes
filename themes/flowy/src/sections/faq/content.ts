/**
 * Sample content and item types for the FAQ. Pass your own questions as props from the page;
 * these defaults only make the section render on its own.
 */
import type { Props } from './Faq.astro';

type Defaults = Required<Props>;

export type FaqItem = { question: string; answer: string };

export const defaultTitle: Defaults['title'] = 'Questions people often ask';
export const defaultText: Defaults['text'] = 'Quick answers about plans, setup, billing and the help our team gives.';
export const defaultItems: Defaults['items'] = [
  {
    question: 'How is this tool different from other sales apps?',
    answer:
      'Most teams juggle one app for leads, one for calendars and one for invoices. Here all three share the same records, so nothing gets copied by hand.',
  },
  { question: 'Does it connect with the apps we already use?', answer: 'Yes. Calendars, inboxes, chat and payment tools connect in a few clicks, and new links are added every month.' },
  { question: 'Is there a money-back promise on paid plans?', answer: 'Yearly plans get a full refund in the first 14 days, and monthly plans can be cancelled before the next renewal.' },
  { question: 'Which payment methods can we use?', answer: 'All major cards are accepted, and yearly plans can also be paid by bank transfer against an invoice.' },
  { question: 'Can we get our money back if it does not fit?', answer: 'Write to support within the refund window and we return the full amount to the card that paid it.' },
  { question: 'How do you help when we get stuck?', answer: 'Chat and email support are open on weekdays, and every plan includes a guided setup call for new teams.' },
];
