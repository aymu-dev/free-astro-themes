/**
 * Sample content for the integration grid. Pages pass their own props; these
 * defaults only make <IntegrationGrid /> render a complete section on its own.
 * App names are invented; screen readers read them, the tiles show the glyph.
 */
import type { GlyphKey } from './glyphs';

export interface IntegrationApp {
  /** App name, read by screen readers. */
  name: string;
  /** Glyph drawn on the tile (see glyphs.ts). */
  glyph: GlyphKey;
}

/** Title lines, one string per line. */
export const defaultTitle: string[] = ['Connect with', '100+ go-to work tools.'];

export const defaultText =
  'Handling your daily tasks has never felt simpler than with these smart links built to keep work moving.';

export const defaultCta = { label: 'See All Integrations', href: '/feature' };

/** Four ticker columns, top to bottom; the fourth is hidden below 810px. */
export const defaultColumns: IntegrationApp[][] = [
  [
    { name: 'Craftory', glyph: 'tri' },
    { name: 'Zenora', glyph: 'ring' },
    { name: 'swyft', glyph: 'chevron' },
    { name: 'tidewave', glyph: 'pinwheel' },
    { name: 'Beatbox', glyph: 'wave' },
    { name: 'LIFTLANE', glyph: 'stripes' },
  ],
  [
    { name: 'glintly', glyph: 'spark' },
    { name: 'Lumio', glyph: 'star4' },
    { name: 'Beatbox', glyph: 'wave' },
    { name: 'Sproutly', glyph: 'leaf' },
    { name: 'Dualis', glyph: 'dee' },
  ],
  [
    { name: 'Zapnest', glyph: 'burst' },
    { name: 'Cornerly', glyph: 'block' },
    { name: 'LIFTLANE', glyph: 'stripes' },
    { name: 'Craftory', glyph: 'tri' },
    { name: 'glintly', glyph: 'spark' },
  ],
  [
    { name: 'swyft', glyph: 'chevron' },
    { name: 'tidewave', glyph: 'pinwheel' },
    { name: 'Dualis', glyph: 'dee' },
    { name: 'TrendHive', glyph: 'spark' },
    { name: 'Zenora', glyph: 'ring' },
    { name: 'Sproutly', glyph: 'leaf' },
  ],
];
