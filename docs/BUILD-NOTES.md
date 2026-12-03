# BUILD NOTES: Appliance & HVAC Repair Experts (public site)

Astro 7.4 static site → Cloudflare Workers static assets. There is no adapter and no Worker script.
The research in `docs/research/` is the source of truth; this file covers how the code is laid out and the house rules.

---

## 1. Commands

| Command | What it does |
|---|---|
| `npm run dev` | `astro dev`. Always preview mode: placeholders are visible, pages are noindex. |
| `npm run build:preview` | `PUBLIC_PREVIEW=1 astro build`. Builds the site for https://sd-repair.kikkey.com: noindex header and meta, `Disallow: /`, `[FACT]` chips. |
| `npm run build` | Production build for https://appliancehvacexperts.com. It **refuses to start** while any required client fact is null, then runs `check-placeholders`. |
| `npm run audit` | Runs `check-placeholders` + `check-seo` + `check-budgets` against `dist/`. |
| `npm run lh` / `npm run lh:quick` | Lighthouse runs 3× (or 1×) per page, mobile + desktop, served by a Cloudflare-like server. Exits 1 if any category is below 100 or the console has errors. |
| `node scripts/lh-batch.mjs --serve` | Serves `dist/` only, with the same redirects, headers and trailing-slash behaviour (http://localhost:4173). |
| `npm run check` | `astro check`, TypeScript strictest. Must stay at 0 errors. |
| `npm run deploy:preview` | Preview build + audit + `wrangler deploy`. **The orchestrator runs this, not the builders.** |
| `npm run icons` / `npm run fonts` | Regenerate the icon set and OG image, or the font subsets. Both are committed outputs. |

Status at the FOUNDATION hand-off (temporary home page and 404):
- Lighthouse 13.7 scores **100/100/100/100 on mobile and desktop**, in both preview and production mode.
  - Production mode was tested in a scratch copy with dummy facts.
- Zero console errors.
- First view is 86 KB: HTML 8.7 KB br, CSS 4 KB br, JS 0.6 KB gz, fonts 77 KB.

---

## 2. Structure and ownership

The FOUNDATION builder owns everything not listed under another builder. Builders edit only their own files and report changes they need in shared files. The orchestrator's assignment overrides this table.

| Path | Owner | Notes |
|---|---|---|
| `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `.nvmrc`, `.gitignore` | FOUNDATION | Other builders **report** needed deps; they do not edit these. |
| `src/lib/*.ts`, `src/lib/*.mjs`, `src/lib/schema/*` | FOUNDATION | facts, mode, business, seo, site (routes), content (gated getters), taxonomy (shared contract), speculation, redirects, headers |
| `src/content.config.ts` | FOUNDATION | Schemas are `looseObject`, so you can add a field to your JSON without editing this file. |
| `src/content/site/business.json` | **Owner facts only** | Never type a guessed value. `null` = unknown. |
| `src/content/site/services.json`, `brands.json`, `areas.json` | FOUNDATION seed | Page builders may add fields to their own entity. Do not rename ids. |
| `src/content/site/symptoms.json`, `faqs.json` | DIAGNOSE / content builders | Seeded `[]`. `parts` are validated against `MACHINE_PARTS`. |
| `src/content/site/home.json` | HOME | Not created yet. Import it directly; it is not a collection. |
| `src/styles/tokens.css`, `src/styles/base.css` | FOUNDATION | Ask before adding globals. |
| `src/layouts/Base.astro` | FOUNDATION | The single page shell. |
| `src/components/seo/*`, `layout/*`, `brand/*`, `ui/Fact.astro`, `ui/Icon.astro` | FOUNDATION | Header, Footer, StickyActionBar, Logo, Head, JsonLd |
| `src/components/booking/BookingSheet.astro` (stub) + `src/pages/book/` | BOOKING | Replace the stub wholesale; keep the contract in §4. |
| `src/components/diagrams/<PascalCase>.astro`, `HeroDiagram.astro`, `AreaMap.astro` | DIAGRAMS | See §4. |
| `src/pages/index.astro` | HOME | Currently a temporary page; replace its body. |
| `src/pages/[service].astro`, `brands/`, `service-areas/`, `guides/`, `appliance-repair-cost/`, legal pages | Page builders | One page = one file/route owner. |
| `src/pages/404.astro`, `robots.txt.ts`, `llms.txt.ts` | FOUNDATION | |
| `src/scripts/motion.ts` | FOUNDATION | Client gates: idle/interaction, reduced motion, Save-Data, prerender. |
| `public/*`, `scripts/*` | FOUNDATION | `_headers` and `_redirects` are **generated** into `dist/`. Do not add them to `public/`. |

```
astro.config.mjs        site per mode, fonts, CSP, sitemap, facts guard, writes dist/_headers + dist/_redirects
src/
  content.config.ts     Zod schemas: services, brands, areas, faqs, symptoms
  content/site/*.json   data (business.json is a singleton, validated in lib/business.ts)
  lib/
    facts.ts            fact(), hasFact(), factValue(), telHref(), smsHref(), hvacEnabled(), brand
    facts-guard.mjs     production gate (also used by astro.config.mjs)
    mode.ts             IS_PREVIEW / IS_PRODUCTION
    content.ts          getServices/getBrands/getAreas/getFaqs/getSymptoms (publish + HVAC gates)
    site.ts             routes.*, PRIMARY_NAV, COMPANY_NAV, LEGAL_NAV, normalizePath, isCurrent
    seo.ts              SeoProps, limits, canonicalUrl, absoluteUrl, withBrand, jsonLdString
    taxonomy.ts         MACHINE_IDS, MACHINE_TEMP, MACHINE_LABEL, MACHINE_COMPONENT, MACHINE_PARTS
    schema/             JSON-LD builders (business, services, pages, places, ids)
  layouts/Base.astro
  components/{seo,layout,brand,ui,booking}/
  styles/{tokens,base}.css
  scripts/motion.ts
scripts/                check-placeholders, check-seo, check-budgets, lh-batch, gen-icons, fonts/subset-fonts.py
```

---

## 3. House rules

### 3.1 Business facts (hard rule)

- **Never type a fact into copy or code.** That covers phone, licence numbers, prices or fees, warranty, years, ratings, review counts, reviews, technician names, response times, and "same-day", "24/7" or "certified/authorized/factory" claims.
- Print facts only through `<Fact k="phone.display" />`. In logic, use `fact()`, `hasFact()` or `factValue()` from `src/lib/facts.ts`.
- **Preview** shows a visible mono chip, `[PHONE]`.
- **Production** throws `MissingFactError`. Use `<Fact k="…" optional />` for a nice-to-have fact whose absence must not block a launch; it renders nothing in production.
- Links: `telHref()` returns a bare `tel:` in preview. `smsHref()` is non-null only when `business.smsEnabled === true`.
- `check-placeholders` fails the production build if anything slips through. It fails in any mode on "same-day" and "24/7", and lists "certified / authorized / factory" for human review.
- **HVAC:** use `hvacEnabled()`, which is the flag plus a CSLB licence in production. `getServices()` already hides HVAC when it is off.
  - A production build fails if `features.hvac` is true while `licenses.cslb` is null.
  - Every page must look complete with appliances only.

### 3.2 Pages

```astro
---
import Base from '../layouts/Base.astro';
import { webPageNode, breadcrumbNode, ids } from '../lib/schema';
const seo = { title: '…≤60 chars', description: '…≤155 chars' };      // doc 04 §6 titles verbatim
---
<Base seo={seo} temp="cold" jsonLd={[webPageNode({ path: Astro.url.pathname, name: seo.title, breadcrumb: true }), breadcrumbNode(...)]}>
  <section>…</section>
</Base>
```

- Exactly **one `<h1>`**. It is visible at first paint and is the LCP element: never `opacity:0`, never animated in.
- Links always use the final URL form, `routes.*` with a trailing slash. No `.html`.
- `temp` (`cold | heat | neutral`) sets `data-temp` on `<html>`, which sets `--accent`. It can also be set on any element.
- Use the gated getters in `lib/content.ts`, not `getCollection()`.
  - `published` content builds everywhere.
  - `review` content builds in preview only.
  - `draft` content never builds.
- JSON-LD comes from `lib/schema`. `WebSite` is added automatically.
  - Omit unknown facts; never use placeholders.
  - No `AggregateRating`/`Review`.
  - `FAQPage` only for Q&A that is visible on the page.
- A page whose hero has a CTA pair puts `data-hero-ctas` on that wrapper. The sticky mobile bar appears once it scrolls away; it shows immediately on pages without one.

### 3.3 CSS

- `@layer reset, tokens, base, components, utilities;` is declared in `tokens.css`.
  - Component `<style>` blocks are unlayered, so they always win. No `!important` and no specificity fights.
  - Scoping uses classes (`scopedStyleStrategy: 'class'`).
- Use the tokens (`--paper`, `--ink`, `--graphite`, `--signal`, `--cold`, `--heat`, `--accent`, `--step-*`, `--space-*`, `--ease-*`, `--dur-*`, `--radius-ui`, `--tap`).
  - Fonts: `var(--font-sans)` (Field Sans, a renamed Mona Sans; `font-stretch` 87.5–112.5%, weight 300–800) and `var(--font-mono)` (Geist Mono 400–600). Astro defines both; never redefine them.
- Utilities:
  - Layout and grid: `.container`, `.grid-12`, `.grid-hairlines`, `.section`, `.measure`.
  - Text: `.label` (mono caps), `.lead`, `.muted`, `.tnum`.
  - Buttons: `.btn`, `.btn--signal`, `.btn--ink`, `.btn--line`, `.btn--block`.
  - Other: `.fact-slot`, `.visually-hidden`, `[data-surface="ink"]` for dark sections.
- `signal` orange is a **fill for the primary CTA only**, always with ink text. The `rule` colour is for hairlines only, never text.
- Motion uses CSS: scroll-driven animations inside `@supports (animation-timeline: view())` **and** `prefers-reduced-motion: no-preference`. The default (no-support) state must be the finished state.
  - Animate `transform`, `clip-path` and `stroke-dashoffset` only.
- Cross-document View Transitions are on (`@view-transition`). The header has `view-transition-name: site-header`. Any other `view-transition-name` must be unique on its page.
- Budget: all inline CSS ≤ 15 KB br per page.

### 3.4 JavaScript and CSP

- CSP is a `<meta>` emitted by Astro: scripts are **hash-only**, styles allow `'unsafe-inline'`, and `frame-ancestors` is sent in `_headers`. As a result:
  - Use normal `<script>` tags in components. Astro bundles them, hashes them and allow-lists them.
  - **No `is:inline` executable scripts, no `define:vars` on scripts, no `onclick=` attributes.** CSP blocks them, the browser logs a console error, and Best Practices drops below 100.
  - Inline `style="--dx:4px"` attributes are fine; diagrams use them.
  - Pass data to scripts through `data-*` attributes.
- Vanilla TS only. No framework runtime, no third-party scripts, no Lenis, no preloader, no custom cursor.
- Budget: JS that runs on load ≤ 15 KB gz per page; JS on interaction ≤ 40 KB gz.
- WebGL and heavy work start through `onInteractionOrIdle()` and only when `heavyEffectsAllowed()` (in `src/scripts/motion.ts`). It must never run during prerender, under reduced motion, or with Save-Data on.
- Speculation Rules prerender same-origin links on hover (moderate eagerness).
  - Code must be prerender-safe: use `afterActivation()`.
  - Mark side-effect links with `data-no-prerender`.
- Accessibility:
  - Toggles and chips are real `<button aria-pressed>`.
  - Tap targets are at least 44 px; `--tap` is 48 px.
  - Text contrast is at least 4.5:1; the token pairs in doc 06 §7.1 are measured.
  - The focus ring comes from `base.css`; do not remove outlines.

### 3.5 Shared contracts (do not deviate)

- **Machines:** `refrigerator`, `wine-ice`, `dishwasher`, `washer`, `dryer`, `oven`, `range`, `luxury`. HVAC is gated: `ac`, `furnace`.
  - Temperature groups:
    - cold: refrigerator, wine-ice, ac
    - heat: oven, range, dryer, furnace
    - neutral: washer, dishwasher, luxury
  - All of these are in `src/lib/taxonomy.ts`.
- **Diagrams:** `src/components/diagrams/<Refrigerator|WineIce|Dishwasher|Washer|Dryer|Oven|Range|Luxury|Ac|Furnace>.astro`.
  - Each is one inline `<svg role="img">` with `<title>` and `<desc>`, `class="diagram"`, stroke `currentColor`, fill none, `vector-effect: non-scaling-stroke`, stroke width 1.25.
  - Props: `{ id?, exploded?, class?, highlight?: string[] }`.
  - Parts are `<g data-part="<id>" style="--dx:…;--dy:…">` with mono `<text data-callout="<id>">`. Part ids come from `MACHINE_PARTS`.
  - `base.css` already styles `.diagram`.
- **HeroDiagram.astro:** cold/heat, `data-mode`, 900 ms settle. **AreaMap.astro:** `data-area` dots.
- **Booking API:**
  - Open it with `window.dispatchEvent(new CustomEvent('book:open', { detail: { machine, brand, symptom, source } }))`.
  - `<a href="/book/" data-book data-machine data-brand data-symptom data-source>` is progressively enhanced.
  - The sheet dispatches `book:close` when it closes.
  - The form posts to `/api/lead` (not implemented yet). Preview builds show "Preview: request not sent".
  - The event types are declared in `src/env.d.ts`.

### 3.6 Adding a section or a page

1. Create the component in your own folder, e.g. `src/components/sections/Services.astro`. Give it a scoped `<style>` and, only if needed, a `<script>`.
2. Pull data through `lib/content.ts` and facts through `<Fact>`.
3. Compose the section in the page that you own. Add JSON-LD nodes from `lib/schema` if it adds entities.
4. Test in a **scratch copy**: do not run `astro build` in `/home/user/Verdant` during the parallel Parts phase.

   ```sh
   S=/path/to/scratch/site && rm -rf $S && mkdir -p $S
   tar -C /home/user/Verdant --exclude=./node_modules --exclude=./dist --exclude=./.astro --exclude=./.git -cf - . | tar -xf - -C $S
   ln -s /home/user/Verdant/node_modules $S/node_modules
   cd $S && PUBLIC_PREVIEW=1 npx astro build && npm run audit && node scripts/lh-batch.mjs --runs 1 --port 4300
   ```

   (`rsync` is not installed in this container.)
5. Need a dependency? Report it; do not edit `package.json`.

---

## 4. Platform details

- **Modes:** `PUBLIC_PREVIEW=1` sets the preview site URL, and `robots` noindex goes in both the meta tag and `X-Robots-Tag` (`dist/_headers`). `robots.txt` is `Disallow: /`.
  - Production: canonical URLs on appliancehvacexperts.com, a `robots.txt` with the sitemap, and a facts guard at build start.
- **Cloudflare** (`wrangler.jsonc`): `html_handling: "auto-trailing-slash"` matches `trailingSlash: 'always'` + `format: 'directory'`, and `not_found_handling: "404-page"` serves `dist/404.html` with status 404.
  - `_redirects` (≈590 static rules) maps the 201 prototype URLs (doc 04 §6.10).
    - Cloudflare applies redirects **before** assets, so a rule never targets a path that is a real page.
    - HVAC prototype URLs get 302s to `/services/` while HVAC is off.
  - Verified with `wrangler dev`: "Parsed 590 valid redirect rules", and the headers are applied.
- **Fonts:** subset and committed in `src/assets/fonts/`, with the OFL texts and README. Field Sans is the only preloaded file, at 68 KB. Geist Mono uses `font-display: optional`.
- **Lighthouse in preview:** `is-crawlable` is skipped, because noindex is intentional there. Production mode runs every audit.
- **Home page weight (30 KB brotli HTML budget):**
  - Sections live in `src/components/sections/*.astro`; copy comes from `home.json` through `src/lib/copy.ts` (`pick`, `allowed`, `parse`) and `ui/Copy.astro` (renders `{{fact:..}}` through `<Fact>`, links, `{{run:..}}` slots).
  - Below-the-fold CSS is one external file, `src/styles/below-fold.css` (imports `sections.css`, `diagnose.css`, `sections/*.css`), linked in the body right after the hero. The hero keeps its scoped `<style>` inline. Section CSS is unlayered, like component styles.
  - Heavy, non-critical SVG ships as JSON fragments from `src/pages/fragments/[name].json.ts` (hero heat drawing, area map, HVAC exploded drawings, ZIP list). `ui/Deferred.astro` loads them 800 px before they scroll in, into an aspect-ratio box (no CLS).
  - `astro.config.mjs` `vite.build.assetsInlineLimit` keeps the ThermalPlate loader and ServiceArea scripts external (cacheable, out of the HTML).
  - In a scoped `<style>`, avoid `.parent > *`: the `*` gains the scope class and outranks later placement rules.
- **Production behaviour of the home page:** the diagnostic fee is required (the pricing card is built on it). Every other fact-dependent line hides itself when the fact is missing; the reviews band appears once a rating and count exist.

## 5. Open decisions and deviations

- `robots.txt` in preview is `Disallow: /`, as the build brief asked. Doc 07 §9.2 prefers `Allow` so crawlers can see the noindex. That is a one-line switch in `src/pages/robots.txt.ts`.
- Heating uses `/furnace-repair/` (doc 05's slug). Prototype `/heating-furnace` and `/heating-repair` redirect there.
- Fonts are subset with Python fontTools (`scripts/fonts/subset-fonts.py`), not an npm devDependency. It is only run when the fonts change.
- `ice-maker-repair` has status `review`, so it appears in preview only, pending the owner's decision in doc 04 §6.2. Escondido, Oceanside and Vista are `review` boundary areas.
- The production build is blocked until the owner supplies:
  - legal name;
  - phone (display and E.164);
  - street, city and ZIP;
  - BHGS registration;
  - hours;
  - a CSLB licence, or `features.hvac=false`.
  - the diagnostic fee (rendered on the home page; enforced when the page renders, not at build start).
