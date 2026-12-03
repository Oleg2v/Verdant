# Page content contract (v1 site pages)

Every page except home and `/book/` is **one JSON file** in `src/content/pages/<family>/<id>.json`:

- The file holds all of the page's copy.
- The templates in `src/pages/**` render it. The TEMPLATES builder owns them.
- Copywriters write JSON only, and check it with:

  ```sh
  node scripts/check-page-content.mjs src/content/pages/<family>/<id>.json   # one file
  node scripts/check-page-content.mjs                                       # everything, plus similarity per family
  ```

  The validator checks:
  - structure and lengths;
  - fact and claim tokens;
  - internal link targets, symptom and part ids;
  - banned claims (`scripts/lib/claims.mjs`);
  - word counts against §6.1;
  - doorway similarity: 5-gram Jaccard, place names masked.

Sources of truth:

| Topic | Where |
|---|---|
| Titles, metas, H1s, primary keywords | `docs/research/00-master-strategy.md` §4, verbatim |
| What each page type contains | Same document, §5 |
| Word ranges | §6.1 |
| Writing rules | §6.2 |
| Compliance | §9 |
| Verified city facts | `docs/research/data/14-city-facts.json` and `docs/research/14-city-fact-sheet-verified.md` |

The templates must **never import from `docs/`**: the deploy copy excludes it. Copy each value into the page JSON, with its source.

## 1. Families and files

| family | folder | ids (file = `<id>.json`) | route |
|---|---|---|---|
| `service` | `services/` | refrigerator-repair, ice-maker-repair, washer-repair, dryer-repair, dishwasher-repair, oven-repair, stove-cooktop-repair, luxury-appliance-repair, ac-repair*, furnace-repair* | `/<id>/` |
| `brand` | `brands/` | sub-zero, wolf, viking, thermador, miele, dacor, monogram, fisher-paykel, bosch, samsung, lg, whirlpool, ge | `/brands/<id>/` |
| `area` | `areas/` | la-jolla, del-mar, rancho-santa-fe, encinitas, carlsbad, carmel-valley, rancho-bernardo, rancho-penasquitos, poway, san-marcos | `/service-areas/<id>/` |
| `guide` | `guides/` | san-diego-hard-water-appliances, repair-or-replace-appliance, appliance-lifespan | `/guides/<id>/` |
| `cost` | `misc/` | appliance-repair-cost | `/appliance-repair-cost/` |
| `hub` | `hubs/` | services, brands, service-areas, guides (intro copy; the template generates the cards) | `/<id>/` |
| `page` | `misc/` | faq, reviews, about, contact, thanks | `/<id>/` |
| `legal` | `legal/` | privacy, terms, accessibility | `/<id>/` |

`*` HVAC pages carry `"requires": { "feature": "hvac" }`. They build only while `hvacEnabled()` is true: always in preview, and in production only with a CSLB C-20 licence. Any copy about the licence uses `{{fact:licenses.cslb}}`.

## 2. Top-level shape

```jsonc
{
  "id": "washer-repair",                // = file name = route slug
  "family": "service",                  // see §1
  "status": "published",                // published | review (preview only) | draft (never builds)
  "updatedAt": "2026-12-03",            // ISO date; sitemap lastmod, "Updated" line on guides
  "requires": { "feature": "hvac" },    // optional page gate (src/lib/copy.ts Requires)
  "seo": { "title": "…≤60", "description": "…≤155" },   // master strategy §4 verbatim
  "h1": "…",                            // §4 verbatim; contains the primary keyword
  "primaryKeyword": "washer repair san diego",
  "eyebrow": "Laundry · San Diego",     // short mono label above the H1 (optional)
  "lead": "Answer-first 1–2 sentences.",// the first words under the H1; tokens allowed
  "hero": {                             // optional; what the hero shows on the right
    "machine": "washer",                // taxonomy machine id -> its exploded diagram
    "highlight": ["drain-pump"],        // MACHINE_PARTS ids to light up
    "book": { "machine": "washer", "brand": null, "symptom": null }   // pre-fill for the hero Book CTA
  },
  "temp": "neutral",                    // cold | heat | neutral (sets --accent); default from machine
  "toc": true,                          // long pages: render an "On this page" list from the H2s
  "sections": [ /* §3 */ ],
  "faq": [ { "q": "…?", "a": "…", "facts": ["pricing.diagnosticFee"], "requires": {} } ],
  "related": { "services": [], "brands": [], "areas": [], "guides": [] },   // ids; rendered as link cards
  "sources": [ { "label": "City of San Diego, 2025 Drinking Water Quality Report", "url": "https://…", "year": "2025" } ],
  "author": null,                       // guides: technician Person once consented ({ name, role }); null = byline omitted
  "_notes": "anything for editors/integrator; never rendered"
}
```

**Text strings and tokens** (`src/lib/copy.ts`, rendered by `ui/Copy.astro`):
- `{{fact:KEY}}` for a client fact. Keys are in `FACT_LABELS` in `src/lib/facts.ts`.
- `{{claim:policies.KEY|TEXT}}` for an owner-attested policy.
- `{{if:KEY|YES|NO}}` for a boolean fact.
- `{{brand.name}}`, `{{brand.short}}`, `{{serviceRegion.short}}`, `{{serviceRegion.long}}`.
- `[descriptive anchor](/path/)` for an internal link. Use the final URL with a trailing slash; the path must be in §1, `/`, `/book/` or an anchor on one of those.
- External links use `[label](https://…)` and render with `rel="noopener"`. Use them for sources only.
- `\n\n` starts a new paragraph inside one `p` block.
- Typographic apostrophes (`’`) and quotes. American spelling. Grade-8 reading level; sentences under 25 words.

Any object (section, block, FAQ item, list item object) may carry `"requires": { facts?, claims?, feature?, sms?, mode? }` to gate it.

## 3. Sections and blocks

```jsonc
{ "id": "common-problems",      // anchor (kebab-case, unique on the page)
  "h2": "Common washer problems we fix",
  "eyebrow": "02 / Problems",   // optional mono label
  "intro": "…",                 // optional lead paragraph under the H2
  "surface": "paper",           // paper (default) | paper-2 | ink (dark band; use sparingly, ≤2 per page)
  "temp": "cold",               // optional accent override
  "blocks": [ … ] }
```

| `type` | Fields | Renders |
|---|---|---|
| `p` | `text` | paragraph(s) |
| `h3` | `text`, `id?` | H3, with an anchor when `id` is set |
| `list` | `items: string[]`, `ordered?` | ul / ol |
| `table` | `caption`, `head: string[]`, `rows: string[][]`, `source?: Source[]`, `numeric?: number[]` (right-aligned tabular columns) | a responsive, captioned table; a source line under it |
| `callout` | `tone: "safety" \| "stop" \| "note"`, `title`, `text?`, `items?` | boxed note. `stop` = "Stop and call if…" (heat accent); `safety` = unplug or shut the gas first |
| `symptoms` | `machine`, `items: [{ symptom, more?, check?: string[] }]` | **Service pages.** One card per symptom from `src/content/site/symptoms.json` (`symptom` = its `id`). Its H3 is the symptom `title`, its anchor id is the symptom `slug` (the home Diagnose links to `/<service>/#<slug>`), and it shows the `summary` and `causes` (parts). `more` holds 1–3 sentences unique to this page; `check` holds safe things the owner can try. A "Book this diagnosis" link is prefilled. Hovering or focusing a card highlights its parts on the page diagram |
| `diagram` | `machine`, `exploded?`, `highlight?: string[]`, `caption` | the machine's exploded SVG with a mono caption; legend = parts |
| `types` | `items: [{ name, text }]` | "types we service" grid (2–6 items) |
| `codes` | `brand`, `appliance`, `rows: [{ code, meaning, check, part }]`, `source: Source[]` | **Brand pages.** Error-code / indicator table: code → meaning → safe check → likely part. **Every code verified against the manufacturer's own documentation**, cited in `source` |
| `steps` | `items: [{ title, text }]` | numbered steps (process, quick checks) |
| `stats` | `items: [{ value, label, text, source: Source[] }]` | big-number fact cards (like the home "Local knowledge" band) |
| `links` | `kind: "services" \| "brands" \| "areas" \| "guides"`, `ids`, `intro?` | link cards with names/blurbs from the collections; descriptive anchors |
| `jobs` | `machine?`, `brand?`, `area?` | **client job-log slot**. Preview: a dashed "[JOB LOG] recent jobs appear here" placeholder. Production: hidden until the admin has jobs. **Never write a fictional job** |
| `reviews` | `area?` | client reviews slot (same rules; real quotes only, from the admin) |
| `shared` | `block: "process" \| "pricing" \| "warranty"` | the canonical shared copy (home.json / §9.4), identical on every page and counted as templated text |
| `cta` | `text`, `machine?`, `brand?`, `symptom?`, `area?`, `source` | booking band; `data-book` link prefilled; `source` = attribution id such as `"svc-washer-bottom"` |
| `zips` | (none) | **Area pages.** The area's ZIPs and sub-areas from `areas.json` |
| `map` | `area?` | **Area/hub pages.** The `AreaMap` with this area's dot highlighted |
| `legal` | `text` | plain legal prose (no marketing typography); counsel-review marker in preview |

`Source` = `{ "label": "…", "url": "https://…", "year": "2025" }`.

## 4. Hard rules (the validator and reviewers enforce them)

1. **No invented business facts.** Phone, prices, fees, warranty, years, ratings, reviews, technician names, response times, jobs, "same-day / 24/7 / certified / authorized / factory / free / guaranteed / best / licensed / insured / bonded / emergency" go through tokens and `requires`, or don't appear at all. Prices: say what drives cost and reference `{{fact:pricing.diagnosticFee}}`; never print a dollar range unless it comes from a cited public source and is labelled as such.
2. **Technical claims must be right.**
   - Error codes, model lines, hardness settings and part behaviour must be verified against manufacturer docs or another primary source, and cited in `sources` / `source`.
   - If you can't verify a claim, leave it out.
   - Safety advice must stay at owner level. Never tell an owner to open a sealed system, a gas valve or live wiring. Gas smell: leave the home and call SDG&E or 911 from outside.
3. **Doorway safety.** Within a family, two pages may share at most 30% of their 5-gram shingles once place, brand and machine names are masked; aim for under 20%. Shared copy goes only through `shared` blocks.
   - **Service pages:** each machine has its own symptoms, types, parts, brands and San Diego factor.
   - **Brand pages:** product lines, codes, model-tag location and the brand's local note.
   - **Area pages:** doc 14 water supplier and hardness, CEC climate zone, coast distance, NOAA normals, ACS housing, work-hour ordinance, sub-areas and local Q&A.
4. **FAQ uniqueness.** A question (normalised text) may appear on exactly one URL. The home FAQ (`src/content/site/faqs.json`) and the `/faq/` page are separate pools. Page FAQs are about that page's machine, brand or city.
5. **Brand pages** end with the disclaimer section (the template adds it): "Independent service company. Not affiliated with or authorized by {Brand}." No logos, and no "authorized/factory" claims.
6. **Area pages:**
   - Every number comes from doc 14 with its source and year; put the table sources in each block's `source`.
   - Name the city's sub-areas from `areas.json`.
   - No per-city phone, address or "local office".
7. **Words** (main content; the validator counts visible text):

   | Page type | Words |
   |---|---|
   | service | 1,400–2,000 |
   | brand | 1,200–2,000 (luxury 1,500–2,200) |
   | area | 900–1,400, of which ≥500 city-specific |
   | guide | 1,500–3,500 |
   | cost | 2,000–3,500 |
   | hub intro | 300–700 |
   | faq | 1,500–2,500 |
   | about | 600–1,000 |
   | contact | 250–400 |

8. **Internal links** use descriptive, varied anchors. Never "click here", never a city link farm.
   - Service pages link to 4–8 brands and 2–4 guides.
   - Brand pages link to their 2–4 services.
   - Area pages link to services and to 1–2 locally relevant brands.
   - Guides link to 1 service, 1–3 brands, sibling guides and Book.

## 5. Template extensions (additive; TEMPLATES)

All of these are optional. A page without them renders and validates as before. `src/content.config.ts` and `scripts/check-page-content.mjs` accept them.

| Field | Where | Shape | Renders / rule |
|---|---|---|---|
| `publishedAt` | top level | `"YYYY-MM-DD"`, not after `updatedAt` | `datePublished` in the Article JSON-LD on guides and the cost page. Default: `updatedAt`. |
| `spec` | top level, **area pages** | 2–4 cards `[{ value, label, text?, source? }]` | The hero "city spec sheet" (for example hardness, exposure, ZIPs). Every number needs its doc 14 `source`, which is included in the source-URL check. Default: built from `areas.json`. More than 4 cards gives a warning. |
| `faq[].group` | FAQ items | non-empty string | `/faq/` and long pages: questions are grouped under this mono label, groups in first-seen order. Questions without a group form their own unlabelled group. Give every question a group or none. |
| `cta.label` | `cta` block | non-empty string | The button text. Default: the home hero Book label (`home.json` `hero.ctas.book.label`). The prefill and `source` rules are unchanged. |
| `codes.caption` | `codes` block | string | The table caption. Default: "{brand} {appliance}: error codes and indicators". |

Rendering notes writers can rely on:

- `table` blocks with 3 or more columns stack into labelled cards in narrow columns (phones). The card labels come from `head`, so keep head cells plain text, with no tokens.
- `codes` tables do the same on phones. A long indicator name such as "Service light flashing (BI Classic)" is fine in `code`.
- `source` lists with more than one item stack one per line. A `year` that is not already in the `label` is appended inside the link.
- Hubs (`/services/`, `/brands/`, `/service-areas/`, `/guides/`) always build. Without a `hubs/<id>.json` they use the template defaults in `src/lib/pages.ts` (`HUB_DEFAULTS`). With one, its `seo`, `eyebrow`, `h1` and `lead` replace the defaults. The generated index comes first, then its `sections`, `faq` and `sources`.
- Links to pages that are not built, and in production to built pages that are noindex (area gate, `/thanks/`), render as plain text. Writers may link to any §1 route.
- **Production gate (validator error).** A `{{fact:KEY}}`, `{{if:KEY|…}}` or `{{claim:KEY|…}}` token is an error unless KEY is always known in production (`KNOWN_IN_PRODUCTION` in `src/lib/facts-guard.mjs`: legal name, phone, address, BHGS, hours, `brand.confirmed`, the diagnostic fee, `pricing.feeCreditedToRepair` and the listed `policies.*`) or an enclosing block, item or section gates it: `"requires": { "facts": [KEY] }` or `{ "claims": [KEY] }`, a FAQ item's `facts`, or `"requires": { "feature": "hvac" }` for `licenses.cslb`. Without the gate the token would crash the production build.
- **Zones.** The sections the aside illustrates sit beside it; the rest run full width. Service pages: through the last section with `symptoms` or `diagram`. Brand pages: through the last `codes` section, plus a following section whose id contains `model`, `plate`, `label`, `tag` or `serial`. Area pages: through the last section among the first five whose id starts with `coverage`, `water`, `climate`, `coast`, `inland-heat` or `heat`. Guides, the cost page, legal and other pages: no split. Order sections accordingly; ids are the switch.
- **Closing band.** If the last section has exactly one `cta` block, that CTA becomes the page's closing band (an ink band with Book and Call). If its other blocks are all `p`, the whole section moves into the band: its `h2`, `intro` and paragraphs print there above the CTA text. Otherwise the section stays without the CTA, and the band shows the CTA `text` as its statement. Legal pages and `/thanks/` have no band.
- **Process bands.** A full-width section holding the shared `process` block renders as a full-bleed ink band.
- **Global FAQs.** On `/faq/`, `faqs.json` items with scope `global` are added after the page's questions, under their `group` (default "Good to know"). They render nowhere else, so do not repeat them in `faq/faq.json`.
- **TOC labels.** "On this page" uses each section's `eyebrow` (a leading "02 /" is stripped), else the id. Keep eyebrows short: two or three words.
- **Sources honour `requires`.** A `sources` item with `requires` drops with the gate. While HVAC is off (production without a CSLB licence), page sources whose `label` names CSLB or C-20 drop with the HVAC-gated copy they support.
- **Phones fold long blocks.** Symptom cards after the first close their checks/steps/stop columns behind "Checks, safe steps and when to stop" (the card linked by `#id` stays open). `codes` tables of 7 or more rows show 4 with "Show all N codes". Everything stays in the HTML.
- **Guide plate.** Guides and the cost page (without a machine figure) show the first allowed `stats` item (value and label) in the aside. Make the first stats item the one that stands alone.
- **LCP.** The first sentence of `lead` prints as a standfirst under the H1 (when it is at least 40 characters and the rest at least 30); the rest follows as a second paragraph. On phones, a long lead under a short H1 can become the largest paint (LCP) instead of the H1. Rule of thumb: with an H1 under about 30 characters, keep the first sentence under about 90 characters; with any H1, keep the rest of the lead under about 200. Advisory: nothing fails. BUILD-NOTES §7.6 lists the pages that need it.
