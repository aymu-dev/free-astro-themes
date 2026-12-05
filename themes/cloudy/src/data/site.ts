/**
 * Site configuration: the ONE place for the brand, logo, navigation (the
 * "Explore" mega menu, plain links and the "Learn" dropdown), header button,
 * footer, contact details, in-page anchors, the call-to-action banner and the
 * client logo strip. The layout, the SEO head, the header, the footer and the
 * page content files (src/content/pages/) read from here, so a change in this
 * file shows up on every page.
 *
 * Sections never import this file (they must stay installable on their own);
 * pages pass these values to them as props (src/lib/nav.ts builds the header,
 * CTA and footer props).
 */

/** Your brand name, written once. Used in the header, footer, titles, SEO tags and page copy. */
const name = 'Cloudy';

export const site = {
  name,
  /** Short line used in the home page <title>; empty uses the name alone. */
  tagline: 'Sales and marketing software for growing teams',
  description: `${name} brings your sales, marketing, finance and team work into one simple workspace, so growing teams sell more with less busywork.`,
  /** BCP 47 language tag for <html lang> and og:locale. */
  locale: 'en',
  /** <meta name="theme-color">; keep it equal to --color-bg in src/styles/theme.css. */
  themeColor: '#ffffff',
  /** Default social image (1200×630) in public/, e.g. '/og-default.png'. null omits og:image. */
  ogImage: '/og-default.png' as string | null,
  /** Where the logo links to. */
  homeHref: '/',
  /**
   * Logo. `src: null` draws the built-in Cloudy mark (an orange sun of rounded
   * petals) next to the name. To use your own logo, put the file in public/ and
   * set e.g. src: '/logo.svg' (the name is then only read by screen readers).
   * Also replace public/favicon.svg.
   */
  logo: { src: null as string | null },
} as const;

export type Link = { label: string; href: string };

/** Contact details: the contact section on the home page and the footer. */
export const contact = {
  email: 'hello@example.com',
  /** As dialled; used in tel: links. */
  phone: '+15550104242',
  /** As shown on the page. */
  phoneDisplay: '(555) 010-4242',
};

/** The sample blog post, linked from the menus as an example. */
export const samplePost = '/blog/integrating-business-management-saas-with-it-infrastructure';

/**
 * The site has four pages (home, product, plans, journal + posts). Menu links
 * point at them or at sections of the home page (`/#contact`): give a section
 * an `id` on its page to link to it.
 */
export const anchors = {
  features: '/#features',
  integrations: '/#integrations',
  reviews: '/#reviews',
  contact: '/#contact',
  compare: '/pricing#compare',
  faq: '/pricing#faq',
  analytics: '/feature#analytics',
};

/**
 * A header menu entry: a plain link, a dropdown (`children`, links with an
 * optional icon and description) or a mega menu (`mega`: a promo card plus
 * link columns). Every dropdown and mega menu opens in one morphing panel on
 * desktop, and as an accordion in the mobile drawer.
 */
export interface NavEntry {
  label: string;
  href: string;
  description?: string;
  /** Icon of a dropdown link: one of the built-in glyphs of the header. */
  icon?: 'article' | 'story' | 'help';
  children?: NavEntry[];
  mega?: {
    promo?: { title: string; points: string[]; cta: Link };
    columns: { title: string; links: NavEntry[] }[];
  };
}

export const nav: NavEntry[] = [
  {
    label: 'Explore',
    href: '/',
    mega: {
      promo: {
        title: `Meet ${name}`,
        points: ['4 Polished Ready Pages', 'Every Section Sold Alone'],
        cta: { label: 'Start Free Trial', href: '/pricing' },
      },
      columns: [
        {
          title: '',
          links: [
            { label: 'Home', href: '/' },
            { label: 'Highlights', href: anchors.features },
            { label: 'Connections', href: anchors.integrations },
            { label: 'Reviews', href: anchors.reviews },
            { label: 'Product', href: '/feature' },
            { label: 'Analytics', href: anchors.analytics },
            { label: 'Journal', href: '/blog' },
            { label: 'Post Detail', href: samplePost },
          ],
        },
        {
          title: '',
          links: [
            { label: 'Plans', href: '/pricing' },
            { label: 'Compare Plans', href: anchors.compare },
            { label: 'Questions', href: anchors.faq },
            { label: 'Contact', href: anchors.contact },
            { label: 'Free Trial', href: '/pricing' },
          ],
        },
      ],
    },
  },
  { label: 'Plans', href: '/pricing' },
  { label: 'Product', href: '/feature' },
  {
    label: 'Learn',
    href: '/blog',
    children: [
      { label: 'Journal', href: '/blog', icon: 'article', description: 'Fresh Guides & Walkthroughs' },
      { label: 'Customer Wins', href: anchors.reviews, icon: 'story', description: 'How teams grow with us' },
      { label: 'Support Desk', href: anchors.contact, icon: 'help', description: 'Get help in minutes' },
    ],
  },
];

/** Header button. Set to null to hide it. */
export const headerCta: Link | null = { label: 'Start For Free', href: '/pricing' };

/** Footer: blurb under the logo, link columns, copyright line, bottom links. */
export const footer = {
  blurb: 'Simplify daily work, lift team output, and power real growth with one connected workspace.',
  columns: [
    {
      title: 'Platform',
      links: [
        { label: 'Plans & Prices', href: '/pricing' },
        { label: 'Connections', href: anchors.integrations },
        { label: 'Connected Apps', href: '/feature' },
        { label: 'Product Tour', href: '/feature' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Journal', href: '/blog' },
        { label: 'Post Detail', href: samplePost },
        { label: 'Questions', href: anchors.faq },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Highlights', href: anchors.features },
        { label: 'Compare Plans', href: anchors.compare },
        { label: 'Customer Wins', href: anchors.reviews },
        { label: 'Contact', href: anchors.contact },
      ],
    },
  ] as { title: string; links: Link[] }[],
  /** Copyright line: update the year and name. */
  copyright: `© Copyright 2025. All rights kept by ${name} Inc.`,
  /** Small links at the right of the bottom row (add your legal pages here). */
  legal: [
    { label: 'Plans & Pricing', href: '/pricing' },
    { label: 'Contact Us', href: anchors.contact },
  ] as Link[],
};

/** Call-to-action banner above the footer (every page). */
export const ctaBanner = {
  title: ['Start growing today and', 'see what your team can', 'really achieve.'],
  cta: { label: 'Start 14 Days Free Trial', href: '/pricing' },
};

/**
 * Client logo strip (home and pricing pages). Fictional sample brands:
 * replace them with your customers.
 */
export const clientLogos = {
  title: 'Chosen by 10,000+ founders & small team leads',
  rows: [
    ['Zapnest', 'glintly', 'Beatbox', 'swyft', 'TrendHive', 'Lumio'],
    ['Zenora', 'tidewave', 'Craftory', 'LIFTLANE', 'Zapnest', 'glintly'],
  ],
};
