/**
 * Types and sample copy for the blog grid. Pages pass the real posts (see
 * src/lib/content.ts getPostCards()); these defaults only make <BlogGrid />
 * render on its own, with neutral photo slots instead of photos.
 */

export interface PostCard {
  title: string;
  href: string;
  /** Date as shown, e.g. "Apr 22, 2025". */
  date: string;
  /** Machine-readable date (YYYY-MM-DD) for the <time> element. */
  datetime?: string;
  /** Cover photo URL (416×286 crop); omit for a neutral slot. */
  image?: string;
  imageAlt?: string;
}

export const defaultTitle = 'Fresh news and stories';
export const defaultText = 'Running your daily work has never felt simpler than with these';
export const defaultLoadMore = 'Load More';

export const defaultPosts: PostCard[] = [
  {
    title: 'Fitting business management SaaS into your IT infrastructure.',
    href: '#',
    date: 'Apr 22, 2025',
    datetime: '2025-04-22',
  },
  {
    title: 'Strengthening CRM with smart business management SaaS tools.',
    href: '#',
    date: 'Apr 12, 2025',
    datetime: '2025-04-12',
  },
  {
    title: 'Keeping data safe in business SaaS, the practices that matter.',
    href: '#',
    date: 'Apr 1, 2025',
    datetime: '2025-04-01',
  },
  {
    title: 'Core features every modern business management SaaS should offer.',
    href: '#',
    date: 'May 9, 2025',
    datetime: '2025-05-09',
  },
  {
    title: "8 reasons Cloudy is the go-to tool for lifting your team's productivity.",
    href: '#',
    date: 'Apr 25, 2025',
    datetime: '2025-04-25',
  },
  {
    title: "How to pick the right business management SaaS for your team's needs.",
    href: '#',
    date: 'Apr 26, 2025',
    datetime: '2025-04-26',
  },
  {
    title: 'Business management SaaS and IT, building one connected stack.',
    href: '#',
    date: 'Mar 18, 2025',
    datetime: '2025-03-18',
  },
];
