# Cloudy: Astro template

**[Live demo](https://cloudy.aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=cloudy)** · [Template page](https://aymu.dev/templates/cloudy?utm_source=github&utm_medium=readme&utm_campaign=cloudy) · [More Astro templates on Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=cloudy)

Cloudy is an original website template for SaaS and startup products (sales, marketing and team
tools). It is built with Astro 7, Tailwind CSS v4 and small React islands, and composed of 19
sections that can each be installed on their own.

- Astro 7.4.13 with static output and TypeScript strict
- Tailwind CSS v4 through `@tailwindcss/vite`, with the design tokens in `src/styles/theme.css`
- React islands (`@astrojs/react`) only for interactive parts and motion; content stays server-rendered
- Inter variable font, bundled from npm
- Dashboards, charts and app tiles coded in HTML, CSS and SVG: no screenshots to keep up to date
- Stripe-style morphing dropdown panel on desktop, right-hand drawer on mobile
- No external scripts, fonts or CDNs at runtime (hotlinked Unsplash photos are the only remote files)

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: floating dashboard-card hero, client logos, feature cards, three feature splits, stats band, integrations, customer reviews, tool cards and a contact section (`/#contact`) |
| `/feature` | Product: dashboard hero, tool cards, three feature splits, analytics cards, reviews |
| `/pricing` | Plans with a monthly/yearly switch, client logos, plan comparison table, reviews, FAQ |
| `/blog` and `/blog/<slug>` | Journal grid with "Load more" and article pages (Markdown) |

## Requirements

- Node.js >=22.23.4
- pnpm 11 (`packageManager` is pinned to `pnpm@11.22.0`; run `corepack enable` once)

This folder is its own pnpm root (it has its own `pnpm-workspace.yaml`), so it installs and builds on
its own, also inside another repository.

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server at http://localhost:4321 |
| `pnpm check` | Type-check `.astro`, `.ts` and `.tsx` files (`astro check`) |
| `pnpm build` | `astro check`, then build the static site into `dist/` |
| `pnpm build:only` | Build without the type check |
| `pnpm preview` | Serve the built `dist/` locally |

## Structure

```
astro.config.mjs        site URL, static output, Tailwind plugin, React integration
public/                 favicon.svg, og-default.png, robots.txt
src/data/site.ts        site config: brand, logo, menus, header button, footer, contact, in-page anchors, CTA banner, client logos
src/data/photos.ts      Unsplash photo ids and alt text
src/content/pages/      page content, one typed file per page (+ shared.ts for the reviews and FAQ)
src/content/blog/       journal posts (Markdown, content collection)
src/content.config.ts   collection schema
src/lib/content.ts      turns journal entries into the props sections take
src/lib/nav.ts          builds the header, CTA banner, logo strip and footer props from src/data/site.ts
src/styles/theme.css    design tokens (colours, fonts, radii, content width)
src/styles/global.css   Tailwind, the font, the tokens and a small base layer
src/layouts/            BaseLayout.astro (document shell) and SiteLayout.astro (header, CTA banner, footer)
src/components/         SeoHead.astro (title, description, canonical, Open Graph, JSON-LD)
src/sections/<name>/    reusable page sections, one folder each
src/pages/              one file per route; pages import sections and spread the content
```

## Customize your site

| To change | Edit |
| --- | --- |
| Brand name, logo, tagline, SEO description | `src/data/site.ts` → `name` (written once) and `site` (`logo.src`, `tagline`, `description`); also `public/favicon.svg` and `public/og-default.png` |
| Header menus (mega menu with promo card, dropdown with icons) | `src/data/site.ts` → `nav`: a plain link, `children` for a dropdown or `mega` (`promo` + `columns`) for the mega menu |
| Header button | `src/data/site.ts` → `headerCta` |
| Footer columns, blurb, copyright, bottom links | `src/data/site.ts` → `footer` |
| Links to sections of a page (`/#contact`, `/pricing#faq`) | `src/data/site.ts` → `anchors`; give the section the matching `id` in `src/pages/<page>.astro` |
| Email and phone | `src/data/site.ts` → `contact` (contact section) |
| Call-to-action banner above the footer | `src/data/site.ts` → `ctaBanner` (one string per headline line) |
| Client logo strip | `src/data/site.ts` → `clientLogos` (fictional sample brands) |
| Colours, radii, content width | `src/styles/theme.css` (the Tailwind `@theme static` tokens; in your own markup use the theme utilities such as `bg-accent text-ink rounded-card`). `--color-accent` (violet) and `--color-orange` recolour the badges, charts, checks and dates; `--color-peach` and `--color-accent` make the brand gradient; `--color-dark` the dark buttons |
| Fonts | `src/styles/theme.css` (`--font-sans`, `--font-display`) and the `@fontsource-variable` import in `src/styles/global.css` |
| Page text, images, prices, reviews, FAQ | `src/content/pages/<page>.ts`; blocks used on several pages are in `src/content/pages/shared.ts` |
| Journal posts | Markdown files in `src/content/blog/` (fields: `src/content.config.ts`) |
| People photos | `src/data/photos.ts` (Unsplash ids) and the photo fields in `src/content/pages/` |
| Contact form | `action` in `contactSection` in `src/content/pages/home.ts` (see Configure) |
| Labels and numbers inside the product mockups | the mockup label props in `src/content/pages/<page>.ts`; each section's defaults are in its `content.ts` |
| Order of the sections on a page | `src/pages/<page>.astro` (pages only import sections and spread the content) |
| A section's own sample copy (used when a prop is left out) | `content.ts` in the section folder |
| A section's look | the Tailwind utility classes in its `.astro` files; variants (layouts, tones) are literal class maps in a `.ts` file next to it |
| Scroll animations | `SectionMotion.tsx` (+ `use-section-motion.ts`, `reveal.ts`) in each section folder: blocks marked `data-enter` fade in rising 50px, layers marked `data-parallax` drift with the scroll |
| Menu, slider, accordion, billing switch, form, count-ups, load more | the React islands in the section folder: `HeaderMenu.tsx`, `Slider.tsx`, `Accordion.tsx`, `BillingToggle.tsx`, `ContactForm.tsx`, `CountUp.tsx`, `LoadMore.tsx`, each with its logic in a `use-*.ts` hook |

The brand name is written once. Page copy, page titles and the footer build their text from
`site.name`, so renaming it in `src/data/site.ts` renames it everywhere.

Every object in `src/content/pages/*.ts` is checked against its section's props
(`satisfies ComponentProps<typeof Section>`), so `pnpm check` tells you when a field is misspelled
or has the wrong shape.

### Add a page

1. Create `src/content/pages/<page>.ts` with one object per section, typed with the section's props:

   ```ts
   import type { ComponentProps } from 'astro/types';
   import type FaqAccordion from '../../sections/faq-accordion/FaqAccordion.astro';
   export const faq = { title: 'Security questions', items: [] } satisfies ComponentProps<typeof FaqAccordion>;
   ```

2. Create `src/pages/<page>.astro`, wrap it in `SiteLayout` and compose sections from
   `src/sections/`, spreading the objects from step 1 (`<FaqAccordion {...page.faq} />`, see
   `src/pages/pricing.astro`).
3. Link it from `nav` or `footer` in `src/data/site.ts`.

Each section's props are documented at the top of its `.astro` file (`interface Props`).

## Configure

1. **Site URL.** Set `site` in `astro.config.mjs` to your production URL. It is used for canonical
   links and absolute Open Graph URLs.
2. **Contact form.** The form on the home page runs in demo mode: it validates, shows inline errors
   and a thank-you message, but sends nothing. Set `action` (Formspree, Basin or your own endpoint)
   in `contactSection` in `src/content/pages/home.ts` to post it. No environment variables are needed.
3. **Fonts.** Inter comes from `@fontsource-variable/inter` and is imported in
   `src/styles/global.css`. To change it, install another `@fontsource-variable/*` package, import it
   there instead, put the family first in `--font-sans` and `--font-display`, and list it in
   `LICENSES.md`.

## Replace the sample content

Everything below is fictional placeholder content. Replace it before you publish:

- product copy on every page and the mockup labels and figures (`src/content/pages/`);
- the people in the reviews and mockups, and every person photo (see "People photos");
- reviews, client logos (Zapnest, glintly, Beatbox and the others are invented) and integration tiles;
- the sample figures in the stats band, reviews and headings ("10,000+ founders", "20%", "$8.5k",
  "4X", "3.65x", "98%"): they are placeholders, not claims about this template or any product;
- prices, plan features and the comparison table;
- journal posts;
- contact details and the static copyright line (`src/data/site.ts`).

## People photos

The pages show free photos from [Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license). They are hotlinked from `images.unsplash.com`, so
no photo file ships in this project. Credits are in `PHOTO-CREDITS.md`.

- `src/data/photos.ts` holds each photo's Unsplash id and alt text, plus `url(key, width, height)`,
  which returns a crop at twice the size for sharp screens.
- The page content files in `src/content/pages/` and the journal posts' `cover` field pick photos by
  key; the pages pass them to the sections.
- Sections never import these files. Every photo prop is optional: leave it out and the section
  shows a neutral photo slot in the same size and shape.

The names next to the photos are sample content and the people shown do not endorse this product.
Replace the photos with your own (or with people who agreed to appear) before you publish, and keep
the credits for any Unsplash photo you keep.

## Motion

The home and product heroes play an entrance on load: the copy rises in and the floating cards or the
dashboard follow, then drift at different speeds as you scroll. Below them, each section's heading
and blocks fade in rising 50px as they scroll into view, one after another. The logo rows and the
integration columns scroll endlessly, the stats count up, the reviews slide, the FAQ opens with a
height animation, plan prices cross-fade on the billing switch, and the menus morph from one trigger
to the next. Start states only exist once an island has hydrated: without JavaScript, and with
`prefers-reduced-motion: reduce`, everything shows in its final place and nothing moves.

## Sections

Each folder in `src/sections/` is one section: an `.astro` component plus the helper components,
islands and modules it uses. Sections:

- take all copy, links and images as props, each with a sample default, so `<FeatureCards />` renders
  a complete section;
- import only files from their own folder, so a section folder can be copied into another
  Astro + Tailwind CSS v4 project and used on its own;
- are styled with Tailwind utility classes that read the theme tokens with built-in fallbacks
  (`bg-(--color-accent,#594ffe)`), so they look right without this template's tokens and adopt yours
  if you define the same names;
- never restyle the rest of the page;
- work without JavaScript, are keyboard operable and respect `prefers-reduced-motion`.

Interactive parts and motion are small React islands (`.tsx`) next to the component, with their logic
in `use-*.ts` hooks. Sections with an island list `@astrojs/react`, `react` and `react-dom` in
`section.json` `dependencies`.

To reuse a section elsewhere, copy its folder (for example to `src/components/<name>/`), import the
component and pass your own props.

## Add one section to another project

Every section in Cloudy is also its own product on Aymu. If you only want the pricing table or the hero in a
site you already have, your AI coding tool can add it for you. Connect the [Aymu MCP server](https://aymu.dev/mcp?utm_source=github&utm_medium=readme&utm_campaign=cloudy&utm_content=mcp)
(it signs you in through your browser, no API key) or run:

```bash
npx aymu add section <section id>
```

Browse [Cloudy's sections on aymu.dev](https://aymu.dev/library/sections?template=cloudy&utm_source=github&utm_medium=readme&utm_campaign=cloudy&utm_content=sections). Sign in with a free
account and each section's page gives you its install command and a ready prompt. You see the planned file
changes before anything is written.

## Deploy

`pnpm build` writes a static site to `dist/`. Upload that folder to any static host. Set `site` in
`astro.config.mjs` first.

## More templates in this style

Cloudy is free. These paid templates on Aymu have a similar look, and come with the same section by section
install.

<table><tr>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/tasky?utm_source=github&utm_medium=readme&utm_campaign=cloudy&utm_content=more-tasky"><img src="https://media.aymu.dev/media/ast_01m8e40z7f3f2xnyz1dfzd9xj0/1280.png" alt="Tasky Astro template"></a><br><b>Tasky</b><br>Bright task app SaaS with dashboard mockups</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/glassy?utm_source=github&utm_medium=readme&utm_campaign=cloudy&utm_content=more-glassy"><img src="https://media.aymu.dev/media/ast_01m8e2anp3fnh17kch238zm71s/1280.png" alt="Glassy Astro template"></a><br><b>Glassy</b><br>SaaS landing page with pastel bento cards</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/forta?utm_source=github&utm_medium=readme&utm_campaign=cloudy&utm_content=more-forta"><img src="https://media.aymu.dev/media/ast_01m8em6nnecv6qpjbh62nf7r7n/1280.png" alt="Forta Astro template"></a><br><b>Forta</b><br>Light site for security software, full of charts</td>
</tr></table>

See all of them at [aymu.dev](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=cloudy&utm_content=more-all).

## Licence

The template code is free under the [MIT License](LICENSE), for personal and commercial projects.
Photos come from Unsplash (see [PHOTO-CREDITS.md](PHOTO-CREDITS.md)) and fonts keep their own
licences (see [LICENSES.md](LICENSES.md)).

Cloudy is one of the free templates from [Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=cloudy),
a library of Astro templates and sections you can also install with your AI coding tool.

## Support

Questions or bug reports: open an issue in this repository or email support@aymu.dev.
