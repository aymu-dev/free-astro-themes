/**
 * Features page content (/features): one object per section, in page order.
 */
import type { ComponentProps } from 'astro/types';
import type PageHeading from '../sections/page-heading/PageHeading.astro';
import type FeatureTrio from '../sections/feature-trio/FeatureTrio.astro';
import type FeatureSplit from '../sections/feature-split/FeatureSplit.astro';
import type OptionsGrid from '../sections/options-grid/OptionsGrid.astro';
import { photoUrl, type PhotoKey } from '../data/photos';
import { site } from '../data/site';

const avatar = (key: PhotoKey, size: number) => photoUrl(key, size, size);

export const features = {
  seo: {
    title: 'Features',
    description: `Lead lists, meeting booking and payments in one place: see what ${site.name} does for your sales team.`,
  },
  heading: {
    eyebrow: 'Inside the Product',
    title: ['Smart Automation'],
    text: `${site.name} hands your team the lead lists, booking pages and payment links it needs to run a complete sales process from one screen.`,
    width: 'narrow',
    textSize: 'small',
  } satisfies ComponentProps<typeof PageHeading>,
  trio: {
    items: [
      { icon: 'link', title: 'Fresh Ideas Built In', text: 'Ready-made flows for outreach, booking and billing that you can switch on in minutes.' },
      { icon: 'launch', title: 'Quick to Go Live', text: 'Connect a calendar and an inbox, choose a booking page and start taking calls today.' },
      { icon: 'chart', title: 'Clear Analytics', text: 'Replies, booked calls and paid invoices on one shared board that your whole team can follow.' },
    ],
  } satisfies ComponentProps<typeof FeatureTrio>,
  splitBooking: {
    mockup: 'booking',
    layout: 'left-wide',
    eyebrow: 'Book Calls Quickly',
    eyebrowIcon: 'chat',
    title: ['Meet new leads with', 'no back and forth.'],
    text: `${site.name} shows your open times, locks in each slot the moment it is picked and adds the call to the right calendar.`,
    booking: {
      refLabel: 'Meeting ID',
      dateLabel: 'Slot',
      statusTitle: 'Booking Status',
      statusText: 'On time',
      person: { name: 'Adam Reyes', photo: avatar('eTrialAvatar', 49) },
    },
  } satisfies ComponentProps<typeof FeatureSplit>,
  splitPayment: {
    mockup: 'payment',
    layout: 'right',
    eyebrow: 'Simple Payments',
    eyebrowIcon: 'card',
    title: ['Get paid in full', 'straight after calls.'],
    text: 'Share a secure payment link while you are still on the call and see the money arrive in your account the same day.',
    payment: {
      title: 'Receipt',
      date: 'Today',
      person: { name: 'Leo Grant', photo: avatar('ePostTablet', 50) },
      amountLabel: 'Amount',
      amount: '$450 USD',
      verifiedLabel: 'Confirmed',
      idLabel: 'Receipt ID',
      noteLabel: 'Note:',
      note: 'A short message the client left when paying the invoice.',
    },
  } satisfies ComponentProps<typeof FeatureSplit>,
  splitLeads: {
    mockup: 'leads',
    layout: 'left',
    eyebrow: '',
    title: ['Reach the leads that', 'become buyers sooner.'],
    text: `${site.name} ranks every new contact and puts the likeliest buyers first, so the team knows who to call.`,
    cta: { label: 'Get Started Now', href: '/pricing' },
    leads: {
      title: 'Top Leads',
      total: '29,517 total',
      people: [
        { name: 'Adam Reyes', photo: avatar('eTrialAvatar', 47), done: true },
        { name: 'Leo Grant', photo: avatar('ePostTablet', 47), done: true },
        { name: 'Caleb Stone', photo: avatar('eCareerLaptop', 47), done: true },
        { name: 'Isaac Moore', photo: avatar('eCareerSofa', 47), done: false },
        { name: 'Felix Ward', photo: avatar('ePostLaptopPair', 47), done: false },
      ],
    },
  } satisfies ComponentProps<typeof FeatureSplit>,
  options: {
    eyebrow: 'Fresh in this release',
    title: ['More room to grow with', 'every plan you choose'],
    items: [
      { lead: 'Open Projects:', text: `${site.name} gives you the boards, lists and templates you need to run any kind of deal.` },
      { lead: 'Roomy Storage:', text: 'Keep every contract, note and invoice together in one safe place your team can reach.' },
      { lead: 'Live Analytics:', text: 'Watch bookings, revenue and replies update live on a single page you can share.' },
      { lead: 'Fast Releases:', text: 'Launch new booking pages and forms in a few minutes, with no code needed at all.' },
    ],
    tone: 'sunken',
  } satisfies ComponentProps<typeof OptionsGrid>,
};
