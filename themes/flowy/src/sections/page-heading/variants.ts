/**
 * Page heading options. Each string is complete and literal so Tailwind sees every class.
 * width: the text column (narrow 650px, base 684px, wide 780px, legal 744px).
 * textSize: the paragraph under the heading (base 18px, lead 20px, small 16px).
 * space: the gap above the heading, below the site header (tight 70px, base 90px, loose 104px).
 */
export const widths = {
  narrow: 'max-w-[650px]',
  base: 'max-w-[684px]',
  wide: 'max-w-[780px]',
  legal: 'max-w-[744px]',
} as const;

export const textSizes = {
  base: 'text-[18px] leading-[1.8]',
  lead: 'text-[20px] leading-[1.8]',
  small: 'text-[16px] leading-[1.7]',
} as const;

export const spaces = {
  tight: 'pt-[70px] max-[809px]:pt-[18px]',
  base: 'pt-[90px] max-[809px]:pt-[18px]',
  loose: 'pt-[104px] max-[809px]:pt-[24px]',
} as const;

export type Width = keyof typeof widths;
export type TextSize = keyof typeof textSizes;
export type Space = keyof typeof spaces;
