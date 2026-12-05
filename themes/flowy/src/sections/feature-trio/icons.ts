/**
 * Feature icons in a 60×60 box: a soft colour shape offset behind a 3px dark outline.
 * `fill` paths take the accent colour named by `tone`; `line` paths are stroked in ink.
 */
export const icons = {
  /** Two linked rounded tiles. */
  link: {
    tone: 'indigo',
    fill: 'M20 9h17a8 8 0 0 1 8 8v9a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8v-9a8 8 0 0 1 8-8Z',
    line: 'M24 31h-6a9 9 0 0 1-9-9v0a9 9 0 0 1 9-9h15a9 9 0 0 1 9 9v1M36 29h6a9 9 0 0 1 9 9v0a9 9 0 0 1-9 9H27a9 9 0 0 1-9-9v-1',
  },
  /** A screen on a stand with a checklist. */
  launch: {
    tone: 'accent',
    fill: 'M24 8h14a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z',
    line: 'M17 12H12a4 4 0 0 0-4 4v20a4 4 0 0 0 4 4h36a4 4 0 0 0 4-4V16a4 4 0 0 0-4-4h-5M22 6h16v30H22zM27 14h6M27 21h6M27 28h6M24 51h12M30 40v11',
  },
  /** Three rounded bars on a base line. */
  chart: {
    tone: 'indigo',
    fill: 'M41 10a6 6 0 0 1 6 6v26H35V16a6 6 0 0 1 6-6Z',
    line: 'M10 52h40M13 44a4 4 0 0 1-4-4v-6a4 4 0 0 1 8 0v6a4 4 0 0 1-4 4ZM27 44a4 4 0 0 1-4-4V22a4 4 0 0 1 8 0v18a4 4 0 0 1-4 4ZM41 44a4 4 0 0 1-4-4V14a4 4 0 0 1 8 0v26a4 4 0 0 1-4 4Z',
  },
  /** A shield with a tick. */
  shield: {
    tone: 'accent',
    fill: 'M34 10l14 5v12c0 9-6 16-14 19V10Z',
    line: 'M30 7 12 13v14c0 12 8 21 18 25 10-4 18-13 18-25V13L30 7ZM22 29l6 6 11-12',
  },
  /** A calendar with a booked slot. */
  calendar: {
    tone: 'indigo',
    fill: 'M30 30h14v12H30z',
    line: 'M12 14h36a3 3 0 0 1 3 3v31a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V17a3 3 0 0 1 3-3ZM9 24h42M20 9v9M40 9v9',
  },
  /** Two speech bubbles. */
  chat: {
    tone: 'accent',
    fill: 'M30 24h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-4v6l-7-6h-9a4 4 0 0 1-4-4V28a4 4 0 0 1 4-4Z',
    line: 'M12 9h26a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H22l-9 7v-7h-1a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4ZM17 18h16M17 24h10',
  },
} as const;

export type IconName = keyof typeof icons;

/** Fill colour classes per tone, complete and literal. */
export const toneFill = {
  indigo: 'fill-(--color-indigo,#4040ff)',
  accent: 'fill-[color-mix(in_srgb,var(--color-accent,#ee5622)_55%,#ffffff)]',
} as const;
