# BUILD NOTES: Appliance & HVAC Repair Experts (public site)

Astro 7.4 static site → Cloudflare Workers static assets. There is no adapter and no Worker script.
The research in `docs/research/` is the source of truth; this file covers how the code is laid out and the house rules.

---

## 1. Commands

| Command                             | What it does                                                                                                                                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                       | `astro dev`. Always preview mode: placeholders are visible, pages are noindex.                                                                                                                    |
| `npm run build:preview`             | `PUBLIC_PREVIEW=1 astro build`. Builds the site for https://sd-repair.kikkey.com: noindex header and meta, `robots.txt` `Allow: /` (so crawlers see the noindex), `[FACT]` chips, preview ribbon. |
| `npm run build`                     | Production build for https://appliancehvacexperts.com. It **refuses to start** while any required client fact is null, then runs `check-placeholders`.                                            |
| `npm run audit`                     | Runs `check-placeholders` + `check-seo` + `check-budgets` against `dist/`.                                                                                                                        |
| `npm run lh` / `npm run lh:quick`   | Lighthouse runs 3× (or 1×) per page, mobile + desktop, served by a Cloudflare-like server. Exits 1 if any category is below 100 or the console has errors.                                        |
| `node scripts/lh-batch.mjs --serve` | Serves `dist/` only, with the same redirects, headers and trailing-slash behaviour (http://localhost:4173).                                                                                       |
| `npm run check`                     | `astro check`, TypeScript strictest. Must stay at 0 errors.                                                                                                                                       |
| `npm run deploy:preview`            | Preview build + audit + `wrangler deploy`. **The orchestrator runs this, not the builders.**                                                                                                      |
| `npm run icons` / `npm run fonts`   | Regenerate the icon set and OG image, or the font subsets. Both are committed outputs.                                                                                                            |

Status at the FOUNDATION hand-off (temporary home page and 404):

- Lighthouse 13.7 scores **100/100/100/100 on mobile and desktop**, in both preview and production mode.
  - Production mode was tested in a scratch copy with dummy facts.
- Zero console errors.
- First view is 86 KB: HTML 8.7 KB br, CSS 4 KB br, JS 0.6 KB gz, fonts 77 KB.

---

## 2. Structure and ownership

The FOUNDATION builder owns everything not listed under another builder. Builders edit only their own files and report changes they need in shared files. The orchestrator's assignment overrides this table.

| Path                                                                                                               | Owner                       | Notes                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `.nvmrc`, `.gitignore` | FOUNDATION                  | Other builders **report** needed deps; they do not edit these.                                                                  |
| `src/lib/*.ts`, `src/lib/*.mjs`, `src/lib/schema/*`                                                                | FOUNDATION                  | facts, mode, business, seo, site (routes), content (gated getters), taxonomy (shared contract), speculation, redirects, headers |
| `src/content.config.ts`                                                                                            | FOUNDATION                  | Schemas are `looseObject`, so you can add a field to your JSON without editing this file.                                       |
| `src/content/site/business.json`                                                                                   | **Owner facts only**        | Never type a guessed value. `null` = unknown.                                                                                   |
| `src/content/site/services.json`, `brands.json`, `areas.json`                                                      | FOUNDATION seed             | Page builders may add fields to their own entity. Do not rename ids.                                                            |
| `src/content/site/symptoms.json`, `faqs.json`                                                                      | DIAGNOSE / content builders | Seeded `[]`. `parts` are validated against `MACHINE_PARTS`.                                                                     |
| `src/content/site/home.json`                                                                                       | HOME                        | Not created yet. Import it directly; it is not a collection.                                                                    |
| `src/styles/tokens.css`, `src/styles/base.css`                                                                     | FOUNDATION                  | Ask before adding globals.                                                                                                      |
| `src/layouts/Base.astro`                                                                                           | FOUNDATION                  | The single page shell.                                                                                                          |
| `src/components/seo/*`, `layout/*`, `brand/*`, `ui/Fact.astro`, `ui/Icon.astro`                                    | FOUNDATION                  | Header, Footer, StickyActionBar, Logo, Head, JsonLd                                                                             |
| `src/components/booking/BookingSheet.astro` (stub) + `src/pages/book/`                                             | BOOKING                     | Replace the stub wholesale; keep the contract in §4.                                                                            |
| `src/components/diagrams/<PascalCase>.astro`, `HeroDiagram.astro`, `AreaMap.astro`                                 | DIAGRAMS                    | See §4.                                                                                                                         |
| `src/pages/index.astro`                                                                                            | HOME                        | Currently a temporary page; replace its body.                                                                                   |
| `src/pages/[service].astro`, `brands/`, `service-areas/`, `guides/`, `appliance-repair-cost/`, legal pages         | Page builders               | One page = one file/route owner.                                                                                                |
| `src/pages/404.astro`, `robots.txt.ts`, `llms.txt.ts`                                                              | FOUNDATION                  |                                                                                                                                 |
| `src/scripts/motion.ts`                                                                                            | FOUNDATION                  | Client gates: idle/interaction, reduced motion, Save-Data, prerender.                                                           |
| `public/*`, `scripts/*`                                                                                            | FOUNDATION                  | `_headers` and `_redirects` are **generated** into `dist/`. Do not add them to `public/`.                                       |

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
- `check-placeholders` fails the production build if anything slips through (placeholder chips, `data-fact`, unconfirmed `.claim` spans).
  - It fails in **any mode** on "same-day", "24/7", "24 hours", "around the clock", "day and night", "bonded", "factory trained/authorized", "guarantee(d)", "best" / "#1", "licensed" (unless next to CSLB/BHGS), "insured" (unless `business.insured` is true) and "free" (unless "free of").
  - It runs the same rules over every display string in `src/content/site/*.json` (keys starting with `_` are notes), so an admin edit fails CI before it reaches a page.
  - It lists "certified / authorized", "emergency" and "expert" (outside the brand name) for human review, and warns on straight apostrophes in content.
- **Policy claims** (`business.json` `policies.*`): write them as `{{claim:policies.key|TEXT}}` in content.
  - Preview: dashed underline (`.claim`).
  - Production: `true` renders TEXT, `false` renders nothing (or the `{{if:}}` alternative), `null` blocks the build (`REQUIRED_PRODUCTION_FACTS`).
  - `policies.brandsConfirmed === false` also blocks: fix `brands.json` / the FAQ first.
- **Brand name:** print it only through `brandName()` / `brand.name` (`src/lib/facts.ts`). It is `brand.name` (HVAC) only while `hvacEnabled()`, otherwise `brand.nameApplianceOnly` (B&P §7027.1).
  - This covers the logo, footer, ©, schema, OG, `llms.txt`, the generated `/site.webmanifest` and the SMS consent. The OG image carries only `brand.short`.
  - `brand.confirmed` must be `true` for production (the name must match the BHGS certificate, CSLB licence and A2P brand).
- Preview builds show a "Design preview. Not a live business" ribbon (`Base.astro`) and keep HVAC on, per the project directive. Put the preview host behind Cloudflare Access if it must not be public.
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

- Exactly **one `<h1>`**. It is visible at first paint and should be the LCP element: never `opacity:0`, never animated in.
  - Template pages split the JSON `lead` into a standfirst (its first sentence) and the rest, so the H1 stays the largest first paint. A page whose H1 is short and whose lead is long can still report the lead as LCP. That is fixed in the copy (shorten the lead), not in the template; §7.6 lists the pages.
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

- CSP: Astro emits a hash-only policy as a `<meta>`; at build end the `site:build-mode` integration strips the meta and writes **one site-wide `/*` rule** in `_headers` (`mergeCsp` in `src/lib/headers.mjs`: the union of every page's script hashes, plus `frame-ancestors 'none'`). Only if two page policies differ in another directive does it fall back to one rule per route (Cloudflare allows 100 rules). `404.html` keeps its meta. Scripts are **hash-only** and styles allow `'unsafe-inline'`. As a result:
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

- **Modes:** `PUBLIC_PREVIEW=1` sets the preview site URL, and `robots` noindex goes in both the meta tag and `X-Robots-Tag` (`dist/_headers`). Preview `robots.txt` is `Allow: /`, so crawlers can see the noindex (doc 07 §9.2).
  - **Canonical and `og:url` always point at the production origin** (`CANONICAL_ORIGIN` in `src/lib/seo.ts`), in both modes. `site`, the sitemap and `robots.txt` stay on the build host.
  - Production: a `robots.txt` with the sitemap, and a facts guard at build start.
  - `dist/_headers` line 1 stamps the mode; `scripts/lib/dist.mjs buildMode()` reads it (fragments are noindex in both modes).
- **Redirects:** besides the prototype map, `_redirects` 301s `/sitemap.xml` to `/sitemap-index.xml` and, for every built route, `/x`, `/x.html` and `/x/index.html` to `/x/`.
- **Sitemap:** `lastmod` comes from each entry's `updatedAt` (home, services, brands, areas).
- **Fragments:** `/fragments/*` and `/diagnose/*` are fetched as `?v=<BUILD_ID>` (`versioned()` in `src/lib/site.ts`, `__BUILD_ID__` from `astro.config.mjs`), served `immutable` with `X-Robots-Tag: noindex`. Fetches use `priority: 'low'`.
- **Cloudflare** (`wrangler.jsonc`): `html_handling: "auto-trailing-slash"` matches `trailingSlash: 'always'` + `format: 'directory'`, and `not_found_handling: "404-page"` serves `dist/404.html` with status 404.
  - `_redirects` (≈590 static rules) maps the 201 prototype URLs (doc 04 §6.10).
    - Cloudflare applies redirects **before** assets, so a rule never targets a path that is a real page.
    - HVAC prototype URLs get 302s to `/services/` while HVAC is off.
  - Verified with `wrangler dev`: "Parsed 590 valid redirect rules", and the headers are applied.
- **Fonts:** subset and committed in `src/assets/fonts/`, with the OFL texts and README. Field Sans is the only preloaded file, at 68 KB. Geist Mono uses `font-display: optional`.
- **Lighthouse in preview:** `is-crawlable` is skipped, because noindex is intentional there. Production mode runs every audit.
  - `lh-batch` serves zstd level 3 (or brotli q4), as Cloudflare does; `--origin https://host` audits a deployed site (edge injections such as the Web Analytics beacon only show up there).
- **Budgets (`check-budgets`) measure zstd level 3**, which is what Cloudflare sends Chrome; brotli q11 under-reported by about 20%.
  - HTML ≤ 30 KB in production; preview gets a 1 KB allowance for its placeholder chips, claim markers, ribbon and reviews slot.
  - Critical CSS (inline + `<head>` stylesheets) ≤ 15 KB. Late CSS (stylesheets linked in `<body>`) ≤ 15 KB, reported separately.
  - JS on load counts each script's static imports once.
  - Measured: home 30.4 KB in preview and 29.8 KB in a production test build (dummy facts, scratch copy).
- **Late chrome CSS:** footer, full-screen menu, booking-sheet frame and the mobile sticky bar live in `src/styles/late.css`, linked in the body just before the footer. They are never on screen at first paint.
- **Diagnose on home** (`inline="none"`): every machine ships lite, as an empty chip slot, a reserved plate and a list of symptom titles linked to the service-page anchors.
  - Chips, drawing, cards and the "pick a symptom" prompt arrive with `/diagnose/<m>.json` when a machine is picked; hovering or focusing a tile only warms the cache.
  - The start machine hydrates silently: no transition, no announcement, no `#hash`. Only a visitor's pick writes the hash.
  - View Transitions are element-scoped and skipped on coarse pointers and on devices with 4 or fewer cores.
- **Home page weight:**
  - Sections live in `src/components/sections/*.astro`; copy comes from `home.json` through `src/lib/copy.ts` (`pick`, `allowed`, `parse`) and `ui/Copy.astro` (renders `{{fact:..}}` through `<Fact>`, links, `{{run:..}}` slots).
  - Below-the-fold CSS is one external file, `src/styles/below-fold.css` (imports `sections.css`, `diagnose.css`, `sections/*.css`), linked in the body right after the hero. The hero keeps its scoped `<style>` inline. Section CSS is unlayered, like component styles.
  - Heavy, non-critical SVG ships as JSON fragments from `src/pages/fragments/[name].json.ts` (hero heat drawing, area map, HVAC exploded drawings, ZIP list). `ui/Deferred.astro` loads them 800 px before they scroll in, into an aspect-ratio box (no CLS).
  - `astro.config.mjs` `vite.build.assetsInlineLimit` keeps the ThermalPlate loader and ServiceArea scripts external (cacheable, out of the HTML).
  - In a scoped `<style>`, avoid `.parent > *`: the `*` gains the scope class and outranks later placement rules.
- **Production behaviour of the home page:** the diagnostic fee is required (the pricing card is built on it). Every other fact-dependent line hides itself when the fact is missing; the reviews band appears once a rating and count exist.

## 5. Open decisions and deviations

- **Production gates (`check-seo`, production mode):** these fail the build:
  - internal links to pages that are not built;
  - a missing `/privacy/` (it must contain the A2P "No mobile information will be shared…" clause and a Do Not Track statement), `/terms/` without `id="sms"`, or `/accessibility/` without the WCAG 2.2 target;
  - a home title or H1 without the primary keyword;
  - one FAQ question marked up on two URLs.

  So production cannot ship until the v1 page set exists.

- **Counsel / owner list:**
  - The SMS consent wording (`SMS_TEXT_V`).
  - The trade name versus the BHGS, CSLB and A2P names (`brand.confirmed`).
  - The planned domain appliancehvacexperts.com: it names HVAC, which raises the same B&P §7027.1 question as the trade name.
  - Every `policies.*` claim.
  - Monogram and Fisher & Paykel in the brand list (`policies.brandsConfirmed`).
- **Cloudflare dashboard actions (not in code):**
  - Turn off the automatic Web Analytics beacon, or allow-list it in the CSP. It costs Best Practices points on the live site.
  - Put the preview host behind Access if it should not be public.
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
  - the diagnostic fee (`pricing.diagnosticFee`) and `pricing.feeCreditedToRepair`;
  - `brand.confirmed: true` and every `policies.*` value (true or false), including `policies.noSecondVisitFee`;
  - with `smsEnabled: true`, `sms.maxPerRequest`.

  The list is `REQUIRED_PRODUCTION_FACTS` in `src/lib/facts-guard.mjs`, checked at build start. `KNOWN_IN_PRODUCTION` (that list plus `address.full`) is the set of keys that page copy may use in `{{fact:}}`, `{{if:}}` and `{{claim:}}` without a `requires` gate. The content validator errors on any other ungated key (§7.4).

---

## 7. Page templates (TEMPLATES)

Every page in `docs/PAGE-CONTENT-CONTRACT.md` §1 renders from its JSON. The template layer owns the frame, the layout, the gates and the schema. Writers own only the JSON.

### 7.1 Map

| Piece | Where | Notes |
|---|---|---|
| Collection | `src/content.config.ts` `pages` | Glob over `src/content/pages/**/*.json`, id `<folder>/<file>`. `looseObject` schemas; contract §5 extensions included. |
| Gated getters | `src/lib/pages.ts` | `getPages(family?)` / `getPage(family, id)` apply `status` (published everywhere, `review` in preview only, `draft` never), `requires`, and "the entity exists" (services / brands / areas collections). Also: `routeOf`, `builtRoutes()`, `areaIndexable(id)`, `noindexReason(route)`, `linker()`, `HUB_DEFAULTS`. |
| Routes | `src/pages/[slug].astro` (service, cost, misc, legal), `brands/[brand].astro`, `service-areas/[area].astro`, `guides/[guide].astro`, the four hub `index.astro` | `getStaticPaths` comes from the getters, so a route exists only when its JSON is live. Hubs always build (`HubView`, with `HUB_DEFAULTS` when there is no `hubs/<id>.json`). |
| Frame | `src/components/page/PageLayout.astro` | Breadcrumbs, the family hero (H1 + standfirst; CTA pair with `data-hero-ctas`; Book prefill via `data-book`), the late CSS link after the hero, the TOC strip, then zone A (`.pg__za`: aside + main), and the slots `wide` (zone B), `close` (closing band) and `end` (sources, disclaimer). Props `asideMode` (`pin`: the aside sticks beside zone A; `hero`: it sits beside the hero only, for `/contact/` and hubs), `pinFigure`, `toc`. |
| Zones | `model.zoneEnd(family, sections)` | Zone A sits beside the aside; zone B runs full width. Service: through the last section with `symptoms` or `diagram`. Brand: through the last `codes` section, plus a following section whose id matches `model|plate|label|tag|serial`. Area: the last coverage / water / climate / coast / heat section among the first five. Other families: no split. No match: the first three sections. In zone B a section holding the shared `process` block becomes a full-bleed ink band. |
| Closing band | `CloseBand.astro`, `model.splitClose()` | The last section's single `cta` becomes the ink band before the end matter (not on legal pages or `/thanks/`). A section whose other blocks are only `p` moves into the band whole (H2, intro, paragraphs); otherwise the band shows the CTA text alone under a "Book a repair" heading. The card: Book (prefilled like a `cta` block), Call (`<Fact>`), and the home hero status line under the same gates. |
| Asides | `MachineFigure`, `BrandPlate`, `AreaFigure`, `GuidePlate`, `ContactSheet`; hub `figure` slot | Service: the pinned section drawing (parts light up from the symptom card under the reading line, from hover/focus on `[data-hl]`, or from `#symptom` in the URL). Guide and cost without a machine: `GuidePlate` (the first allowed `stats` item, then published/updated, reading time, sections, sources). `/contact/`: `ContactSheet` (phone, text when SMS is on, hours when known, email, address, BHGS, all `<Fact>`). Hubs pass a `figure` slot: services icon index, brands tier plate, the area map. |
| TOC | `Toc.astro` (`variant="rail"\|"strip"`), `model.toc()` | Labels from the section `eyebrow` (number prefix stripped), else the id. The rail is two columns (filled top to bottom) under the aside figure; the strip is a sticky scroller under the header. The rail shows at `(min-width: 64rem) and (min-height: 47.5rem)`, the strip otherwise. |
| Page script | `PageLayout.astro` `<script>` (`afterActivation`) | TOC `aria-current="location"` and strip auto-scroll; a `[data-scroll]` wrapper becomes a focusable `role=region` only while it actually scrolls; on phones, `details.sym__fold` close except the first card and the `#target` card, and `codes` tables of 7+ rows fold to 4 with a "Show all N codes" button. |
| Page / hub view | `PageView.astro`, `HubView.astro`, `model.ts` | Build sections, numbering, FAQ (plus the `faqs.json` global questions on `/faq/`), related, sources, brand disclaimer and JSON-LD from one view model. |
| Blocks | `Block.astro` → `blocks/*.astro` | One component per contract §3 block. `Text.astro` renders copy tokens and links through the linker. |

### 7.2 Gates (production)

- **Area index gate.** `areaIndexable(id)` is true only when there is a live page JSON, `ownerConfirmed: true` on the `areas.json` entry, and at least one published job in the city or its sub-areas (`src/content/site/jobs.json`, exported by the admin). Without `jobs.json`, every city page is noindex.
- **What noindex means here:**
  - `Head.astro` writes the robots meta.
  - `site:build-mode` (build:done) collects every noindex route into `NOINDEX`. It runs before the sitemap integration's build:done, so the sitemap filter drops those routes (plus `/thanks/`, `/404/`, `/og/`, `/admin/`, `/api/`).
  - `redirectsFile()` keeps canonical forms for built routes. A legacy path whose target is not built, or is noindex, falls back to its hub with a **302** (for example `/la-jolla` → `/service-areas/`).
- **Links degrade to text.** `linker()` returns null for a route that is not built, and in production for one that is noindex. `Text.astro`, `LinkCards`, `Related`, the footer, `ServiceArea` and `llms.txt` all render such a target as plain text, or drop it.
- **Guides nav and hub.**
  - "Guides" joins the header only once 3 or more guides are live (`GUIDES_IN_NAV` in `src/lib/site.ts`).
  - `/guides/` is noindex while no guide is live.
  - `/thanks/` is always noindex and out of the sitemap.
- **Schema.**
  - One node set per family: Service (service, brand topic, area topic), Article (guide and cost; `datePublished` is `publishedAt ?? updatedAt`), CollectionPage + ItemList (hubs), AboutPage and ContactPage, City/Place with Wikipedia `sameAs` (areas), BreadcrumbList on every page below home, and FAQPage for visible questions only.
  - Unknown facts are omitted. Never AggregateRating or Review.

### 7.3 CSS

- **Two layers.** Critical CSS is the inline layout CSS plus component-scoped styles. `src/styles/page.css` is the late sheet: it imports `sections.css` and is linked in the body after the hero.
- **Budgets.** Measured on the preview build: late CSS 10.3 KB (zstd) against 15 KB; every page within its inline budget (home 30.4 KB HTML against the 31 KB preview allowance).
- **Gotchas found while building:**
  - Put `container-type: inline-size` on a wrapper (`.pg-fig__plate`, `.b-map`…), never on the `<svg>`. Containment on a replaced element drops its aspect ratio, which shows up as a 300×150 diagram.
  - Grid items that hold a nowrap row, like the mobile TOC, need `min-width: 0`. Without it the page scrolls sideways.
  - `table` blocks with 3 or more columns, and all `codes` tables, stack into labelled cards when their container is under 36rem wide. The visually hidden `thead` keeps the headers for assistive tech, and the labels use `content: attr(data-label) / ''`.
  - `codes` tables use `table-layout: fixed` with a `colgroup` (`.b-codes__w1`–`4`). A short code renders as a chip; a long indicator name splits into the name plus a mono qualifier. Auto layout let one long cell crush the other columns.
  - The desktop frame (≥64rem) is a 12-column grid with **explicit rows** (hero 1, strip 2, main 3, aside 1 / span 3, wide 4, close 5, end 6). Without them auto-placement pulled the closing band into row 2 on hubs. `.pg__za` is `display: contents` there. Below 64rem `.pg` is a block box so `position: sticky` works: the strip sticks at `--header-h`, the `pg--fig` plate at `--header-h + --strip-h`.
  - Phone figure plate (`pg--fig`): `height: min(17svh, 9rem)`, a cropped thumbnail of the drawing with callouts, leaders and frame hidden, and the lit parts' names in text (`[data-parts]`, fixed height so nothing shifts).
  - Full-bleed bands (zone B process, closing band, hub plates) use `box-shadow: 0 0 0 100vmax var(--ink); clip-path: inset(0 -100vmax)`, no wrapper and no horizontal scroll. Text on them uses the ink-surface tokens; Lighthouse caught `graphite` on ink once.
  - Headings render through `<Text keep>`: hyphenated compounds and "Fisher & Paykel" are wrapped in `.nw` so `text-wrap: balance` cannot split them.
- **Motion** lives only inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. The forced-colors rules sit at the end of `page.css`.

### 7.4 Checks

- `scripts/check-page-content.mjs` validates the contract §5 extensions (`publishedAt`, `spec`, `faq[].group`, `cta.label`, `codes.caption`). Sources inside `spec` are part of the URL check. Fixed bug: a string `cta.source` was being treated as an array of sources.
- **Gate check** (same script): a `{{fact:}}`, `{{if:}}` or `{{claim:}}` key outside `KNOWN_IN_PRODUCTION` is an **error** unless an enclosing object gates it (`requires.facts`, `requires.claims`, a FAQ item's `facts`, or `requires.feature: "hvac"` for `licenses.cslb`). Such a token would otherwise crash the production build with `MissingFactError`.
- `scripts/check-seo.mjs` now also checks these:
  - every page below home has a visible `nav[aria-label=Breadcrumb]` and a BreadcrumbList;
  - every FAQPage question is visible on the page;
  - in production, the sitemap lists no noindex page;
  - each page's `primaryKeyword` appears in its title and H1. This one is advisory in both modes, because titles and H1s are master strategy §4 verbatim.
  - `_redirects` must not shadow a built file (Cloudflare runs redirects before assets). The only allowed form is `/x/index.html → /x/`.
- `scripts/check-budgets.mjs` covers every built page automatically.
- `scripts/lh-batch.mjs --serve` caches compressed bodies, so restart it after every rebuild. A stale server once served CSS as `text/html`.

### 7.5 Scratch workflow (parallel writers)

- **Snapshot** as in §3.6, then delete every page JSON that fails `node scripts/check-page-content.mjs <file>` (run from the repo root). Writers may be mid-edit.
- **Fixtures.** A family with no valid file gets a fixture inside the scratch copy only.
- **Production gate test.** In a second scratch copy, add dummy facts to the scratch `business.json`, then build without `PUBLIC_PREVIEW`. To prove the gate opens, also set `ownerConfirmed: true` on one city and add a one-line scratch `jobs.json`.
- **Result at hand-off (fix pass, production test with dummy facts and no opened city):**
  - Build and audit pass: 0 placeholders, budgets within (home 27.4 KB zstd), `_headers` holds 10 rules with one CSP.
  - No `/404` redirect. `/cardiff` → `/service-areas/` 302 (Encinitas is noindex); `/utc` → `/service-areas/` 301.
  - Area pages and `/thanks/` carry `noindex, follow`; they are out of the sitemap and `llms.txt` and never linked.
  - `/service-areas/` has no ItemList while every city is noindex (correct: the list would be empty).
  - The reviewer audit's remaining errors are all `redirect-noindex`: canonical-form redirects (`/x` → `/x/`) to noindex area pages. They are by design.

### 7.6 Status at hand-off

- **Lighthouse** (`--runs 1`, fix pass): 100/100/100/100 on mobile and desktop for one page per family and every hub. 32 page/form combinations: `/refrigerator-repair/`, `/washer-repair/`, `/brands/miele/`, `/brands/dacor/`, `/service-areas/la-jolla/`, `/guides/appliance-lifespan/`, `/appliance-repair-cost/`, `/faq/`, `/contact/`, `/about/`, `/privacy/`, `/services/`, `/brands/`, `/service-areas/`, `/guides/`, `/book/`. Zero console errors. LCP is about 1.05 s on mobile and about 0.29 s on desktop; CLS is 0.
- **LCP element** (puppeteer sweep of every route, both forms): the H1 is the LCP on 88 of 102 page/form combinations, up from 30 of 94 before the fix pass. The others have a short H1 over a long lead, a copy fix (contract §5, LCP note):
  - mobile, the standfirst: `/contact/`, `/oven-repair/`, `/privacy/`, `/reviews/`, `/service-areas/carlsbad/`, `/service-areas/poway/`, `/services/`;
  - mobile, the rest of the lead: `/brands/`, `/guides/repair-or-replace-appliance/`, `/terms/`;
  - desktop: `/services/` (standfirst), `/reviews/` (its first section intro), `/contact/` (its first section H2, which sits in the first viewport because the contact aside stays beside the hero);
  - home `/` (mobile; the home page is not a template page).
- **Audit and type check:** `astro check` has 0 errors, 0 warnings and 0 hints. The preview audit passes. Content check: 49 files, 0 errors, 4 warnings.
