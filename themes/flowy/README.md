# Flowy: Astro template

**[Live demo](https://flowy.aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=flowy)** · [Template page](https://aymu.dev/templates/flowy?utm_source=github&utm_medium=readme&utm_campaign=flowy) · [More Astro templates on Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=flowy)

Flowy is a multi-page website template for SaaS products, built with Astro 7 and Tailwind CSS v4. It suits
lead-generation, booking and payment software: product mockups on soft gradient cards, logo and testimonial rows,
integrations and a morphing mega menu.

Pages:

- `/` landing page: hero with an email form, logo marquee, three feature splits, testimonials, a dark split,
  remote work split, integrations grid, try-it CTA, a contact section (`/#contact`) and a dark footer
- `/features`, `/pricing` (monthly/yearly switch, comparison table, FAQ)
- `/blog` and one page per post (`/blog/<slug>`)
- a 404 page

Built with:

- Astro 7.4.13 with static output and strict TypeScript
- Tailwind CSS v4 through `@tailwindcss/vite`, with design tokens in `src/styles/theme.css`
- React 19 through `@astrojs/react` for the interactive islands; Lenis for optional smooth scrolling
- 23 sections in `src/sections/`, each installable on its own
- No external scripts, fonts or CDNs at runtime. The only remote files are the photos hotlinked from
  `images.unsplash.com`.

## Requirements

- Node.js >=22.23.4
- pnpm 11 (`packageManager` is pinned to `pnpm@11.22.0`; run `corepack enable` once)

This folder is its own pnpm root (it has its own `pnpm-workspace.yaml`), so it installs and builds on its own, even
inside another repository.

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type-check, then build the static site into dist/
```

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server at http://localhost:4321 |
| `pnpm check` | Type-check `.astro` and `.ts` files (`astro check`) |
| `pnpm build` | `astro check`, then build the static site into `dist/` |
| `pnpm build:only` | Build without the type check |
| `pnpm preview` | Serve the built `dist/` locally |

## Structure

```
astro.config.mjs        site URL, static output, React and Tailwind plugins
public/                 favicon.svg, robots.txt and other files served as-is
src/data/site.ts        the single config: brand, navigation, mega menu, header button, footer, contact, smooth scroll
src/data/photos.ts      every photo (Unsplash id, alt text, credit) and the URL helpers
src/content/*.ts        page copy, one file per page (home, features, pricing, blog, posts, not-found, shared)
src/styles/theme.css    design tokens (colours, fonts, radii) in a Tailwind v4 @theme static block
src/styles/global.css   font import, Tailwind, the tokens and a small base layer
src/layouts/            BaseLayout.astro (document, skip link, landmarks) and SiteLayout.astro (header + footer)
src/components/         SeoHead.astro (title, description, canonical, Open Graph, JSON-LD)
src/scripts/            smooth-scroll.ts (Lenis)
src/sections/<name>/    standalone page sections, one folder each
src/pages/              one file per route; pages place sections and pass them content
```

How the parts fit:

- **One config file.** `src/data/site.ts` holds the brand name, menus, footer and contact details. The layout
  passes them to the header and footer, so a change there shows up on every page.
- **Typed page copy.** Each file in `src/content/` exports objects typed against the props of the section they feed
  (`satisfies ComponentProps<typeof Section>`), so a missing or misspelled field fails `pnpm check`.
- **Standalone sections.** A section takes all copy, links and photos as props (each with a sample default), imports
  only files from its own folder and reads tokens with fallbacks, e.g. `bg-(--color-accent,#ee5622)`. Copy a
  folder into another Astro + Tailwind v4 + React project and it renders the same; define the same token names to
  restyle it.
- **Tokens.** `src/styles/theme.css` uses Tailwind v4 `@theme static`, so each token becomes a utility
  (`bg-sunken`, `text-ink-muted`, `rounded-card`) and a `:root` custom property.
- **React islands.** The header mega menu and mobile drawer (`HeaderMenu.tsx`), the FAQ accordion (`FaqMotion.tsx`),
  the scroll reveals (`SectionMotion.tsx` in each animated section) and the contact form handling (`DemoForm.tsx`)
  are small React islands; the content around them is plain server-rendered HTML. The logo marquee is a CSS
  animation and the pricing switch is two native radio buttons, so neither needs a script.

## Customize your site

| To change | Edit |
| --- | --- |
| Brand name, tagline, description, social image | `site` in `src/data/site.ts` |
| Navigation, mega menu, header button | `header` in `src/data/site.ts` |
| Footer columns, links, tagline, copyright | `footer` in `src/data/site.ts` |
| Email, address, offices, phone numbers | `contact` in `src/data/site.ts` |
| Colours, fonts, radii | `src/styles/theme.css` |
| Page copy | `src/content/home.ts`, `features.ts`, `pricing.ts`, `blog.ts`, `not-found.ts`, `shared.ts` (FAQ and CTA banner) |
| Photos | `src/data/photos.ts` (and the keys used in `src/content/*.ts`) |
| Blog posts | `src/content/posts.ts`: add an entry and its page is generated |
| Smooth scrolling | `site.smoothScroll` in `src/data/site.ts` (`true` or `false`) |
| Site URL | `site` in `astro.config.mjs` |

Keep `site.themeColor` equal to `--color-bg`. A commented dark-mode block at the end of `theme.css` shows how to
redefine the tokens for a dark theme.

## Add one section to another project

Every section in Flowy is also its own product on Aymu. If you only want the pricing table or the hero in a
site you already have, your AI coding tool can add it for you. Connect the [Aymu MCP server](https://aymu.dev/mcp?utm_source=github&utm_medium=readme&utm_campaign=flowy&utm_content=mcp)
(it signs you in through your browser, no API key) or run:

```bash
npx aymu add section <section id>
```

Browse [Flowy's sections on aymu.dev](https://aymu.dev/library/sections?template=flowy&utm_source=github&utm_medium=readme&utm_campaign=flowy&utm_content=sections). Sign in with a free
account and each section's page gives you its install command and a ready prompt. You see the planned file
changes before anything is written.

## Fonts

Headings and text use **IBM Plex Sans** (variable, weights 100–700) from `@fontsource-variable/ibm-plex-sans`,
licensed under the SIL Open Font License 1.1 (OFL-1.1). It is imported in `src/styles/global.css` and bundled
into the build; nothing loads from a font CDN.

To change it, install another package (for example `pnpm add @fontsource-variable/<family>`), replace the import at
the top of `global.css`, put the family first in `--font-display` and `--font-sans` in `theme.css`, and list it
in `LICENSES.md`.

## Photos

The photos are free Unsplash photos, hotlinked from `images.unsplash.com`; no photo file ships in the template.
Each one is listed in `src/data/photos.ts` and credited in `PHOTO-CREDITS.md`. The people shown are models in
stock photos: they are not the people named in the sample copy and they do not endorse this template or your
product.

To replace a photo, change its `id` in `src/data/photos.ts` (the `photo-…` part of an images.unsplash.com address),
or pass any image URL to the section in `src/content/*.ts`. To self-host, put the file in `public/` (or
`src/assets/`) and pass its path. Update `PHOTO-CREDITS.md` when you change photos. A section without a photo prop
renders a neutral slot of the same size, so a page never breaks while you swap images.

## Forms are demo-only

There is no backend. The contact form at `/#contact` checks the required fields in the browser, marks invalid
fields and shows a thank-you line, then clears itself; nothing is sent. The hero email form submits a GET request to
`/pricing`.

To make the contact form live, either:

- set `form.action` in `src/content/home.ts` to your form service's endpoint and remove `<DemoForm … />` from
  `src/sections/contact-panel/ContactPanel.astro`, so the browser posts the form itself; or
- keep the island and replace the `sent` branch in `src/sections/contact-panel/use-demo-form.ts` with a `fetch()`
  to your endpoint.

Change the hero form's `action` and `method` in `src/content/home.ts` to point it at your signup flow.

## Sample content to replace

All names, companies, logos, quotes, ratings, team counts, prices and figures are fictional placeholders. Before you
publish, replace:

- people names, roles and testimonial quotes (`src/content/home.ts`, `features.ts`)
- the invented client logos and app names (logo marquee, integrations grid, story cards)
- figures such as "Used by 6,287 teams", "4.1/5" and "(14k ratings)", and the plan prices in `pricing.ts`
- the email `hello@example.com`, the addresses, office hours and the `+1-555-…` phone numbers (`contact` in
  `src/data/site.ts`)
- the blog posts in `src/content/posts.ts`

## Environment variables

None. `.env.example` is there for when you add some; only `PUBLIC_*` variables reach the browser, so never put a
secret in one.

## Motion and reduced motion

Text and cards fade up as they scroll into view, the hero mockup rises into place, the logo row drifts sideways,
the CTA banner's loop draws itself and pages scroll smoothly with Lenis. With `prefers-reduced-motion: reduce`
nothing moves: reveals are skipped, the marquee stops, transitions are cut to zero and smooth scrolling is off.
Without JavaScript every element shows in its final place, the FAQ opens natively and the pricing switch still works.

## Deploy

`pnpm build` writes a static site to `dist/`. Upload that folder to any static host (Cloudflare Pages, Netlify,
Vercel, S3 and similar). Set `site` in `astro.config.mjs` to your production URL first: it is used for canonical
links and absolute Open Graph URLs. Replace `public/og-default.png` (1200×630, the default social image named in `site.ogImage`) with
your own, or set `ogImage` to `null`.

## More templates in this style

Flowy is free. These paid templates on Aymu have a similar look, and come with the same section by section
install.

<table><tr>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/glassy?utm_source=github&utm_medium=readme&utm_campaign=flowy&utm_content=more-glassy"><img src="https://media.aymu.dev/media/ast_01m8e2anp3fnh17kch238zm71s/1280.png" alt="Glassy Astro template"></a><br><b>Glassy</b><br>SaaS landing page with pastel bento cards</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/tasky?utm_source=github&utm_medium=readme&utm_campaign=flowy&utm_content=more-tasky"><img src="https://media.aymu.dev/media/ast_01m8e40z7f3f2xnyz1dfzd9xj0/1280.png" alt="Tasky Astro template"></a><br><b>Tasky</b><br>Bright task app SaaS with dashboard mockups</td>
<td width="33%" valign="top"><a href="https://aymu.dev/templates/boost?utm_source=github&utm_medium=readme&utm_campaign=flowy&utm_content=more-boost"><img src="https://media.aymu.dev/media/ast_01m8dxe55c5vyzj4g9nw91vrgp/1280.png" alt="Boost Astro template"></a><br><b>Boost</b><br>Fintech SaaS in deep green, with three home layouts</td>
</tr></table>

See all of them at [aymu.dev](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=flowy&utm_content=more-all).

## Licence

The template code is free under the [MIT License](LICENSE), for personal and commercial projects.
Photos come from Unsplash (see [PHOTO-CREDITS.md](PHOTO-CREDITS.md)) and fonts keep their own
licences (see [LICENSES.md](LICENSES.md)).

Flowy is one of the free templates from [Aymu](https://aymu.dev/?utm_source=github&utm_medium=readme&utm_campaign=flowy),
a library of Astro templates and sections you can also install with your AI coding tool.

## Support

Questions or bug reports: open an issue in this repository or email support@aymu.dev.
