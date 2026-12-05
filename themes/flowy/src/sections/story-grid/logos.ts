/**
 * Logo tiles for the story cards: tile tones and original sample logo marks.
 * The sample brands are fictional. Every entry is a complete, literal class
 * string, so Tailwind sees every class.
 */
export type Tone = 'cream' | 'lavender' | 'blue' | 'blush' | 'ink';
export type Mark = 'bars' | 'sun' | 'ring' | 'bolt' | 'clover' | 'arch';

/** Tile background and wordmark colour per tone. */
export const tones: Record<Tone, { tile: string; word: string }> = {
  cream: { tile: 'bg-[#f6efe3]', word: 'text-(--color-ink,#1e1a1c)' },
  lavender: { tile: 'bg-[#e9e7fb]', word: 'text-[#2a2550]' },
  blue: { tile: 'bg-[#3a46f2]', word: 'text-white' },
  blush: { tile: 'bg-[#fbe7e4]', word: 'text-[#3b0f12]' },
  ink: { tile: 'bg-(--color-night,#1e1a1c)', word: 'text-white' },
};

/** The marks: SVG shapes on a 48 × 48 box (bars is 96 × 48). */
export const marks: Record<Mark, { box: string; size: string; shapes: { d: string; fill: string }[] }> = {
  bars: {
    box: '0 0 96 48',
    size: 'h-12 w-24',
    shapes: [
      { d: 'M18 6h16L18 42H2Z', fill: 'fill-[#ffc38a]' },
      { d: 'M44 6h16L44 42H28Z', fill: 'fill-[#ff9d45]' },
      { d: 'M70 6h24L78 42H54Z', fill: 'fill-[#ff7a0a]' },
    ],
  },
  sun: {
    box: '0 0 48 48',
    size: 'size-11',
    shapes: [
      {
        d: 'M22 2h4v9h-4Zm0 35h4v9h-4ZM2 22h9v4H2Zm35 0h9v4h-9ZM8.3 11.1l2.8-2.8 6.4 6.4-2.8 2.8Zm22.2 22.2 2.8-2.8 6.4 6.4-2.8 2.8ZM8.3 36.9l6.4-6.4 2.8 2.8-6.4 6.4Zm22.2-22.2 6.4-6.4 2.8 2.8-6.4 6.4ZM24 15a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z',
        fill: 'fill-[#f26a1b]',
      },
    ],
  },
  ring: {
    box: '0 0 48 48',
    size: 'size-10',
    shapes: [
      { d: 'M24 4a20 20 0 1 1 0 40 20 20 0 0 1 0-40Zm0 9a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z', fill: 'fill-white [fill-rule:evenodd]' },
      { d: 'M24 18a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z', fill: 'fill-white/70' },
    ],
  },
  bolt: {
    box: '0 0 48 48',
    size: 'size-11',
    shapes: [
      { d: 'M24 2a22 22 0 1 1 0 44 22 22 0 0 1 0-44Z', fill: 'fill-[#ef4444]' },
      { d: 'M27 9 14 27h9l-3 12 14-19h-9Z', fill: 'fill-white' },
    ],
  },
  clover: {
    box: '0 0 48 48',
    size: 'size-11',
    shapes: [
      { d: 'M24 2a22 22 0 1 1 0 44 22 22 0 0 1 0-44Z', fill: 'fill-[#20a386]' },
      {
        d: 'M24 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 18a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm-9-9a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm18 0a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
        fill: 'fill-white',
      },
    ],
  },
  arch: {
    box: '0 0 48 48',
    size: 'size-16',
    shapes: [
      { d: 'M4 38V26a20 20 0 0 1 40 0v12a6 6 0 0 1-12 0V27a8 8 0 0 0-16 0v11a6 6 0 0 1-12 0Z', fill: 'fill-[#ff6fa0]' },
      { d: 'M24 6a20 20 0 0 1 20 20v12a6 6 0 0 1-12 0V27a8 8 0 0 0-8-8Z', fill: 'fill-[#7c6cff]' },
    ],
  },
};
