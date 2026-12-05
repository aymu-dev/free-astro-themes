/**
 * Blog page content (/blog) and the parts of each post page that are not the post itself.
 * The posts live in posts.ts.
 */
import type { ComponentProps } from 'astro/types';
import type PostList from '../sections/post-list/PostList.astro';
import type PageHeading from '../sections/page-heading/PageHeading.astro';
import type StoryGrid from '../sections/story-grid/StoryGrid.astro';
import type CtaBanner from '../sections/cta-banner/CtaBanner.astro';
import { posts } from './posts';
import { photo } from '../data/photos';

export const blog = {
  seo: {
    title: 'Blog',
    description: 'Practical notes on finding leads, booking meetings and getting paid, from the team behind Flowy.',
  },
  heading: {
    title: ['The Flowy Blog'],
    text: 'Practical ideas on finding better leads, booking more meetings and getting paid on time, written by the people who build Flowy, so you can use them the same afternoon.',
    width: 'narrow',
  } satisfies ComponentProps<typeof PageHeading>,
  list: {
    posts: posts.map((p) => {
      const cover = photo(p.cover, 410, 225, 'center');
      return { title: p.title, href: `/blog/${p.slug}`, date: p.date, datetime: p.datetime, photo: cover.src, photoAlt: cover.alt };
    }),
  } satisfies ComponentProps<typeof PostList>,
};

/** The "More Like This" band and the closing banner on each post page. */
export const blogPost = {
  more: {
    title: 'More Like This',
    intro: 'A few more short reads from our team on building a calmer, steadier sales process.',
    band: 'sunken',
  } satisfies ComponentProps<typeof StoryGrid>,
  cta: {
    title: 'Grow your pipeline',
    text: 'Turn what you just read into booked meetings. Try Flowy free and see your first calls land this week.',
    cta: { label: 'Get Started Now', href: '/pricing' },
    doodles: 'alt',
  } satisfies ComponentProps<typeof CtaBanner>,
};
