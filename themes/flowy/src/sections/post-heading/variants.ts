/**
 * Layout variants of the post heading, as complete literal class strings (Tailwind sees every class).
 * center: blog post (date eyebrow, centred 840px column). left: customer story (logo above a
 * left-aligned 756px column).
 */
export type Layout = 'center' | 'left';

export const layouts: Record<Layout, { inner: string; title: string; lead: string }> = {
  center: {
    inner: 'max-w-[900px] items-center px-[30px] text-center max-md:px-[50px]',
    title: 'max-w-[840px]',
    lead: 'max-w-[840px]',
  },
  left: {
    inner: 'max-w-[816px] items-start px-[30px] text-left',
    title: 'max-w-[756px]',
    lead: 'max-w-[756px]',
  },
};
