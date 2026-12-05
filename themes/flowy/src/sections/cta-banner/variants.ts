/**
 * Where the three doodles sit on the panel. "default" (most pages): the lime loop hangs from the
 * top edge right of centre, the grey asterisk overlaps the left edge and the orange pointer sits
 * low, right of centre. "alt" (blog article): lime loop top left, asterisk top centre, pointer low
 * at the right. Each string is complete and literal so Tailwind sees every class.
 */
export const doodleLayouts = {
  default: {
    loop: 'left-[43.9%] top-[-65px] max-[809px]:left-[30%] max-[809px]:top-[-62px] max-[809px]:w-[150px]',
    star: 'left-[-13px] top-[51px] max-[809px]:left-auto max-[809px]:right-[14%] max-[809px]:top-[40px] max-[809px]:w-[26px]',
    pointer: 'left-[65.9%] top-[199px] max-[809px]:left-[8%] max-[809px]:top-auto max-[809px]:bottom-[52px]',
  },
  alt: {
    loop: 'left-[29.6%] top-[-80px] max-[809px]:left-[30%] max-[809px]:top-[-62px] max-[809px]:w-[150px]',
    star: 'left-[48.2%] top-[20px] max-[809px]:left-auto max-[809px]:right-[14%] max-[809px]:top-[40px] max-[809px]:w-[26px]',
    pointer: 'left-[88.4%] top-[196px] max-[809px]:left-[8%] max-[809px]:top-auto max-[809px]:bottom-[52px]',
  },
} as const;

export type DoodleLayout = keyof typeof doodleLayouts;
