/**
 * Sample content and item types for the post list. Pass your own posts as props from the page;
 * these defaults only make the section render on its own (no photos: the cards show a neutral slot).
 */
import type { Props } from './PostList.astro';

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;
export type Post = Defaults['posts'][number];

export const defaultPosts: Defaults['posts'] = [
  { title: 'How to Build a Lead List That Turns Into Real Revenue', href: '#', date: 'Feb 9, 2026', datetime: '2026-02-09' },
  { title: 'Five Follow-Up Habits That Book More Sales Calls.', href: '#', date: 'Mar 27, 2026', datetime: '2026-03-27' },
  { title: 'Tips for Getting Paid Faster Without Chasing Invoices.', href: '#', date: 'Apr 19, 2026', datetime: '2026-04-19' },
];
