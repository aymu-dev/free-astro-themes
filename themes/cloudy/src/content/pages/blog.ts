/**
 * Blog page copy. The posts themselves are Markdown files in src/content/blog/
 * (src/lib/content.ts turns them into the grid's cards); this file holds the
 * page's own copy.
 */
import type { ComponentProps } from 'astro/types';
import type BlogGrid from '../../sections/blog-grid/BlogGrid.astro';

export const blogGrid = {
  headingLevel: 'h1',
  title: 'Fresh news and stories',
  text: 'Running your daily work has never felt simpler than with these',
  initial: 6,
  step: 3,
  loadMore: 'Load More',
} satisfies Omit<ComponentProps<typeof BlogGrid>, 'posts'>;
