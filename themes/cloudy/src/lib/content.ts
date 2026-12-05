// Turns blog collection entries into the plain props the blog sections take.
// Sections never import this file (they must stay standalone); pages do:
//   const posts = await getPostCards();  ->  <BlogGrid posts={posts} />
import { getCollection, type CollectionEntry } from 'astro:content';
import { alt, url } from '../data/photos';

const dateFmt = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const shortDateFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
/** "April 22, 2025" (post page). */
export const formatDate = (d: Date) => dateFmt.format(d);
/** "Apr 22, 2025" (blog grid). */
export const formatShortDate = (d: Date) => shortDateFmt.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const postHref = (entry: CollectionEntry<'blog'>) => `/blog/${entry.id}`;

/** Published posts in grid order. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => a.data.order - b.data.order);
}

/** Cards for the blog grid (416×286 covers, short date). */
export async function getPostCards() {
  return (await getPosts()).map((p) => ({
    title: p.data.title,
    href: postHref(p),
    date: formatShortDate(p.data.date),
    datetime: isoDate(p.data.date),
    image: url(p.data.cover, 416, 286),
    imageAlt: alt(p.data.cover),
  }));
}

export { alt, url };
