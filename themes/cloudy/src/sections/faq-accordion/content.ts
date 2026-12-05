/** Types and sample content for the FAQ accordion (pages pass their own). */

export interface FaqItem {
  question: string;
  answer: string;
}

export const defaultTitle = 'Frequently Asked Questions';

export const defaultItems: FaqItem[] = [
  {
    question: 'What is Cloudy and how will it help my business?',
    answer:
      'Cloudy puts sales, marketing, billing and team tasks in one simple workspace. Sign up, invite your team, connect the tools you already use and follow the short setup guide to get going.',
  },
  {
    question: 'What kind of help does the Cloudy team offer?',
    answer: 'Every plan includes chat and email support from real people, a searchable help center, and onboarding calls for teams that want a guided start.',
  },
  {
    question: 'Can Cloudy be shaped around the way we work?',
    answer: 'Yes. Custom fields, pipelines, views and automations let you match each workspace to your own process, and you can change them at any time.',
  },
  {
    question: 'Is there a free trial before we pick a paid plan?',
    answer: 'Every paid plan starts with a 14-day free trial with all features included. No card is needed to start, and you can cancel in a click.',
  },
  {
    question: 'How does Cloudy help teams make choices from data?',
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
    question: 'How does Cloudy keep our data private and secure?',
    answer: 'Data is encrypted in transit and at rest, access is set by role, and you can export or delete your workspace data whenever you choose.',
  },
];
