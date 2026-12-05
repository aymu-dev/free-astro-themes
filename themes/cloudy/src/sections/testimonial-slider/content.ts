/**
 * Sample content for the testimonial slider. Pages pass their own props
 * (with photo URLs); these defaults only make <TestimonialSlider /> render a
 * complete section on its own. Names, companies and numbers are invented.
 */
import type { LogoMark } from './marks';

export interface TestimonialStat {
  value: string;
  label: string;
  text: string;
}

export interface Testimonial {
  name: string;
  role: string;
  /** Portrait URL (364×418 frame, cover); a neutral grey slot shows without one. */
  photo?: string;
  photoAlt?: string;
  /** Client logo: a drawn mark plus the company name as a wordmark. */
  logo: { name: string; mark: LogoMark };
  quote: string;
  /** Two figures under the quote. */
  stats: TestimonialStat[];
}

export const defaultTestimonials: Testimonial[] = [
  {
    name: 'Daniel Foster',
    role: 'Co-Founder at Zenora',
    logo: { name: 'Zenora', mark: 'rays' },
    quote:
      '“Sales data broken down by region now steers our biggest calls, from entering new markets to new product launches and the campaigns behind them.”',
    stats: [
      { value: '3.65x', label: 'Annual Revenue', text: 'A quicker route to growth' },
      { value: '98%', label: 'Visitor Conversions', text: 'Across our site' },
    ],
  },
  {
    name: 'Adrian Whitmore',
    role: 'Head of Growth at Lumio',
    logo: { name: 'Lumio', mark: 'knot' },
    quote:
      '“We plan every campaign weeks ahead now, and the reports show which channels pay off before we spend another dollar on them.”',
    stats: [
      { value: '2.00x', label: 'Pipeline Growth', text: 'Within two quarters' },
      { value: '90%', label: 'Customer Retention', text: 'Across all accounts' },
    ],
  },
];
