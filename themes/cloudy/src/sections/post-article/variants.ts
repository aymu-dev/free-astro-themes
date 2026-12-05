/**
 * Literal Tailwind classes for the article body (never build class names
 * dynamically; Tailwind only finds whole strings). The slotted Markdown body
 * cannot carry classes, so its typography is written as `[&_…]:` variants on
 * the body column: numbered 32px subheadings (`ol > li > h2 + p`), inline
 * photos (`p > img`), and a closing heading after the last list.
 */
export const prose = [
  '[&_:where(p)]:m-0 [&_p+p]:mt-[27px]',
  '[&_:where(h2)]:m-0 [&_h2]:font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif) [&_h2]:text-[26px] [&_h2]:leading-[34px] [&_h2]:font-medium [&_h2]:tracking-[-1px] lg:[&_h2]:text-[32px] lg:[&_h2]:leading-[41.6px] lg:[&_h2]:tracking-[-1.5px]',
  '[&_h2+*]:mt-[27px] [&_ol+h2]:mt-20 lg:[&_ol+h2]:mt-[122px]',
  '[&_:where(ol)]:m-0 [&_ol]:list-none [&_ol]:pl-[34px] lg:[&_ol]:pl-[41px] [&_ol+ol]:mt-[27px] [&_ol]:[counter-reset:item]',
  '[&>ol>li]:relative [&>ol>li]:[counter-increment:item] [&>ol>li]:before:absolute [&>ol>li]:before:top-0 [&>ol>li]:before:-left-[34px] lg:[&>ol>li]:before:-left-[41px] [&>ol>li]:before:content-[counter(item)"."]',
  '[&>ol>li]:text-[26px] [&>ol>li]:leading-[34px] [&>ol>li]:font-medium [&>ol>li]:tracking-[-1px] lg:[&>ol>li]:text-[32px] lg:[&>ol>li]:leading-[41.6px] lg:[&>ol>li]:tracking-[-1.5px]',
  '[&>ol>li_p]:text-[16px] [&>ol>li_p]:leading-[27.2px] [&>ol>li_p]:font-normal [&>ol>li_p]:tracking-normal [&_li+li]:mt-[27px]',
  '[&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-5',
  '[&_img]:block [&_img]:h-auto [&_img]:w-full [&_img]:rounded-(--radius-card,16px) [&_p:has(>img)]:mt-12 lg:[&_p:has(>img)]:mt-[94px]',
  '[&_strong]:font-bold [&_a]:text-(--color-accent,#594ffe) [&_a]:underline [&_a]:underline-offset-2',
].join(' ');
