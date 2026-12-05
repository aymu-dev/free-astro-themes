/**
 * Home page copy: one export per section instance, in page order.
 * Pages pass these as props: <FeatureCards {...featureCards} />.
 */
import type { ComponentProps } from 'astro/types';
import type FeatureCards from '../../sections/feature-cards/FeatureCards.astro';
import { site } from '../../data/site';

export const featureCards = {
  title: ['Strong tools to reach,', 'engage, and convert'],
  cards: [
    {
      icon: 'bolt',
      title: 'Smart Workflows',
      text: `Put routine steps on autopilot and let ${site.name} do the busywork, from lead follow-ups to campaign timing.`,
    },
    {
      icon: 'chart',
      title: 'Live Sales Insights',
      text: 'Cut repeat chores with rules that run on their own and keep your whole team focused on the work that counts.',
    },
    {
      icon: 'mail',
      title: 'Deeper Reporting',
      text: 'See plainly how sales, customers and trends are moving, then share reports built on real numbers.',
    },
  ],
} satisfies ComponentProps<typeof FeatureCards>;

// hero-home, stats-band, integration-grid, tool-cards (home-01, -07, -08, -10): builder B
import type HeroHome from '../../sections/hero-home/HeroHome.astro';
import type StatsBand from '../../sections/stats-band/StatsBand.astro';
import type IntegrationGrid from '../../sections/integration-grid/IntegrationGrid.astro';
import type ToolCards from '../../sections/tool-cards/ToolCards.astro';
import { url as photoB, alt as altB } from '../../data/photos';

export const hero = {
  headingLevel: 'h1',
  eyebrow: 'The sales workspace for growing teams',
  title: ['Lift organic sales', 'with one tidy plan', 'across your team.'],
  text: 'Work side by side with your team, open your projects from any device, and keep every task on track.',
  cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
  note: 'No card needed to start',
  portraits: [photoB('suit', 86, 113), photoB('navy', 93, 119)],
  portraitAlts: [altB('suit'), altB('navy')],
  avatars: [photoB('glasses', 22, 22), '', photoB('crewNeck', 22, 22), photoB('tee', 22, 22), photoB('plaid', 22, 22)],
} satisfies ComponentProps<typeof HeroHome>;

export const stats = {
  stats: [
    { value: '20%', label: 'Daily lift in online sales revenue' },
    { value: '$8.5k', label: 'Saved on reaching each new lead' },
    { value: '4X', label: 'Quicker path to ship your product' },
  ],
  panel: {
    title: 'Start Growing Faster',
    text: 'Running your daily work has never felt simpler than with these smart tools.',
    cta: { label: 'Book A Call', href: '/#contact' },
  },
} satisfies ComponentProps<typeof StatsBand>;

export const integrations = {
  id: 'integrations',
  title: ['Connect with', '100+ go-to work tools.'],
  text: 'Handling your daily tasks has never felt simpler than with these smart links built to keep work moving.',
  cta: { label: 'See All Integrations', href: '/feature' },
} satisfies ComponentProps<typeof IntegrationGrid>;

export const tools = {
  title: ['The toolkit you need for scaling quickly'],
  cards: [
    { title: 'Campaign Automation', text: 'Line up every campaign step ahead of time so your marketers can plan with ease.', mockup: 'people' },
    { title: 'Clear Live Reporting', text: 'See results the moment they land, so each decision rests on solid, current data.', mockup: 'lines' },
    { title: 'Results Breakdown', text: 'Write messages that land, helped by smart AI content ideas.', mockup: 'timeline' },
  ],
  avatars: [photoB('glasses', 42, 42), photoB('crewNeck', 42, 42), photoB('tee', 42, 42)],
} satisfies ComponentProps<typeof ToolCards>;

// feature-split instances (home-04, home-05, home-06): builder C
import type FeatureSplit from '../../sections/feature-split/FeatureSplit.astro';
import { url as photoUrl, alt as photoAlt } from '../../data/photos';

export const splitCustomers = {
  media: 'customers',
  mediaSide: 'right',
  tone: 'navy',
  padTop: 0,
  padBottom: 80,
  title: ['Know each customer well &', 'plan campaigns that fit.'],
  text: 'Clear customer insight is the base of a calm and productive marketing team, so each campaign reaches people who are ready to buy.',
  stats: [
    { title: 'Spend Monitoring', text: 'Steady lift in web sales each day' },
    { title: 'Smart Invoicing', text: 'Lower cost to win new prospects' },
  ],
  cta: { label: 'Try It Free', href: '/pricing' },
  avatars: [photoUrl('blueShirt', 46, 46), photoUrl('beardBlue', 46, 46), photoUrl('curlyGlasses', 46, 46), photoUrl('henley', 46, 46)],
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitTraffic = {
  media: 'traffic',
  mediaSide: 'left',
  tone: 'navy',
  padTop: 50,
  padBottom: 80,
  title: ['Shape your traffic to reach', 'the strongest conversion.'],
  text: 'Sound money management decides how far any company can grow. A solid finance module keeps every figure in view.',
  points: ['Invoices and Payments.', 'Spend Monitoring', 'Budgets and Forecasts', 'Cash Flow Control'],
  cta: { label: 'Try It Free', href: '/pricing' },
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitPhoto = {
  media: 'photo',
  mediaSide: 'right',
  panel: 'grey',
  tone: 'ink',
  padTop: 50,
  padBottom: 80,
  title: ['Grow your traffic and', 'lift every single', 'conversion.'],
  text: 'Strong finance habits decide how far any business can grow. A capable finance module keeps it all on track.',
  points: ['Core Tools', 'Marketing Basics', 'Key Advantages', 'Product Showcase'],
  pointColumns: 2,
  cta: { label: 'Try It Free', href: '/pricing' },
  photo: photoUrl('lounge', 376, 398),
  photoAlt: photoAlt('lounge'),
} satisfies ComponentProps<typeof FeatureSplit>;

// Contact section (id="contact"): phone and email come from src/data/site.ts. The form runs in
// demo mode (validation and a success message, nothing sent); set `action` to your form endpoint.
import type ContactSplit from '../../sections/contact-split/ContactSplit.astro';
import { contact as contactInfo } from '../../data/site';

export const contactSection = {
  id: 'contact',
  headingLevel: 'h2',
  title: 'Say hello',
  text: "Write to us about questions, help or partnership ideas. We're glad to help you out!",
  infoTitle: 'How to reach us:',
  details: [
    { label: 'Phone:', value: contactInfo.phoneDisplay, href: `tel:${contactInfo.phone}` },
    { label: 'Email:', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  ],
  form: {
    firstName: { label: 'First name', placeholder: 'First name', error: 'Please enter your first name.' },
    lastName: { label: 'Last name', placeholder: 'Last name', error: 'Please enter your last name.' },
    email: { label: 'Email', placeholder: 'Your email', error: 'Please enter your email.', invalid: 'Please enter a valid email address.' },
    subject: { label: 'Subject', placeholder: 'Add a subject line' },
    message: { label: 'Message', placeholder: 'Write your message here', error: 'Please write a short message.' },
    submit: 'Send Your Message Now',
    success: "Thanks, your message is on its way. We'll reply within one business day.",
  },
} satisfies ComponentProps<typeof ContactSplit>;
