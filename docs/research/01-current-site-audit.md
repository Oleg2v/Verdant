# 01 — Current site audit: verdant-sprinkles-6b34bb.netlify.app

- Crawled: 2026-12-03 (UTC) with Playwright/Chromium (rendered DOM), plus `curl` for headers and raw HTML, Lighthouse 12 (mobile preset) and axe-core 4.14.
- Scope: every internal link reachable from `/`, plus every URL in `/sitemap.xml`. Result: **201 unique URLs, all HTTP 200**. All 45 sitemap URLs were also reachable through internal links, and the crawl found 156 more linked pages that the sitemap omits (see §1.3).
- Scratch data (raw HTML of all 201 pages, per-page JSON, perf/axe/Lighthouse JSON, screenshots): `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/audit/`
- Business facts (name, phone, address, licences, prices, warranty, reviews) are still placeholders on the site, and this report does not invent any. Facts quoted in §2 are exactly what the prototype itself says.

---

## 0. TL;DR

| Metric | Value |
|---|---|
| Pages | 201 (8 core, 7 service, 24 city hubs, 162 city × service) |
| Indexability | 201/201 pages are `noindex,nofollow`, and `robots.txt` is `Disallow: /` |
| Canonical / schema / OG / favicon `<link>` | 0 / 0 / 0 / 0 pages |
| Pages in sitemap | 45 of 201 (and listed as `https://appliancehvacexperts.com/*.html`) |
| Placeholder tokens | 20 distinct; 7 of them appear on all 201 pages (`[SITE 1 PHONE]`, `[LEGAL BUSINESS NAME]`, …) |
| `tel:` links | 0 (every "Call" is a `<button>` that runs `alert('Preview only. Add the approved Quo phone number before launch.')`) |
| Working lead form | none (no `action`, no backend, submit = "Test form (no sending)") |
| Words in main content | home 723, service pages 98–101, generated city pages 115–141, About 28, Reviews 19 |
| Duplicate-content signal | the 7 service pages share 91 % of their 5-word shingles; the 156 generated city × service pages share ~70 % even after the city name is removed |
| Hedge words ("candidate/preview/draft/approval/pending/confirm…") | 2,374 occurrences = 5.6 % of all 42,222 body words |
| Performance | inner pages ≈19 KB, 4 requests, LCP 0.23–0.29 s on desktop. Home 406 KB, LCP 2.08 s on throttled mobile; Lighthouse mobile perf 97 (home) and 100 (inner) |
| Accessibility | Lighthouse a11y 95 (home) and 100 (inner). **No mobile menu**: all 5 nav links are `display:none` below 760 px |
| Design | generic template (Arial, red pill buttons, navy footer). Inner pages have no imagery. The "Powered by Netlify" badge covers the sticky mobile CTA |

**Verdict.** The prototype is fast because it is almost empty. It can't be indexed, it can't convert (no phone link, no form backend, no trust proof), and its 180 programmatic location pages are a textbook *doorway / scaled-content* pattern: one rotating sentence of "local" content per page. Keep the information architecture ideas, the symptom-intake copy and the service/area taxonomy. Rebuild the rest.

---

## 1. Inventory and architecture

### 1.1 Page types

| Type | Count | URL pattern | Example title |
|---|---|---|---|
| Core | 8 | `/`, `/about`, `/contact`, `/reviews`, `/privacy`, `/terms`, `/service-areas`, `/premium-service-candidates` | "Appliance & HVAC Repair in San Diego \| Repair Experts" |
| Service (city-less) | 7 | `/refrigerator`, `/washer-dryer`, `/dishwasher`, `/oven-range-cooktop`, `/luxury-appliances`, `/ac-repair`, `/heating-furnace` | "Refrigerator repair in San Diego \| Appliance & HVAC Repair Experts" |
| Primary city hubs | 10 | `/{city}` | "Appliance & HVAC Repair in Del Mar \| Repair Experts Preview" |
| North-area draft hubs | 11 | `/{city}` | "Appliance Repair Planning in Poway \| Repair Experts Preview" |
| Optional-boundary hubs | 3 | `/escondido`, `/oceanside`, `/south-vista` | "Escondido Optional Boundary Review \| Repair Experts Preview" |
| Legacy city × service (hand-written, v1 template) | 6 | `/del-mar-refrigerator-repair`, `/del-mar-oven-repair`, `/rancho-bernardo-refrigerator-repair`, `/rancho-penasquitos-washer-dryer-repair`, `/encinitas-dishwasher-repair`, `/rancho-santa-fe-built-in-refrigerator-repair` | "Refrigerator repair in Del Mar \| Repair Experts Preview" |
| Generated city × service (v2 template) | 156 | `/{city}-{refrigerator\|oven\|cooktop\|dishwasher\|washer\|dryer\|built-in-refrigerator}-repair` | "Cooktop Repair in Del Mar \| Repair Experts Preview" |

### 1.2 City × service matrix

`L` = legacy v1 page, `Y` = generated v2 page, `-` = none.

| Hub | fridge | oven | cooktop | dishwasher | washer | dryer | built-in | washer-dryer |
|---|---|---|---|---|---|---|---|---|
| /san-diego | - | - | - | - | - | - | - | - |
| /del-mar | L | L | Y | Y | Y | Y | Y | - |
| /solana-beach | Y | Y | Y | Y | Y | Y | Y | - |
| /rancho-santa-fe | Y | Y | Y | Y | Y | Y | L | - |
| /encinitas | Y | Y | Y | L | Y | Y | Y | - |
| /carlsbad, /carmel-valley, /la-jolla | Y | Y | Y | Y | Y | Y | Y | - |
| /rancho-bernardo | L | Y | Y | Y | Y | Y | Y | - |
| /rancho-penasquitos | Y | Y | Y | Y | Y | Y | Y | L |
| all 11 north-area drafts + 3 boundary hubs | Y | Y | Y | Y | Y | Y | Y | - |

Structural gaps and conflicts:
- **San Diego**, the biggest market, has **no** city × service pages. It also has only **2 inbound internal links** (the home chips and `/service-areas`).
- **AC and heating have no local pages at all.** On `/ac-repair` and `/heating-furnace` the H2 "Candidate local repair guides" is followed by an empty chip list.
- **Cannibalisation:** `/rancho-penasquitos-washer-dryer-repair` (legacy) competes with `/rancho-penasquitos-washer-repair` and `/rancho-penasquitos-dryer-repair`. The legacy `/del-mar-refrigerator-repair` uses the v1 template while its siblings use v2.
- **Slug/content mismatch:** every `*-built-in-refrigerator-repair` page has the H1 "Built-In & Luxury Appliance Repair in {City}" (all built-in appliances), but the URL says refrigerator. `*-oven-repair` pages have the H1 "Oven & Range Repair".
- The taxonomy isn't consistent. The service hub `/washer-dryer` is combined while the local pages split washer and dryer. The service hub `/oven-range-cooktop` is combined while the local pages split oven and cooktop.

### 1.3 Crawl infrastructure

| Check | Observation |
|---|---|
| `/robots.txt` | `User-agent: *` / `Disallow: /` (26 bytes). This blocks all crawling, so Google never even sees the `noindex`. |
| Meta robots | `noindex,nofollow` on 201/201 pages. No `X-Robots-Tag` header. |
| `/sitemap.xml` | 45 `<loc>` entries, all on the **production domain with `.html`**, e.g. `https://appliancehvacexperts.com/del-mar.html`. No `<lastmod>`. It omits all 156 generated pages and points at the `.html` variant, not the extensionless URLs the site links to. |
| `.html` duplicates | `/about.html`, `/refrigerator.html` and `/index.html` return **200** (no redirect) next to `/about`, `/refrigerator` and `/`. With no canonical tag, every page exists twice. |
| Trailing slash / case | `/about/` → 301 `/about`, `/ABOUT` → 301 `/about` (Netlify pretty URLs; fine). |
| HTTP → HTTPS | 301 (fine). HSTS `max-age=31536000; includeSubDomains; preload`. |
| 404 | Netlify's default "Page not found" page (no custom 404, no nav back into the site). `/san-diego-refrigerator-repair` is a 404. |
| `llms.txt`, web manifest | 404 / 404. |
| Favicon | `/favicon.ico` exists (15 KB, 16+32 px) but no page declares any `<link rel="icon">`, `apple-touch-icon` or `theme-color`. |
| Caching | `cache-control: public,max-age=0,must-revalidate` on HTML **and** on CSS, JS and images (assets aren't fingerprinted, so every repeat view revalidates). Brotli is on. |
| Injected third party | Netlify appends `<script async src="/.netlify/scripts/hud?variant=public" …>` **after `</html>`** on every page. It is 11.5 KB of the 12.1 KB of JS per page, and it renders a fixed "Powered by Netlify" iframe (64 px) that overlaps the sticky CTA (§11). |
| Production domain | `appliancehvacexperts.com` was registered **2026-02-02** at GoDaddy (NS `ns37/ns38.domaincontrol.com`; A record `172.66.0.42`). It isn't serving a site: HTTP returns 409 and the HTTPS handshake fails. It is a brand-new domain with no history, so we should expect zero authority at launch. |

---

## 2. Business facts the prototype itself states

These are the only facts on the site. Nothing here is invented.

- **Brand label:** "APPLIANCE & HVAC REPAIR EXPERTS" (wordmark text). Titles use "Repair Experts". The planned domain is `appliancehvacexperts.com` (hidden form field `site_id=appliancehvacexperts.com`, footer "Non-operational design prototype for appliancehvacexperts.com").
- **Multi-site owner:** `/about` says "This repair-focused brand is distinct from the installation and multi-trade site." The phone token is `[SITE 1 PHONE]`. So the owner runs or plans a separate installation/multi-trade website. **NAP and Google Business Profile separation needs a decision.**
- **Phone platform:** Quo (formerly OpenPhone), per `app.js`: "Add the approved Quo phone number before launch."
- **Planned processors** (privacy draft): "email/CRM/Zapier/Quo/analytics", plus SMS handling. SMS consent is planned to be optional and unchecked by default.
- **Scope:** repair only. "HVAC installation is not offered", "This preview is focused on repair, not system installation". Residential only ("no commercial capability is implied", `/sorrento-valley`).
- **Dispatch geography:** "Planning starts from La Jolla and considers driving routes, not a straight-line radius." There is an approximately **30-mile road-distance boundary**. Escondido is ≈28–30 mi, Oceanside ≈30 mi, Vista ≈31–34 mi ("Road-distance examples checked November 19, 2026: Rome2Rio … Travelmath").
- **Licensing to be disclosed:** `[OWNER-APPROVED BHGS / CSLB DISCLOSURE]`. In California, appliance repair falls under BHGS registration and HVAC under a CSLB licence. The HVAC pages themselves say "AC repair and heating and furnace repair remain pending scope and licensing approval".
- **Candidate brands:** Sub-Zero, Wolf, Viking, Thermador, Miele, Dacor, Bosch, Samsung, LG, Whirlpool, GE ("No manufacturer affiliation or authorization is claimed").
- **Services under review:** wine coolers, undercounter ice makers, freezers, steam ovens, induction cooktops ("in the cooktop guide"), separate refrigerator/freezer columns, wall ovens. Dryer-vent cleaning is "not confirmed".

---

## 3. Placeholder inventory

Found by scanning the raw HTML of all 201 pages for `[UPPERCASE …]` tokens.

| Token | Pages | Where |
|---|---|---|
| `[SITE 1 PHONE]` | 201 | header button "Call [SITE 1 PHONE]", home contact strip, footer, home contact block |
| `[PHONE]` | 201 | mobile sticky bar "Call now · [PHONE]" |
| `[LEGAL BUSINESS NAME]` | 201 | footer |
| `[APPROVED ADDRESS / SERVICE-AREA DISPLAY]` | 201 | footer |
| `[HOURS]` | 201 | footer |
| `[LEAD EMAIL]` | 201 | footer (also in prose on `/contact`) |
| `[OWNER-APPROVED BHGS / CSLB DISCLOSURE]` | 201 | footer; home "Registration & coverage" card |
| `[SMS CONSENT TEXT: owner/legal approval required. Optional and unchecked by default.]` | 2 | `/`, `/contact` form checkbox label |
| `[LEGAL ENTITY]` | 2 | `/privacy`, `/terms` |
| `[APPROVED HOURS]` | 1 | `/` contact strip ("San Diego · [APPROVED HOURS]") |
| `[APPROVED DIAGNOSTIC FEE AND WARRANTY TERMS]` | 1 | `/` "Clear service terms" card |
| `[VERIFIED GOOGLE REVIEW WIDGET]` | 1 | `/` "Real customer feedback" card |
| `[APPROVED PRICING POLICY]` | 1 | `/` "Before you authorize a repair" card |
| `[VERIFIED GOOGLE BUSINESS PROFILE & MAP]` | 1 | `/` map placeholder |
| `[APPROVED BRAND LIST]` | 1 | `/` brand section |
| `[APPROVED WARRANTY TERMS]` | 1 | `/` FAQ "Is there a repair warranty?" |
| `[OWNER-APPROVED BUSINESS STORY, LEGAL ENTITY, TEAM PHOTOS AND LICENSE / REGISTRATION DISCLOSURE]` | 1 | `/about` (the whole page) |
| `[VERIFIED GOOGLE BUSINESS PROFILE REVIEWS WIDGET]` | 1 | `/reviews` (the whole page) |
| `[CONTACT]` | 1 | `/privacy` |
| `[OWNER-APPROVED SERVICES, BRANDS AND MODELS TO BE SUPPLIED]` | 1 | `/premium-service-candidates` |

Prose disclaimers that act as placeholders (count of pages containing each):

| Phrase | Pages |
|---|---|
| "DESIGN PREVIEW • Services and business details await owner approval • No bookings are sent" (top bar) | 201 |
| "Draft only. ZIP coverage, equipment eligibility and any applicable credentials require confirmation…" | 156 |
| "CANDIDATE PAGE · Owner review required…" | 18 |
| "DRAFT CANDIDATE · ZIP, route, equipment and licensed scope require confirmation…" | 11 |
| "OPTIONAL ONLY · Outside the standard candidate selection…" | 3 |
| Footer "Non-operational design prototype…" | 201 |

**Launch checklist (owner must supply):** phone (Quo), legal name, address or service-area display decision, hours, lead email, BHGS registration number, CSLB licence number and classification (for AC/heating), diagnostic/service-call fee policy, warranty terms, approved brand list, GBP listing and reviews, team photos and story, SMS consent text, privacy and terms legal copy.

---

## 4. Content structure (what each template contains)

### 4.1 Home `/` (723 words in main, 12 sections, 21 CTAs)

| # | Section (id/class) | Eyebrow → H2 | Content |
|---|---|---|---|
| 0 | `.notice` + header contact strip | — | "DESIGN PREVIEW…", `[SITE 1 PHONE]` button, "San Diego · [APPROVED HOURS]", nav: Appliances (`/#appliances`), Cooling, Heating, Service areas, About, "Contact Us" (`#request`) |
| 1 | `.hero` | H1 "Appliance & HVAC Repair`<br>`For Your San Diego Home" | Lead: "From kitchen appliances to home cooling and heating, begin with a clear repair request. Tell us what needs attention and confirm the right next step for your equipment." CTA "Request Your Repair". Note "Design preview · Service scope and availability pending approval". Background `hero-original.webp` (technician beside an AC condenser) under an 84–86 % white overlay. |
| 2 | `#services` | "Our Services" → "Repair Services For Everyday Home Essentials" | H3 "Appliance Repair" + 5 cards with a 502 px photo shown at 164 px: Refrigerator ("Not cooling, unexpected frost or a new noise?…"), Washer & dryer ("A load that will not drain, spin or dry can bring laundry day to a stop."), Dishwasher ("Dishes still dirty or water left behind?…"), Oven/range/cooktop ("Uneven cooking or controls that will not respond deserve a closer look."), Built-in & luxury ("Share the brand, model and access details…"). CTAs: Book a repair / Call now |
| 3 | `#cooling` | "Cooling" → "Residential Cooling Repair" | Symptoms list: warm air or uneven cooling; unusual sound or frequent cycling; controls not responding. Link `/ac-repair` |
| 4 | `#heating` | "Heating" → "Residential Heating Repair" | Symptoms: heating not starting; uneven room temperatures; unexpected system behaviour. Link `/heating-furnace` |
| 5 | trust cards | "The details behind your decision" → "Confidence should come from facts." | 3 cards: Registration & coverage `[BHGS/CSLB]`; Clear service terms `[FEE/WARRANTY]`; Real customer feedback `[GOOGLE REVIEW WIDGET]` |
| 6 | `.band` process | "How a repair request works" → "From the first detail to an informed decision." | 3 steps: **Request** (describe the problem: appliance, ZIP, symptoms, preferred time) → **Confirm** (coverage, availability, diagnostic fee) → **Decide** (findings, pricing, terms before authorising) |
| 7 | cost | "Repair costs" → "The right estimate starts with the right details." | Checklist "Before you authorize a repair": confirm the diagnostic fee; ask what labour/parts are included; review the written warranty. `[APPROVED PRICING POLICY]` |
| 8 | `#areas` | "Close to home" → "San Diego and nearby communities." | 10 area chips; link "All candidate areas, north-area drafts and conditional boundary review"; `[VERIFIED GOOGLE BUSINESS PROFILE & MAP]` |
| 9 | brands | "Your appliance, your model" → "Check your brand before you book." | 11 brand names as plain text (no logos), with a no-affiliation disclaimer |
| 10 | FAQ (`<details>`) | "Questions before booking" → "A little clarity goes a long way." | Same-day? / What to prepare? / Do you install HVAC? (no) / Warranty? |
| 11 | final CTA | "Let's start with the problem" → "Make room for a working home." | Book / Call |
| 12 | `#request` | "Contact Us" → "Start With A Repair Request" | Form: name*, phone*, ZIP* (`pattern=[0-9]{5}`), "What needs attention?"*, preferred time (No preference / Morning / Afternoon), SMS consent checkbox, privacy/terms links, "Test form (no sending)" |
| — | `.quick-contact` (desktop, fixed right) + `.mobile` (sticky bottom bar) + footer | | Call Now / Book A Repair; footer of placeholders |

### 4.2 Service page template (7 pages, 98–101 words, 91 % shingle overlap between pages)

All 7 are the same text with only the service noun swapped:
1. Eyebrow "Proposed service" → H1 "{Service} in San Diego".
2. Lead: "A repair starts with understanding the problem, not guessing at a replacement."
3. Pending box: "This service and its advertising scope await owner approval. No license, warranty or availability claims are made."
4. H2 "Help us understand the issue." (when it began, error codes, still operates, brand/model). H2 "Before work begins" (coverage, availability, diagnostic charges, written estimate).
5. Card H2 "Request a repair" → "Book a repair".
6. Outside `<main>`: H2 "Candidate local repair guides" + chips. Refrigerator links to 2 legacy pages, washer-dryer/dishwasher/oven/luxury to 1 each, AC and heating to **none**.

No symptoms list, no brands, no FAQ, no images, no pricing info, no schema. Grammar bug in meta descriptions: "Learn what to prepare for **a ac** repair request", "**a oven**, range & cooktop repair request".

### 4.3 Primary city hub template (10 pages, 153–258 words)

Eyebrow "Candidate area guide" → H1 "Appliance Repair in {City}". San Diego's H1 is "Appliance & HVAC repair…", while every title says "Appliance & HVAC Repair…", so the H1 and title disagree on 9 of 10 hubs. Then:
1. `CANDIDATE PAGE` pending box.
2. One-line **focus angle** (unique per city, see §4.9).
3. H2 "Useful details for your inquiry": one unique paragraph.
4. Optional H2 "Focused repair guides" with cards linking to legacy pages (Del Mar, RSF, Encinitas, Rancho Bernardo, Rancho Peñasquitos).
5. H2 "Explore the proposed repair menu": 6 chips (Refrigerators, Laundry, Dishwashers, Cooking appliances, Cooling repair, Heating repair).
6. H2 "Confirm coverage before scheduling": "{City} is a candidate area, not a verified service boundary… No local office, arrival time, technician location or completed work here is claimed."
7. FAQ: "Can the form confirm an appointment?", "Are all brands and services approved?" (identical on all 10).
8. H2 "Repair services by appliance": 7 links to the city × service pages. H3 "Additional services under review" (wine coolers, undercounter ice makers, freezers, steam ovens; induction; AC/heating pending licensing).

No map, no ZIP list, no neighbourhoods, no local photos, no reviews, no schema. San Diego lacks sections 4 and 8 entirely.

### 4.4 North-area draft hub template (11 pages, 221–240 words)

Eyebrow "North-area draft candidate" → H1 "Appliance Repair in {City}" → `DRAFT CANDIDATE` box → La Jolla routing paragraph → H2 = one appliance theme (e.g. Poway "Refrigerator symptoms", 4S Ranch "Stacked laundry equipment") with one paragraph → H2 "Before a real service request" → H2 "Useful repair guides" → FAQ "Is {City} an approved service area?" (answer: "No. This is an editorial planning page…") + "Can I use the form to book now?" → H2 "Repair services by appliance" (7 links).

### 4.5 Optional-boundary hub template (3 pages, 257–264 words)

H1 "Appliance Repair in {City}" → `OPTIONAL ONLY` box → La Jolla routing paragraph → H2 "Why the boundary is conditional" (mileage + links to Rome2Rio and Travelmath, the site's only external links) → H2 "What to verify first" → H2 "Prepare the equipment details separately" → 7 service links. Broken title on `/south-vista`: "South Vista — ZIP review only Optional Boundary Review | Repair Experts Preview".

### 4.6 Generated city × service template (156 pages, 115–141 words)

Identical skeleton on all 156:
1. Eyebrow "Local repair guide · Design preview" → H1 "{Service} Repair in {City}".
2. "Draft only…" box.
3. Service hook sentence: "{symptoms}? Here is what to collect before requesting a visit."
4. H2 "What to include in the repair request": service-specific paragraph.
5. H2 "Address and equipment access in {City}": **one sentence per city, reused on all 7 services in that city** (§4.9).
6. One `<details>` FAQ per service.
7. H2 "Related guides": Equipment guide · All repair services in {City} · Candidate areas · Preview a repair request.

The only text that varies by service (reused across 21–23 cities each):

| Service slug | Hook (meta description uses the same text) | "What to include" paragraph | FAQ |
|---|---|---|---|
| refrigerator | "Poor cooling, frost, leaks, noise or ice production?" | "Note which compartment changed first and whether the dispenser still works. Include the displayed temperature or model code if available." | "Does ice-maker trouble mean the entire refrigerator needs repair?" → "Not necessarily. Describe ice production, dispensing and normal cooling separately…" |
| oven | "Uneven baking, inconsistent preheat or a cooking mode that will not start?" | "Share whether one or both oven cavities are affected, and note the mode and displayed code. Confirm whether the unit is a wall oven or part of a range." | "Should I specify gas, electric or dual fuel?" → "Yes. The model number and fuel type help establish eligibility…" |
| cooktop | "A burner or cooking zone that fails, cycles unexpectedly or shows an error?" | "Say whether the cooktop is gas, radiant electric or induction. Note which zone is affected without removing panels or components." | "Is an induction error useful to report?" → "Yes. Share the exact code and model, and whether it affects one zone or all zones." |
| dishwasher | "Standing water, a cycle that stops or dishes that are not cleaned?" | "Report when in the cycle the issue appears and whether water remains in the tub. Include the model and whether the cabinet front is panel-ready." | "Should I mention a recent sink or disposal change?" → "Yes. Share the timing if the first drainage issue followed other kitchen work." |
| washer | "A washer that will not drain, spin or complete a cycle?" | "Note which stage stops, whether the drum is full and whether a code is visible. Include front-load or top-load, and whether the washer is stacked." | "What if the door stays locked?" → "Do not force it. Report the lock, any standing water and the cycle stage." |
| dryer | "Long drying times, no heat or a drum that does not tumble?" | "Confirm gas or electric from the model information if known. Tell us whether loads come out warm, whether a vent warning appears and if the unit is stacked." | "Is dryer vent cleaning included?" → "No vent work is confirmed on this draft…" |
| built-in | "Cooling or controls on a built-in, integrated or panel-ready unit?" | "Share the brand, model and an exterior photo that shows how the unit fits into cabinetry. Do not pull a built-in appliance out yourself." | "Does the brand name imply an authorized service relationship?" → "No…" |

Meta descriptions all follow "{Service} Repair in {City}: {hook}. See what to share and how to confirm ZIP eligibility." 58 site-wide descriptions exceed 160 characters.

### 4.7 Legacy city × service template (6 pages, 161–172 words)

Richer than v2. Eyebrow "Candidate local service guide" → H1 → CANDIDATE box → hook → H2 "Prepare your {service} repair inquiry" (paragraph + **3-bullet checklist**) → H2 "What makes this inquiry specific?" → H2 "Before scheduling in {City}" → 2 FAQs (one service-specific plus "Is same-day service guaranteed?") → H2 "Related information". Good bullet checklists to reuse:
- Refrigerator (Del Mar): affected compartment or function · when the issue started and whether it is constant · brand, model and displayed code.
- Refrigerator (Rancho Bernardo): function that has changed · displayed temperature or error · model and when the problem began. FAQ "Can I inquire without the model number?"
- Washer & dryer (Rancho Peñasquitos): washer, dryer or both · cycle stage, visible code and frequency · stacked or side-by-side configuration and model.
- Dishwasher (Encinitas): cycle selected and whether it finishes · standing water, cleaning issue or displayed code · brand, model and when the symptom began.
- Oven (Del Mar): selected mode and temperature setting · any displayed error or blank controls · model number and whether a second oven works.
- Built-in refrigerator (Rancho Santa Fe): integrated, built-in or freestanding configuration · affected compartment, model and visible code · access limitations or paired refrigerator/freezer columns.

### 4.8 Other core pages

| Page | H1 | Content |
|---|---|---|
| `/service-areas` | "Proposed San Diego service areas" | 10 primary hub cards (H3 + focus line), H2 "Additional north-area draft guides" (11 cards), H2 "Optional boundary drafts" (3), H2 "Other candidates awaiting ZIP review" (4 names, unlinked), H2 "Excluded from the standard plan" (3 names). Heading order jumps from H1 to H3 (axe). 296 words. |
| `/premium-service-candidates` | "High-end repair ideas, not approved claims." | H2 Approved list `[…]`, "Suggestions to review separately" (integrated/built-in refrigerators; wall-oven and cooking appliances; separate refrigerator and freezer columns), candidate brands, "Information needed before approval". 151 words. An internal memo published as a page. |
| `/contact` | "Let's start with what's wrong." | Same 7-field demo form. "Demo form only… [LEAD EMAIL], CRM, phone and consent wording must be approved". 81 words. |
| `/about` | "About Appliance & HVAC Repair Experts" | One placeholder sentence. 28 words. |
| `/reviews` | "Customer Reviews" | One placeholder sentence. 19 words. |
| `/privacy`, `/terms` | "Privacy Policy" / "Terms of Service" | One-paragraph "DRAFT PLACEHOLDER" each (41 / 35 words). |

### 4.9 Per-city content angles (reusable as genuinely local intake tips)

| City | Hub "focus" line (primary/draft hubs) | Access sentence used on all its city × service pages |
|---|---|---|
| San Diego | "Start with the equipment category, then check your ZIP." | — (no service pages) |
| Del Mar | "Choose the kitchen problem you need to describe." | "Flag parking, gate instructions or appliance clearance only if they apply to your home." |
| Solana Beach | "Prepare a dishwasher repair inquiry." | "Tell us whether the problem is in the main kitchen, an island or a second cooking area." (also used on its washer/dryer pages, where it doesn't fit) |
| Rancho Santa Fe | "Identify a built-in appliance before requesting service." | "If an appliance is integrated into custom cabinetry, share an exterior photo and note whether the model label is accessible." |
| Encinitas | "Make a laundry request specific." | "For a panel-ready unit, a photo of the installed front can help…" (also on its washer/dryer pages) |
| Carlsbad | "Separate cooking-appliance symptoms." | "Include the property ZIP and model number, especially if the mailing city and neighborhood label differ." |
| Carmel Valley | "Prepare a cooling repair inquiry." | "Mention if the equipment is upstairs, stacked or in a closet…" |
| La Jolla | "Start a built-in kitchen inquiry." | "If your building coordinates vendor access, note elevator access and any requested arrival window." |
| Rancho Bernardo | "Describe refrigerator behavior clearly." | "If your address uses an association or gate, note any visitor procedures without sharing access codes." |
| Rancho Peñasquitos | "Keep washer and dryer requests distinct." | "For a laundry closet, note whether appliances are side-by-side or stacked…" (also on its **refrigerator, oven, cooktop and dishwasher** pages, a relevance bug) |
| Poway | Refrigerator symptoms | "Include the service ZIP and separate an equipment issue from a broader plumbing or electrical concern." |
| San Marcos | Laundry cycle problems | "Confirm the ZIP first, then share the model and whether the affected equipment is built in or freestanding." |
| Cardiff-by-the-Sea | Dishwasher cycle details | "If parking or stairs affect equipment access, describe them in the intake without sharing an entry code." |
| Leucadia | Cooking appliance controls | "List the model and where the appliance is installed; include a photo of the finished opening if it is built in." |
| Olivenhain | Built-in appliance identification | "Check address routing by ZIP; tell us if the appliance is in a detached or secondary kitchen." |
| Fairbanks Ranch | Separate refrigerator and freezer inquiries | "Check gate and guest procedures before scheduling; do not put private codes in a web form." |
| 4S Ranch | Stacked laundry equipment | "If the property name and postal city differ, rely on the service ZIP…" |
| Torrey Hills | Cooling system observations | "Confirm the ZIP and describe the floor or closet location if a stacked appliance is involved." |
| Sorrento Valley | Residential request details | "Specify whether the request is for residential equipment and note access or parking restrictions." |
| Pacific Highlands Ranch | Oven mode-specific symptoms | "If the appliance is integrated into an island or tall cabinet, include a photo of the surrounding opening." |
| UTC / University City | Access and equipment preparation | "For a condo or apartment, note freight elevator, building entry and any vendor paperwork requirements." |
| Escondido / Oceanside | "near the approximately 30-mile planning boundary" | "Some routes reach the 30-mile edge…" / "{City} is at the mileage edge on some routes…" |
| South Vista | "ZIP/address-level review" | "Only individual South Vista addresses are candidates for review. Do not infer coverage for all Vista ZIP codes." |

---

## 5. Every city and area name mentioned on the site

| Tier (as labelled on `/service-areas`) | Names | Hub URL | Service pages |
|---|---|---|---|
| **Proposed launch areas** (home chips, "Ten candidate area hubs") | San Diego, Del Mar, Solana Beach, Rancho Santa Fe, Encinitas, Carlsbad, Carmel Valley, La Jolla, Rancho Bernardo, Rancho Peñasquitos | `/san-diego`, `/del-mar`, `/solana-beach`, `/rancho-santa-fe`, `/encinitas`, `/carlsbad`, `/carmel-valley`, `/la-jolla`, `/rancho-bernardo`, `/rancho-penasquitos` | 7 each, except San Diego (0) |
| **"Additional north-area draft guides"** | Poway, San Marcos, Cardiff-by-the-Sea, Leucadia, Olivenhain, Fairbanks Ranch, 4S Ranch, Torrey Hills, Sorrento Valley, Pacific Highlands Ranch, UTC / University City | `/poway`, `/san-marcos`, `/cardiff-by-the-sea`, `/leucadia`, `/olivenhain`, `/fairbanks-ranch`, `/4s-ranch`, `/torrey-hills`, `/sorrento-valley`, `/pacific-highlands-ranch`, `/utc-university-city` | 7 each |
| **"Optional boundary drafts"** (conditional boundary review) | Escondido, Oceanside, South Vista ("ZIP review only"; the generic "Vista" is also mentioned) | `/escondido`, `/oceanside`, `/south-vista` | 7 each |
| **"Other candidates awaiting ZIP review"** (text only, no pages) | Santaluz, Carmel Mountain Ranch, Sabre Springs, Torrey Highlands | — | — |
| **"Excluded from the standard plan"** | Bonsall, Fallbrook, Ramona ("Do not advertise them as covered without a separate operational decision.") | — | — |
| Operational origin | La Jolla ("Planning starts from La Jolla") | | |

Total: 31 named places (24 with pages, 4 candidates without pages, 3 excluded). The site names UTC inconsistently: the hub title says "UTC / University City", while its H1 and all 7 service pages say "University City / UTC".

---

## 6. Technical SEO problems

| # | Problem | Evidence | Impact |
|---|---|---|---|
| T1 | Entire site blocked | `robots.txt` `Disallow: /` + `noindex,nofollow` on 201/201 | Intentional for a preview, but **both** must flip at launch. Keep the preview on a separate noindexed deploy. |
| T2 | No canonical tags | 0/201 pages; `/x` and `/x.html` both return 200 | Duplicate URLs, split signals. |
| T3 | Sitemap wrong | 45/201 URLs, `.html` variants, foreign domain, no `lastmod` | Google would crawl the non-linked variants and miss 156 pages. |
| T4 | Zero structured data | 0 JSON-LD, 0 microdata | No LocalBusiness/HVACBusiness, Service, FAQPage, BreadcrumbList, Organization or WebSite markup, so no rich-result or entity signals for AI overviews. |
| T5 | No social or meta basics | 0 `og:*`/`twitter:*`, no `<link rel=icon>`, no `theme-color`, no manifest | Ugly shares, no brand in SERP favicons. |
| T6 | Titles | 83/201 titles > 60 chars; 188 titles end "\| Repair Experts Preview"; casing inconsistent ("Refrigerator repair…" vs "Cooktop Repair…"); broken `/south-vista` title | Truncation, "Preview" in SERPs. |
| T7 | Meta descriptions | 58 > 160 chars; templated; hedging copy ("Scope and availability require confirmation", "ZIP coverage awaiting approval"); grammar "a ac", "a oven" | Weak CTR. |
| T8 | H1 vs title mismatch | 9 of 10 primary hubs: title "Appliance & HVAC Repair in X" vs H1 "Appliance Repair in X". The 14 draft/boundary hubs: title "Appliance Repair Planning in X" or "X Optional Boundary Review" vs H1 "Appliance Repair in X". The home H1 uses `<br>`, so textContent reads "RepairFor" | Mixed relevance signals. |
| T9 | Netlify script after `</html>` | `<script async src="/.netlify/scripts/hud…">` appended after the closing tag | Invalid HTML; 11.5 KB JS; UI overlay. |
| T10 | Default 404 | Netlify's generic page | Dead end. |
| T11 | No breadcrumbs | 0 pages | Weak hierarchy signals on a 3-level site. |
| T12 | Assets not cache-busted | `max-age=0, must-revalidate` on CSS, JS and images | Repeat-visit revalidation round trips. |
| T13 | No NAP / GBP / map | address, phone and map are all placeholders | Without these, there is no local-pack signal at all. |
| T14 | Brand-new domain | registered 2026-02-02, not serving | Zero links or history, so content quality and GBP must carry the launch. |

---

## 7. Content and on-page SEO problems

1. **Thin content everywhere.** Main-content words: service pages 98–101; generated city pages avg 127 (min 115); legacy 161–172; hubs 153–264; About 28; Reviews 19; Privacy 41; Terms 35. No page explains symptoms → likely causes, brands served, cost factors, or repair-vs-replace (competitor depth benchmarks belong to the competitor-research track).
2. **Near-duplicate / doorway pattern.** The 7 service pages have 0.91 average 5-gram Jaccard similarity (min 0.87). The 156 generated pages, after removing the city name, are 0.69–0.72 similar within each service. Across all 156 there are only **49 distinct long sentences**: 7 service blocks, plus about 20 city access lines, plus boilerplate. Each page gets ~15–20 words that depend on the city, and that sentence is identical across the city's 7 service pages. This matches Google's "doorway pages" and "scaled content abuse" spam-policy patterns, and it risks a site-wide quality demotion on a new domain.
3. **Relevance bugs from the rotation.** Laundry-closet advice on Rancho Peñasquitos refrigerator, oven, cooktop and dishwasher pages. "Main kitchen, an island or a second cooking area" on Solana Beach washer/dryer pages. "Panel-ready unit" on Encinitas washer/dryer pages.
4. **Copy that undermines itself.** 5.6 % of all body words are hedges (approval, candidate, preview, draft, pending, confirm…). Examples: "No local office, arrival time, technician location or completed work here is claimed"; "Is Poway an approved service area? → No. This is an editorial planning page." Even with placeholders filled, this tone kills E-E-A-T and conversion.
5. **No E-E-A-T.** No people, no licence numbers, no photos of real work, no reviews, no years in business, no warranty, no pricing guidance, no author or technician bios, no case studies.
6. **Missing topical depth.** No symptom → cause content (e.g. "Sub-Zero not cooling", "Bosch dishwasher E24", "Samsung ice maker"), no brand pages despite an 11-brand list, no error-code content, no "repair vs replace" or cost content, no HVAC-specific content (heat pumps, mini-splits, thermostats, refrigerant), no seasonal content (Santa Ana heat, coastal salt corrosion on condensers).
7. **Keyword targeting gaps.** No page targets the head terms "appliance repair San Diego" or "HVAC repair San Diego" with depth. `/san-diego` (153 words, 2 inlinks) competes weakly with `/` for the same intent. There are no brand + city pages ("Sub-Zero repair San Diego", "Viking repair La Jolla"). These are an obvious opportunity given the 11-brand list and the affluent coastal areas targeted (Rancho Santa Fe, La Jolla, Del Mar), but they need validating with keyword data.
8. **Cannibalisation.** `/rancho-penasquitos-washer-dryer-repair` vs `-washer-repair` and `-dryer-repair`; `/` vs `/san-diego`; `/luxury-appliances` vs 23 `*-built-in-refrigerator-repair` pages, whose H1 says "Built-In & Luxury Appliance Repair".
9. **Images contribute nothing to SEO.** 7 `<img>` tags exist, all on the home page, all with the identical alt "Illustrative appliance service image". They look AI-generated (the dishwasher door geometry is visibly wrong) and show generic products, not this team. 194/201 pages have zero images.

---

## 8. Internal linking problems

- Main nav items point to **home-page anchors** (`/#appliances`, `/#cooling`, `/#heating`, `/#areas`), 201× each. No nav link reaches a service page, `/san-diego` or a hub.
- Link equity is upside down. `/about`, `/reviews`, `/privacy`, `/terms` and `/service-areas` get links from all 201 pages (footer), while `/san-diego` gets 2, `/ac-repair` and `/heating-furnace` 25 each, `/luxury-appliances` 29, and **each of the 156 generated pages exactly 1** (its hub).
- Click depth: 1 page at depth 0, 23 at depth 1, 79 at depth 2, 98 at depth 3.
- Generic anchors: "Book a repair" ×416 site-wide, "Candidate areas" ×375, "Preview a repair request" ×174, "Equipment guide" ×162, "Read the candidate guide".
- No cross-links between sibling cities (nearby areas), between related services (oven ↔ cooktop), or from service pages to the local pages beyond the 0–2 legacy chips.
- The only external links go to Rome2Rio and Travelmath route examples, which leak authority to irrelevant sites and expose internal planning.

---

## 9. Performance

### 9.1 Playwright lab runs (cold cache, median of 3)

Desktop is 1366×900 unthrottled. Mobile is a Moto G4 profile with 1.6 Mbps down / 750 kbps up / 150 ms RTT and 4× CPU throttle.

| Profile | Page | TTFB | FCP | LCP | CLS | Load | Requests | Total transfer | JS | CSS | Images | HTML (decoded) | DOM nodes | LCP element |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop | `/` | 109 ms | 280 ms | 444 ms | 0.000 | 396 ms | 11 | 405.8 KB | 12.1 KB | 4.6 KB | 384.5 KB | 13.4 KB | 280 | `section.hero` (CSS background) |
| desktop | `/refrigerator` | 106 ms | 256 ms | 256 ms | 0.000 | 267 ms | 4 | 18.7 KB | 12.1 KB | 4.6 KB | 0 | 3.6 KB | 64 | `p` text |
| desktop | `/del-mar` | 114 ms | 232 ms | 232 ms | 0.000 | 235 ms | 4 | 19.4 KB | 12.1 KB | 4.6 KB | 0 | 5.5 KB | 101 | `div.pending` "CANDIDATE PAGE…" |
| desktop | `/del-mar-cooktop-repair` | 108 ms | 244 ms | 244 ms | 0.000 | 260 ms | 4 | 18.5 KB | 12.0 KB | 4.6 KB | 0 | 3.4 KB | 59 | `h1` |
| desktop | `/service-areas` | 112 ms | 276 ms | 276 ms | 0.000 | 410 ms | 4 | 19.4 KB | 12.0 KB | 4.6 KB | 0 | 5.9 KB | 125 | `div.pending` |
| desktop | `/contact` | 125 ms | 288 ms | 288 ms | 0.000 | 379 ms | 4 | 18.7 KB | 12.0 KB | 4.6 KB | 0 | 3.7 KB | 69 | `h1` |
| mobile | `/` | 233 ms | 668 ms | **2084 ms** | 0.000 | 2049 ms | 10 | 317.2 KB | 12.0 KB | 4.6 KB | 284.7 KB | 13.4 KB | 280 | `section.hero` (CSS background) |
| mobile | `/refrigerator` | 212 ms | 552 ms | 552 ms | 0.000 | 623 ms | 4 | 18.6 KB | 12.0 KB | 4.6 KB | 0 | 3.6 KB | 64 | `p.lead` |
| mobile | `/del-mar` | 216 ms | 588 ms | 588 ms | 0.000 | 655 ms | 5 | 30.4 KB | 12.0 KB | 4.6 KB | 0 | 5.5 KB | 101 | `div.pending` |
| mobile | `/del-mar-cooktop-repair` | 214 ms | 604 ms | 604 ms | 0.000 | 691 ms | 5 | 29.7 KB | 12.0 KB | 4.6 KB | 0 | 3.4 KB | 59 | `p` |
| mobile | `/service-areas` | 205 ms | 584 ms | 584 ms | 0.000 | 679 ms | 4 | 19.5 KB | 12.1 KB | 4.5 KB | 0 | 5.9 KB | 125 | `div.pending` |
| mobile | `/contact` | 205 ms | 584 ms | 584 ms | 0.000 | 694 ms | 5 | 29.8 KB | 12.0 KB | 4.6 KB | 0 | 3.7 KB | 69 | `div.pending` |

JS per page is `app.js` (370 B raw, ~0.8 KB transferred) plus the Netlify HUD (≈11.5 KB, 93 % of JS). There are no web fonts: the final CSS layer sets `Arial, Helvetica, sans-serif`. Measured CLS is ≈0.0001.

### 9.2 Lighthouse 12, mobile preset

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 97 | 95 | 100 | 66 | 0.9 s | 2.3 s | 140 ms | 0.003 | 407 KiB |
| `/refrigerator` | 100 | 100 | 100 | 63 | 0.8 s | 1.0 s | 0 ms | 0 | 43 KiB |
| `/del-mar-cooktop-repair` | 100 | 100 | 100 | 63 | 0.9 s | 1.1 s | 60 ms | 0 | 43 KiB |

SEO < 70 is only because of `is-crawlable` (noindex). Failing or weak audits on `/`:
- `lcp-discovery-insight`: the LCP is `hero-original.webp` (1400×933, 145 KB) loaded as a CSS `background`. It isn't discoverable in the HTML, has no `fetchpriority=high` and no preload.
- `uses-responsive-images`: est. 130 KiB savings. Five 502×502 webp files (33–79 KB) are displayed at 164×164.
- `image-delivery-insight`: est. 197 KiB savings.
- `render-blocking-insight`: `style.css` (16.1 KB raw / 4.6 KB br) blocks render; there is no critical CSS inlining.
- `cache-insight`: `max-age=0` on static assets.
- `color-contrast`: `.system-art p` is #777 on #fff at 13 px, which is 4.47:1 (needs 4.5:1).

### 9.3 Code-quality notes that affect speed and maintainability

- `style.css` is three stacked redesigns. Comments are `/* Residential repair visual refresh */` and `/* Visual reference rebuild: pale photographic canvas, red pills, centered editorial rhythm. */`. `.wrap` is redefined 18×, `.button` 15×, `h2{` 12×, `nav{` 8×, `.hero .wrap{` 7×. Most of the CSS is dead or overridden.
- Inline `style=""` attributes on inner pages (e.g. `<div class="eyebrow" style="color:#287e79">`).
- Asset paths are relative (`href="style.css"`, `src="assets/…"`). They only work because every page sits at the root.
- **Takeaway:** the speed is a by-product of having no content or imagery. The rebuild must keep these budgets while adding real photos, motion and depth. A sensible target is ≤100 KB critical path, LCP image preloaded with `fetchpriority=high`, AVIF/WebP `srcset`, fingerprinted assets with `immutable` caching, and the Netlify badge removed.

---

## 10. Accessibility problems

| # | Issue | Evidence |
|---|---|---|
| A1 | **No mobile navigation.** `nav .desktop{display:none}` below 760 px, with no hamburger or `aria-expanded` control | On iPhone 13 the header shows only the wordmark + "[SITE 1 PHONE]" + "Contact Us" (home), or the wordmark + "Call [SITE 1 PHONE]" (inner pages). Appliances, Cooling, Heating, Service areas and About are unreachable from the header. |
| A2 | Contrast failure | `#cooling/#heating .system-art p`: #777 on #fff, 13 px, 4.47:1 (axe serious, 2 nodes) |
| A3 | Content outside landmarks | `.notice` bar, `.quick-contact`, `.mobile` sticky bar, and the "Candidate local repair guides" `<section>` outside `<main>` on service pages (axe `region`) |
| A4 | Heading order | `/service-areas` jumps H1 → H3 (cards); home uses H3 "Appliance Repair" as a group title at the same level as its card H3s |
| A5 | No skip link | 0 pages; a sticky header plus 6+ nav items precede content |
| A6 | Small targets | Footer links are 19 px tall; the SMS checkbox is 13×13 px; "Explore cooling repair" is 180×19 (12–13 targets < 24 px on home) |
| A7 | Fake buttons | "Call" controls are `<button>` elements that fire `alert()`, not `tel:` links, so they can't be used by voice/assistive "call" actions |
| A8 | Identical, meaningless alt text | 7/7 images: "Illustrative appliance service image" |
| A9 | Form | ZIP has no `autocomplete="postal-code"`; no visible required-field indicator; result message only via `role=status` after JS; SMS checkbox label is a placeholder |
| A10 | Overlays | The Netlify iframe (64 px, fixed) covers the right half of the mobile sticky bar ("Book a repair") and overlaps the desktop quick-contact stack |

`prefers-reduced-motion` is present in CSS (1 media query), which is good. `lang="en"` is set and inputs have `<label for>`.

---

## 11. UX and visual-design problems

- **Not portfolio-grade.** It is a stock "trade template": Arial, centred text, red pill buttons, a navy footer and circular-cropped stock photos. Nothing reads as San Diego, premium or crafted. Inner pages (194 of 201) are plain text columns with no imagery, illustration, iconography, motion or visual hierarchy beyond H2s and chips (see the desktop screenshots of `/del-mar`, `/del-mar-cooktop-repair` and `/refrigerator`).
- **Hero.** The photo (technician at an AC condenser) sits under an 84–86 % white overlay, so it reads as a grey wash. The H1 is 29 px on mobile and 34 px on desktop, unusually small for a hero. The H1 says "Appliance & HVAC Repair For Your San Diego Home", which isn't differentiated.
- **Mobile fold** (iPhone 13, 390×664 CSS px viewport). The notice bar (46 px), contact strip and nav occupy y=0–156 px (the hero photo starts behind them). The H1 spans y≈201–361 px over 4 lines. The only hero CTA sits at y≈524–577 px, directly above the sticky bar (y≈598–664), and the Netlify badge covers the sticky bar's second button ("Book a repair").
- **Length and repetition.** The home page is 12,600 CSS px tall on mobile and 8,308 px on desktop, with **21 CTAs** (11 "Book/Request/Contact" links, 9 "Call" buttons). There are 4 identical "Book a repair / Call now" pairs in a row.
- **Grid gaps.** 5 service cards in a 3-column grid leave an empty slot. AC and heating are shown as separate full-width bands with circle photos, which is inconsistent with the appliance cards.
- **Inconsistent header CTA.** The home header says "Contact Us" (anchor to the form); inner pages say "Call [SITE 1 PHONE]", and there is no "Book" button in the inner-page header. The desktop home has a floating right-edge "Call Now / Book A Repair" stack that inner pages lack.
- **Brand.** The wordmark is plain text "APPLIANCE & HVAC / REPAIR EXPERTS": no logo, no colour identity, a generic exact-match name. There is no favicon link.
- **Information scent.** City hubs hide the 7 local service links at the bottom under "Repair services by appliance". The "Explore the proposed repair menu" chips go to the generic San Diego service pages, not the local ones.
- **Internal memos exposed to users:** `/premium-service-candidates` ("High-end repair ideas, not approved claims."), mileage references to Rome2Rio and Travelmath, and "Do not advertise them as covered without a separate operational decision."

---

## 12. Conversion problems

1. **No way to contact the business.** 0 `tel:` links, every "Call" opens an alert, the form posts nowhere, and there is no email, SMS or chat. The privacy draft lists "email/CRM/Zapier/Quo" as intended integrations, but none are wired.
2. **No trust stack.** No reviews (the `/reviews` page is one placeholder sentence), no star rating, no review count, no licence or registration numbers, no insurance, no warranty, no years in business, no technician faces, no real job photos, no brand-experience proof, no guarantees.
3. **No price anchor.** The diagnostic/service-call fee is a placeholder. The rebuild needs a slot for a published fee (and whether it is credited toward the repair), but the value and terms must come from the owner.
4. **No urgency or availability.** "Same-day service is not guaranteed", and there are no hours, no "next available" slot and no emergency messaging for AC in heat waves or heating failures.
5. **Form friction and missing data.** No appliance/system selector, no brand field, no model-photo upload, no email, and preferred time is only Morning/Afternoon. There is no multi-step flow or progress cue, and there is a 7th field (SMS consent) with placeholder text.
6. **Hedging copy on every page.** "Candidate", "draft", "not confirmed", "No arrival time… is promised", "Is Poway an approved service area? → No." That is the opposite of reassurance.
7. **No conversion tracking hooks.** No analytics, no call tracking, no form events (expected for a preview, but the rebuild must plan GA4/GTM-less tracking, Quo call tracking and Netlify Forms or a webhook).

---

## 13. Keep vs throw away

### Keep (content and structure worth carrying into the Astro rebuild)

1. **Service taxonomy.** Refrigerator · Washer · Dryer · Dishwasher · Oven/Range · Cooktop (incl. induction) · Built-in & luxury (panel-ready, integrated, column refrigeration) · AC/cooling repair · Heating/furnace repair. Plus the "under review" ideas: wine coolers, undercounter ice makers, freezers, steam ovens, wall ovens. Merge the hubs to match the split local pages, or vice versa: pick one granularity.
2. **Area tiering and data.** The 10 launch areas, 11 north-area drafts, 3 boundary areas, 4 ZIP-review candidates and 3 exclusions (§5). Keep the **La Jolla origin and ~30-mile road-distance boundary** as an internal coverage rule, and turn it into a public **ZIP-checker** UI rather than prose.
3. **Repair-first positioning.** "Repair, not replacement", "This site is focused on repair", no installs. It is a clear differentiator and a strong headline angle ("A repair starts with understanding the problem, not guessing at a replacement.").
4. **The 3-step process.** Request → Confirm → Decide, and the "Before you authorize a repair" checklist (confirm the diagnostic fee, ask what labour/parts are included, review the written warranty). It is good transparency content and good HowTo-ish structure.
5. **Symptom-intake copy (§4.6, §4.7).** The 7 per-service "what to include" paragraphs, the 6 legacy 3-bullet checklists, and the per-service FAQs (ice-maker, induction codes, door locked, dual fuel, vent warning, panel-ready). Expand them into a real **guided intake form** (appliance → symptom → brand/model → photo → ZIP) and into symptom sections on service pages.
6. **Genuinely local access tips (§4.9).** Gates and HOA visitor procedures (Rancho Santa Fe, Fairbanks Ranch, Rancho Bernardo), condo freight elevators (UTC, La Jolla), stacked laundry closets (4S Ranch, Rancho Peñasquitos, Torrey Hills), custom cabinetry and panel-ready units (RSF, Encinitas, Olivenhain, Pacific Highlands Ranch), secondary/detached kitchens (Olivenhain), mailing-city vs neighbourhood ZIP confusion (Carlsbad, 4S Ranch). Use them **per city, once**, and match them to the right appliance.
7. **Brand list** (Sub-Zero, Wolf, Viking, Thermador, Miele, Dacor, Bosch, Samsung, LG, Whirlpool, GE) as the seed for brand pages and brand × symptom content, with the no-affiliation disclaimer.
8. **Home FAQ topics** (same-day? what to prepare? do you install HVAC? warranty?) and the trust-card slots (registration, service terms, real reviews). Keep the slots and fill them with real data.
9. **Safety guidance** ("Do not pull a built-in appliance out yourself", "do not remove panels", "do not put private codes in a web form"). It builds trust and is a nice E-E-A-T touch.
10. **Technical baselines worth preserving:** static HTML, almost no JS, system-font speed, `lang`, labelled inputs, `prefers-reduced-motion`, sticky mobile call/book bar (concept), Netlify pretty URLs with trailing-slash 301s, HTTPS+HSTS.
11. **Six hand-built hero images** as placeholders only (502 px webp). Replace them with real job photography as soon as possible.

### Throw away

1. All "DESIGN PREVIEW / CANDIDATE / DRAFT / OPTIONAL ONLY / not confirmed / approval pending" language (2,374 hedge words), the notice bar, and the "Non-operational design prototype" footer line.
2. **The 156 generated city × service pages as they exist** and the duplicate legacy pages. Replace them with a smaller set of substantive local pages: strong city hubs plus city × service pages only where we can write genuinely distinct content and the demand justifies it. Redirect or 410 the rest.
3. `/premium-service-candidates` (internal memo), the Rome2Rio/Travelmath outbound links, the mileage prose and the "Excluded from the standard plan" public copy. Move them into internal docs and the ZIP checker.
4. The current service-page template (98 words, 91 % duplicated) and the hub template ("Confirm coverage before scheduling… no local office… is claimed").
5. The stacked 3-layer `style.css`, inline styles, Arial-only typography, red-pill/navy generic visual system, white-washed hero and circle-cropped photos.
6. Fake call buttons (`<button data-call>` + `alert()`) and the non-submitting demo form, replaced by `tel:` links (Quo number) and a real multi-step form (Netlify Forms or a webhook → Zapier/CRM).
7. Nav links to home anchors (`/#appliances`…). Replace them with a real IA (Services mega-menu, Areas, Brands, Reviews, About, Book) and a working mobile menu.
8. `.html` duplicate URLs, the foreign-domain `.html` sitemap, the missing canonicals and the default Netlify 404. Replace them with an auto-generated sitemap, self-canonicals, a custom 404 and a redirect map.
9. The Netlify "Powered by" HUD injection (custom domain / paid tier / disable), and `max-age=0` on static assets.
10. Generic anchors ("Equipment guide", "Candidate areas", "Read the candidate guide") and the upside-down footer link equity.
11. Placeholder pages `/about` (28 words) and `/reviews` (19 words) in their current form. Rebuild them as rich E-E-A-T pages once the owner supplies facts.

---

## Appendix 1: Per-page data (all 201 URLs)

Global facts that are identical on every page, so they are not repeated per row:
- Status 200; robots meta `noindex,nofollow`; **canonical: none**; **schema: none**; OG/Twitter: none; `lang="en"`; one H1 per page.
- Images: none, except `/` (7 `<img>`, webp, 502×502 shown at 164×164 or 300×300, all `alt="Illustrative appliance service image"`, `loading="lazy"`, width/height set) plus the CSS background `hero-original.webp` (1400×933, 145 KB).
- Every page also carries the global nav (5 anchor links + wordmark + call button), the footer (6 links) and the mobile bar (1 link). These are included in "Int".

### A. Core, service, hub and legacy pages (45 pages)

Columns: Words = main-content words / whole-body words. Int = unique internal link targets on the page. In = number of other pages linking to it. Img = `<img>` count (format/alt).

| URL | Title (chars) | Meta description (chars) | H1 | H2s | Words | Int | In | Img |
|---|---|---|---|---|---|---|---|---|
| `/` | Appliance & HVAC Repair in San Diego \| Repair Experts (53) | Appliance and HVAC repair service preview for San Diego. Explore proposed services and request a repair. (104) | Appliance & HVAC Repair`<br>`For Your San Diego Home | Repair Services For Everyday Home Essentials · Residential Cooling Repair · Residential Heating Repair · Confidence should come from facts. · From the first detail to an informed decision. · The right estimate starts with the right details. · San Diego and nearby communities. · Check your brand before you book. · A little clarity goes a long way. · Make room for a working home. · Start With A Repair Request | 723/801 | 29 | 200 | 7× webp, alt="Illustrative appliance service image" |
| `/about` | About Appliance & HVAC Repair Experts \| Repair Experts (54) | About Appliance & HVAC Repair Experts preview. Owner approval required before launch. (85) | About Appliance & HVAC Repair Experts | — | 28/96 | 11 | 200 | 0 |
| `/refrigerator` | Refrigerator repair in San Diego \| Appliance & HVAC Repair Experts (66) | Learn what to prepare for a refrigerator repair request in San Diego. Scope and availability require confirmation. (114) | Refrigerator repair in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 98/190 | 14 | 36 | 0 |
| `/washer-dryer` | Washer & dryer repair in San Diego \| Appliance & HVAC Repair Experts (68) | Learn what to prepare for a washer & dryer repair request in San Diego. Scope and availability require confirmation. (116) | Washer & dryer repair in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 100/190 | 13 | 60 | 0 |
| `/dishwasher` | Dishwasher repair in San Diego \| Appliance & HVAC Repair Experts (64) | Learn what to prepare for a dishwasher repair request in San Diego. Scope and availability require confirmation. (112) | Dishwasher repair in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 98/185 | 13 | 36 | 0 |
| `/oven-range-cooktop` | Oven, range & cooktop repair in San Diego \| Appliance & HVAC Repair Experts (75) | Learn what to prepare for a oven, range & cooktop repair request in San Diego. Scope and availability require confirmation. (123) | Oven, range & cooktop repair in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 101/189 | 13 | 59 | 0 |
| `/luxury-appliances` | Built-in & luxury appliances in San Diego \| Appliance & HVAC Repair Experts (75) | Learn what to prepare for a built-in & luxury appliances request in San Diego. Scope and availability require confirmation. (123) | Built-in & luxury appliances in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 100/190 | 13 | 29 | 0 |
| `/contact` | Book a Repair \| Appliance & HVAC Repair Experts (47) | Preview a repair request form for San Diego appliance and HVAC service. (71) | Let’s start with what’s wrong. | — | 81/149 | 11 | 200 | 0 |
| `/ac-repair` | AC repair in San Diego \| Appliance & HVAC Repair Experts (56) | Learn what to prepare for a ac repair request in San Diego. Scope and availability require confirmation. (104) | AC repair in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 98/182 | 12 | 25 | 0 |
| `/heating-furnace` | Heating & furnace repair in San Diego \| Appliance & HVAC Repair Experts (71) | Learn what to prepare for a heating & furnace repair request in San Diego. Scope and availability require confirmation. (119) | Heating & furnace repair in San Diego | Help us understand the issue. · Before work begins · Request a repair · Candidate local repair guides | 100/184 | 12 | 25 | 0 |
| `/reviews` | Customer Reviews \| Repair Experts (33) | Customer Reviews preview. Owner approval required before launch. (64) | Customer Reviews | — | 19/87 | 11 | 200 | 0 |
| `/san-diego` | Appliance & HVAC Repair in San Diego \| Repair Experts Preview (61) | Candidate San Diego guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (105) | Appliance & HVAC repair in San Diego | Useful details for your inquiry · Explore the proposed repair menu · Confirm coverage before scheduling | 153/221 | 18 | 2 | 0 |
| `/del-mar` | Appliance & HVAC Repair in Del Mar \| Repair Experts Preview (59) | Candidate Del Mar guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (103) | Appliance Repair in Del Mar | Useful details for your inquiry · Focused repair guides · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 258/326 | 25 | 9 | 0 |
| `/solana-beach` | Appliance & HVAC Repair in Solana Beach \| Repair Experts Preview (64) | Candidate Solana Beach guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (108) | Appliance Repair in Solana Beach | Useful details for your inquiry · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 216/284 | 25 | 9 | 0 |
| `/rancho-santa-fe` | Appliance & HVAC Repair in Rancho Santa Fe \| Repair Experts Preview (67) | Candidate Rancho Santa Fe guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (111) | Appliance Repair in Rancho Santa Fe | Useful details for your inquiry · Focused repair guides · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 243/311 | 26 | 9 | 0 |
| `/encinitas` | Appliance & HVAC Repair in Encinitas \| Repair Experts Preview (61) | Candidate Encinitas guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (105) | Appliance Repair in Encinitas | Useful details for your inquiry · Focused repair guides · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 240/308 | 25 | 9 | 0 |
| `/carlsbad` | Appliance & HVAC Repair in Carlsbad \| Repair Experts Preview (60) | Candidate Carlsbad guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (104) | Appliance Repair in Carlsbad | Useful details for your inquiry · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 214/282 | 25 | 9 | 0 |
| `/carmel-valley` | Appliance & HVAC Repair in Carmel Valley \| Repair Experts Preview (65) | Candidate Carmel Valley guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (109) | Appliance Repair in Carmel Valley | Useful details for your inquiry · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 214/282 | 25 | 9 | 0 |
| `/la-jolla` | Appliance & HVAC Repair in La Jolla \| Repair Experts Preview (60) | Candidate La Jolla guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (104) | Appliance Repair in La Jolla | Useful details for your inquiry · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 214/282 | 26 | 9 | 0 |
| `/rancho-bernardo` | Appliance & HVAC Repair in Rancho Bernardo \| Repair Experts Preview (67) | Candidate Rancho Bernardo guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (111) | Appliance Repair in Rancho Bernardo | Useful details for your inquiry · Focused repair guides · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 233/301 | 25 | 9 | 0 |
| `/rancho-penasquitos` | Appliance & HVAC Repair in Rancho Peñasquitos \| Repair Experts Preview (70) | Candidate Rancho Peñasquitos guide: request preparation, proposed repair links and ZIP coverage awaiting approval. (114) | Appliance Repair in Rancho Peñasquitos | Useful details for your inquiry · Focused repair guides · Explore the proposed repair menu · Confirm coverage before scheduling · Repair services by appliance | 241/309 | 26 | 10 | 0 |
| `/service-areas` | Proposed San Diego Service Areas \| Repair Experts Preview (57) | Ten candidate area hubs and an expansion shortlist, with ZIP coverage not yet confirmed. (88) | Proposed San Diego service areas | Additional north-area draft guides · Optional boundary drafts · Other candidates awaiting ZIP review · Excluded from the standard plan | 296/364 | 35 | 200 | 0 |
| `/privacy` | Privacy Policy \| Repair Experts (31) | Privacy Policy preview. Owner approval required before launch. (62) | Privacy Policy | — | 41/109 | 11 | 200 | 0 |
| `/terms` | Terms of Service \| Repair Experts (33) | Terms of Service preview. Owner approval required before launch. (64) | Terms of Service | — | 35/103 | 11 | 200 | 0 |
| `/del-mar-refrigerator-repair` | Refrigerator repair in Del Mar \| Repair Experts Preview (55) | Proposed refrigerator repair guide for Del Mar: symptoms, preparation and eligibility pending confirmation. (107) | Refrigerator repair in Del Mar | Prepare your refrigerator repair inquiry · What makes this inquiry specific? · Before scheduling in Del Mar · Related information | 161/229 | 14 | 2 | 0 |
| `/rancho-bernardo-refrigerator-repair` | Refrigerator repair in Rancho Bernardo \| Repair Experts Preview (63) | Proposed refrigerator repair guide for Rancho Bernardo: symptoms, preparation and eligibility pending confirmation. (115) | Refrigerator repair in Rancho Bernardo | Prepare your refrigerator repair inquiry · What makes this inquiry specific? · Before scheduling in Rancho Bernardo · Related information | 163/231 | 14 | 2 | 0 |
| `/premium-service-candidates` | High-End Appliance Service Suggestions \| Repair Experts Preview (63) | Separate premium appliance repair suggestions from an owner-approved service and brand list. (92) | High-end repair ideas, not approved claims. | Approved list · Suggestions to review separately · Candidate brands from the brief · Information needed before approval | 151/219 | 13 | 37 | 0 |
| `/rancho-penasquitos-washer-dryer-repair` | Washer & dryer repair in Rancho Peñasquitos \| Repair Experts Preview (68) | Proposed washer & dryer repair guide for Rancho Peñasquitos: symptoms, preparation and eligibility pending confirmation. (120) | Washer & dryer repair in Rancho Peñasquitos | Prepare your washer & dryer repair inquiry · What makes this inquiry specific? · Before scheduling in Rancho Peñasquitos · Related information | 170/238 | 14 | 2 | 0 |
| `/encinitas-dishwasher-repair` | Dishwasher repair in Encinitas \| Repair Experts Preview (55) | Proposed dishwasher repair guide for Encinitas: symptoms, preparation and eligibility pending confirmation. (107) | Dishwasher repair in Encinitas | Prepare your dishwasher repair inquiry · What makes this inquiry specific? · Before scheduling in Encinitas · Related information | 167/235 | 14 | 2 | 0 |
| `/del-mar-oven-repair` | Oven repair in Del Mar \| Repair Experts Preview (47) | Proposed oven repair guide for Del Mar: symptoms, preparation and eligibility pending confirmation. (99) | Oven repair in Del Mar | Prepare your oven repair inquiry · What makes this inquiry specific? · Before scheduling in Del Mar · Related information | 165/233 | 14 | 2 | 0 |
| `/rancho-santa-fe-built-in-refrigerator-repair` | Built-in refrigerator repair in Rancho Santa Fe \| Repair Experts Preview (72) | Proposed built-in refrigerator repair guide for Rancho Santa Fe: symptoms, preparation and eligibility pending confirmation. (124) | Built-in refrigerator repair in Rancho Santa Fe | Prepare your built-in refrigerator repair inquiry · What makes this inquiry specific? · Before scheduling in Rancho Santa Fe · Related information | 172/240 | 14 | 3 | 0 |
| `/poway` | Appliance Repair Planning in Poway \| Repair Experts Preview (59) | Draft Poway area guide: refrigerator symptoms, preparation and road-route coverage checks still pending. (104) | Appliance Repair in Poway | Refrigerator symptoms · Before a real service request · Useful repair guides · Repair services by appliance | 221/289 | 22 | 8 | 0 |
| `/san-marcos` | Appliance Repair Planning in San Marcos \| Repair Experts Preview (64) | Draft San Marcos area guide: laundry cycle problems, preparation and road-route coverage checks still pending. (110) | Appliance Repair in San Marcos | Laundry cycle problems · Before a real service request · Useful repair guides · Repair services by appliance | 229/297 | 22 | 8 | 0 |
| `/cardiff-by-the-sea` | Appliance Repair Planning in Cardiff-by-the-Sea \| Repair Experts Preview (72) | Draft Cardiff-by-the-Sea area guide: dishwasher cycle details, preparation and road-route coverage checks still pending. (120) | Appliance Repair in Cardiff-by-the-Sea | Dishwasher cycle details · Before a real service request · Useful repair guides · Repair services by appliance | 224/292 | 22 | 8 | 0 |
| `/leucadia` | Appliance Repair Planning in Leucadia \| Repair Experts Preview (62) | Draft Leucadia area guide: cooking appliance controls, preparation and road-route coverage checks still pending. (112) | Appliance Repair in Leucadia | Cooking appliance controls · Before a real service request · Useful repair guides · Repair services by appliance | 231/299 | 22 | 8 | 0 |
| `/olivenhain` | Appliance Repair Planning in Olivenhain \| Repair Experts Preview (64) | Draft Olivenhain area guide: built-in appliance identification, preparation and road-route coverage checks still pending. (121) | Appliance Repair in Olivenhain | Built-in appliance identification · Before a real service request · Useful repair guides · Repair services by appliance | 227/295 | 22 | 8 | 0 |
| `/fairbanks-ranch` | Appliance Repair Planning in Fairbanks Ranch \| Repair Experts Preview (69) | Draft Fairbanks Ranch area guide: separate refrigerator and freezer inquiries, preparation and road-route coverage checks still pending. (136) | Appliance Repair in Fairbanks Ranch | Separate refrigerator and freezer inquiries · Before a real service request · Useful repair guides · Repair services by appliance | 233/301 | 22 | 8 | 0 |
| `/4s-ranch` | Appliance Repair Planning in 4S Ranch \| Repair Experts Preview (62) | Draft 4S Ranch area guide: stacked laundry equipment, preparation and road-route coverage checks still pending. (111) | Appliance Repair in 4S Ranch | Stacked laundry equipment · Before a real service request · Useful repair guides · Repair services by appliance | 227/295 | 22 | 8 | 0 |
| `/torrey-hills` | Appliance Repair Planning in Torrey Hills \| Repair Experts Preview (66) | Draft Torrey Hills area guide: cooling system observations, preparation and road-route coverage checks still pending. (117) | Appliance Repair in Torrey Hills | Cooling system observations · Before a real service request · Useful repair guides · Repair services by appliance | 230/298 | 21 | 8 | 0 |
| `/sorrento-valley` | Appliance Repair Planning in Sorrento Valley \| Repair Experts Preview (69) | Draft Sorrento Valley area guide: residential request details, preparation and road-route coverage checks still pending. (120) | Appliance Repair in Sorrento Valley | Residential request details · Before a real service request · Useful repair guides · Repair services by appliance | 230/298 | 22 | 8 | 0 |
| `/pacific-highlands-ranch` | Appliance Repair Planning in Pacific Highlands Ranch \| Repair Experts Preview (77) | Draft Pacific Highlands Ranch area guide: oven mode-specific symptoms, preparation and road-route coverage checks still pending. (128) | Appliance Repair in Pacific Highlands Ranch | Oven mode-specific symptoms · Before a real service request · Useful repair guides · Repair services by appliance | 230/298 | 22 | 8 | 0 |
| `/utc-university-city` | Appliance Repair Planning in UTC / University City \| Repair Experts Preview (75) | Draft UTC / University City area guide: access and equipment preparation, preparation and road-route coverage checks still pending. (131) | Appliance Repair in University City / UTC | Access and equipment preparation · Before a real service request · Useful repair guides · Repair services by appliance | 240/308 | 22 | 8 | 0 |
| `/escondido` | Escondido Optional Boundary Review \| Repair Experts Preview (59) | Conditional Escondido draft: road-distance examples are not confirmed coverage. Exact ZIP and route review required. (116) | Appliance Repair in Escondido | Why the boundary is conditional · What to verify first · Prepare the equipment details separately · Repair services by appliance | 257/325 | 21 +2 ext | 8 | 0 |
| `/oceanside` | Oceanside Optional Boundary Review \| Repair Experts Preview (59) | Conditional Oceanside draft: road-distance examples are not confirmed coverage. Exact ZIP and route review required. (116) | Appliance Repair in Oceanside | Why the boundary is conditional · What to verify first · Prepare the equipment details separately · Repair services by appliance | 257/325 | 21 +2 ext | 8 | 0 |
| `/south-vista` | South Vista — ZIP review only Optional Boundary Review \| Repair Experts Preview (79) | Conditional South Vista — ZIP review only draft: road-distance examples are not confirmed coverage. Exact ZIP and route review required. (136) | Appliance Repair in South Vista | Why the boundary is conditional · What to verify first · Prepare the equipment details separately · Repair services by appliance | 264/332 | 21 +2 ext | 8 | 0 |

### B. Generated city × service pages (156 pages)

All 156 share the same H2 set: "What to include in the repair request" · "Address and equipment access in {City}" · "Related guides"; 0 images; 4 unique internal link targets in the content area (equipment guide, city hub, `/service-areas`, `/contact`) plus the global nav/footer; exactly 1 inlink each (from their city hub). Meta descriptions follow 7 service templates (see §4.6).

| URL | Title (chars) | Meta desc chars | H1 | Words | In |
|---|---|---|---|---|---|
| `/del-mar-cooktop-repair` | Cooktop Repair in Del Mar \| Repair Experts Preview (50) | 156 | Cooktop Repair in Del Mar | 121/189 | 1 |
| `/del-mar-dishwasher-repair` | Dishwasher Repair in Del Mar \| Repair Experts Preview (53) | 150 | Dishwasher Repair in Del Mar | 127/195 | 1 |
| `/del-mar-washer-repair` | Washer Repair in Del Mar \| Repair Experts Preview (49) | 135 | Washer Repair in Del Mar | 123/191 | 1 |
| `/del-mar-dryer-repair` | Dryer Repair in Del Mar \| Repair Experts Preview (48) | 137 | Dryer Repair in Del Mar | 126/194 | 1 |
| `/del-mar-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Del Mar \| Repair Experts Preview (70) | 167 | Built-In & Luxury Appliance Repair in Del Mar | 127/195 | 1 |
| `/solana-beach-refrigerator-repair` | Refrigerator Repair in Solana Beach \| Repair Experts Preview (60) | 143 | Refrigerator Repair in Solana Beach | 121/189 | 1 |
| `/solana-beach-oven-repair` | Oven & Range Repair in Solana Beach \| Repair Experts Preview (60) | 165 | Oven & Range Repair in Solana Beach | 135/203 | 1 |
| `/solana-beach-cooktop-repair` | Cooktop Repair in Solana Beach \| Repair Experts Preview (55) | 161 | Cooktop Repair in Solana Beach | 124/192 | 1 |
| `/solana-beach-dishwasher-repair` | Dishwasher Repair in Solana Beach \| Repair Experts Preview (58) | 155 | Dishwasher Repair in Solana Beach | 130/198 | 1 |
| `/solana-beach-washer-repair` | Washer Repair in Solana Beach \| Repair Experts Preview (54) | 140 | Washer Repair in Solana Beach | 126/194 | 1 |
| `/solana-beach-dryer-repair` | Dryer Repair in Solana Beach \| Repair Experts Preview (53) | 142 | Dryer Repair in Solana Beach | 129/197 | 1 |
| `/solana-beach-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Solana Beach \| Repair Experts Preview (75) | 172 | Built-In & Luxury Appliance Repair in Solana Beach | 130/198 | 1 |
| `/rancho-santa-fe-refrigerator-repair` | Refrigerator Repair in Rancho Santa Fe \| Repair Experts Preview (63) | 146 | Refrigerator Repair in Rancho Santa Fe | 127/195 | 1 |
| `/rancho-santa-fe-oven-repair` | Oven & Range Repair in Rancho Santa Fe \| Repair Experts Preview (63) | 168 | Oven & Range Repair in Rancho Santa Fe | 141/209 | 1 |
| `/rancho-santa-fe-cooktop-repair` | Cooktop Repair in Rancho Santa Fe \| Repair Experts Preview (58) | 164 | Cooktop Repair in Rancho Santa Fe | 130/198 | 1 |
| `/rancho-santa-fe-dishwasher-repair` | Dishwasher Repair in Rancho Santa Fe \| Repair Experts Preview (61) | 158 | Dishwasher Repair in Rancho Santa Fe | 136/204 | 1 |
| `/rancho-santa-fe-washer-repair` | Washer Repair in Rancho Santa Fe \| Repair Experts Preview (57) | 143 | Washer Repair in Rancho Santa Fe | 132/200 | 1 |
| `/rancho-santa-fe-dryer-repair` | Dryer Repair in Rancho Santa Fe \| Repair Experts Preview (56) | 145 | Dryer Repair in Rancho Santa Fe | 135/203 | 1 |
| `/encinitas-refrigerator-repair` | Refrigerator Repair in Encinitas \| Repair Experts Preview (57) | 140 | Refrigerator Repair in Encinitas | 118/186 | 1 |
| `/encinitas-oven-repair` | Oven & Range Repair in Encinitas \| Repair Experts Preview (57) | 162 | Oven & Range Repair in Encinitas | 132/200 | 1 |
| `/encinitas-cooktop-repair` | Cooktop Repair in Encinitas \| Repair Experts Preview (52) | 158 | Cooktop Repair in Encinitas | 121/189 | 1 |
| `/encinitas-washer-repair` | Washer Repair in Encinitas \| Repair Experts Preview (51) | 137 | Washer Repair in Encinitas | 123/191 | 1 |
| `/encinitas-dryer-repair` | Dryer Repair in Encinitas \| Repair Experts Preview (50) | 139 | Dryer Repair in Encinitas | 126/194 | 1 |
| `/encinitas-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Encinitas \| Repair Experts Preview (72) | 169 | Built-In & Luxury Appliance Repair in Encinitas | 127/195 | 1 |
| `/carlsbad-refrigerator-repair` | Refrigerator Repair in Carlsbad \| Repair Experts Preview (56) | 139 | Refrigerator Repair in Carlsbad | 117/185 | 1 |
| `/carlsbad-oven-repair` | Oven & Range Repair in Carlsbad \| Repair Experts Preview (56) | 161 | Oven & Range Repair in Carlsbad | 131/199 | 1 |
| `/carlsbad-cooktop-repair` | Cooktop Repair in Carlsbad \| Repair Experts Preview (51) | 157 | Cooktop Repair in Carlsbad | 120/188 | 1 |
| `/carlsbad-dishwasher-repair` | Dishwasher Repair in Carlsbad \| Repair Experts Preview (54) | 151 | Dishwasher Repair in Carlsbad | 126/194 | 1 |
| `/carlsbad-washer-repair` | Washer Repair in Carlsbad \| Repair Experts Preview (50) | 136 | Washer Repair in Carlsbad | 122/190 | 1 |
| `/carlsbad-dryer-repair` | Dryer Repair in Carlsbad \| Repair Experts Preview (49) | 138 | Dryer Repair in Carlsbad | 125/193 | 1 |
| `/carlsbad-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Carlsbad \| Repair Experts Preview (71) | 168 | Built-In & Luxury Appliance Repair in Carlsbad | 126/194 | 1 |
| `/carmel-valley-refrigerator-repair` | Refrigerator Repair in Carmel Valley \| Repair Experts Preview (61) | 144 | Refrigerator Repair in Carmel Valley | 120/188 | 1 |
| `/carmel-valley-oven-repair` | Oven & Range Repair in Carmel Valley \| Repair Experts Preview (61) | 166 | Oven & Range Repair in Carmel Valley | 134/202 | 1 |
| `/carmel-valley-cooktop-repair` | Cooktop Repair in Carmel Valley \| Repair Experts Preview (56) | 162 | Cooktop Repair in Carmel Valley | 123/191 | 1 |
| `/carmel-valley-dishwasher-repair` | Dishwasher Repair in Carmel Valley \| Repair Experts Preview (59) | 156 | Dishwasher Repair in Carmel Valley | 129/197 | 1 |
| `/carmel-valley-washer-repair` | Washer Repair in Carmel Valley \| Repair Experts Preview (55) | 141 | Washer Repair in Carmel Valley | 125/193 | 1 |
| `/carmel-valley-dryer-repair` | Dryer Repair in Carmel Valley \| Repair Experts Preview (54) | 143 | Dryer Repair in Carmel Valley | 128/196 | 1 |
| `/carmel-valley-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Carmel Valley \| Repair Experts Preview (76) | 173 | Built-In & Luxury Appliance Repair in Carmel Valley | 129/197 | 1 |
| `/la-jolla-refrigerator-repair` | Refrigerator Repair in La Jolla \| Repair Experts Preview (56) | 139 | Refrigerator Repair in La Jolla | 118/186 | 1 |
| `/la-jolla-oven-repair` | Oven & Range Repair in La Jolla \| Repair Experts Preview (56) | 161 | Oven & Range Repair in La Jolla | 132/200 | 1 |
| `/la-jolla-cooktop-repair` | Cooktop Repair in La Jolla \| Repair Experts Preview (51) | 157 | Cooktop Repair in La Jolla | 121/189 | 1 |
| `/la-jolla-dishwasher-repair` | Dishwasher Repair in La Jolla \| Repair Experts Preview (54) | 151 | Dishwasher Repair in La Jolla | 127/195 | 1 |
| `/la-jolla-washer-repair` | Washer Repair in La Jolla \| Repair Experts Preview (50) | 136 | Washer Repair in La Jolla | 123/191 | 1 |
| `/la-jolla-dryer-repair` | Dryer Repair in La Jolla \| Repair Experts Preview (49) | 138 | Dryer Repair in La Jolla | 126/194 | 1 |
| `/la-jolla-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in La Jolla \| Repair Experts Preview (71) | 168 | Built-In & Luxury Appliance Repair in La Jolla | 127/195 | 1 |
| `/rancho-bernardo-oven-repair` | Oven & Range Repair in Rancho Bernardo \| Repair Experts Preview (63) | 168 | Oven & Range Repair in Rancho Bernardo | 134/202 | 1 |
| `/rancho-bernardo-cooktop-repair` | Cooktop Repair in Rancho Bernardo \| Repair Experts Preview (58) | 164 | Cooktop Repair in Rancho Bernardo | 123/191 | 1 |
| `/rancho-bernardo-dishwasher-repair` | Dishwasher Repair in Rancho Bernardo \| Repair Experts Preview (61) | 158 | Dishwasher Repair in Rancho Bernardo | 129/197 | 1 |
| `/rancho-bernardo-washer-repair` | Washer Repair in Rancho Bernardo \| Repair Experts Preview (57) | 143 | Washer Repair in Rancho Bernardo | 125/193 | 1 |
| `/rancho-bernardo-dryer-repair` | Dryer Repair in Rancho Bernardo \| Repair Experts Preview (56) | 145 | Dryer Repair in Rancho Bernardo | 128/196 | 1 |
| `/rancho-bernardo-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Rancho Bernardo \| Repair Experts Preview (78) | 175 | Built-In & Luxury Appliance Repair in Rancho Bernardo | 129/197 | 1 |
| `/rancho-penasquitos-refrigerator-repair` | Refrigerator Repair in Rancho Peñasquitos \| Repair Experts Preview (66) | 149 | Refrigerator Repair in Rancho Peñasquitos | 122/190 | 1 |
| `/rancho-penasquitos-oven-repair` | Oven & Range Repair in Rancho Peñasquitos \| Repair Experts Preview (66) | 171 | Oven & Range Repair in Rancho Peñasquitos | 136/204 | 1 |
| `/rancho-penasquitos-cooktop-repair` | Cooktop Repair in Rancho Peñasquitos \| Repair Experts Preview (61) | 167 | Cooktop Repair in Rancho Peñasquitos | 125/193 | 1 |
| `/rancho-penasquitos-dishwasher-repair` | Dishwasher Repair in Rancho Peñasquitos \| Repair Experts Preview (64) | 161 | Dishwasher Repair in Rancho Peñasquitos | 131/199 | 1 |
| `/rancho-penasquitos-washer-repair` | Washer Repair in Rancho Peñasquitos \| Repair Experts Preview (60) | 146 | Washer Repair in Rancho Peñasquitos | 127/195 | 1 |
| `/rancho-penasquitos-dryer-repair` | Dryer Repair in Rancho Peñasquitos \| Repair Experts Preview (59) | 148 | Dryer Repair in Rancho Peñasquitos | 130/198 | 1 |
| `/rancho-penasquitos-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Rancho Peñasquitos \| Repair Experts Preview (81) | 178 | Built-In & Luxury Appliance Repair in Rancho Peñasquitos | 131/199 | 1 |
| `/poway-refrigerator-repair` | Refrigerator Repair in Poway \| Repair Experts Preview (53) | 136 | Refrigerator Repair in Poway | 117/185 | 1 |
| `/poway-oven-repair` | Oven & Range Repair in Poway \| Repair Experts Preview (53) | 158 | Oven & Range Repair in Poway | 131/199 | 1 |
| `/poway-cooktop-repair` | Cooktop Repair in Poway \| Repair Experts Preview (48) | 154 | Cooktop Repair in Poway | 120/188 | 1 |
| `/poway-dishwasher-repair` | Dishwasher Repair in Poway \| Repair Experts Preview (51) | 148 | Dishwasher Repair in Poway | 126/194 | 1 |
| `/poway-washer-repair` | Washer Repair in Poway \| Repair Experts Preview (47) | 133 | Washer Repair in Poway | 122/190 | 1 |
| `/poway-dryer-repair` | Dryer Repair in Poway \| Repair Experts Preview (46) | 135 | Dryer Repair in Poway | 125/193 | 1 |
| `/poway-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Poway \| Repair Experts Preview (68) | 165 | Built-In & Luxury Appliance Repair in Poway | 126/194 | 1 |
| `/san-marcos-refrigerator-repair` | Refrigerator Repair in San Marcos \| Repair Experts Preview (58) | 141 | Refrigerator Repair in San Marcos | 122/190 | 1 |
| `/san-marcos-oven-repair` | Oven & Range Repair in San Marcos \| Repair Experts Preview (58) | 163 | Oven & Range Repair in San Marcos | 136/204 | 1 |
| `/san-marcos-cooktop-repair` | Cooktop Repair in San Marcos \| Repair Experts Preview (53) | 159 | Cooktop Repair in San Marcos | 125/193 | 1 |
| `/san-marcos-dishwasher-repair` | Dishwasher Repair in San Marcos \| Repair Experts Preview (56) | 153 | Dishwasher Repair in San Marcos | 131/199 | 1 |
| `/san-marcos-washer-repair` | Washer Repair in San Marcos \| Repair Experts Preview (52) | 138 | Washer Repair in San Marcos | 127/195 | 1 |
| `/san-marcos-dryer-repair` | Dryer Repair in San Marcos \| Repair Experts Preview (51) | 140 | Dryer Repair in San Marcos | 130/198 | 1 |
| `/san-marcos-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in San Marcos \| Repair Experts Preview (73) | 170 | Built-In & Luxury Appliance Repair in San Marcos | 131/199 | 1 |
| `/cardiff-by-the-sea-refrigerator-repair` | Refrigerator Repair in Cardiff-by-the-Sea \| Repair Experts Preview (66) | 149 | Refrigerator Repair in Cardiff-by-the-Sea | 118/186 | 1 |
| `/cardiff-by-the-sea-oven-repair` | Oven & Range Repair in Cardiff-by-the-Sea \| Repair Experts Preview (66) | 171 | Oven & Range Repair in Cardiff-by-the-Sea | 132/200 | 1 |
| `/cardiff-by-the-sea-cooktop-repair` | Cooktop Repair in Cardiff-by-the-Sea \| Repair Experts Preview (61) | 167 | Cooktop Repair in Cardiff-by-the-Sea | 121/189 | 1 |
| `/cardiff-by-the-sea-dishwasher-repair` | Dishwasher Repair in Cardiff-by-the-Sea \| Repair Experts Preview (64) | 161 | Dishwasher Repair in Cardiff-by-the-Sea | 127/195 | 1 |
| `/cardiff-by-the-sea-washer-repair` | Washer Repair in Cardiff-by-the-Sea \| Repair Experts Preview (60) | 146 | Washer Repair in Cardiff-by-the-Sea | 123/191 | 1 |
| `/cardiff-by-the-sea-dryer-repair` | Dryer Repair in Cardiff-by-the-Sea \| Repair Experts Preview (59) | 148 | Dryer Repair in Cardiff-by-the-Sea | 126/194 | 1 |
| `/cardiff-by-the-sea-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Cardiff-by-the-Sea \| Repair Experts Preview (81) | 178 | Built-In & Luxury Appliance Repair in Cardiff-by-the-Sea | 127/195 | 1 |
| `/leucadia-refrigerator-repair` | Refrigerator Repair in Leucadia \| Repair Experts Preview (56) | 139 | Refrigerator Repair in Leucadia | 122/190 | 1 |
| `/leucadia-oven-repair` | Oven & Range Repair in Leucadia \| Repair Experts Preview (56) | 161 | Oven & Range Repair in Leucadia | 136/204 | 1 |
| `/leucadia-cooktop-repair` | Cooktop Repair in Leucadia \| Repair Experts Preview (51) | 157 | Cooktop Repair in Leucadia | 125/193 | 1 |
| `/leucadia-dishwasher-repair` | Dishwasher Repair in Leucadia \| Repair Experts Preview (54) | 151 | Dishwasher Repair in Leucadia | 131/199 | 1 |
| `/leucadia-washer-repair` | Washer Repair in Leucadia \| Repair Experts Preview (50) | 136 | Washer Repair in Leucadia | 127/195 | 1 |
| `/leucadia-dryer-repair` | Dryer Repair in Leucadia \| Repair Experts Preview (49) | 138 | Dryer Repair in Leucadia | 130/198 | 1 |
| `/leucadia-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Leucadia \| Repair Experts Preview (71) | 168 | Built-In & Luxury Appliance Repair in Leucadia | 131/199 | 1 |
| `/olivenhain-refrigerator-repair` | Refrigerator Repair in Olivenhain \| Repair Experts Preview (58) | 141 | Refrigerator Repair in Olivenhain | 118/186 | 1 |
| `/olivenhain-oven-repair` | Oven & Range Repair in Olivenhain \| Repair Experts Preview (58) | 163 | Oven & Range Repair in Olivenhain | 132/200 | 1 |
| `/olivenhain-cooktop-repair` | Cooktop Repair in Olivenhain \| Repair Experts Preview (53) | 159 | Cooktop Repair in Olivenhain | 121/189 | 1 |
| `/olivenhain-dishwasher-repair` | Dishwasher Repair in Olivenhain \| Repair Experts Preview (56) | 153 | Dishwasher Repair in Olivenhain | 127/195 | 1 |
| `/olivenhain-washer-repair` | Washer Repair in Olivenhain \| Repair Experts Preview (52) | 138 | Washer Repair in Olivenhain | 123/191 | 1 |
| `/olivenhain-dryer-repair` | Dryer Repair in Olivenhain \| Repair Experts Preview (51) | 140 | Dryer Repair in Olivenhain | 126/194 | 1 |
| `/olivenhain-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Olivenhain \| Repair Experts Preview (73) | 170 | Built-In & Luxury Appliance Repair in Olivenhain | 127/195 | 1 |
| `/fairbanks-ranch-refrigerator-repair` | Refrigerator Repair in Fairbanks Ranch \| Repair Experts Preview (63) | 146 | Refrigerator Repair in Fairbanks Ranch | 120/188 | 1 |
| `/fairbanks-ranch-oven-repair` | Oven & Range Repair in Fairbanks Ranch \| Repair Experts Preview (63) | 168 | Oven & Range Repair in Fairbanks Ranch | 134/202 | 1 |
| `/fairbanks-ranch-cooktop-repair` | Cooktop Repair in Fairbanks Ranch \| Repair Experts Preview (58) | 164 | Cooktop Repair in Fairbanks Ranch | 123/191 | 1 |
| `/fairbanks-ranch-dishwasher-repair` | Dishwasher Repair in Fairbanks Ranch \| Repair Experts Preview (61) | 158 | Dishwasher Repair in Fairbanks Ranch | 129/197 | 1 |
| `/fairbanks-ranch-washer-repair` | Washer Repair in Fairbanks Ranch \| Repair Experts Preview (57) | 143 | Washer Repair in Fairbanks Ranch | 125/193 | 1 |
| `/fairbanks-ranch-dryer-repair` | Dryer Repair in Fairbanks Ranch \| Repair Experts Preview (56) | 145 | Dryer Repair in Fairbanks Ranch | 128/196 | 1 |
| `/fairbanks-ranch-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Fairbanks Ranch \| Repair Experts Preview (78) | 175 | Built-In & Luxury Appliance Repair in Fairbanks Ranch | 129/197 | 1 |
| `/4s-ranch-refrigerator-repair` | Refrigerator Repair in 4S Ranch \| Repair Experts Preview (56) | 139 | Refrigerator Repair in 4S Ranch | 123/191 | 1 |
| `/4s-ranch-oven-repair` | Oven & Range Repair in 4S Ranch \| Repair Experts Preview (56) | 161 | Oven & Range Repair in 4S Ranch | 137/205 | 1 |
| `/4s-ranch-cooktop-repair` | Cooktop Repair in 4S Ranch \| Repair Experts Preview (51) | 157 | Cooktop Repair in 4S Ranch | 126/194 | 1 |
| `/4s-ranch-dishwasher-repair` | Dishwasher Repair in 4S Ranch \| Repair Experts Preview (54) | 151 | Dishwasher Repair in 4S Ranch | 132/200 | 1 |
| `/4s-ranch-washer-repair` | Washer Repair in 4S Ranch \| Repair Experts Preview (50) | 136 | Washer Repair in 4S Ranch | 128/196 | 1 |
| `/4s-ranch-dryer-repair` | Dryer Repair in 4S Ranch \| Repair Experts Preview (49) | 138 | Dryer Repair in 4S Ranch | 131/199 | 1 |
| `/4s-ranch-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in 4S Ranch \| Repair Experts Preview (71) | 168 | Built-In & Luxury Appliance Repair in 4S Ranch | 132/200 | 1 |
| `/torrey-hills-refrigerator-repair` | Refrigerator Repair in Torrey Hills \| Repair Experts Preview (60) | 143 | Refrigerator Repair in Torrey Hills | 120/188 | 1 |
| `/torrey-hills-oven-repair` | Oven & Range Repair in Torrey Hills \| Repair Experts Preview (60) | 165 | Oven & Range Repair in Torrey Hills | 134/202 | 1 |
| `/torrey-hills-cooktop-repair` | Cooktop Repair in Torrey Hills \| Repair Experts Preview (55) | 161 | Cooktop Repair in Torrey Hills | 123/191 | 1 |
| `/torrey-hills-dishwasher-repair` | Dishwasher Repair in Torrey Hills \| Repair Experts Preview (58) | 155 | Dishwasher Repair in Torrey Hills | 129/197 | 1 |
| `/torrey-hills-washer-repair` | Washer Repair in Torrey Hills \| Repair Experts Preview (54) | 140 | Washer Repair in Torrey Hills | 125/193 | 1 |
| `/torrey-hills-dryer-repair` | Dryer Repair in Torrey Hills \| Repair Experts Preview (53) | 142 | Dryer Repair in Torrey Hills | 128/196 | 1 |
| `/torrey-hills-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Torrey Hills \| Repair Experts Preview (75) | 172 | Built-In & Luxury Appliance Repair in Torrey Hills | 129/197 | 1 |
| `/sorrento-valley-refrigerator-repair` | Refrigerator Repair in Sorrento Valley \| Repair Experts Preview (63) | 146 | Refrigerator Repair in Sorrento Valley | 118/186 | 1 |
| `/sorrento-valley-oven-repair` | Oven & Range Repair in Sorrento Valley \| Repair Experts Preview (63) | 168 | Oven & Range Repair in Sorrento Valley | 132/200 | 1 |
| `/sorrento-valley-cooktop-repair` | Cooktop Repair in Sorrento Valley \| Repair Experts Preview (58) | 164 | Cooktop Repair in Sorrento Valley | 121/189 | 1 |
| `/sorrento-valley-dishwasher-repair` | Dishwasher Repair in Sorrento Valley \| Repair Experts Preview (61) | 158 | Dishwasher Repair in Sorrento Valley | 127/195 | 1 |
| `/sorrento-valley-washer-repair` | Washer Repair in Sorrento Valley \| Repair Experts Preview (57) | 143 | Washer Repair in Sorrento Valley | 123/191 | 1 |
| `/sorrento-valley-dryer-repair` | Dryer Repair in Sorrento Valley \| Repair Experts Preview (56) | 145 | Dryer Repair in Sorrento Valley | 126/194 | 1 |
| `/sorrento-valley-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Sorrento Valley \| Repair Experts Preview (78) | 175 | Built-In & Luxury Appliance Repair in Sorrento Valley | 127/195 | 1 |
| `/pacific-highlands-ranch-refrigerator-repair` | Refrigerator Repair in Pacific Highlands Ranch \| Repair Experts Preview (71) | 154 | Refrigerator Repair in Pacific Highlands Ranch | 125/193 | 1 |
| `/pacific-highlands-ranch-oven-repair` | Oven & Range Repair in Pacific Highlands Ranch \| Repair Experts Preview (71) | 176 | Oven & Range Repair in Pacific Highlands Ranch | 139/207 | 1 |
| `/pacific-highlands-ranch-cooktop-repair` | Cooktop Repair in Pacific Highlands Ranch \| Repair Experts Preview (66) | 172 | Cooktop Repair in Pacific Highlands Ranch | 128/196 | 1 |
| `/pacific-highlands-ranch-dishwasher-repair` | Dishwasher Repair in Pacific Highlands Ranch \| Repair Experts Preview (69) | 166 | Dishwasher Repair in Pacific Highlands Ranch | 134/202 | 1 |
| `/pacific-highlands-ranch-washer-repair` | Washer Repair in Pacific Highlands Ranch \| Repair Experts Preview (65) | 151 | Washer Repair in Pacific Highlands Ranch | 130/198 | 1 |
| `/pacific-highlands-ranch-dryer-repair` | Dryer Repair in Pacific Highlands Ranch \| Repair Experts Preview (64) | 153 | Dryer Repair in Pacific Highlands Ranch | 133/201 | 1 |
| `/pacific-highlands-ranch-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Pacific Highlands Ranch \| Repair Experts Preview (86) | 183 | Built-In & Luxury Appliance Repair in Pacific Highlands Ranch | 134/202 | 1 |
| `/utc-university-city-refrigerator-repair` | Refrigerator Repair in University City / UTC \| Repair Experts Preview (69) | 152 | Refrigerator Repair in University City / UTC | 122/190 | 1 |
| `/utc-university-city-oven-repair` | Oven & Range Repair in University City / UTC \| Repair Experts Preview (69) | 174 | Oven & Range Repair in University City / UTC | 136/204 | 1 |
| `/utc-university-city-cooktop-repair` | Cooktop Repair in University City / UTC \| Repair Experts Preview (64) | 170 | Cooktop Repair in University City / UTC | 125/193 | 1 |
| `/utc-university-city-dishwasher-repair` | Dishwasher Repair in University City / UTC \| Repair Experts Preview (67) | 164 | Dishwasher Repair in University City / UTC | 131/199 | 1 |
| `/utc-university-city-washer-repair` | Washer Repair in University City / UTC \| Repair Experts Preview (63) | 149 | Washer Repair in University City / UTC | 127/195 | 1 |
| `/utc-university-city-dryer-repair` | Dryer Repair in University City / UTC \| Repair Experts Preview (62) | 151 | Dryer Repair in University City / UTC | 130/198 | 1 |
| `/utc-university-city-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in University City / UTC \| Repair Experts Preview (84) | 181 | Built-In & Luxury Appliance Repair in University City / UTC | 131/199 | 1 |
| `/escondido-refrigerator-repair` | Refrigerator Repair in Escondido \| Repair Experts Preview (57) | 140 | Refrigerator Repair in Escondido | 115/183 | 1 |
| `/escondido-oven-repair` | Oven & Range Repair in Escondido \| Repair Experts Preview (57) | 162 | Oven & Range Repair in Escondido | 129/197 | 1 |
| `/escondido-cooktop-repair` | Cooktop Repair in Escondido \| Repair Experts Preview (52) | 158 | Cooktop Repair in Escondido | 118/186 | 1 |
| `/escondido-dishwasher-repair` | Dishwasher Repair in Escondido \| Repair Experts Preview (55) | 152 | Dishwasher Repair in Escondido | 124/192 | 1 |
| `/escondido-washer-repair` | Washer Repair in Escondido \| Repair Experts Preview (51) | 137 | Washer Repair in Escondido | 120/188 | 1 |
| `/escondido-dryer-repair` | Dryer Repair in Escondido \| Repair Experts Preview (50) | 139 | Dryer Repair in Escondido | 123/191 | 1 |
| `/escondido-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Escondido \| Repair Experts Preview (72) | 169 | Built-In & Luxury Appliance Repair in Escondido | 124/192 | 1 |
| `/oceanside-refrigerator-repair` | Refrigerator Repair in Oceanside \| Repair Experts Preview (57) | 140 | Refrigerator Repair in Oceanside | 120/188 | 1 |
| `/oceanside-oven-repair` | Oven & Range Repair in Oceanside \| Repair Experts Preview (57) | 162 | Oven & Range Repair in Oceanside | 134/202 | 1 |
| `/oceanside-cooktop-repair` | Cooktop Repair in Oceanside \| Repair Experts Preview (52) | 158 | Cooktop Repair in Oceanside | 123/191 | 1 |
| `/oceanside-dishwasher-repair` | Dishwasher Repair in Oceanside \| Repair Experts Preview (55) | 152 | Dishwasher Repair in Oceanside | 129/197 | 1 |
| `/oceanside-washer-repair` | Washer Repair in Oceanside \| Repair Experts Preview (51) | 137 | Washer Repair in Oceanside | 125/193 | 1 |
| `/oceanside-dryer-repair` | Dryer Repair in Oceanside \| Repair Experts Preview (50) | 139 | Dryer Repair in Oceanside | 128/196 | 1 |
| `/oceanside-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in Oceanside \| Repair Experts Preview (72) | 169 | Built-In & Luxury Appliance Repair in Oceanside | 129/197 | 1 |
| `/south-vista-refrigerator-repair` | Refrigerator Repair in South Vista \| Repair Experts Preview (59) | 142 | Refrigerator Repair in South Vista | 122/190 | 1 |
| `/south-vista-oven-repair` | Oven & Range Repair in South Vista \| Repair Experts Preview (59) | 164 | Oven & Range Repair in South Vista | 136/204 | 1 |
| `/south-vista-cooktop-repair` | Cooktop Repair in South Vista \| Repair Experts Preview (54) | 160 | Cooktop Repair in South Vista | 125/193 | 1 |
| `/south-vista-dishwasher-repair` | Dishwasher Repair in South Vista \| Repair Experts Preview (57) | 154 | Dishwasher Repair in South Vista | 131/199 | 1 |
| `/south-vista-washer-repair` | Washer Repair in South Vista \| Repair Experts Preview (53) | 139 | Washer Repair in South Vista | 127/195 | 1 |
| `/south-vista-dryer-repair` | Dryer Repair in South Vista \| Repair Experts Preview (52) | 141 | Dryer Repair in South Vista | 130/198 | 1 |
| `/south-vista-built-in-refrigerator-repair` | Built-In & Luxury Appliance Repair in South Vista \| Repair Experts Preview (74) | 171 | Built-In & Luxury Appliance Repair in South Vista | 131/199 | 1 |

---

## Appendix 2: Method and reproducibility

All scripts are in `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/`:
- `crawl.js`: Playwright BFS crawl from `/` plus sitemap seeds. Records title, meta, robots, canonical, H1–H3, word counts (`main` innerText and `body` innerText), JSON-LD, images, links, `<details>` FAQs, forms and section outline. Output: `audit/crawl.json`, `audit/pages/*.json`, raw HTML in `audit/html/`.
- `analyze.js`: duplicate titles and descriptions, length stats, placeholder regex `\[[A-Z][^\]\[<>]{2,200}\]` over raw HTML, hedge-word counts, 5-gram Jaccard similarity (city name replaced by `{CITY}`), inlinks, click depth and sitemap coverage. Output: `audit/analysis.txt`.
- `perf.js`: cold-cache, CDP-measured transfer bytes per resource type, PerformanceObserver LCP/CLS/FCP, median of 3 runs. Output: `audit/perf.json`.
- `shots_axe.js`: desktop (1440×900) and iPhone 13 screenshots in `audit/shots/`, axe-core 4.14 violations and layout facts in `audit/axe.json`.
- Lighthouse 12 mobile JSON: `audit/lh/`.
- Word counts are regex-based token counts. Lighthouse runs from a container with a proxy, so TTFB is inflated by ~100–300 ms compared with a real user near a Netlify edge.
