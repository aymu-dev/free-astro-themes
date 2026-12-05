/**
 * Types and sample copy for the dashboard hero. Pages pass their own props;
 * these defaults only make <DashboardHero /> render on its own (with neutral
 * avatar slots).
 */

export interface Cta {
  label: string;
  href: string;
}

/** Every label and sample number drawn in the dashboard mockup. */
export interface DashboardText {
  brand: string;
  nav: string[];
  /** Index of the active nav item. */
  active: number;
  greeting: string;
  subline: string;
  skills: { title: string; bars: { key: string; label: string; value: number }[] };
  connections: { title: string; range: string; stats: { label: string; value: string }[] };
  updates: { title: string; items: { text: string; date: string }[]; more: string };
  delivery: { title: string; legend: string[]; ticks: string[]; tip: string[] };
  top: { value: string; title: string; note: string };
  hires: { value: string; title: string; note: string };
}

/** Round photos in the mockup: the profile in the top bar, the ring's centre and the update rows. */
export interface DashboardPhotos {
  profile?: string;
  contact?: string;
  updates?: string[];
}

export const dashboardDefaults: DashboardText = {
  brand: 'Cloudy',
  nav: ['Dashboard', 'Teams', 'People', 'Projects', 'Meetings', 'Tasks', 'Settings'],
  active: 0,
  greeting: 'Good morning, Daniel!',
  subline: 'Hope your day goes well',
  skills: {
    title: 'Team Strength',
    bars: [
      { key: 'a', label: 'Outreach', value: 1 },
      { key: 'b', label: 'Writing', value: 5 },
      { key: 'c', label: 'Engineers', value: 3 },
      { key: 'd', label: 'Product', value: 10 },
    ],
  },
  connections: {
    title: 'Network',
    range: 'Sep 02-Oct 02',
    stats: [
      { label: 'Dormant', value: '312' },
      { label: 'Engaged', value: '2940' },
      { label: 'Overall', value: '3252' },
    ],
  },
  updates: {
    title: 'Latest Updates',
    items: [
      { text: 'Liam joined the dev team', date: '12 May, 2026 | 09:30 AM' },
      { text: 'Mason joined the HR team', date: '12 May, 2026 | 11:10 AM' },
      { text: 'Adam won employee of the month', date: '11 May, 2026 | 05:45 PM' },
      { text: 'Oscar joined the design team', date: '10 May, 2026 | 02:20 PM' },
    ],
    more: 'See All Updates',
  },
  delivery: {
    title: 'Project Delivery',
    legend: ['Done', 'Goal'],
    ticks: ['12', '10', '8', '6', '4'],
    tip: ['7 Projects', '5 Projects'],
  },
  top: { value: 'Top 5', title: 'Rank in Design Awards', note: '18% up from last week' },
  hires: { value: '32', title: 'New hires onboarded', note: '12% up from last month' },
};

export const defaults = {
  title: 'See past every limit',
  text: 'Work side by side with your team and open every project from any device',
  primary: { label: 'Start Your 14-Day Trial', href: '#' } as Cta,
  secondary: { label: 'Book A Live Demo', href: '#' } as Cta,
};
