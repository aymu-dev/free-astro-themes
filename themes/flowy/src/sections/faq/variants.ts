/**
 * Band and box tones. "sunken": grey band with a white question box (pricing). "plain": white band
 * with a grey question box (trial, contact). Tone separates the box from the band; no borders.
 */
export const tones = {
  sunken: { band: 'bg-(--color-sunken,#f7f7f8) pb-[138px] max-[809px]:pb-20', box: 'bg-(--color-surface,#ffffff)' },
  plain: { band: 'bg-(--color-bg,#ffffff) pb-[116px] max-[809px]:pb-16', box: 'bg-(--color-sunken,#f7f7f8)' },
} as const;

export type Tone = keyof typeof tones;
