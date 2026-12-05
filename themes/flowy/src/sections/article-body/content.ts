/**
 * Block types and sample content for the article body. Pass your own blocks as props from the page;
 * these defaults only make the section render on its own (the image block has no photo, so it shows
 * a neutral slot).
 */
import type { Props } from './ArticleBody.astro';

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;
export type Block = Defaults['blocks'][number];

export const defaultBlocks: Defaults['blocks'] = [
  {
    type: 'paragraph',
    text: 'A good follow-up is short, useful and well timed. It reminds the buyer why they replied in the first place and gives them one easy next step.',
  },
  { type: 'image', alt: 'Photo placeholder' },
  { type: 'heading', text: 'Why it matters' },
  {
    type: 'paragraph',
    text: 'Most replies arrive after the second or third message. A steady rhythm turns quiet leads into booked calls without extra effort.',
  },
];
