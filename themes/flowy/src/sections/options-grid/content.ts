/**
 * Sample content, item types and tone classes for the options grid. Pass your own copy
 * as props from the page; these defaults only make the section render on its own.
 */

/** One card: a bold lead-in followed by plain text, after an indigo check. */
export type Option = { lead: string; text: string };

export type Tone = 'sunken' | 'white';

/**
 * Band and card backgrounds per tone. Cards are separated from the band by tone only
 * (white cards on the grey band, grey cards on a white band). Complete literal strings,
 * so Tailwind sees every class.
 */
export const tones: Record<Tone, { band: string; card: string }> = {
  sunken: { band: 'bg-(--color-sunken,#f7f7f8)', card: 'bg-(--color-surface,#ffffff)' },
  white: { band: 'bg-(--color-bg,#ffffff)', card: 'bg-(--color-sunken,#f7f7f8)' },
};

export const defaultTitle = ['Flexible plans that give', 'your team total freedom'];

export const defaultOptions: Option[] = [
  { lead: 'Endless Boards:', text: 'Flowy hands you the tools and templates you need to plan any project.' },
  { lead: 'Secure Storage:', text: 'Keep every file, contract and invoice safe in one shared workspace.' },
  { lead: 'Live Reporting:', text: 'Track bookings, revenue and workload as it happens on one screen.' },
  { lead: 'Quick Launch:', text: 'Publish forms and booking pages in minutes without writing code.' },
];
