/**
 * Original client logo marks for the testimonial slider, drawn on a 40×40 grid
 * (no real brands). Each entry is a list of SVG shapes; add a key for a new mark.
 */
export const marks = {
  /** Orange rays of rounded bars around an open centre. */
  rays: [
    { d: 'M20 3v9M20 28v9M3 20h9M28 20h9M8 8l6.4 6.4M25.6 25.6 32 32M32 8l-6.4 6.4M14.4 25.6 8 32', stroke: '#fb611f' },
  ],
  /** Violet loop knot of two rounded squares. */
  knot: [
    { d: 'M6 14a8 8 0 0 1 8-8h6v14h-6a8 8 0 0 1-8-8Z', fill: '#594ffe' },
    { d: 'M34 26a8 8 0 0 1-8 8h-6V20h6a8 8 0 0 1 8 8Z', fill: '#fb611f' },
  ],
} satisfies Record<string, { d: string; fill?: string; stroke?: string }[]>;

export type LogoMark = keyof typeof marks;
