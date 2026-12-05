/**
 * Sample content for the post heading. Pass your own copy as props from the page; these defaults
 * only make the section render on its own.
 */
import type { Props } from './PostHeading.astro';

/** Every prop, required: the shape of the defaults below. */
type Defaults = Required<Props>;

export const defaultEyebrow: Defaults['eyebrow'] = 'Mar 27, 2026';
export const defaultTitle: Defaults['title'] = ['Five Follow-Up Habits That', 'Book More Sales Calls.'];
export const defaultLead: Defaults['lead'] =
  'Most deals are won in the second or third message, not the first. Here is a simple rhythm for following up that keeps your calendar full without ever sounding pushy.';
