/**
 * Sample cards for the story grid. The companies and their logo marks are
 * fictional. Pass your own cards as props from the page.
 */
import type { Props } from './StoryGrid.astro';

type Defaults = Required<Props>;

export const defaultStories: Defaults['items'] = [
  { title: 'Doubled Qualified Pipeline in a Single Quarter', company: 'Rankora', href: '#', media: { kind: 'logo', tone: 'cream', mark: 'bars' } },
  { title: 'Tripled Booked Demos with Automated Lead Follow-up', company: 'Heatmark', href: '#', media: { kind: 'logo', tone: 'lavender', mark: 'sun', wordmark: 'Heatmark' } },
  { title: 'Cut Sales Cycle Length with Smarter Routing', company: 'Greenlane', href: '#', media: { kind: 'logo', tone: 'blue', mark: 'ring', wordmark: 'greenlane' } },
];
