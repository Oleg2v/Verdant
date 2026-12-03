# 00 — Master strategy: San Diego appliance (and later HVAC) repair site

Date: 2026-12-03. This document synthesises research docs 01–14 in `docs/research/` into one set of decisions. Where an earlier doc conflicts with this one, this one wins (see §0.3 for each reconciliation).

`08-gap-1.md` to `08-gap-4.md` are byte-identical copies of docs 11–14 (same md5). This document cites 11–14.

**Ground rules**

- **No business fact appears in this document or on the site unless the owner supplies it.**
  - Facts are referenced as `business.json` keys in braces, e.g. `{pricing.diagnosticFee}`.
  - Preview builds render a visible placeholder chip.
  - A production build fails if a required fact is null. The guard already exists: `src/lib/facts-guard.mjs`, `assertProductionReady()`.
- **Public facts** (water hardness, climate zones, census data, ordinances) come from doc 14, which verified each one against a primary source with a URL. Machine-readable copy: `data/14-city-facts.json`.
- **Volumes** are Google Ads monthly searches for the San Diego DMA ("SD/mo") unless marked "US" (doc 04).

---

## 0. Before anything else

### 0.1 Launch blockers (in order)

| # | Blocker | Why it blocks | Source |
|---|---|---|---|
| 1 | **BHGS Electronic & Appliance Repair Dealer registration** (number plus the address on the certificate) | Under 16 CCR §2711(a), advertising appliance repair is itself acting as a service dealer, and B&P §9840 makes that unlawful without registration. **The website cannot go live before the registration exists.** | 05 §5.1 |
| 2 | **Final brand or DBA**, identical on the BHGS certificate, GBP, A2P registration, vans and footer | 16 CCR §2751(a) requires the firm name exactly as registered. Google's name rules apply. A2P rejects name mismatches. The repo placeholder "Appliance & HVAC Repair Experts" is not a decision. | 05 §1.4 |
| 3 | **Business phone under owner control** (Quo), plus staffed hours | Footer NAP, GBP, A2P and the open-now line all need it | 05 §6.0 |
| 4 | **All-in diagnostic fee, credit policy, warranty days and guarantor** | CLRA §1770(a)(29) bans advertised prices that leave out mandatory fees. 16 CCR §2751(b) bans warranty claims that don't name the terms and the guarantor. AI engines quote the fee in 19 of 45 answers and the warranty in 13 of 45. | 05 §5.3, 13 |
| 5 | **Job log export** (city, brand, symptom, cause, fix, month; photos with consent) | Feeds the city-page index gate (§3.3) and every "recent jobs" block | 04 §7.4 |
| 6 | **CSLB C-20 licence** | Blocks only the HVAC wave. It also blocks the word "HVAC" in the public brand name and domain: B&P §7048's minor-work exemption does not cover anyone who advertises or employs technicians. **Counsel must sign off.** | 05 §5.2 |

### 0.2 Owner decisions that change the sitemap

1. **Brand name and domain.**
   - `appliancehvacexperts.com` (registered 2026-02-02) is an exact-match-style name. Docs 03 and 12 tie that pattern to lead-gen networks, and doc 05 §1.4 warns the name must equal the BHGS registration.
   - **Recommendation:** a real, brandable DBA. Keep this domain only if it *is* the registered DBA and the C-20 is active.
2. **Escondido, Oceanside, Vista: in or out.** Together ≈1,540 SD/mo of explicit city demand (04 §10). Each adds one city page when confirmed.
3. **Solana Beach.** It stays a section of the Del Mar page unless ≥5 jobs plus reviews justify its own page.
4. **Optional services.**
   - Ice maker: `/ice-maker-repair/` is in v1. If undercounter or built-in ice machines are not serviced, fold it into the refrigerator page.
   - Dryer vent cleaning (1,300 + 480 + 390 SD/mo), garbage disposal (720), built-in microwave (480), wine coolers: wave 3 only if offered.
5. **Brands actually serviced** (including any of Kenmore, KitchenAid, Maytag, Frigidaire, JennAir), and any documented factory authorisation. Without documentation the site never says "authorized" or "certified" (16 CCR §2751(g)).
6. **Same-day, emergency or 24-hour service.** These claims appear only if true (§2751(f)).
7. **One GBP or two.** The separate install / multi-trade brand (01 §2) needs a decision on NAP and GBP separation. **One real business = one profile.**

### 0.3 Reconciliations (where the research disagreed, and what we do)

| Topic | Conflict | Decision |
|---|---|---|
| Smooth scrolling | Doc 07 allows Lenis on fine pointers; doc 06 bans scroll-hijack | **No Lenis.** No GSAP in v1. If a later effect truly needs GSAP, it loads by dynamic import after the first interaction. |
| Host | The brief says Netlify; the repo previews on Cloudflare (`wrangler.jsonc`, `sd-repair.kikkey.com`) | **Production on Netlify.** The build is adapter-free static, and `_headers` / `_redirects` work on both hosts, so the preview can stay where it is. The admin's host is decided in the admin build (doc 09 vs task list); the public site depends only on the `/api/lead` contract (§8.7). |
| City of San Diego water hardness | Doc 04 says ≈16 gpg / 276 ppm | **Use doc 14:** 242 ppm average (200–285), 14.1 gpg, Bosch/Thermador **H:04**, Miele ≥14 °dH (2025 CCR). |
| Del Mar water | Doc 04 lists SFID | **City of Del Mar water, treated by the City of San Diego at Miramar (242 ppm).** Solana Beach is SFID (235 ppm). |
| Santaluz | Doc 04 puts it on the Rancho Santa Fe page | It sits in Black Mountain Ranch (City of San Diego, ZIP 92127). **It goes on the Rancho Bernardo page.** |
| Washer primary keyword | Doc 04: "washing machine repair (1,300)" | Doc 11: **"washer repair san diego" + "washing machine repair san diego" (110 + 110)**. The bare term stays secondary; the title is unchanged. |
| "Appliance + HVAC under one roof is unclaimed" | Docs 02 and 03 say so | **Wrong** (doc 12): at least 8 SD firms market both. The open niche is narrower: a verifiably licensed (BHGS + C-20), repair-only, coastal and North County premium operator with a strong site. |
| Client domain links | Doc 01: "zero links" | Doc 12 found **58 referring domains, all ambient spam.** No disavow; just monitor. |
| Launch URL count | Docs 04 and 11: 42 | **48.** Adds `/book/` and `/accessibility/` (already routed in `src/lib/site.ts` and required by docs 05 and 06), plus `/guides/` with 3 guides that need no client facts (§3.2). |
| City-page gate | Doc 04 §7.4: all 8 blocks (≥3 jobs, ≥2 reviews) before indexing | **Split into an index gate and a completeness target** (§3.3). Rationale: block 1 (jobs) and block 2 (reviews) are E-E-A-T proof, not policy compliance. Doorway risk is controlled by the similarity lint and the verified local facts, so a page that passes those, plus at least one real job, may be indexed. |
| Brand×city pages | Doc 13: AI engines cite them. Doc 11: don't build at launch. | **v2, gated on proof** (§3.4). |
| Cost-page title | Doc 04: "…: Fees & Price Ranges". Doc 13: "({YYYY} Price Guide)". | **Doc 13's format.** The year is generated from `updatedAt` at build, which avoids Spark's stale title-2026 / meta-2025 mismatch. |

---

## 1. Executive summary: eight levers

The prize:
- Appliance demand: ≈1,000 SD/mo for "appliance repair san diego" and 1,300 for "…near me", plus 390 for "refrigerator repair san diego", up to 1,000 per brand head term (Samsung and Whirlpool washer), and 720 for "bosch dishwasher repair" (04).
- HVAC demand (after licensing): ≈13,000 SD/mo at $41–106 CPC.
- Competitors are old, slow and often non-compliant. They win on reviews and directory presence, not on their sites.

### Lever 1 — Treat GBP, Yelp, Bing and Apple as the storefront. The site is the verified source of truth behind them.

**Evidence:**
- Whitespark 2026 local-pack weights: GBP signals 32%, reviews 20%, on-page 15% (05 §1.2).
- Directories hold **66% of all top-5 organic slots** (179/270) and 37 of 54 #1 positions. MapQuest alone has 63 top-5 slots and Yelp 41 (11 §0).
- AI answer cards draw on the same listings (13):
  - ChatGPT cards: GBP in 14 of 21, Yelp in 7 of 21 (Yelp Request-a-Quote is live inside ChatGPT).
  - Copilot: Bing Places in 7 of 11.
  - Google AI Mode: GBP in every card.

**Do:**
- GBP ready on day 1: primary category "Appliance repair service", service-area business with the address hidden, up to 20 real service areas.
- Bing Places, Apple Business Connect, Yelp, BBB, Nextdoor in weeks 1–2.
- NAP generated from `business.json` everywhere.
- A review request sent after every completed job.

**KPI:** GBP geogrid (7×7, ≈1.5 mi spacing) top-3 share for "appliance repair", measured monthly.

### Lever 2 — Win trust with verifiable compliance, which most competitors skip.

**Evidence:**
- Only **7 of 20** competitor sites show a BHGS number: 858 #46505, Alpha Pro A51423, Spark #C 62399, Smith #A50441, ETS #A51622, Uhauz #51562, RepairX C62449 (02 §0.6).
- Common claims that are risky under 16 CCR §2751 (02 §6): "24/7", "factory-trained", "$X off" with no regular price, "FREE service call".
- Market norms (02 §0.5):
  - Diagnostic fee $39–150, clustered at $89–99, usually credited.
  - Warranty floor 90 days. 100 days (Uhauz) and 1 year (SD High-End, Smith, Axis, Tip Top, Mr. Appliance) are the differentiators.

**Do:**
- Footer on every page: registered name, address and phone, "BHGS Reg. #`{licenses.bhgs}`" linked to the DCA licence search, and the independence disclaimer.
- One pricing sentence and one warranty sentence, identical on the site, in GBP and in schema `offers` (§9.4).
- After licensing, "CSLB Lic. #`{licenses.cslb}` (C-20)" on every HVAC surface.
- Never "bonded" (B&P §7027.4). Never "authorized" without documents.

### Lever 3 — A small, deep, doorway-proof architecture: 48 URLs at launch, not 201.

**Evidence:**
- The prototype (01):
  - 201 URLs, all `noindex`.
  - Service pages of 98–101 words with 91% shingle overlap.
  - 156 generated city×service pages at ≈70% overlap: a doorway pattern.
- Google splits results by city, not by appliance (11 §2):
  - Same query, different city: local-pack Jaccard **0.01**.
  - "{appliance} repair {city}" vs "appliance repair {city}": pack Jaccard **0.77**, against a same-query noise floor of 0.86.
  - Only **7 of 120** top-5 slots in appliance×city results go to a page about that appliance, never at #1.
- Templated rivals: EZ Breezy city pages are 1.00 similar and Same Day 0.88. The benchmark, Precision Air, keeps them at 0.22 with 1,000–1,160 words (03).

**Do:**
- One page per city, built on verified local facts (doc 14).
- A CI doorway lint: 5-gram Jaccard with place names masked; the build fails above 0.30.
- Delete the matrix and 301 every old URL (§3.6).

### Lever 4 — Attack the soft results first: luxury brands and the thin North County cities.

**Evidence (02 §7):**
- Miele: page 1 is localo.site, Facebook and a one-page exact-match site.
- Thermador and Viking: exact-match sites at #2–#3.
- Wolf: generic WordPress pages below Box.
- Solana Beach: no operator in the top 9. Rancho Santa Fe: a one-URL exact-match site at #2. Carmel Valley: an exact-match site at #1. Rancho Bernardo and Rancho Peñasquitos: Premier clones and exact-match sites.
- Carlsbad #1 organic is Tip Top's 13-URL site.
- North County packs are won with 3–50 reviews.
- The Sub-Zero family is ≈510 SD/mo with a $79.46 CPC.
- Brand pages with no city in the URL hold #1 for "lg refrigerator repair" and "miele dishwasher repair" (11 §7.1).

**Do:**
- All 13 brand pages at launch, luxury first.
- A built-in / Sub-Zero H2 on the La Jolla, Rancho Santa Fe and Del Mar pages, linking to `/brands/sub-zero/`.
- Report the keyword-stuffed GBP names found in packs through Google's redressal form.

### Lever 5 — Be the page AI engines quote: answer-first cost and decision content.

**Evidence:**
- 74% of AI citations go to operator websites (13).
- The most-cited domain, Alpha Pro (11 answers), earns it with pricing, cost and brand×city pages.
- "What is the 50/50 rule" appears in People Also Ask in **26 of 54** results pages (11 §5).
- The Sub-Zero repair-cost results have no AI Overview, and an LA company ranks (02).
- "ac repair cost san diego" is answered by Reddit (03).

**Do:**
- At launch:
  - `/appliance-repair-cost/`: the answer in the first 2 sentences, Table 1 comparing mass-market and premium, a named `Person` author, a visible "Updated" date.
  - The repair-or-replace (50/50) guide.
  - The appliance-lifespan guide.
  - The San Diego hard-water guide, built on doc 14's verified water data, which no competitor has.
- Wave 2: error-code libraries (US/mo): LG dryer D80 12,100; LG washer OE 9,900; Samsung washer 4C 8,100; Bosch dishwasher E24 4,400.

### Lever 6 — Make speed a moat customers can feel.

**Evidence:**
- 43 competitor URLs, Lighthouse mobile medians: performance **65**, LCP **3.3 s**, weight **1.36 MB**, JS **795 KB**. 18 of 43 have LCP above 4 s (02 §0.8).
- HVAC rivals: 1–13 MB and 100–266 requests per page (03).
- Our proof of concept: Lighthouse **100/100/100/100**, mobile LCP **1.0 s**, **42 KiB**, 5 requests (07).

**Do:** enforce the budget in CI (§8.5):
- ≤150 KB first view (hard cap 250 KB).
- ≤2 KB JS at load; ≤10 requests; 0 third parties before interaction.
- Lab LCP ≤1.2 s.
- Field p75: LCP ≤1.8 s, INP ≤100 ms, CLS ≤0.02.

### Lever 7 — A distinctive design that converts: "Exploded View".

**Evidence:**
- Only SD High-End (4.5), Uhauz (4) and Smith (4) rise above template level (02 §5.7).
- Direction A scored 4.80, against 3.40 and 3.20 for the alternatives (06).
- Competitor mobile flaws to avoid (02 §7.11): Premier's wall of 5 buttons plus a chat popup; Spark's hero photo pushing the H1 to the bottom of the screen; cookie dialogs covering the CTAs.

**Do:**
- The H1 is the LCP element.
- Inline SVG exploded diagrams.
- The **Diagnose** troubleshooter as the signature interaction: machine → symptom → highlighted parts → a booking form pre-filled with that diagnosis.
- A sticky Call · Text · Book bar.
- A three-step booking form.

### Lever 8 — Put HVAC behind the C-20 and position it as repair-only.

**Evidence:**
- Demand: AC repair SD 720 (bare term 2,900), furnace repair 880, HVAC CPC $41–106 (04).
- Every top-15 HVAC competitor sells installs. Anderson, Mauzy (Apex) and ASI (Service Champions / CenterOak) are private-equity owned. Reddit threads show distrust of upselling (03).
- The HVAC pack needs 700–2,000 reviews (03). Wins will come from organic results, inland city pages and, later, LSA.

**Do:**
- Build the 16-URL HVAC wave behind `features.hvac && licenses.cslb` (already enforced by `hvacEnabled()`).
- Publish by June for the July–October AC season.
- Copy lines:
  - "We repair. We don't sell systems."
  - "If it isn't worth fixing, we'll say so."
  - "One visit for the AC and the dishwasher."

### What we will not do

- No service×city matrix.
- No brand×city pages at launch.
- No exact-match microsites.
- No fake local offices.
- No self-serving review stars in schema.
- No "authorized", "certified", "24/7" or "bonded" unless the claim is documented, and never "bonded".
- No paid guest posts, press-release syndication, overlays, session replay, or chat widgets that intercept messages.
- No stock or AI photos presented as our technicians, vans or jobs.
- No South Bay, East County or Spanish-language pages for now (an out-of-scope decision recorded in 12).

### Scorecard

| Metric | Target | When | Source of truth |
|---|---|---|---|
| Lighthouse mobile (all templates) | 100 / 100 / 100 / 100, median of 3 runs | Launch, every deploy | Lighthouse CI |
| Field Core Web Vitals | p75 LCP ≤1.8 s, INP ≤100 ms, CLS ≤0.02 | Month 2 onward | CrUX / GSC |
| Indexed pages | 100% of the v1 sitemap | Week 4 | GSC page indexing |
| Doorway lint | Every city, brand and service pair <0.30 (target <0.20) | Every build | `check-doorway.mjs` |
| Review requests | Sent after 100% of completed jobs, no gating | From launch | Admin / Quo |
| Clean referring domains | 15 by month 3, **40 by month 9** | Monthly | DataForSEO / GSC links (12) |
| Wave 2 content | 20 URLs published | Week 8 | Sitemap |
| AI answer panel | Brand cited in ≥3 of 20 prompts | Month 6 | Monthly 20-prompt panel (13) |
| Booking conversion | Measured from launch; target set after 30 days of data | Month 2 | First-party beacon |

---

## 2. Competitive landscape

Visibility counts come from doc 02's 25 tracked appliance queries and doc 03's 32 HVAC query sets. Domain rank is DataForSEO's 0–100 scale (12). "BHGS shown" means a number visible on the site.

| Competitor | Segment | Visibility | Reviews / pack / LSA | Site and speed (mobile lab) | Licence shown | Fee / warranty | Weakness we exploit |
|---|---|---|---|---|---|---|---|
| **Yelp, MapQuest, Thumbtack, Angi** | Directories | Yelp in 24/25 appliance queries (avg position 1.7) and 20/20 HVAC sets (#1 in 13). Directories hold 66% of top-5 slots; MapQuest 63, Yelp 41 (11) | n/a | n/a | n/a | n/a | They decide most clicks. Claim and complete every profile, and get reviews there too (§10.2) |
| **Premier Appliance** (premierappliancesandiego.com) plus an exact-match network (samsungappliancerepairsd, boschrepairsandiego, dacorrepairsandiego) | Organic incumbent | 15/25 queries; traffic comes from brand pages (12) | n/a | Joomla. 11 of 64 sitemap URLs return 404. No JSON-LD. LCP 6.7 s. 46 of 53 images lack alt. Domain rank 28 | No | Vague | Deeper brand pages. Report the exact-match network |
| **ECH Appliance Repair** (echappliancerepair.com) | Incumbent | 12/25, 7 of them top-3 | 545 Yelp / 286 Google | 9 URLs in total | No | Vague | Content depth. We can't match its reviews in the short term |
| **858 Appliance** (858appliance.com) | Incumbent | 10/25, 6 top-3; AIO-cited | Pack 4.8 (203) | WordPress/Elementor. LCP **14.5 s**, TTFB >1 s. No H1 on brand pages. Domain rank 25 | BHGS #46505 | Not recorded | Speed and hygiene |
| **Mr. Appliance N. San Diego–La Jolla–Del Mar** | Franchise | 9/25 | n/a | Duplicate La Jolla / Del Mar titles | No | 1-year | Local specificity |
| **Alpha Pro** (alphaproappliancerepair.com) | AI-era programmatic site | 7/25. Most-cited domain in AI answers (11) | LSA 518 reviews, $99 | 1,336 URLs (brand × appliance × city). Brand-city template LCP 12.2 s | A51423 | 90-day labor, 1-year parts | Copy its cost-table *format*, not its matrix. Beat it on speed and real data |
| **Spark** (sparkappliancerepair.us) | Local-pack leader | Best-optimised WordPress site in the set | Pack 5.0 (105) | 107 URLs, 6 cost pages, dense credential schema. Domain rank 34 | #C 62399 | 90-day | Stale year (title says 2026, meta 2025). The mobile hero photo pushes the H1 down |
| **OPUS** (opusappliancerepair.com) | High-end | 6/25 | n/a | Next.js on Vercel. Pages of 1.2–2.4k words. Domain rank 0 | No | 90-day | No licence shown |
| **Uhauz** (uhauz.com) | Premium independent | 8/25 | n/a | Cinematic dark hero. Pages of 1.1–1.6k words. Lighthouse 76. Design 4/5 | #51562 (footer and schema) | 100-day | Implies more affiliation than it shows (02 §6) |
| **Axis** (axisrepair.com) | Programmatic error codes | 3/25 | n/a | Astro. 787 URLs, including 89 error-code and 88 guide pages; 84% of its 1,668 ranked keywords are code or guide pages, almost none in San Diego | No | 1-year | A local library written from the technicians' own experience |
| **SD High-End Appliance** (sandiegohighendappliance.com) | Design benchmark | n/a | n/a | Astro. Lighthouse **100**. 16 requests. Editorial serif type, real photos | No | 1-year | No licence; narrow coverage |
| **Box Appliance** (boxappliance.com) | Factory Sub-Zero / Wolf / Cove servicer | 4/25 | n/a | LCP 16.6 s. No prices. No SD city pages. Domain rank 35 | n/a | n/a | Honest out-of-warranty luxury service with published terms |
| **Smith** | Small static site | n/a | n/a | Lighthouse 97. Design 4/5 | #A50441 | 1-year | Breadth |
| **Tip Top** (tiptopappliance.com) | North County incumbent | #1 organic in Carlsbad | Pack 5.0 (182) | 13 URLs, a 209-word homepage, LCP 7.4 s | No | 1-year | Proof that age and GBP beat site quality: we must build reviews |
| SD pack and LSA layer | | | Pack: Spark 5.0 (105), 858 4.8 (203), Appliance Service Center 4.9 (240). LSA: Alpha Pro 518 @ $99, Big Joe 367 @ $49, Reliable 4.7K @ $89 | | | | LSA after 60–90 days, once licence, insurance and reviews qualify |
| **Precision Air** (precision-ac.com, Encinitas) | HVAC benchmark | #4 for "ac repair carlsbad ca"; the coastal North County benchmark (03) | n/a | Static HTML, 287–371 KB, Lighthouse 83–91. 572 URLs. City pages of 1,000–1,160 words at 0.22 similarity. Has llms.txt. 39 clean referring domains | CSLB #996275 on every page | No published prices | Mon–Fri 8–5 only; no appliances; no prices |
| **Anderson, Mauzy (Apex), ASI (Service Champions / CenterOak)** | PE-owned HVAC | Anderson the most frequent (≤15/32 sets) | Big review counts, self-serving `Product` stars (Anderson, Mauzy) | Lighthouse 47–70, 1–13 MB | n/a | "Installs from $7,995" style offers | Repair-only trust positioning |
| **EZ Breezy, Same Day** | Templated HVAC | Head terms | n/a | City-page similarity 1.00 / 0.88. Lighthouse 39–48 / 87–92 | n/a | n/a | Genuinely local pages |
| **Exact-match lead-gen** (expertacrepairencinitas.com, acrepairlajolla.com, acrepairsolanabeach.com) | Lead-gen | #1 for small-city HVAC queries | None | Template copy, no address | None | None | A real entity displaces them. Report them |
| **Reliable Appliance, Heating & Air** | Both trades | LSA | LSA 4.7K reviews, $89 | 22 clean referring domains | CSLB 962632 (C-20) | $89 | The only scaled both-trades rival. Coastal, premium and repair-only is the gap |

**Where we win quickly:**
- Speed: every operator except SD High-End, Smith and Precision Air.
- Licence transparency: 13 of 20 competitors don't show one.
- Content depth on luxury brands and on the thin cities.
- Honest pricing copy.
- Structured data done right.

**Where we can't win quickly:**
- Review counts against ECH (831 combined), Spark and 858.
- The HVAC pack (700–2,000 reviews needed).

So the plan leans on organic results, AI answers and North County packs (3–50 reviews win) first.

---

## 3. Information architecture and sitemap

### 3.1 URL rules (already implemented in `src/lib/site.ts`)

- **Format:** lowercase, hyphenated, at most 3 levels.
  - Trailing slash (`trailingSlash: 'always'`, `build.format: 'directory'`).
  - No `.html`.
  - Canonical = self.
- **Home = San Diego.** There is no `/san-diego/`; it 301s to `/`. GBP links to `/` with UTM tags.
- **Page ownership:**
  - Service pages own "{appliance} repair san diego" and never carry another city in the title.
  - Brand pages own "{brand} {product} repair" at `/brands/{brand}/`, with no city path.
  - City pages own "appliance repair {city}" plus the merged "{appliance} repair {city}" family, as H2 sections.
- **Merged sub-areas** get an H2 on the parent city page, never their own URL.
- **HVAC routes** are generated only when `hvacEnabled()` returns true.
- **Gated pages** (city, guide) that fail their gate build as `noindex`, are excluded from the sitemap and nav, and are linked nowhere.

### 3.2 v1 sitemap: 48 indexable URLs

| Group | URLs | Count | Template | Programmatic? How each page stays unique |
|---|---|---|---|---|
| Home | `/` | 1 | Home | No |
| Hubs | `/services/`, `/brands/`, `/service-areas/`, `/guides/` | 4 | Hub | Generated lists from the collections. Each has its own intro, plus the selection logic and map (areas) or the tier split (brands) |
| Service pages | `/refrigerator-repair/`, `/ice-maker-repair/`*, `/washer-repair/`, `/dryer-repair/`, `/dishwasher-repair/`, `/oven-repair/`, `/stove-cooktop-repair/`, `/luxury-appliance-repair/` | 8 | Service | Yes (`services.json`). Unique by machine: its own part taxonomy (`MACHINE_PARTS`), 6–10 machine-specific symptoms from `symptoms.json` (56 entries), its own diagram, types, brand mix, local factor and FAQs. Shared blocks (process, pricing, warranty) stay ≤30% of words. CI similarity <0.30 between any two service pages |
| Brand pages | `/brands/sub-zero/`, `/brands/wolf/`, `/brands/viking/`, `/brands/thermador/`, `/brands/miele/`, `/brands/dacor/`, `/brands/monogram/`, `/brands/fisher-paykel/`, `/brands/bosch/`, `/brands/samsung/`, `/brands/lg/`, `/brands/whirlpool/`, `/brands/ge/` | 13 | Brand | Yes (`brands.json`). Unique by product mix, model lines, the brand's own error codes and indicator lights, model-tag location, failure notes from the job log, and brand-specific local notes (hard-water settings for Bosch, Thermador and Miele; the coastal homes for Sub-Zero). CI similarity <0.30 |
| City pages | `/service-areas/{la-jolla, del-mar, rancho-santa-fe, encinitas, carlsbad, carmel-valley, rancho-bernardo, rancho-penasquitos, poway, san-marcos}/` | 10 | City | Yes (`areas.json`, rich `local` block). Unique through doc 14's verified water supplier and hardness, climate zone, NOAA normals, census housing data, ordinances and gates, plus jobs, reviews, local Q&A and sub-areas. Index gate in §3.3 |
| Cost hub | `/appliance-repair-cost/` | 1 | Guide (cost variant) | No |
| Launch guides | `/guides/san-diego-hard-water-appliances/`, `/guides/repair-or-replace-appliance/`, `/guides/appliance-lifespan/` | 3 | Guide | No. Chosen because they need no client facts and match the strongest PAA and AIO intents. The nav "Guides" item renders only once ≥3 guides are live |
| Trust | `/about/`, `/reviews/`, `/faq/` | 3 | Standard | No |
| Contact / book | `/contact/`, `/book/` | 2 | Contact / Book | No |
| Legal | `/privacy/`, `/terms/`, `/accessibility/` | 3 | Legal | No |
| **Total** | | **48** | | `*` = owner confirmation needed (§0.2) |

**Utility, not indexed and not in the sitemap:**
- `/thanks/`, `/404`
- `/robots.txt`, `/sitemap-index.xml`, `/llms.txt` (auto-generated)
- `/diagnose/{machine}.json` (Diagnose data)
- `/og/*`
- `/api/lead`, `/api/b` (functions)

The sitemap filter in `astro.config.mjs` already excludes `404`, `admin`, `api`, `og` and `thanks`. Add the noindex guide and city pages to the same filter.

### 3.3 City-page gates (programmatic-page safety)

**Index gate.** The page builds `index,follow` and enters the sitemap only if **all** of these hold. CI checks every one.

1. **Doorway lint:** 5-gram shingle Jaccard, with city and sub-area names masked, ≤0.30 against every other city page. Target <0.20, which beats Precision Air's 0.22.
2. **Length:** ≥600 main-content words, of which ≥350 sit in city-specific blocks. The target is 900–1,400 and ≥500 (§6.1).
3. **Verified fact blocks present, each with a source URL and year:**
   - Water
   - Climate and coast
   - Housing stock
   - Access and logistics (public rules)
   - Coverage and ZIPs
4. **≥3 local Q&A items** drawn from city results pages, calls or PAA.
5. **≥1 real completed job** in that city from the job log. This proves real coverage.
6. **Owner confirmation** that the city is inside the service area.

**Completeness target** (doc 04 §7.4 blocks 1–2). Due by day 90; tracked in the admin, not enforced by CI:
- ≥3 job write-ups.
- ≥2 local reviews quoted with permission and linked to the source.
- ≥2 original photos with GPS stripped.

A page that misses the completeness target at day 90 gets a content sprint, not deindexing.

**Brand and service pages** run the same lint within their own families.

### 3.4 Deferred (v2 and later), with gates

| Wave | When | URLs | Gate |
|---|---|---|---|
| **Wave 2** | Weeks 2–8 after launch | 20. Symptom guides: `/guides/dishwasher-not-draining/`, `/guides/dryer-not-heating/`, `/guides/refrigerator-not-cooling/`, `/guides/ice-maker-not-working/`, `/guides/washer-not-draining/`, `/guides/washer-not-spinning/`, `/guides/refrigerator-leaking-water/`, `/guides/dishwasher-leaking/`, `/guides/oven-not-heating/`, `/guides/gas-stove-not-lighting/`. Error codes: `/guides/error-codes/` hub plus `lg-washer`, `lg-dryer`, `samsung-washer`, `bosch-dishwasher`, `sub-zero`, `wolf`, `miele-dishwasher`. Cost: `/guides/refrigerator-repair-cost/`, `/guides/sub-zero-repair-cost/` | Technician review of every guide. Cost guides need `[CLIENT FACT: price ranges]` |
| **Wave 3** | Months 3–6 | 15–30. Brand pages KitchenAid, Maytag, Frigidaire, JennAir, Kenmore (if serviced). Symptom guides: dryer-not-drying, dryer-wont-start (includes "not spinning"), dishwasher-not-cleaning (includes "smells"), washer-leaking, freezer-not-freezing. Doc 12 clusters folded in as H2/H3: dryer noise, dishwasher won't start, washer smell, and part sections (belt, thermal fuse, igniter, door gasket, drain-pump filter, oven temperature sensor). Code libraries: `lg-dishwasher`, `samsung-dishwasher`, `samsung-dryer`, `whirlpool-washer`, plus `whirlpool-oven` (F9-E0, F2) and `samsung-refrigerator` (22E) from doc 12. `/guides/coastal-salt-air-appliances/`. Model-line H2s on brand pages (Whirlpool Cabrio 14,800 US/mo; Kenmore Elite 5,400; Maytag Centennial 4,400). Owner-decision pages: `/microwave-repair/`, `/wine-cooler-repair/`, `/dryer-vent-cleaning/`, `/garbage-disposal-repair/`. Cities: `/service-areas/escondido/`, `/service-areas/oceanside/`, `/service-areas/vista/`, `/service-areas/solana-beach/` | Owner confirms the service or the city. Each city passes the §3.3 gate |
| **HVAC wave** | On C-20 verification; publish by June | 16. `/hvac-repair/`, `/ac-repair/`, `/furnace-repair/`, `/heat-pump-repair/`, `/mini-split-repair/`. Guides: `ac-repair-cost`, `furnace-repair-cost`, `repair-or-replace-ac`, `do-you-need-ac-in-san-diego`, `ac-not-cooling`, `ac-leaking-water`, `ac-not-turning-on`, `ac-frozen-coil`, `furnace-blowing-cold-air`, `thermostat-problems`, `heat-pump-mini-split-problems`. Also retitle the home, Poway, San Marcos and Rancho Bernardo pages; switch schema to `["HomeAndConstructionBusiness","HVACBusiness"]`; add the GBP HVAC categories | `licenses.cslb` set and verified on cslb.ca.gov. `features.hvac` true. Counsel sign-off on HVAC copy (§7159.10 paperwork) |
| **Brand × product** | Data-driven | `/brands/{brand}/{product}-repair/`. Candidates: samsung/washer (1,000), whirlpool/washer (1,000), bosch/dishwasher (720), samsung/refrigerator (720), maytag/washer (720), lg/refrigerator, lg/washer, lg/dryer (590 each) | SD volume ≥590; the brand page ranks 6–20 for the term; ≥3 model-specific job write-ups (04 §6.9) |
| **Brand × city** | Data-driven | First Sub-Zero × La Jolla and Sub-Zero × Rancho Santa Fe; then Miele × Encinitas, Wolf × RSF, Thermador × Carlsbad (13) | ≥5 completed jobs of that brand in that city, with photos and reviews. GSC shows the brand+city query family landing on the brand or city page at average position >10 for 3 consecutive months (11 §7.3). Similarity <0.30 against both parents |
| **Service × city** | Data-driven; HVAC only in practice | AC repair × San Marcos (170), Oceanside (170), Escondido (140), Poway (90), Carlsbad (70) | ≥100 GSC impressions a month for 3 months landing on the parent city page; ≥5 jobs, ≥3 photos, ≥2 reviews; similarity <0.30 against both the city and the service page; ≥1 fact the parent lacks (04 §7.6) |
| **Out of scope** | Decision | South Bay and East County cities, Spanish-language pages, install pages | Revisit only if the owner expands service |

### 3.5 Navigation and internal-link graph

- **Header** (doc 06 §8.1, implemented in `PRIMARY_NAV`):
  - Services · Brands · Areas · Guides · Pricing, then the phone number as text and a **Book** button.
  - Mobile: a 56 px bar with a popover menu.
- **Footer:**
  - The 8 services, the 10 cities (the one place where all city links appear together) and the company and legal navs.
  - The NAP and licence block.
- **Hub and spoke:**
  - Home → every service, the brand hub plus the 5 luxury brands, every city, the cost page and Book.
  - Service → 4–8 brand pages (by machine) and 2–4 guides.
  - Brand → its 2–4 service pages, its code library (wave 2) and the cost guide.
  - City → services that have local jobs, plus 1–2 brand pages that are relevant locally (Sub-Zero for La Jolla, RSF and Del Mar; Bosch / Thermador / Miele hardness settings for hard-water cities).
  - Guide → 1 service page, 1–3 brand pages, 3 related guides and Book with the symptom pre-filled.
- **Breadcrumbs on every page below home**, as `BreadcrumbList`.
- **Anchor text:** descriptive and varied ("Sub-Zero refrigerator repair", "how to set a Bosch dishwasher for 14 gpg water"). Never "click here". Never a city-name link farm.

### 3.6 301 map from the prototype

The prototype (`verdant-sprinkles-6b34bb.netlify.app`) was never indexable: `noindex` plus robots `Disallow: /`. These redirects protect shared links and bookmarks; they don't transfer ranking equity.

**Deployment:**
- Production reuses the same Netlify site with the custom domain set as primary.
- Verify that the `*.netlify.app` host 301s to the primary domain, keeping the path. If it doesn't, add `https://verdant-sprinkles-6b34bb.netlify.app/* https://{domain}/:splat 301!`.

| Old path (also its `.html` variant) | New | Code |
|---|---|---|
| `/san-diego`, `/index.html` | `/` | 301 |
| `/refrigerator` | `/refrigerator-repair/` | 301 |
| `/washer-dryer` | `/washer-repair/` (dryer link above the fold) | 301 |
| `/dishwasher` | `/dishwasher-repair/` | 301 |
| `/oven-range-cooktop` | `/oven-repair/` | 301 |
| `/luxury-appliances`, `/premium-service-candidates` | `/luxury-appliance-repair/` | 301 |
| `/ac-repair` | `/services/` until HVAC is live; after that, no rule (the page `/ac-repair/` exists) | **302**, then removed |
| `/heating-furnace` | `/services/` until HVAC is live, then `/furnace-repair/` | **302**, then 301 |
| `/about`, `/contact`, `/reviews`, `/privacy`, `/terms`, `/service-areas` | Same path with a trailing slash | 301 (or host normalisation) |
| `/la-jolla`, `/del-mar`, `/rancho-santa-fe`, `/encinitas`, `/carlsbad`, `/carmel-valley`, `/rancho-bernardo`, `/rancho-penasquitos`, `/poway`, `/san-marcos` | `/service-areas/{same}/` | 301 |
| `/solana-beach` | `/service-areas/del-mar/` (or its own page once gated in) | 301 |
| `/cardiff-by-the-sea`, `/cardiff`, `/leucadia`, `/olivenhain` | `/service-areas/encinitas/` | 301 |
| `/torrey-hills`, `/sorrento-valley`, `/pacific-highlands-ranch` | `/service-areas/carmel-valley/` | 301 |
| `/fairbanks-ranch` | `/service-areas/rancho-santa-fe/` | 301 |
| `/4s-ranch` | `/service-areas/rancho-bernardo/` | 301 |
| `/utc-university-city`, `/utc` | `/service-areas/` | 301 |
| `/escondido`, `/oceanside`, `/south-vista` | `/service-areas/` until a page exists, then that page | 302, then 301 |
| 6 legacy pages: `/del-mar-refrigerator-repair`, `/del-mar-oven-repair`, `/rancho-bernardo-refrigerator-repair`, `/rancho-penasquitos-washer-dryer-repair`, `/encinitas-dishwasher-repair`, `/rancho-santa-fe-built-in-refrigerator-repair` | The parent city page | 301 |
| 156 generated `/{city}-{refrigerator, oven, cooktop, dishwasher, washer, dryer, built-in-refrigerator}-repair` | The parent city page. Draft or merged cities go to their merge target; boundary cities go to `/service-areas/` | 301 |

**Implementation:**
- `src/lib/redirects.mjs` already writes `dist/_redirects`. It must generate one explicit line per old path, plus its `.html` twin: about 2 × 200 lines.
- Netlify placeholders match whole path segments only, so a rule like `/:city-refrigerator-repair` cannot work.
- Use temporary rules for HVAC and boundary cities, switched by the same feature flags as the pages.
- **QA:** a CI curl script asserts exactly one hop to a 200 for every old URL in `01` inventory.

---

## 4. Keyword-to-URL map (v1)

**Rules**
- One primary intent per URL.
- Titles ≤60 characters and metas ≤155. Every length below was computed by script; `{brand.short}` is counted as 20 characters, so the config must keep `brand.short` ≤20.
- The brand name is carried by `WebSite.name` / `og:site_name` (Google's site-name line). The brand is appended to the title only on utility pages.
- Metas state no business facts. Once `{pricing.diagnosticFee}` exists, the service and brand templates may swap the last clause for "Diagnostic ${fee}, credited to the repair", but only if the result still fits in 155 characters (a CI check).
- The cost page's `{YYYY}` comes from `updatedAt`.
- Titles and H1s match doc 04 §6 except where §0.3 says otherwise.

**Source of truth in the repo**
- The keyword map lives in the content collections (`seo.title`, `seo.description`, `h1`, `primaryKeyword` per entry).
- `scripts/check-seo.mjs` fails the build on:
  - a missing or duplicate title, meta or H1;
  - lengths over the limits;
  - a primary keyword absent from the title or H1.

| # | Group | URL | Primary keyword (SD/mo unless noted) | Title (chars) | Meta description (chars) | H1 |
|---|---|---|---|---|---|---|
| 1 | Core | `/` | appliance repair san diego (1,000) + appliance repair near me (1,300) | Appliance Repair in San Diego \| Luxury & Everyday Brands (56) | Appliance repair in San Diego and coastal North County, from Sub-Zero to Samsung. A written diagnosis and estimate before any repair. Book online. (146) | Appliance repair in San Diego, diagnosed properly. |
|  | Core | `/ (HVAC variant, after C-20)` | + ac repair san diego (720) | Appliance & AC Repair in San Diego \| Repair-Only Service (56) | Appliance and AC repair in San Diego and North County, from Sub-Zero to Samsung. A written diagnosis and estimate before any repair. Book online. (145) | Appliance & AC repair in San Diego, diagnosed properly. |
| 2 | Hub | `/services/` | appliance repair service (170) | Appliance Repair Services in San Diego \| What We Fix (52) | Refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and built-ins: what we repair in San Diego and what every visit includes. (146) | What we repair |
| 3 | Hub | `/brands/` | samsung repair / lg appliance repair / ge appliance repair (90 each) | Appliance Brands We Repair in San Diego (39) | Sub-Zero, Wolf, Thermador, Miele and Viking to Samsung, LG, Whirlpool and GE: the brands we repair in San Diego, with model lines and common faults. (148) | Brands we repair |
| 4 | Hub | `/service-areas/` | appliance repair north county (30) | Service Areas: San Diego & North County Appliance Repair (56) | Where we repair appliances: San Diego, La Jolla, Del Mar, Rancho Santa Fe, Encinitas, Carlsbad, Carmel Valley, Rancho Bernardo, Poway and more. (143) | Where we work: San Diego and North County |
| 5 | Cost | `/appliance-repair-cost/` | appliance repair cost (US 720) + service call / diagnostic fee | Appliance Repair Cost in San Diego ({YYYY} Price Guide) (53) | What appliance repair costs in San Diego: the diagnostic fee, typical price ranges by repair, and when repairing beats replacing (the 50/50 rule). (146) | How much does appliance repair cost in San Diego? |
| 6 | Trust | `/faq/` | PAA set (service-call cost, 50/50 rule, is it worth repairing) | Appliance Repair FAQ: Fees, Warranty & Scheduling (49) | Straight answers on diagnostic fees, written estimates, warranty, scheduling, parts and the brands we fix, for San Diego and North County homes. (144) | Frequently asked questions |
| 7 | Trust | `/reviews/` | {brand} reviews; appliance repair san diego reviews (10) | Customer Reviews \| San Diego Appliance Repair (45) | What customers across San Diego and North County say about our appliance repairs, with a link to every original review on Google and Yelp. (138) | Customer reviews |
| 8 | Trust | `/about/` | {brand}; BHGS registration | About Us \| Independent San Diego Appliance Repair (49) | Who we are, who comes to your home and how we work: written estimates, a plain repair-or-replace call, and the registration details behind them. (144) | About {brand.name} |
| 9 | Convert | `/contact/` | {brand} phone; contact | Contact Us \| Call, Text or Book Appliance Repair (48) | Call, text or book online for appliance repair in San Diego and North County. Phone hours, the area we cover and our registered business details. (145) | Contact us |
| 10 | Convert | `/book/` | book appliance repair (GBP booking link target) | Book Appliance Repair in San Diego \| Online Booking (51) | Book an appliance repair visit in three short steps: the machine and symptom, your ZIP and a time window, then your details. We confirm the visit. (146) | Book a repair |
| 11 | Legal | `/privacy/` | n/a | Privacy Policy \| {brand.short} (37) | What we collect when you book or contact us, why, who we share it with, how long we keep it, and how to ask us about your information. (134) | Privacy policy |
| 12 | Legal | `/terms/` | n/a | Terms of Service \| {brand.short} (39) | The terms for using this site and booking a repair: the diagnostic visit, written estimates, warranty terms, text messages and cancellations. (141) | Terms of service |
| 13 | Legal | `/accessibility/` | n/a | Accessibility Statement \| {brand.short} (46) | Our accessibility commitment: the WCAG 2.2 AA standard this site is built to, known limits, and how to reach a person if anything blocks you. (141) | Accessibility statement |
| 14 | Service | `/refrigerator-repair/` | refrigerator repair san diego (390 group) | Refrigerator Repair in San Diego \| Fridge & Freezer (51) | Refrigerator and freezer repair in San Diego, from French-door models to Sub-Zero built-ins: not cooling, leaks, ice makers, noise. Written estimate first. (155) | Refrigerator and freezer repair in San Diego |
| 15 | Service | `/ice-maker-repair/` | ice maker repair (320) | Ice Maker Repair in San Diego \| Built-In & Undercounter (55) | Ice maker repair in San Diego for in-door, freezer and undercounter units, including built-in models. We find the fault and price it in writing first. (150) | Ice maker repair in San Diego |
| 16 | Service | `/washer-repair/` | washer repair san diego + washing machine repair san diego (110 + 110) | Washer Repair in San Diego \| Washing Machine Service (52) | Washing machine repair in San Diego for front-load and top-load washers: won't drain, won't spin, leaks, error codes. Written estimate before any work. (151) | Washing machine repair in San Diego |
| 17 | Service | `/dryer-repair/` | dryer repair (720) + dryer repair san diego | Dryer Repair in San Diego \| Gas & Electric Dryers (49) | Gas and electric dryer repair in San Diego: no heat, long dry times, won't start or spin, noise. We find the fault and put the price in writing first. (150) | Dryer repair in San Diego |
| 18 | Service | `/dishwasher-repair/` | dishwasher repair san diego (110) | Dishwasher Repair in San Diego \| Bosch, Miele & More (52) | Dishwasher repair in San Diego, including Bosch, Miele, Thermador and panel-ready models: not draining, leaks, error codes, poor cleaning in hard water. (152) | Dishwasher repair in San Diego |
| 19 | Service | `/oven-repair/` | oven repair (260) + oven repair san diego | Oven Repair in San Diego \| Wall, Range & Steam Ovens (52) | Oven repair in San Diego for wall, range, steam and speed ovens: not heating, wrong temperature, igniter and control faults. Written estimate first. (148) | Oven repair in San Diego |
| 20 | Service | `/stove-cooktop-repair/` | gas stove repair (320) + stove / range repair san diego (20) | Stove, Range & Cooktop Repair in San Diego (42) | Gas, electric and induction range and cooktop repair in San Diego: burners that click but won't light, dead elements, induction errors, rangetops. (146) | Stove, range and cooktop repair in San Diego |
| 21 | Service | `/luxury-appliance-repair/` | luxury / high end appliance repair; built in refrigerator repair | Built-In & Luxury Appliance Repair in San Diego (47) | Built-in and luxury appliance repair in San Diego: Sub-Zero, Wolf, Thermador, Miele, Viking, Dacor and Monogram. Independent service, written estimates. (152) | Built-in and luxury appliance repair in San Diego |
| 22 | Brand | `/brands/sub-zero/` | sub zero refrigerator repair (210; family ~510) | Sub-Zero Refrigerator Repair in San Diego (41) | Sub-Zero refrigerator, freezer and wine storage repair in San Diego: service light, warm compartments, ice makers and sealed-system diagnosis. (142) | Sub-Zero refrigerator, freezer and wine storage repair in San Diego |
| 23 | Brand | `/brands/wolf/` | wolf oven repair (40; US 3,600) | Wolf Oven, Range & Cooktop Repair in San Diego (46) | Wolf oven, range, cooktop and steam oven repair in San Diego: no heat, ignition faults, error codes such as 4910, control boards. Written estimate first. (153) | Wolf oven, range and cooktop repair in San Diego |
| 24 | Brand | `/brands/viking/` | viking repair / oven / range repair (50) | Viking Range & Refrigerator Repair in San Diego (47) | Viking range, oven, cooktop and refrigerator repair in San Diego: burners that won't light, ovens not heating, warm refrigerators and ice makers. (145) | Viking range, oven and refrigerator repair in San Diego |
| 25 | Brand | `/brands/thermador/` | thermador dishwasher repair (70) + thermador oven repair (70) | Thermador Oven, Dishwasher & Fridge Repair, San Diego (53) | Thermador oven, range, dishwasher and refrigerator repair in San Diego: E15 and E24 codes, ignition, no heat, and the right hard-water setting. (143) | Thermador repair in San Diego |
| 26 | Brand | `/brands/miele/` | miele dishwasher repair (140) | Miele Dishwasher & Appliance Repair in San Diego (48) | Miele dishwasher, washer, dryer and oven repair in San Diego: F70, F78 and F11 faults, drain and water-intake problems, steam oven issues. (138) | Miele dishwasher, laundry and oven repair in San Diego |
| 27 | Brand | `/brands/dacor/` | dacor oven / range repair (40) | Dacor Oven & Range Repair in San Diego (38) | Dacor wall oven, range, cooktop and warming drawer repair in San Diego: no heat, ignition and control faults. Independent service, written estimate first. (154) | Dacor oven and range repair in San Diego |
| 28 | Brand | `/brands/monogram/` | monogram appliance repair (10) | Monogram Appliance Repair in San Diego (38) | Monogram refrigerator, wall oven, range and dishwasher repair in San Diego: built-in refrigeration faults, ignition, no heat and control errors. (144) | Monogram refrigerator and oven repair in San Diego |
| 29 | Brand | `/brands/fisher-paykel/` | fisher and paykel dishwasher repair (70) | Fisher & Paykel DishDrawer & Fridge Repair, San Diego (53) | Fisher & Paykel DishDrawer, refrigerator and range repair in San Diego: drawers that won't drain or latch, leaks, error codes and cooling faults. (145) | Fisher & Paykel repair in San Diego |
| 30 | Brand | `/brands/bosch/` | bosch dishwasher repair (720) | Bosch Dishwasher & Appliance Repair in San Diego (48) | Bosch dishwasher, refrigerator, oven and laundry repair in San Diego: E24, E15 and E25 codes, drain and leak faults, and the right hard-water setting. (150) | Bosch dishwasher and appliance repair in San Diego |
| 31 | Brand | `/brands/samsung/` | samsung washer repair (1,000) + samsung refrigerator repair (720) | Samsung Washer & Refrigerator Repair in San Diego (49) | Samsung washer, dryer, refrigerator and dishwasher repair in San Diego: 4C, SC and UE codes, ice makers that freeze up, cooling and drain faults. (145) | Samsung appliance repair in San Diego |
| 32 | Brand | `/brands/lg/` | lg refrigerator / washer / dryer repair (590 each) | LG Refrigerator, Washer & Dryer Repair in San Diego (51) | LG refrigerator, washer, dryer and dishwasher repair in San Diego: OE, UE and D80 codes, cooling and compressor faults, ice makers and drains. (142) | LG appliance repair in San Diego |
| 33 | Brand | `/brands/whirlpool/` | whirlpool washer repair (1,000) | Whirlpool Washer & Appliance Repair in San Diego (48) | Whirlpool washer, dryer, dishwasher, refrigerator and oven repair in San Diego, including Cabrio and Duet models: drain, spin, heat and cooling faults. (151) | Whirlpool appliance repair in San Diego |
| 34 | Brand | `/brands/ge/` | ge washer repair (390) + GE Profile, Cafe | GE, Profile & Café Appliance Repair in San Diego (48) | GE, GE Profile and Café refrigerator, washer, dryer, dishwasher and range repair in San Diego: cooling, ice, drain, heat and control faults. (140) | GE, GE Profile and Café appliance repair in San Diego |
| 35 | City | `/service-areas/la-jolla/` | appliance repair la jolla (90 group) | Appliance Repair in La Jolla \| Built-In & Luxury Brands (55) | Appliance repair in La Jolla (92037): built-in refrigeration, ranges and laundry in homes near the coast, plus the dishwasher setting for 14 gpg water. (151) | Appliance repair in La Jolla |
| 36 | City | `/service-areas/del-mar/` | appliance repair del mar (40) + refrigerator repair del mar (50) | Appliance Repair in Del Mar & Solana Beach (42) | Appliance repair in Del Mar and Solana Beach: built-ins, laundry and dishwashers, with the right hardness setting for each city's own water supplier. (149) | Appliance repair in Del Mar and Solana Beach |
| 37 | City | `/service-areas/rancho-santa-fe/` | appliance repair rancho santa fe (40) | Appliance Repair in Rancho Santa Fe \| Sub-Zero, Wolf (52) | Appliance repair in Rancho Santa Fe, Fairbanks Ranch and The Crosby: Sub-Zero, Wolf and estate built-ins, plus what to know about gate access. (142) | Appliance repair in Rancho Santa Fe |
| 38 | City | `/service-areas/encinitas/` | appliance repair encinitas (260 group) | Appliance Repair in Encinitas, Cardiff & Leucadia (49) | Appliance repair in Encinitas, Cardiff, Leucadia and Olivenhain. Two water districts serve the city, so dishwasher hardness settings differ by area. (148) | Appliance repair in Encinitas, Cardiff and Leucadia |
| 39 | City | `/service-areas/carlsbad/` | appliance repair carlsbad (90) | Appliance Repair in Carlsbad, CA \| Fridge, Washer, Oven (55) | Appliance repair across Carlsbad, 92008 to 92011: refrigerators, laundry, ovens and dishwashers, and what Carlsbad's mix of desalinated water means. (148) | Appliance repair in Carlsbad |
| 40 | City | `/service-areas/carmel-valley/` | appliance repair carmel valley (30) | Appliance Repair in Carmel Valley, San Diego (92130) (52) | Appliance repair in Carmel Valley, Torrey Hills and Pacific Highlands Ranch (92130), where over half the homes were built in 2000 or later. (139) | Appliance repair in Carmel Valley |
| 41 | City | `/service-areas/rancho-bernardo/` | appliance repair rancho bernardo (30) | Appliance Repair in Rancho Bernardo & 4S Ranch (46) | Appliance repair in Rancho Bernardo, 4S Ranch, Carmel Mountain Ranch, Sabre Springs and Santaluz, where summer averages 21 days a year at 90°F or more. (151) | Appliance repair in Rancho Bernardo and 4S Ranch |
| 42 | City | `/service-areas/rancho-penasquitos/` | appliance repair rancho penasquitos (10) | Appliance Repair in Rancho Peñasquitos, San Diego (49) | Appliance repair in Rancho Peñasquitos and Torrey Highlands (92129): fridges, laundry, dishwashers and ovens in homes with a median build year of 1986. (151) | Appliance repair in Rancho Peñasquitos |
| 43 | City | `/service-areas/poway/` | appliance repair poway (170 group) | Appliance Repair in Poway, CA \| Fridge, Washer, Oven (52) | Appliance repair in Poway (92064): refrigerators, laundry, ovens and dishwashers in an inland climate zone, with the setting for Poway's own water. (147) | Appliance repair in Poway |
| 44 | City | `/service-areas/san-marcos/` | appliance repair san marcos (140) | Appliance Repair in San Marcos, CA & San Elijo Hills (52) | Appliance repair in San Marcos and San Elijo Hills: fridges, washers, dryers and dishwashers in a hot inland climate zone with three water districts. (149) | Appliance repair in San Marcos |
| 45 | Guide | `/guides/` | appliance troubleshooting (hub) | Appliance Repair Guides & Error Codes for Homeowners (52) | Troubleshooting guides, error codes and cost guides: what you can safely check yourself, what the fault usually is, and when to book a repair. (142) | Repair guides, error codes and cost guides |
| 46 | Guide | `/guides/san-diego-hard-water-appliances/` | does san diego have hard water (autocomplete) | San Diego Hard Water: Settings for Dishwashers & Ice Makers (59) | Most San Diego-area water districts report 200 to 242 ppm average hardness (12 to 14 gpg). Find yours and the dishwasher setting to use. (136) | San Diego's hard water and your appliances |
| 47 | Guide | `/guides/repair-or-replace-appliance/` | 50/50 rule (PAA in 26/54 SERPs); repair or replace refrigerator | Repair or Replace an Appliance? The 50/50 Rule Explained (56) | The 50/50 rule, appliance age and parts availability: a simple way to decide whether to repair or replace a fridge, washer, dryer or dishwasher. (144) | Repair or replace? Using the 50/50 rule |
| 48 | Guide | `/guides/appliance-lifespan/` | how long do dishwashers last (US 9,900); refrigerators (8,100) | How Long Do Appliances Last? Fridge, Washer, Dishwasher (55) | Typical lifespans for refrigerators, dishwashers, washers, dryers and ranges, what shortens them in San Diego homes, and when a repair still pays off. (150) | How long appliances last, and what shortens their life |

**Secondary keywords** per URL are listed in doc 04 §6.1–6.4. Each one goes into an H2 or H3 on its owner page. Examples:
- `/refrigerator-repair/`: "freezer repair" (210) and "built in refrigerator repair".
- `/stove-cooktop-repair/`: "induction cooktop repair" (30).
- `/brands/sub-zero/`: "sub zero ice maker repair" (50).
- `/service-areas/encinitas/`: "dishwasher repair encinitas" (70).

### 4.1 Templates for deferred page types (same rules)

| Template | Title pattern (≤60) | Meta pattern (≤155) | H1 pattern | Example |
|---|---|---|---|---|
| Symptom guide `/guides/{symptom}/` | `{Symptom}? {Causes / scope} and Fixes` | Sentence 1: the most likely cause. Sentence 2: what you can check safely and when to call. No city unless the topic is local. | `{Symptom}: causes and fixes` | "Dishwasher Not Draining? Causes and Step-by-Step Fixes" (54); H1 "Dishwasher not draining: causes and fixes" |
| Error-code library `/guides/error-codes/{brand}-{appliance}/` | `{Brand} {Appliance} Error Codes: {top 4–6 codes}` | "What each {Brand} {appliance} code means, the safe checks to try, and which part usually fails: {codes}." | `{Brand} {appliance} error codes` | "LG Dryer Error Codes: D80, D90, D95, CL & nP" (44) |
| Cost guide `/guides/{x}-repair-cost/` | `{X} Repair Cost in San Diego: {scope}` | The number range first (`[CLIENT FACT]`), then what drives it, then repair-or-replace. | `{X} repair cost in San Diego` | "Sub-Zero Repair Cost: Sealed System, Ice Maker & More" (53) |
| HVAC service `/ac-repair/` etc. | `{Service} in San Diego \| {differentiator}` | Repair-only promise + C-20 + written estimate | `{Service} in San Diego` | "AC Repair in San Diego \| Air Conditioner Repair" (47); H1 "Air conditioner repair in San Diego" |
| HVAC home title variant | n/a | n/a | n/a | "Appliance & AC Repair in San Diego \| Repair-Only Service" (56) |
| Brand × product (gated) | `{Brand} {Product} Repair in San Diego \| {model / code hook}` | Model lines + top codes + written estimate | `{Brand} {product} repair in San Diego` | "Bosch Dishwasher Repair in San Diego \| E24, E15, Leaks" (54) |
| Brand × city (gated) | `{Brand} Repair in {City} \| {product scope}` | The local proof (jobs, homes) in sentence 1 | `{Brand} repair in {City}` | "Sub-Zero Repair in La Jolla \| Built-In Refrigeration" (52) |
| Service × city (gated, HVAC) | `{Service} in {City}, CA \| {local hook}` | The local fact the parent lacks | `{Service} in {City}` | "AC Repair in Poway, CA \| Inland Heat, Repair Only" (49) |

Full wave-2 and wave-3 titles and H1s are in doc 04 §6.5–6.8. Use them as written, except the reconciliations in §0.3.

---

## 5. Page templates

**Shared on every template**
- **Header:** the 64 px desktop / 56 px mobile header.
- **Breadcrumbs:** on every page below home.
- **Sticky mobile action bar:** Call · Text · Book, each ≥48 px. Text appears only if `smsEnabled`. The bar shows once the hero CTAs leave the viewport.
- **Footer:** NAP, BHGS line, disclaimer, open-now line.
- **Booking sheet:** a `<dialog>` that every Book button opens. Each button carries a `data-source` id for attribution.
- **Shared copy blocks:** one canonical sentence each for process, pricing and warranty (§9.4), rendered from config. They count toward the ≤30% templated-text cap.

**Schema basics**
- Every page carries `WebSite` (#website), `WebPage` (or a subtype) and a reference to `#business`.
- Only the home page carries the full business node.
- JSON-LD is generated in `src/lib/schema/*` from the same data as the visible copy (doc 05 principle 2: mark up only what is visible).

### 5.1 Home (`/`)

The GBP landing page: it has to convert cold traffic from Maps in under 10 seconds.

| # | Band | Content and rules |
|---|---|---|
| 1 | Header | Logo, 5 nav items, phone as text (`tel:`), **Book** |
| 2 | Hero | <ul><li>Mono eyebrow: "San Diego · Coastal North County · Repair only".</li><li>**H1, the LCP element:** "Appliance repair in San Diego, diagnosed properly."</li><li>Subhead (1 sentence: what, which brands, written estimate).</li><li>CTAs: **Book a diagnosis** (primary, signal fill), **Call {phone}**, **Text us**.</li><li>Honest status line: "Phones are open now" / "Phones reopen {nextOpen}", computed client-side from `hours`, with a fallback string.</li><li>Trust rail in mono, each item shown only if its fact exists: BHGS Reg. # · {rating} from {count} reviews (with a link) · {warranty} · {hours}.</li><li>Right on desktop / below on mobile: inline-SVG exploded refrigerator with a COLD\|HEAT toggle.</li></ul> |
| 3 | Diagnose strip | Signature island: pick machine → symptom → see highlighted parts and likely causes → "Book this diagnosis" pre-filled. Each state links to a crawlable URL: service-page symptom anchors in v1, guide URLs from wave 2 |
| 4 | Services | Cold row (refrigerator, ice maker, luxury refrigeration; AC after the C-20), heat row (oven, range/cooktop, dryer; furnace after the C-20), neutral row (washer, dishwasher). Each card: name, 3 common faults, link |
| 5 | Brand index | Text list, luxury first (Sub-Zero, Wolf, Thermador, Miele, Viking, Dacor, Monogram, Fisher & Paykel), then Bosch, Samsung, LG, Whirlpool, GE. No manufacturer logos |
| 6 | How a visit works | 01 Request (book, call or text) → 02 Confirm (window confirmed) → 03 Diagnose and decide. The written estimate comes before any work (B&P §9844); replaced parts are returned (§9843); technicians earn no commission on parts (§9845), phrased as compliance with the law. The audit's process copy is reused (01 KEEP list) |
| 7 | Pricing card | The single pricing sentence (§9.4), the warranty sentence, then "See typical repair costs →" linking to `/appliance-repair-cost/` |
| 8 | Reviews | 3–6 real quotes with first name and initial, city, appliance, and a link to the original. Rating and count from config. No stars markup |
| 9 | Service area | SVG area map (replaces the prototype's Maps iframe: 22 requests, 489 KB), links to the 10 cities, boundary statement `{serviceRegion.dispatchNote}` |
| 10 | Guides teaser | The 3 launch guides, plus the cost page |
| 11 | FAQ | 6–8 questions in `<details>`, drawn from the PAA set: service-call cost, 50/50 rule, warranty, which brands, scheduling |
| 12 | Footer | §9.4 footer block, company and legal nav, open-now line |

**On-page SEO**
- Title and meta per §4.
- One H1.
- The first 100 words contain "appliance repair", "San Diego", "North County", and one luxury and one mass-market brand.
- 1,000–1,500 visible words.
- H2s are natural phrases that carry the secondary terms ("Refrigerators, ovens, laundry and built-ins we repair").

**Links out:** every service, `/brands/` plus the 5 luxury brands, all 10 cities, the cost page, `/book/`.

**Schema:** the full graph (doc 05 §3.3):
- `["HomeAndConstructionBusiness"]` (adding `"HVACBusiness"` after the C-20), with `@id` `/#business`, name, `legalName`, url, logo, image, telephone, address (the BHGS-registered address) and `geo` only if real.
- `areaServed`: the 10 `City` nodes, each with a Wikipedia `sameAs`.
- `openingHoursSpecification`.
- `hasCredential`: an `EducationalOccupationalCredential` "Electronic and Appliance Repair Dealer Registration", `recognizedBy` the Bureau of Household Goods and Services (`GovernmentOrganization`).
- `hasOfferCatalog` (the services).
- `makesOffer` with the diagnostic `Offer`, only when the fee exists. Its `description` equals the visible pricing sentence.
- `sameAs` (GBP, Yelp, BBB once live), then `WebSite` and `WebPage`.
- **Never** `AggregateRating`, `Review`, `SearchAction`, `speakable` or `priceRange` before facts exist.

### 5.2 Service page (`/{appliance}-repair/`)

| # | Section | Rules |
|---|---|---|
| 1 | Intro | Breadcrumb, H1, then a 2-sentence answer: what we fix, where, and the written estimate. CTAs (Book with the machine pre-filled, Call), trust rail |
| 2 | Common problems | 6–10 symptom cards from `symptoms.json`, each an H3 with: what it usually is (parts), what you can safely check, a "Diagnose this" link. In v1 the H3 has an `id` anchor; in wave 2 it links to `/guides/{symptom}/` |
| 3 | Exploded diagram | The machine's SVG (`src/components/diagrams/*`) with `data-part` ids; the legend is the parts list. Hovering or focusing a symptom highlights its parts |
| 4 | Types we service | E.g. refrigerator: French-door, side-by-side, bottom-freezer, built-in column, panel-ready. Washer: front-load, top-load, stacked |
| 5 | Brands for this appliance | 6–10 links to the brand pages for that machine (serviced brands only) |
| 6 | Visit, price, warranty | The shared blocks (§9.4) |
| 7 | Repair or replace? | An appliance-specific 50/50 note plus typical lifespan, linking to the repair-or-replace and lifespan guides |
| 8 | San Diego factor | One verified local fact relevant to the machine. Dishwashers and ice makers: hardness 200–242 ppm, H:03 or H:04, linking to the hard-water guide. Refrigerators: inland garages (Rancho Bernardo averages 21 days a year ≥90°F). Ranges and ovens: none unless the job log shows one |
| 9 | Recent jobs | 2–4 anonymised `JobCard`s for this machine (city, brand, symptom → cause → fix, visits, month) |
| 10 | FAQ | 4–6 appliance-specific PAAs |
| 11 | Coverage and CTA | Compact links to the 10 cities, then a booking CTA |

- **Words:** 1,400–2,000. Competitive range: the #1 for "washer repair san diego" has 748 words; SD refrigerator pages run 740–2,894 (11 §0.4); the cohort runs 1.2–2.5k (02 §8).
- **Schema:** `WebPage` → `about` → `Service` (`serviceType`, `provider` → #business, `areaServed`, and `offers` only if the fee exists), `BreadcrumbList`, `FAQPage` (visible Q&A only).
- **Links in:** home, `/services/`, brand product sections, city H2s, guides.
- **Links out:** brands, 2–4 guides, cost page, `/book/?machine={id}`.

### 5.3 Brand page (`/brands/{brand}/`)

| # | Section | Rules |
|---|---|---|
| 1 | Intro | H1, then 2 sentences: which {brand} products we repair, independent service. CTA |
| 2 | Product sections | One H2 per product ("Sub-Zero built-in refrigerator repair", "Sub-Zero wine storage repair"). Each lists model families and series by name, common failures, and the indicator lights or codes for that product |
| 3 | Codes and indicators | A table (code → meaning → safe check → likely part), linking to `/guides/error-codes/{brand}-{appliance}/` from wave 2 |
| 4 | Model tag | Where to find the model and serial label (diagram). The booking form asks for a photo of it |
| 5 | What we see | Failure notes from the job log (`[CLIENT FACT]`), plus parts sourcing and typical lead time (`[CLIENT FACT]`) |
| 6 | Cost | `{brand}` cost range (`[CLIENT FACT]`), linking to the cost guide; for Sub-Zero, to `/guides/sub-zero-repair-cost/` |
| 7 | Local note | Sub-Zero / Wolf / Thermador: the coastal-home paragraph naming La Jolla, Del Mar, Rancho Santa Fe and Carmel Valley (11 §7.3), with no separate URLs. Bosch / Thermador / Miele: the hardness table (H:03 / H:04; Miele 12–14 °dH) by water district |
| 8 | Jobs, FAQ | 2–4 jobs; 4–6 FAQs (e.g. "Can a Sub-Zero be rebuilt?", "How long do Sub-Zeros last?") |
| 9 | Disclaimer | "Independent service company. Not affiliated with or authorized by {Brand} unless stated." |

- **Words:** 1,200–2,000 for mass-market brands; 1,500–2,200 for luxury brands (OPUS 1.2–2.4k, Alpha Pro 2.9–3.6k).
- **Schema:** `Service` named "{Brand} appliance repair", with `serviceType` and `provider` → #business. **No `brand` property, no manufacturer logo as `image`** (05 §5.7). Plus `BreadcrumbList` and `FAQPage`.
- **Links:** to the 2–4 matching service pages, the code library and the cost guide. City pages link in.

### 5.4 City page (`/service-areas/{city}/`)

| # | Block (gate role) | Rules |
|---|---|---|
| 1 | Intro | H1 "Appliance repair in {City}". Two sentences naming the ZIPs and sub-areas. CTAs. Coverage statement (`[CLIENT FACT]`) |
| 2 | Recent jobs in {City} (completeness) | ≥3 `JobCard`s by day 90, at least 1 at launch (index gate) |
| 3 | Reviews from {City} (completeness) | ≥2 quotes with permission, linked to the source; no schema |
| 4 | Water (index gate) | Supplier(s) with PWS id, 2025 average and range in ppm and gpg, Bosch/Thermador `H:0x`, Miele °dH, source link. Cities with split supply get a table by neighbourhood (§6.3) |
| 5 | Climate and coast (index gate) | CEC climate zone, ZIP-centre distance to the coast, nearest NOAA 1991–2020 normals (days ≥90°F, July mean max), and what that means for this house type (garage fridges, condenser coils; AC after the C-20) |
| 6 | Housing stock (index gate) | ACS 2020–2024: median year built, % before 1980, % 2000 or later. Kitchens we see there (`[job log]`) |
| 7 | Access and logistics (index gate) | Public rules only: SDMC 59.5.0404 or County Code 36.408 work hours; gates (Fairbanks Ranch, The Crosby, Santaluz, Ocean Hills); parking and arrival-window notes (`[CLIENT FACT]`) |
| 8 | Local specialism H2 | La Jolla, Rancho Santa Fe, Del Mar: built-in / Sub-Zero / Wolf / Thermador / Miele, linking to the brand pages. Rancho Bernardo, Poway, San Marcos: inland heat (HVAC H2 after the C-20) |
| 9 | Sub-area H2s | E.g. Encinitas → Cardiff, Leucadia, Olivenhain, each with its own water line |
| 10 | Local Q&A (index gate) | 3–5 questions people in that city ask, from PAA, calls and city results pages |
| 11 | Services and booking | Compact list of the services with local jobs; booking CTA with the ZIP pre-filled |

- **Words:** 900–1,400. **≥500 city-specific; templated text <30%.**
- **Schema:** `WebPage` → `about` → `City` (Wikipedia `sameAs`), `Service` with `areaServed` = that `City`/`Place` and `provider` → #business. **No per-city LocalBusiness.** `FAQPage` only for visible Q&A.
- **Never:**
  - City names stuffed into alt text.
  - A 30-city link grid.
  - Copying the GBP description.
  - A "local office" address.

### 5.5 Guide (`/guides/…`): symptom, error-code and cost variants

| # | Section | Rules |
|---|---|---|
| 1 | Answer first | H1, then a first sentence that gives the meaning or most likely cause (doc 13). Byline (technician `Person`, with consent) and a visible "Updated {date}" |
| 2 | Safety box | Unplug or shut the gas. When to stop and call |
| 3 | Quick checks | A numbered list of safe DIY steps. No sealed-system, gas-valve or live-electrical work |
| 4 | Causes table | Cause → sign → part → DIY? → typical repair range (`[CLIENT FACT]`, otherwise the column is omitted) |
| 5 | By type or brand | H2 per machine type or brand (e.g. "Samsung ice maker not working", 8,100 US/mo), linking to brand pages |
| 6 | Part sections | H3 per part (belt, thermal fuse, igniter, door gasket, drain-pump filter, oven temperature sensor): the doc 12 part clusters |
| 7 | When to call a pro | The CTA pre-fills the booking form with machine and symptom. The pricing sentence |
| 8 | Related | 3 related guides, the service page, 1–3 brand pages |
| 9 | FAQ | Visible Q&A |

**Variants**
- **Error-code library:** one page per brand×appliance. A code table up top, then an H2 per code (meaning → safe checks → when it is a part → typical repair), then reset procedures. 1,500–3,000 words. A code gets its own page only at ≥5,000 US/mo **and** a top-10 rank for the library page (likely first: LG D80, LG OE/UE).
- **Cost guide (incl. `/appliance-repair-cost/`):**
  - The number answer in the first 2 sentences.
  - **Table 1:** mass-market vs premium ranges by repair (client data).
  - What the diagnostic fee covers.
  - Price drivers, then the 50/50 rule.
  - FAQ, sources, author, Updated date.
  - Never scare copy (CLRA §1770(a)(15)).
  - Format modelled on Alpha Pro's cited table (13).

**Words:**
- Symptom guides 1,500–2,500.
- Flagship guides (dishwasher-not-draining, refrigerator-not-cooling, hard water, cost hub) up to 3,500 (13).

**Schema:**
- `Article` (author `Person` with `hasCredential` EPA 608 where true, `datePublished`, `dateModified`, `publisher` → #business), `BreadcrumbList`, `FAQPage` (visible).
- **No `HowTo`** (rich result retired; doc 05 §3.7).

**Links:** down to service and brand pages; up to `/guides/`; across to 3 siblings. Diagnose states point here.

### 5.6 Contact (`/contact/`) and Book (`/book/`, `/thanks/`)

**`/book/`** is the primary conversion page and the GBP booking URL (with `?utm_source=google&utm_medium=organic&utm_campaign=gbp-booking`). The same component renders inside the booking `<dialog>`.

| Step | Fields | Rules |
|---|---|---|
| 1 | Machine (chips), brand (select; "Not sure" allowed), symptom (chips from `symptoms.json` for that machine, plus "Other" with text) | Pre-filled from `?machine=&brand=&symptom=` or Diagnose state |
| 2 | ZIP (validated against `serviceArea.zips`; out-of-area shows a phone fallback, not a dead end), preferred window (date + AM/PM), optional photo of the model tag (≤10 MB, re-encoded and EXIF-stripped server-side) | `inputmode="numeric"`, `autocomplete="postal-code"` |
| 3 | Name, mobile (required), email (optional), address line (optional, or asked on confirmation), **SMS consent checkbox: unchecked and optional, with the consent text adjacent** (§9.4) | 24×24 px minimum targets; errors inline and in a summary |

**Booking behaviour**
- Progress indicator.
- Back works without losing data: `sessionStorage` persistence (WCAG 3.3.7).
- Honeypot field.
- Cloudflare Turnstile loaded on the first form interaction (never at page load).
- No-JS fallback: one long `<form method="post" action="/api/lead">` with the same field names, answered with a 303 to `/thanks/`.
- Call and Text alternatives visible on every step.
- **`/thanks/`** (`noindex`): what happens next, the response-time statement from config (`{responseTime}`), and what to have ready (model tag, access notes, gate codes).

**`/contact/`**
- Phone, text and email, then hours and the open-now line.
- **The BHGS-registered address**, labelled "Registered business address; service is provided at your home".
- Service-area map and ZIP list.
- Links to Book and the FAQ.
- 250–400 words.

**Schema:** `/contact/` = `ContactPage`; `/book/` = `WebPage`. No `ReserveAction`: it adds nothing for a service-area business.

### 5.7 Other pages (short spec)

- **Hubs** (`/services/`, `/brands/`, `/service-areas/`, `/guides/`):
  - 300–700 words of real intro plus generated cards. `/brands/` splits luxury, premium and standard tiers.
  - `/service-areas/` carries the SVG map, the 10 city pages, a "City of San Diego neighbourhoods" list (Pacific Beach, Clairemont, University City, Mira Mesa, Scripps Ranch, Point Loma) with no pages, and the boundary statement.
  - Schema: `CollectionPage` + `ItemList`.
- **About:** 600–1,000 words.
  - Who owns the company and why it repairs and doesn't sell (positioning).
  - Technician cards (consent; EPA 608 type).
  - Registration details (BHGS; CSLB once issued), insurance (if true), the half-day photo shoot.
  - Schema: `AboutPage` + `Person` per technician.
- **Reviews:** rating and count from config; every review quoted with permission and linked to its source; the review policy ("we ask every customer the same way"). `WebPage` only.
- **FAQ:** 20–30 questions grouped (fees, process, warranty, brands, area, HVAC after licensing). 1,500–2,500 words. `FAQPage`.
- **Legal:**
  - **Privacy:** CalOPPA items, SMS clause, vendors list, the Do-Not-Track statement, GPC.
  - **Terms:** diagnostic visit, estimates, warranty, SMS terms, cancellations.
  - **Accessibility statement:** WCAG 2.2 AA target, date, phone and email contact, response time.

---

## 6. Content requirements

### 6.1 Word ranges and depth by page type

| Page type | Words | Unique share | Evidence |
|---|---|---|---|
| Home | 1,000–1,500 | n/a | SD head-term winners are SD-only homepages (11 §7.1) |
| Service | 1,400–2,000 | ≥70% machine-specific | Cohort 1.2–2.5k (02 §8); #1 washer page 748 words; SD fridge pages 740–2,894 (11) |
| Brand (mass-market) | 1,200–2,000 | ≥70% brand-specific | OPUS 1.2–2.4k; Alpha Pro 2.9–3.6k (02) |
| Brand (luxury) | 1,500–2,200 | ≥70% | Luxury intent, $79.46 Sub-Zero CPC (04) |
| City | 900–1,400 (gate ≥600) | ≥500 city-specific words; templated <30% | Precision Air 1,000–1,160 at 0.22 similarity (03); doc 04 §7.4 |
| Symptom guide | 1,500–2,500 | 100% | Doc 13 citation format |
| Flagship guide / cost hub | 2,000–3,500 | 100% | Doc 13 |
| Error-code library | 1,500–3,000 | 100% | Axis code pages rank nationally (12) |
| Hubs | 300–700 + cards | n/a | |
| About | 600–1,000 | n/a | |
| FAQ | 1,500–2,500 | n/a | PAA coverage |
| Contact | 250–400 | n/a | |

### 6.2 Writing rules

- **Answer first.** The first sentence of every page and section answers its question. No throat-clearing.
- **No hedging filler.** The prototype ran 5.6% hedge words (01). Say what usually fails, and how often in our jobs (`[job log]`).
- **Facts only through tokens:** `{{fact:…}}` for client facts; doc 14 values from `data/14-city-facts.json` with source and year printed under each table.
- **Experience signals:** a named technician author on guides (consent), real job write-ups, original photos.
- **Words that need proof** (§9.5): "licensed" (appliance work is a registration, not a licence), "certified", "authorized", "factory", "24/7", "emergency", "same-day", "free", "guaranteed", "best", "#1", "bonded" (never).
- **The AI-written-copy rule:** drafting with AI is allowed; publishing unreviewed copy is not. Every page gets a technician fact-check (Google: scaled content abuse applies "no matter how it's created").
- **Reading level:** about grade 8; sentences under 25 words; American spelling.

### 6.3 Verified local facts per city (doc 14; 2025 CCRs, CEC, ACS 2020–2024, NOAA 1991–2020)

How to read this table:
- Hardness is the 2025 annual average (range) as total hardness in mg/L as CaCO₃ (ppm); 1 gpg = 17.1 ppm.
- Dishwasher settings: Bosch and Thermador US manuals use Clark degrees, and the factory default is H:00. Miele is set in °dH, at least the figure shown.
- Coast distance is from the ZIP centre.

| City page | ZIPs, jurisdiction | Water: supplier → hardness → dishwasher setting | Climate zone; coast | Nearest NOAA normals | Housing (ACS) | Access rules (public) | Sub-areas on page |
|---|---|---|---|---|---|---|---|
| **La Jolla** | 92037; City of San Diego community (99.5% of the plan area is in 92037) | City of SD PUD (Miramar / Alvarado overlap) → **242 (200–285) ppm, 14.1 gpg** → **H:04**, Miele ≥14 °dH | CZ7; **0.4 mi** | SeaWorld (6.3 mi): **0.3 days ≥90°F/yr**, July max 72.2°F. Miramar (6.9 mi): 20.4 days | Median built **1975**; **65.6% pre-1980**; 5.4% pre-1940; 11.9% 2000+; 19,688 units | SDMC 59.5.0404: no disturbing construction noise 7 p.m.–7 a.m., Sundays or holidays without a permit; 59.5.0401: property-line limits 50/45/40 dB | — |
| **Carmel Valley** | 92130; City of San Diego communities | City of SD (Miramar) → 242 ppm → **H:04**, Miele ≥14 | CZ7 (100%); 3.3 mi | No coastal station nearby; Miramar (7.0 mi) 20.4 days. Quote the CZ, not heat days | Median **2001**; 5.1% pre-1980; **52.2% 2000+**; 23,735 units | SDMC as La Jolla | Torrey Hills, Pacific Highlands Ranch, Sorrento Valley (residential) |
| **Rancho Bernardo** (+ 4S Ranch) | 92127, 92128. RB, Carmel Mountain Ranch, Sabre Springs: City of SD. 4S Ranch: unincorporated county. Santaluz: Black Mountain Ranch, City of SD | City of SD (Miramar) 242 → **H:04** for RB, CMR, Sabre Springs. **OMWD 200 ppm (11.7 gpg) → H:03, Miele 12 for 4S Ranch** | **CZ10** (92127: 76.4% CZ10; 92128: 99.1%); 9.0 / 11.6 mi | **Rancho Bernardo station (1.8 mi): 21.0 days ≥90°F, July max 81.5°F** | 92127: median **2003**, 62.4% 2000+. 92128: median **1986**, 27.0% pre-1980 | SDMC; 4S Ranch under County Code 36.408 (no construction equipment 7 p.m.–7 a.m., Sundays, listed holidays). Santaluz: North and South gates off Camino Del Sur | 4S Ranch, Carmel Mountain Ranch, Sabre Springs, Santaluz |
| **Rancho Peñasquitos** | 92129; City of SD community | City of SD (Miramar) 242 → **H:04** | Official CZ7, but **47.6% of the ZIP's area is CZ10**; 8.1 mi | RB (4.8 mi): 21.0 days; Miramar (6.7 mi): 20.4 | Median **1986**; 30.0% pre-1980; 18.1% 2000+ | SDMC | Torrey Highlands |
| **Encinitas** | 92024 (90.0% Encinitas), 92007 (100%) | **Split:** San Dieguito WD (Badger plant) → 235 (200–280) ppm, 13.7 gpg → **H:04**, Miele 14: Leucadia, Old Encinitas, Cardiff, part of New Encinitas. **OMWD → 200 ppm → H:03**, Miele 12: Olivenhain and the rest of New Encinitas | CZ7; 92024 2.5 mi, 92007 **0.6 mi** | Carlsbad Palomar (5.1 mi): 3.0 days, July max 74.2°F | 92024: median 1981, 47.5% pre-1980. 92007: median **1977**, 61.2% pre-1980 | No published vendor rules found | Cardiff, Leucadia, Olivenhain |
| **Del Mar** (+ Solana Beach section) | 92014 (27.2% Del Mar, 49.5% City of SD by land); 92075 (86.0% Solana Beach) | **Del Mar: City of Del Mar water, treated by City of SD at Miramar → 242 → H:04.** **Solana Beach: Santa Fe Irrigation District (Badger) → 235 → H:04** (parts OMWD 200 → H:03) | CZ7; **1.0 / 0.9 mi** | No station within 9 mi; quote the CZ and coast distance only | 92014: median **1975**, **68.0% pre-1980**. 92075: median 1976, **72.7% pre-1980** | No published vendor rules found | Solana Beach |
| **Rancho Santa Fe** | 92067 (RSF CDP 30.0%, Fairbanks Ranch CDP 22.6% of land), 92091; unincorporated county | **Split:** SFID → 235 → H:04 (parts of RSF and Fairbanks Ranch); OMWD → 200 → H:03 (all or parts of RSF, Fairbanks Ranch, Santa Fe Valley). Set by the water bill | CZ7 (92067: 17.5% CZ10); 5.2 / 6.3 mi | Brackets only: RB (6.3 mi) 21.0 days; Carlsbad Palomar (9.0 mi) 3.0 days | 92067: median 1988, 33.8% pre-1980, 28.2% 2000+. 92091: median 1987 | County Code 36.408. RSF Association Standard Conditions (contractors respect construction-hour limits). **Fairbanks Ranch:** 2 main entrances, other gates residents-only, vendors scheduled through the online system, 24-hour security. **The Crosby:** visitor pass at the gate | Fairbanks Ranch, The Crosby |
| **Carlsbad** | 92008, 92009, 92010, 92011; City of Carlsbad | **Carlsbad MWD (most):** 82% imported (Skinner **230 ppm → H:04**) and 18% desalinated (**60.5 ppm → H:00**), so the setting depends on the source. Parts served by OMWD (200 → H:03) and Vallecitos WD (by source) | CZ7 (92010 and 92011 are missing from the CEC list; polygons 100% CZ7); 1.4–3.9 mi | **Carlsbad Palomar (2.2 mi): 3.0 days, July max 74.2°F** | 92008: median 1980, 50.9% pre-1980. 92009: 1991. 92010: 1992. 92011: 1994 | — | La Costa, Aviara, Bressi Ranch only with jobs |
| **Poway** | 92064 (88.5% City of Poway) | **City of Poway (Berglund WTP) → 218 (214–223) ppm, 12.7 gpg → H:03**, Miele 13 | **CZ10** (100%); **14.8 mi** | RB (4.7 mi): 21.0 days, July max 81.5°F | Median **1978**; **55.6% pre-1980** | — | — |
| **San Marcos** | 92069 (55.9% city), 92078 (78.7% city) | **Three districts:** Vallecitos WD (most; by source: Skinner 230 → H:04, desal 61 → H:00, OMWD 200 → H:03, Weese 226 → H:04); Vista ID → 215 (54–310) → H:03; OMWD → 200 → H:03 | **CZ10**; 10.6 / 7.9 mi | Brackets: Escondido #2 (5.3 mi) **53.9 days, July 87.2°F**; Carlsbad Palomar (5.7 mi) 3.0 | 92069: median 1987. 92078: median **2000**, 49.2% 2000+ | — | San Elijo Hills (with jobs), Lake San Marcos |
| Escondido (owner decision) | 92025–92027, 92029 (city is a minority of each ZIP's land) | City of Escondido → 215 (210–230) → H:03; Rincon del Diablo ID1 → 230 → H:04; ID A → 215 → H:03 | CZ10; 10–19 mi | Escondido #2: 53.9 days, July max 87.2°F | Median 1978–1985 | — | — |
| Oceanside (owner decision) | 92054, 92056–92058 | City of Oceanside by source: Weese 226 (160–310) → H:04; Mission Basin 244 → H:04; SDCWA desal 61 → H:00 | CZ7; 1.1–7.1 mi | Oceanside Marina: 0.5 days, July 69.9°F. Muni Airport: 4.7 days | Median 1976–1994 | Ocean Hills Country Club (55+): gate guarded 24/7 | — |
| Vista (owner decision) | 92081, 92083, 92084 | Vista Irrigation District → 215 (54–310) → H:03 (edge) | CZ7 (92084: 62.3% CZ10 by area); 5.9–9.9 mi | Vista station: 18.7 days, July 78.9°F | Median 1979–1988 | — | — |

**Sources** (print the relevant ones under each city table):
- City of SD 2025 CCR: https://www.sandiego.gov/sites/default/files/2026-06/pud-annual-drinking-water-quality-report-2025.pdf
- OMWD 2026 CCR: https://www.olivenhain.com/wp-content/uploads/2026-CCR-2025-data.pdf
- SFID 2025 report: https://www.sfidwater.org/DocumentCenter/View/2050/2025-Water-Quality-Report-Santa-Fe-Irrigation-District-CA-Web
- San Dieguito WD: https://www.encinitasca.gov/home/showpublisheddocument/14426/639173020950070000
- Carlsbad MWD: https://www.carlsbadca.gov/home/showpublisheddocument/26742/639148805006430000
- Poway (eAR): https://ear.waterboards.ca.gov/Home/ViewCCR?PwsID=CA3710015&Year=2025&isCert=false
- Vista ID: https://www.vidwater.org/files/f6d11041c/2026+CCR+English+Web+Version.pdf
- CEC climate zones by ZIP: https://www.energy.ca.gov/sites/default/files/2020-04/BuildingClimateZonesByZIPCode_ada.xlsx
- ACS B25035: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/
- NOAA normals: https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/access/
- SDMC noise: https://docs.sandiego.gov/municode/MuniCodeChapter05/Ch05Art09.5Division04.pdf
- County Code 36.408: https://codelibrary.amlegal.com/codes/san_diego/latest/sandiego_regs/0-0-0-76086
- RSF Association: https://www.rsfassociation.org/Files/Library/STANDARDCONDITIONHANDOUT2017V2.PDF
- Fairbanks Ranch: https://members.thefairbanksranch.com/about/security

**Not to publish until the job log supports it** (doc 14 hypotheses with no public data):
- "La Jolla kitchens are full of Sub-Zero built-ins".
- HOA rules that aren't published.
- "Small lots and tight parking".
- Any "salt air destroys appliances" claim beyond what our jobs show.
- The street-level water-district boundaries inside Encinitas, Carlsbad, San Marcos, Escondido, Rancho Santa Fe and 92127. These were not mapped, so the copy tells people to check their water bill.

### 6.4 Client-supplied content per page type

| Item | Needed for | Minimum at launch | Day-90 target |
|---|---|---|---|
| Job write-ups (city, brand, model family, symptom, cause, fix, visits, month; consent) | City, service and brand pages | ≥1 per launch city; ≥2 per service page | ≥3 per city; ≥3 per luxury brand |
| Original photos (EXIF date kept internally, GPS stripped; no faces or house numbers without consent) | All templates, GBP | 10–20 from a half-day shoot | 2–4 new each week |
| Reviews quoted with permission | Home, city, reviews page | Whatever exists, linked | ≥2 per city |
| Technician bios (consent, EPA 608 type) | About, guide bylines | ≥1 author | All technicians |
| Price ranges by repair type | Cost hub and cost guides | Diagnostic fee + 5 common repairs | Full Table 1 |
| Access notes (gates, arrival windows) | City block 7 | RSF / Fairbanks / Santaluz | All cities |

---

## 7. Design direction: Direction A, "Exploded View" (doc 06; scored 4.80)

### 7.1 Concept

The brand *is* the diagnosis. Technical line drawings pull each machine apart into labelled parts, the way a technician thinks.

**Temperature is the colour system:**
- **Cold** (blue) for machines that move heat out: refrigerators, ice and wine, AC.
- **Heat** (rust) for machines that make heat: ovens, ranges, dryers, furnaces.
- **Neutral** for washers, dishwashers and the luxury hub.
- Implemented as `data-temp` and `MACHINE_TEMP` in `src/lib/taxonomy.ts`.

Editorial calm on warm paper, a single signal-orange action colour, and mono labels for data. It reads "precise and honest", not "discount repair".

### 7.2 Palette

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--paper` | `#F4F2ED` | Page background | — |
| `--paper-2` | `#EAE7DF` | Alternate bands, cards | — |
| `--ink` | `#121518` | Text, dark bands | 16.38:1 on paper |
| `--graphite` | `#4E555B` | Secondary text | 6.77:1 |
| `--rule` | `#CFCAC0` | Hairlines and diagram guides | **Decorative only.** Never the only boundary of a control (WCAG 1.4.11) |
| `--signal` | `#FF6A2B` | Primary CTA **fill** with ink text | Ink on signal 6.41:1. Never white on signal; never signal as body text |
| `--cold` | `#1F5F8B` | Cold machines, links in cold context | 6.12:1 |
| `--heat` | `#B93C15` | Heat machines, warnings | 5.05:1 |
| `--cold-on-ink` | `#7FB3E0` | Cold accents on dark bands | — |
| `--heat-on-ink` | `#FF8A5C` | Heat accents on dark bands | — |

### 7.3 Typography

- **Field Sans:** Mona Sans variable renamed and subset to 58 KB woff2.
  - Axes `wdth` 87.5–112.5 and `wght` 300–800.
  - `font-display: swap`, preloaded.
  - Size-adjusted fallback metrics, so the swap causes no layout shift.
- **Geist Mono** (22 KB, 400–600, `font-display: optional`, not preloaded): eyebrows, data, codes, trust rail.
- **Scale (fluid `clamp()`):**
  - H1 44→96 px (`wght` 780, `wdth` 104, leading 0.95).
  - H2 32→56 px.
  - Body 17–18 px / 1.55.
  - Mono labels 12–13 px, caps, +0.08em tracking.
  - Measure ≤68ch.
- **Fallback pairing**, if licensing or rendering forces a change: Instrument Sans.

### 7.4 Motion system

**Tokens**
- `--ease-mech: cubic-bezier(.65,0,.35,1)` (mechanical moves).
- `--ease-out: cubic-bezier(.22,1,.36,1)` (UI).
- Durations: 120 ms (micro), 240 ms (UI), 480–700 ms (section reveals), 900 ms (the hero diagram settling).

**Rules**
- Animate `transform` and `opacity` only.
- **Nothing above the fold starts at `opacity: 0`.** That produced NO_FCP in doc 10's tests. The hero diagram starts visible, slightly exploded, and settles.
- Scroll effects use CSS scroll-driven animations (`animation-timeline: view()`), not JS.
- `prefers-reduced-motion: reduce` and `Save-Data` give final static states: no WebGL, no stroke drawing, instant view transitions. Helpers: `prefersReducedMotion`, `saveData`, `heavyEffectsAllowed` in `src/scripts/motion.ts`.
- Banned (06):
  - Lenis or any scroll-hijack.
  - Custom cursors, preloaders.
  - Horizontal scroll sections.
  - Autoplay sound.
  - Loops over 5 s without a pause control (WCAG 2.2.2).

### 7.5 Signature interactions

1. **Exploded hero diagram.**
   - An inline SVG refrigerator whose parts settle into place over 900 ms.
   - A **COLD | HEAT** toggle (`aria-pressed`) swaps the hero to an oven / range diagram through a same-document View Transition.
2. **Diagnose** (8–12 KB island, loaded when visible).
   - Machine → symptom → the diagram highlights the likely parts (`data-part`) with callouts → "Book this diagnosis" opens the booking sheet pre-filled.
   - Every state has a real URL (anchor in v1, guide in wave 2), so it is crawlable and shareable.
   - Data comes from `/diagnose/{machine}.json`.
3. **Scroll-drawn diagrams** on service and brand pages: `stroke-dashoffset` tied to `view()`.
4. **Kinetic width:** short H2s animate `wdth` 87.5→104 as they enter, using the variable axis, at no byte cost.
5. **Cross-document View Transitions** (`@view-transition { navigation: auto; }`).
   - The machine icon morphs from a card into the service-page hero.
   - No `ClientRouter`.
   - Speculation Rules with moderate eagerness make navigations near-instant.
6. **Thermal plate** (optional WebGL2, ≈0.5 KB shader).
   - A frost or ember texture behind the dark pricing band, rendered in an `OffscreenCanvas` worker.
   - Starts after the first interaction or 5 s idle (`onInteractionOrIdle`), never on reduced-motion or Save-Data, `aria-hidden`.
   - Never at load: WebGL at load cost 3 Lighthouse points in doc 10.
7. **Magnetic CTA:** desktop only, fine pointer, 6 px maximum pull.

### 7.6 Hero specification

- **Mobile (360–430 px wide):**
  - Eyebrow, H1 over 3 lines, subhead, the **Book** button (full width, 48 px+), Call and Text as a second row, the status line, then the trust rail.
  - The diagram sits below the CTAs.
  - **No image file above the fold** (06 budget). Inline SVG counts as HTML, not a request.
- **Desktop:** a 12-column grid.
  - Text in columns 1–6, the diagram in 7–12, the toggle under the diagram.
  - The H1 is the LCP element, served as text with the preloaded font.
- **Copy:** already in `src/content/site/home.json`, with an HVAC variant gated by `hvacEnabled()`.

### 7.7 Component list

| Area | Components (existing → `src/components/…`, or to build) |
|---|---|
| Layout | `layout/Header` (popover mobile menu), `layout/Footer` (NAP, licence block, open-now), `layout/StickyActionBar`, Breadcrumbs (build), SkipLink (build) |
| Brand | `brand/Logo`, `brand/LogoMark` |
| Conversion | `booking/BookingSheet` (`<dialog>`, 3 steps), BookPage (build), CTAGroup (build), OpenNowLine (build), TrustRail (build, fact-gated), PricingSentence / WarrantySentence (build, from config), SmsConsent (build, exact copy) |
| Diagrams | `diagrams/*` (Refrigerator, WineIce, Dishwasher, Washer, Dryer, Oven, Range, Luxury, Ac, Furnace, AreaMap, HeroDiagram, DiagramShell, Part, Sym) |
| Sections | `sections/Diagnose`, `DiagnosePanel`, ServiceRows, BrandIndex, ProcessSteps, PricingCard, ReviewQuotes, AreaMapSection, GuideTeaser, FAQ (`<details>`), JobCard, CityFactsPanel (water / climate / housing tables with sources), CodeTable, CostTable, AnswerBox, SafetyBox, AuthorBox, Disclaimer (all to build) |
| UI | `ui/Fact` (placeholder chip / production guard), `ui/Icon`, `ui/ThermalPlate`, Button, Chip, Field, Select, ErrorSummary, Toast (build) |
| SEO | `seo/Head` (title, meta, canonical, OG, robots), `seo/JsonLd` |

### 7.8 Conversion system

1. **Three ways to act, always visible:** Call, Text (if SMS is enabled), Book. The phone number is shown as text in the header (not icon-only; 858's unlabeled button is the anti-pattern).
2. **Honest availability:** an open-now line computed from `hours`; "Online booking is always open" when phones are closed. No fake urgency, no countdowns.
3. **Booking in 3 steps** (≤7 visible fields). Machine and symptom are pre-filled from context: service page, brand page, Diagnose state, guide.
4. **Risk reversal by fact, not slogan:** the written estimate before work, the credited diagnostic, the warranty sentence, the BHGS number. Each appears only when configured.
5. **Proof near the ask:** a review quote and a job card within one scroll of every booking CTA on money pages.
6. **No interruptions:** no popups, no chat widget, no cookie wall (there are no cookies to consent to; §8.8).

### 7.9 Imagery

- Around 12 master SVG diagrams carry the visual identity.
- Stock or AI images may appear **only** as duotone atmosphere (texture, never people at work).
- **Hard rule:** nothing implies it is our technician, van or job unless it is.
- **Book a half-day photo shoot before launch.** Shot list:
  - A technician's hands on a built-in refrigerator panel, a multimeter reading, the model tag.
  - Laid-out tools, a replaced part handed back to the customer (B&P §9843).
  - The van showing the registered name and number, technician portraits with consent.
  - 2–3 real kitchens (owner consent; no house numbers).
- These photos also feed GBP (10–20 at launch).

### 7.10 Awwwards and galleries

- Submit once the real photos, content and the Diagnose interaction are live (target month 2–3).
- Awwwards submission costs $65; also CSSDA and FWA.
- Design-gallery links count as P2 authority (12 row 44).

---

## 8. Technical plan

### 8.1 Stack and versions (pinned; doc 07 and `package.json`)

| Layer | Choice |
|---|---|
| Runtime | Node 22 LTS (22.23.x) |
| Framework | **Astro 7.4.14**, static output, no adapter. `trailingSlash: 'always'`, `build.format: 'directory'`, inline stylesheets |
| Build | Vite 8 (bundled), TypeScript 6.0.3, Zod 4 (content schemas), `@astrojs/check` 0.9.12 |
| Integrations | `@astrojs/sitemap` 3.7.7, Astro Fonts API (local provider), Astro CSP (SHA-256 hashes; the speculation-rules hash already wired) |
| Images | `sharp` 0.35.6 → AVIF/WebP at build; Netlify Image CDN off |
| Browser features | Speculation Rules, cross-document View Transitions, CSS scroll-driven animations, `popover`, `<dialog>`, `<details>` |
| JS islands | Diagnose (≈8–12 KB), BookingSheet, open-now, beacon. WebGL2 thermal plate in a worker. **No GSAP, no Lenis, no React** |
| Functions | Netlify Functions (`netlify/functions/*.mts`): `lead`, `b` (beacon). The optional `@astrojs/netlify` 8.2.14 adapter only if SSR is ever needed (`imageCDN: false`, `staticHeaders: true`) |
| QA tooling | Lighthouse 13.7.0 (CI, median of 3), axe-core via Playwright, linkinator, custom checks in `scripts/` |

### 8.2 Folder structure

```
src/
  content.config.ts            # Zod schemas for every collection
  content/
    site/                      # business.json (facts), home.json, services.json, brands.json,
                               # areas.json (+ local fact blocks from data/14-city-facts.json), symptoms.json, faqs.json
    guides/                    # *.mdx (wave 2+)
    codes/                     # {brand}-{appliance}.json error-code libraries
    jobs/                      # anonymised job write-ups (consent flag)
    reviews/                   # quoted reviews (permission flag, source URL)
    team/                      # technicians (consent, EPA 608 type)
  components/                  # booking/ brand/ diagrams/ layout/ sections/ seo/ ui/
  layouts/                     # Base, Page, Article
  lib/                         # business.ts facts.ts facts-guard.mjs site.ts seo.ts taxonomy.ts content.ts
                               # headers.mjs redirects.mjs speculation.mjs schema/{business,ids,pages,places,services}.ts
  pages/
    index.astro  404.astro  book.astro  thanks.astro  contact.astro  about.astro  reviews.astro  faq.astro
    appliance-repair-cost.astro  privacy.astro  terms.astro  accessibility.astro
    [service].astro                         # services.json (HVAC entries only if hvacEnabled())
    services/index.astro  brands/index.astro  brands/[brand].astro
    service-areas/index.astro  service-areas/[area].astro   # index gate decides robots + sitemap
    guides/index.astro  guides/[slug].astro  guides/error-codes/index.astro  guides/error-codes/[lib].astro
    diagnose/[machine].json.ts  robots.txt.ts  llms.txt.ts
  scripts/                     # diagnose.ts booking.ts motion.ts open-now.ts beacon.ts webgl/{gl.worker,mount,plate,shader}.ts
  styles/                      # tokens.css base.css diagrams.css diagnose.css
netlify/functions/             # lead.mts  b.mts
scripts/                       # check-placeholders check-seo check-budgets check-doorway* check-schema* check-redirects* lh-batch gen-icons
public/                        # favicons, site.webmanifest, og/
docs/research/                 # this folder
```

`*` = to build.

### 8.3 Data model (content collections)

| Collection | Key fields | Relations / gates |
|---|---|---|
| `business` (singleton) | §9.1 | Source of NAP, schema, footer, GBP copy |
| `services` | id, machine, temp, seo{title, description}, h1, primaryKeyword, intro, types[], symptoms[] → symptoms, parts[] (`MACHINE_PARTS`), brands[] → brands, localFactor, faqs[], hvac:boolean | HVAC entries need `hvacEnabled()` |
| `brands` | id, name, tier (luxury / premium / standard), products[{id, h2, modelLines[], commonFailures[]}], codesLib → codes, modelTagLocation, serviced:boolean, authorized:{value:false, doc?:string} | The page exists only if `serviced`. "Authorized" copy only if `authorized.doc` is set |
| `areas` | id, name, tier (core / primary / secondary / boundary), parent, zips[], jurisdiction, water[{supplier, pwsId, avgPpm, rangePpm, gpg, bosch, mieleDh, serves, year, sourceUrl}], climate{cz, czShare, coastMi, station{id, name, mi, days90, julTmax}}, housing[{zip, medianYearBuilt, pctPre1980, pct2000Plus}], access[{rule, sourceUrl}], subAreas[], localQA[], confirmedByOwner:boolean | `indexable` = index gate (§3.3), computed at build from these fields, jobs and the doorway score |
| `symptoms` | id, machine, label, parts[], diy[], guideSlug? | Feeds service cards, Diagnose, booking chips |
| `codes` | brand, appliance, codes[{code, meaning, checks[], part, reset?}] | Code libraries, brand-page tables |
| `guides` | slug, kind (symptom / code / cost / decision / local), seo, h1, primaryKeyword, author → team, published, updated, machines[], brands[], related[], faqs[], reviewedBy → team | Publish requires `reviewedBy` |
| `jobs` | id, month, area → areas, machine, brand → brands, symptom → symptoms, cause, fix, visits, photos[], consent:boolean, publish:boolean | Only `consent && publish` are rendered |
| `reviews` | id, displayName (first name + initial), area → areas, machine?, text, rating, source (google / yelp / other), url, date, permission:boolean | Rendered only with `permission`; never in schema |
| `team` | id, name, role, photo, epa608Type?, bio, consent:boolean | Author bylines, `Person` schema |

### 8.4 Build-time guards (CI fails the deploy)

1. `astro check` (types and content schemas).
2. **Facts guard:** a production build stops if any required `business.json` fact is null (exists).
3. `check-placeholders`: no `[CLIENT FACT`, `[PLACEHOLDER`, `lorem ipsum`, `example.com`, `(000)` in `dist/` (exists).
4. `check-seo`: titles ≤60, metas ≤155, one H1, a self canonical, no duplicate titles or metas, the primary keyword in the title or H1, `noindex` only where intended (exists; extend).
5. **`check-doorway`** (build): 5-gram Jaccard with place names masked across the city, brand and service families. Fail above 0.30, warn above 0.20. Also prints templated-text share and city-specific word counts.
6. **`check-schema`** (build): parse every JSON-LD block. Fail on invalid JSON, any `[` placeholder, an unresolved `@id`, `AggregateRating` / `Review` / `brand` / `HowTo` present, or a price in schema missing from the visible text.
7. `check-budgets`: the §8.5 limits per template (exists; extend).
8. **`check-redirects`** (build): every prototype URL resolves in one hop to a 200.
9. linkinator (no broken internal links), axe (0 serious or critical issues per template), Lighthouse CI (median of 3, mobile; must be 100/100/100/100).

### 8.5 Performance budget (per page, mobile, first view)

| Item | Budget | Notes |
|---|---|---|
| HTML | ≤30 KB brotli | Inline SVG diagrams count here, so optimise them with SVGO |
| CSS | ≤12 KB inlined (≤15 KB hard cap) | No external stylesheet request |
| JS at load | **≤2 KB** | Speculation rules plus the motion bootstrap |
| JS after interaction or visibility | ≤40 KB total | Diagnose 8–12 KB, booking, Turnstile (on form interaction only) |
| Fonts | ≤85 KB total; only Field Sans (58 KB) preloaded | Geist Mono is `optional` |
| Images above the fold (mobile) | 0 | Inline SVG only |
| First-view total | **≤150 KB target / 250 KB cap** | PoC: 42 KiB home (07) |
| Requests | ≤10 | PoC: 5 |
| Third parties before interaction | 0 | |
| Lab (PSI, Lighthouse 13.x, 1.2× CPU) | LCP ≤1.2 s (max safe 1.55), FCP ≤1.0 s (≤1.07), SI ≤1.9 s (≤1.97), TBT ≤50 ms (≤65), CLS ≤0.02 (≤0.039) | A 100 score needs a weighted mean ≥0.995 (10) |
| Field p75 | LCP ≤1.8 s, INP ≤100 ms, CLS ≤0.02 | CrUX via GSC |

**Known traps (10):**
- Any above-the-fold `opacity: 0` → NO_FCP.
- WebGL at load → 97.
- Missing favicon → Best Practices 96.
- The prototype's 145 KB CSS-background hero gave a 2.08 s LCP (01).

### 8.6 Netlify configuration

```toml
# netlify.toml
[build]
  command = "npm run build"          # astro build + check-placeholders; blocked by facts-guard in production
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[context.deploy-preview]
  command = "npm run build:preview"  # PUBLIC_PREVIEW=1 → noindex meta + X-Robots-Tag, placeholder chips visible

[context.branch-deploy]
  command = "npm run build:preview"

[functions]
  directory = "netlify/functions"
  node_bundler = "esbuild"
```

**`dist/_headers`** is generated by `src/lib/headers.mjs`:
- CSP from Astro:
  - `default-src 'self'`.
  - `script-src 'self'` plus the speculation-rules hash. Add `https://challenges.cloudflare.com` to `script-src` and `frame-src` on `/book/*` only, for Turnstile.
  - `style-src 'self' 'unsafe-inline'`; `img-src`, `font-src`, `connect-src`, `manifest-src`, `form-action` and `base-uri` all `'self'`.
  - `object-src 'none'`, `worker-src 'self' blob:`.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy` denying unused features.
- `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`.
- `/_astro/*`: `Cache-Control: public, max-age=31536000, immutable`. HTML: `max-age=0, must-revalidate`.
- Preview builds: `X-Robots-Tag: noindex`.

**`dist/_redirects`** is generated by `src/lib/redirects.mjs` (§3.6).

**Domain:**
- The apex is canonical (`https://{domain}/`); `www` 301s to the apex; HTTPS is forced.
- Verify that the netlify.app host redirects to the primary domain.

**Credits** (doc 07): about 15 credits per production deploy and bandwidth billed per GB. So the admin batches publishes into a queue (a few deploys a day at most), and the static pages stay small.

### 8.7 Forms and the lead pipeline

**Contract:** `POST /api/lead`, same-origin. It accepts `multipart/form-data` or JSON.
- Fields: `machine`, `brand`, `symptom`, `symptomText`, `zip`, `window`, `photo`, `name`, `phone`, `email`, `address`, `smsConsent`, `smsConsentText` (hash of the version shown), `source` (CTA id), `page`, `utm_*`, `gclid`, `company` (honeypot), `turnstileToken`.

**Function (`netlify/functions/lead.mts`, from doc 09):**
1. Validate with Zod.
2. Reject if the honeypot is filled.
3. Verify Turnstile server-side.
4. Re-encode the photo and strip its EXIF.
5. Write to a Netlify Blobs outbox (no lead lost if a downstream fails).
6. Notify the owner by SMS and email through an internal Quo number, escalating if unacknowledged after 10 minutes.
7. Answer with a 303 to `/thanks/` (no-JS) or JSON (JS).

**Fallback:**
- If the function isn't ready at launch, the same form posts to **Netlify Forms** (`data-netlify="true"`, identical field names). Moving to `/api/lead` is a one-attribute change.
- The admin (doc 09: invite-only, passkeys, Postgres) consumes the outbox later. The public site is unaffected by the admin's host.

**SMS consent:** the checkbox is unchecked and optional. The submitted record stores the exact consent text version, a timestamp and the IP-derived region (not the full IP) as A2P evidence.

### 8.8 Privacy-friendly analytics

**First-party, cookieless beacon** (`src/scripts/beacon.ts`, about 600 B, `navigator.sendBeacon('/api/b')`):
- Events: `pageview`, `cta_click{type: call|text|book, source}`, `diagnose_state`, `booking_step{n}`, `booking_submit`, `outbound_review_click`.
- No cookies, no localStorage ID, no fingerprinting.
- The function stores the event, path, referrer host, UTM and a daily-rotating salted hash for unique counts. The IP is discarded.

**Other sources of truth:**
- Calls and texts: Quo logs.
- Organic: Search Console and Bing Webmaster Tools.
- Local: geogrid scans.

**Not at launch:** GA4, Meta or Google Ads pixels, session replay, chat widgets (CIPA §631/§632 risk, plus INP cost; 05 §5.4).
- If Google Ads starts, use offline conversion import from the `gclid` stored with the lead, so no client-side pixel is needed.
- If a pixel is ever needed: consent first, and honour Global Privacy Control.

### 8.9 Accessibility (WCAG 2.2 AA, built in, no overlays)

- **Semantics:** landmarks; one H1; a skip link; native `<button>`, `<a>`, `<dialog>` (focus trap and Esc for free), `popover`, `<details>`.
- **Focus:** a visible 2 px ink or signal ring with an offset. **2.4.11 Focus Not Obscured:** `scroll-padding-top` and `scroll-padding-bottom` equal the sticky header and action-bar heights.
- **Targets:** **2.5.8** minimum 24×24 px (the prototype's 13×13 SMS box failed this); primary CTAs ≥44–48 px.
- **Motion:** reduced-motion fallbacks for every animation; no auto-moving content over 5 s.
- **Forms:**
  - Visible labels; `autocomplete` tokens.
  - Inline errors plus an error summary with focus moved to it.
  - **3.3.7 Redundant Entry** through session persistence; no CAPTCHA puzzle (Turnstile is non-interactive).
- **Graphics:** SVG diagrams carry `<title>`/`<desc>` and a text list of parts. Decorative canvases are `aria-hidden`. Colour is never the only carrier of meaning: cold/heat also gets a label.
- **Contrast:** token pairs pre-checked (§7.2).
- **Process:**
  - axe in CI per template.
  - A manual pass with VoiceOver (iOS) and NVDA (Windows) before launch.
  - Keyboard-only booking test.
  - An `/accessibility/` statement with contact and response time.

### 8.10 SEO plumbing

- **Self canonicals; one host; trailing slash.**
- **robots:**
  - `robots.txt` allows all crawlers, including `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot` and `Bingbot`.
  - Disallow only `/api/` and `/admin/`.
  - List the sitemap.
- **Sitemap:** `sitemap-index.xml` holds gate-passing pages only, with `lastmod` from content `updated`.
- **`llms.txt`:** auto-generated from the collections (optional per doc 05 §4.5; cheap).
- **IndexNow:** a post-deploy ping with the changed URLs (Bing feeds Copilot).
- **OG images:** 1200×630 per template, generated at build into `/og/`.
- **Structured-data validation:** Rich Results Test before launch; GSC enhancements after (05 §3.8).

---

## 9. Business-data placeholders and California compliance

### 9.1 Single config: `src/content/site/business.json`

Every value starts `null` until the owner supplies it. "Blocks" says what the facts guard (or a template gate) withholds when the value is missing.

| Key | Today | Rendered in | Legal / ranking driver | Blocks |
|---|---|---|---|---|
| `brand.name`, `brand.short` | Placeholder | Everywhere; `brand.short` ≤20 chars (titles) | Must equal the BHGS certificate (16 CCR §2751(a)); GBP name rules; A2P name match | **Launch** |
| `brand.legalName` | null | Footer, warranty guarantor, privacy, terms, schema `legalName` | §2751(b)(2) guarantor identity | **Launch** |
| `domain.production` | Placeholder | Canonicals, sitemap, schema `@id` | — | **Launch** |
| `phone.display`, `phone.e164` | null | Header, sticky bar, footer, contact, schema `telephone`, GBP | §2751(a)(2) | **Launch** |
| `smsEnabled`, `sms.e164` | null | Text CTAs, SMS consent box | A2P 10DLC, TCPA | Text features only |
| `email` | null | Contact, privacy requests, accessibility statement | CalOPPA contact | **Launch** |
| `address.street`, `.locality`, `.postalCode` | null | Footer, contact, schema `address` (registered address; hidden in GBP) | §2751(a)(1): address as on the certificate | **Launch** |
| `geo` | null | Schema only, and only if it is the real base | Google LocalBusiness | — |
| `hours` | null | Header status, open-now, footer, contact, schema, GBP | §2751(f): no "24 hour" unless true | **Launch** |
| `licenses.bhgs` | null | Footer, contact, about, schema `hasCredential`; invoices and estimates (offline) | §9840 (registration before advertising); 16 CCR §2715, §2725 | **Launch** |
| `licenses.cslb`, `licenses.cslbClass` ("C-20") | null / set | HVAC pages, footer (once issued), GBP description, ads, vans | B&P §7030.5 (licence number in all ads, websites included); §7048 | **HVAC** |
| `pricing.diagnosticFee` | null | Pricing sentence, cost hub, schema `offers`, GBP service price | CLRA §1770(a)(29) all-in pricing; 16 CCR §2751(e), (i); B&P §9844 | **Launch** (pricing copy) |
| `pricing.feeCreditedToRepair` | null | Pricing sentence | §2751(e): conditions stated | **Launch** |
| `pricing.paymentMethods` | null | FAQ, contact, schema `paymentAccepted` | — | — |
| `warranty.partsDays`, `.laborDays`, `.summary` | null | Warranty sentence everywhere | §2751(b): time, parts/labour, guarantor | **Launch** |
| `responseTime` | null | Hero status, `/thanks/` | Truth in advertising (B&P §17500) | — |
| `reviews.rating`, `.count`, `.sourceUrl` | null | Trust rail, `/reviews/` (text only, never schema) | FTC 16 CFR 465 | — |
| `foundedYear` | null | About, schema `foundingDate` | Truthful | — |
| `insured` | null | "Insured" wording (never "bonded") | B&P §7027.4 | — |
| `sameAs[]` | [] | Schema `sameAs` | Entity consistency (05 §4.3) | — |
| `serviceRegion.dispatchNote` | null | Service-area boundary statement | SAB truthfulness | — |
| `features.hvac` | true | Together with `licenses.cslb`, gates every HVAC route and string (`hvacEnabled()`) | §7048 | — |
| `updatedAt` | 2026-12-03 | `dateModified`, cost-page year | — | — |
| **Add:** `warranty.guarantor` (default `brand.legalName`), `warranty.exclusions` | — | Warranty sentence | §2751(b) | **Launch** |
| **Add:** `pricing.feeScope` (what the diagnostic covers) | — | Pricing sentence, FAQ | §2751(i), §9844 | **Launch** |
| **Add:** `serviceArea.zips[]` | — | Booking ZIP check, `/service-areas/`, city coverage blocks | SAB truthfulness; doc 04 §7.4 block 8 | **Launch** |
| **Add:** `availability.sameDay` (text), `availability.emergency` (boolean, default false) | — | FAQ, service pages; "emergency" only if true | §2751(f) | — |
| **Add:** `brandsServiced[]`, `authorizations[{brand, documentUrl}]` | — | Which brand pages build; "authorized" copy | §2751(g); CLRA §1770(a)(2), (3), (5) | Brand pages |
| **Add:** `languages[]` | — | Contact, schema `knowsLanguage` | — | — |
| **Add:** `revenueBand` (internal, never rendered) | — | Decides whether the privacy policy uses the CCPA format | CCPA threshold $26,625,000 | — |
| **Add:** `gbp.url`, `gbp.reviewLink` | — | Reviews page, review request SMS | — | — |
| **Add:** `sms.maxPerRequest` | — | SMS consent text ("typically up to N messages per request") | Twilio 30924 (frequency disclosure) | Text features only |

Collections the owner also supplies: `jobs`, `reviews`, `team`, photos (§6.4).

### 9.2 California compliance checklist

| Area | Requirement | Implementation | Source |
|---|---|---|---|
| **BHGS registration** | No advertising (website included) before registration | Launch blocker #1 | B&P §9840; 16 CCR §2711(a) |
| BHGS ad content | Firm name and address as on the certificate, plus the phone, in every ad | Footer on every page; contact page; Google Ads assets; vans | 16 CCR §2751(a) |
| BHGS number | Required on invoices and estimates; recommended on the site | Footer: "BHGS Reg. #`{licenses.bhgs}`" linked to the DCA licence search | 16 CCR §2715, §2725 |
| Guarantees | Time, parts and labour, and the guarantor must be stated | One warranty sentence (§9.4); never "100% guaranteed" alone | §2751(b) |
| In-home repair | State any charge if the repair can't be completed in the home | Process copy, if applicable | §2751(c) |
| "Free" | Only if truly free, or with the conditions in the same line | Use "credited toward the repair you approve" | §2751(e) |
| "24 hour" | Only if truly available; an answering service doesn't count | Hours from config; no 24/7 claims | §2751(f) |
| "Authorized", "factory", "licensed", "certified" | Only if true | "BHGS-registered" is true. "Licensed" only for the CSLB (HVAC) | §2751(g) |
| Discounts | Must show the regular price next to it | Avoid discounts at launch | §2751(h) |
| Service-call price | No extra charges beyond the advertised service call | `pricing.feeScope` defines it exactly | §2751(i) |
| Written estimate | Before any repair; all parts and labour; no overrun without consent (logged) | Process copy; field-software templates | B&P §9844; 16 CCR §2722 |
| Replaced parts | Returned to the customer (except warranty returns) | Process copy | B&P §9843 |
| No parts commission | Technician pay may not depend on parts sold | Copy framed as "California law…" | B&P §9845 |
| Service contracts | Need a separate BHGS registration | No maintenance plans at launch | B&P §9855 |
| **CSLB C-20** | Required for HVAC advertising or employed technicians at any ticket size | HVAC gated by `hvacEnabled()` | B&P §7048 (AB 2622, AB 1170) |
| CSLB number | In all advertising, websites and directories included | Footer (once issued), every HVAC page, GBP description, social bios, vans | B&P §7030.5; 16 CCR §861 |
| "Bonded" | Never advertised | Banned-word lint | B&P §7027.4 |
| HVAC paperwork | Service and repair contract rules (≤$750 simplified form; 3/5-day cancellation) | Field software; site copy must not contradict | B&P §7159.10 |
| Refrigerant | EPA 608 certification for sealed-system work | Technician profiles (`team.epa608Type`) | 40 CFR 82 Subpart F (epa.gov/section608) |
| **CLRA pricing** | Advertised prices include all mandatory fees; clear and conspicuous | The pricing sentence; GBP prices; schema `offers` | Civ. Code §1770(a)(29), (c) |
| CLRA need for repair | Don't misrepresent that a repair is needed | No scare copy in cost guides | §1770(a)(15) |
| CLRA affiliation | No implied manufacturer affiliation | Plain-text brand names, no logos, disclaimer, no schema `brand` | §1770(a)(2), (3), (5) |
| **CalOPPA** | Conspicuous privacy policy: PII categories, sharing, review/correction process, change notice, effective date, Do-Not-Track response, third-party tracking disclosure | `/privacy/` linked in the footer and next to the form | B&P §22575 |
| CCPA/CPRA | Likely not applicable below $26.625M revenue | Honour GPC anyway; draft the policy to grow into CCPA format | Civ. Code §1798.140(d) |
| **CIPA** | Wiretap risk from replay, chat and pixels | Cookieless first-party analytics; no replay or chat; pixels only after consent. SB 690 (operative 2027-01-01) ends §638.51 private suits; §631 and §632 remain | Penal Code §631, §632, §638.51 |
| **A2P 10DLC / TCPA** | Opt-in unchecked and optional, not a condition of service; brand, message types, frequency, "Msg & data rates may apply", STOP/HELP next to the box; a privacy clause on not sharing mobile data; terms URL | `SmsConsent` component; privacy and terms clauses; customer-care messages only; quiet hours 8 a.m.–9 p.m. | Twilio 30923 / 30924 / 30925 / 30932; 47 CFR §64.1200(c)(1) |
| **ADA / Unruh** | Accessible site; Unruh minimum $4,000 per violation | WCAG 2.2 AA (§8.9); statement page; no overlays (the FTC took $1M from accessiBe) | Civ. Code §52(a) |
| **FTC fake reviews** | No fake, insider or bought reviews; no suppression; penalties up to $53,088 per violation | Same ask to every customer; no gating or incentives; never write reviews for customers | 16 CFR Part 465 |
| Bots | Disclose AI agents in sales interactions | Only if Quo AI agents are used | B&P §17941 |
| Auto-renewal | Clear terms and online cancellation | Only if memberships are ever sold | B&P §17600 et seq. |

### 9.3 Banned and conditional words (lint in `check-seo`)

| Word / pattern | Status |
|---|---|
| bonded | **Banned** |
| authorized, factory-authorized, factory-trained, factory-certified, certified (for a brand) | Only with `authorizations[].documentUrl` |
| licensed (appliance context) | Banned. Use "BHGS-registered". Allowed for HVAC once the C-20 exists |
| 24/7, 24 hour, emergency, same-day | Only if the matching `availability` flag is true |
| free, no charge | Only with the condition in the same sentence |
| guaranteed, guarantee | Only inside the warranty sentence |
| best, #1, top-rated | Only quoting a named third-party source with date |
| $X off, discount | Only with the regular price adjacent |

### 9.4 Copy blocks (render from config; counsel approves before launch)

**Footer (every page)**
> **`{brand.name}`** · `{address.full}` · `{phone.display}`
> California BHGS Electronic & Appliance Repair Dealer Reg. #`{licenses.bhgs}` · CSLB Lic. #`{licenses.cslb}` (C-20) *(only once issued)*
> Registered business address; service is provided at your home. Independent service company; brand names identify the equipment we service and do not imply manufacturer authorization.

**Pricing sentence (wherever a price appears)**
> Diagnostic visit: `{pricing.diagnosticFee}`, the full price, with no trip or other mandatory fees. We tell you this fee in writing before we start, and we credit it toward any repair you approve. You get a written estimate for parts and labor before any repair, and we never go over it without your OK.

**Warranty sentence**
> `{warranty.partsDays}`-day parts and `{warranty.laborDays}`-day labor warranty on repairs we perform, provided by `{brand.legalName}`. `{warranty.exclusions}`

**Hours line**
> Phones answered `{hours}`. *(Only if true: emergency dispatch available 24 hours.)*

**SMS consent (unchecked, optional, adjacent to the box)**
> ☐ Text me about this service request. By checking this box I agree to receive text messages from **`{brand.name}`** about my request, scheduling, technician arrival, estimates and follow-up (including a review request) at the number above. Message frequency varies (typically up to `{sms.maxPerRequest}` messages per request). Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of service. [Privacy Policy] · [SMS Terms]

**Privacy clause (A2P, Twilio 30932)**
> No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text-messaging opt-in data and consent are not shared with any third parties.

---

## 10. Post-launch

### 10.1 Google Business Profile checklist

**T-14 days: prerequisites** (05 §6.0)
- [ ] Brand or DBA and legal entity final; BHGS registration in hand (and C-20 if HVAC).
- [ ] Phone (Quo) live and staffed hours set.
- [ ] Site live on the final domain with footer NAP, privacy and terms (verification and A2P both check them).
- [ ] 10–20 real photos from the shoot (§7.9).
- [ ] The profile is created from the **owner's** Google account; the agency is added as Manager.

**Day 0: create and verify**
- [ ] Exact brand name, no keywords.
- [ ] Primary category **Appliance repair service**.
- [ ] "Location customers can visit?" → **No** (service-area business) unless there is a staffed, signed location.
- [ ] Base address entered for verification only (hidden). **One profile only.**
- [ ] Service areas: the 10 launch areas, then up to 20 real ones (no radius).
- [ ] Website `/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
- [ ] Booking URL `/book/?utm_source=google&utm_medium=organic&utm_campaign=gbp-booking`.
- [ ] Video verification in one continuous take: street sign or exterior → branded vehicle → tools → proof of management. No name, address or category edits during verification.
- [ ] Day 1: geogrid baseline (Local Falcon or Whitespark; 7×7, ≈1.5 mi spacing) for "appliance repair", "refrigerator repair", "sub zero repair", "washer repair". Check pin placement.

**Week 1: complete every field**
- [ ] Additional categories: Refrigerator repair service; Washer & dryer repair service. After the C-20: Air conditioning repair service, Furnace repair service, Heating contractor, HVAC contractor.
- [ ] Services:
  - Every relevant predefined service.
  - Custom services: Dishwasher repair; Oven & range repair; Cooktop repair; Built-in refrigerator repair; Ice maker repair; one per luxury brand actually serviced.
  - Each gets a 1–2 sentence description matching the site page.
- [ ] Service price: only the all-in diagnostic price, worded as on the site.
- [ ] Description (750 characters):
  - The first sentence is the semantic triple used everywhere: "`{brand.name}` is an independent appliance repair company serving San Diego and coastal North County, registered with California's BHGS (Reg. #`{licenses.bhgs}`)."
  - Then services, brands, areas and the written estimate.
  - No prices, no links.
- [ ] Opening date (`foundedYear`); attributes only if true; logo; cover photo of a real technician at work.

**Ongoing**
- [ ] 2–4 real job photos a week.
- [ ] 1–2 Posts a month (projects, seasonal tips; offers must link to their terms).
- [ ] Reply to every review within 48 h.
- [ ] Monthly check for Google or user edits to name, category, hours and pin.
- [ ] Report keyword-stuffed competitor names and fake listings through the Business Redressal Complaint Form (02 §7.10 found several in North County packs).
- [ ] GBP Q&A has been replaced by Gemini "Ask", so answer common questions on the site's FAQ and city Q&A blocks instead.

**Day 60–90**
- [ ] Apply to Expertise.com and ThreeBestRated once there are ~20 or more reviews.
- [ ] Evaluate LSA ("Google Verified" replaced "Google Guaranteed" on 2025-10-20) once licence, insurance and reviews qualify.
- [ ] Re-run the geogrid and the AI panel.

**Never**
- Keywords in the name.
- A virtual office or a second profile.
- 24-hour hours unless real.
- Redirecting tracking URLs.
- Bulk review requests to old customers on one day.

### 10.2 Citations and links (doc 12 §4; KPI: 40 clean referring domains by month 9)

| Phase | When | Targets | Count |
|---|---|---|---|
| **P0** | Weeks 0–2 | GBP; Bing Places (import from GBP); Apple Business Connect; Yelp (claim; never pay for ads as a "link"); BBB profile (accreditation optional); Nextdoor Business page; Thryv (one listing feeds Yellowpages, Superpages and DexKnows); MapQuest (fed by aggregators; check at weeks 4–6); data aggregators Data Axle, Foursquare and Neustar Localeze; **WasteFreeSD repair-centre database** (I Love A Clean San Diego, hotline@cleansd.org; only Reliable is listed today) | ≈15 citations |
| **P1** | Months 1–3 | Angi; Thumbtack; ChamberofCommerce.com; N49; Bunity; ProvenExpert; Storeboard; Porch / BuilderMarket; appliance directories (theappliancedirectory.com, repairhit.com, serviceatlas.org, united-local.com, handyhubb.com); Say Hey San Diego; Totally San Diego (fridge, oven and washer lists); San Diego Best; San Diego Lineup; SD City Market; Right Round Here SoCal; Local Media San Diego (North County Coastal); **San Diego Coastal Chamber**; **Solana Beach Chamber** | ≈25 domains |
| **P2** | Months 3–9 | Expertise.com; ThreeBestRated; HandymanReviewed; Best in San Diego; Elite5Pro (decline paid slots); FIX-IT repair clinic volunteering (cleansd.org); a charity repair case study pitched to **The Coast News, Del Mar Times, Encinitas Advocate, RSF Review, La Jolla Light**; Qwoted / Featured expert quotes (repair vs replace, luxury refrigeration); parts-distributor servicer pages; design galleries (Awwwards, CSSDA, FWA) and "best appliance repair websites" roundups; youth sports sponsorship in the service area | Editorial, earned |
| Gated | After real authorisation | Manufacturer servicer locators (Sub-Zero / Wolf, Miele, BSH) | — |

**Rules**
- Identical NAP, generated from `business.json`.
- The same description stem everywhere.
- No paid guest posts, press-release syndication (858 has 16 copies of one release), exact-match microsites, or link-buying disguised as "featured" slots.
- Monitor the 58 ambient-spam referring domains; disavow only after a manual action.

### 10.3 Review generation

1. **Trigger:** the job is marked complete in field software or the admin. Within 2 hours, one SMS (if A2P consent was given) or email:
   > "Hi `{firstName}`, thanks for having `{techFirstName}` out today. If you have a minute, a Google review helps your neighbors find us: `{gbp.reviewLink}`. `{brand.short}`. Reply STOP to opt out."
2. **The same message to every customer.** No pre-screening ("were you happy?" gating), no incentives, no staff, family or friends (FTC 16 CFR 465; Google conflict-of-interest policy).
3. **Never solicit Yelp reviews** (Yelp's rules). Just keep the Yelp profile complete. It ranks top-3 on 24 of 25 queries.
4. **Reply to every review within 48 h.** Thank specifically (appliance, area). For negatives: state the facts calmly, take it offline, never threaten.
5. **On-site use:** quote with written permission and link the original. Never mark up stars.
6. **Track monthly:**
   - Asks sent / jobs completed (target 100%).
   - New Google reviews per week (aim for steady weekly growth, never bursts).
   - Average rating.
   - Share mentioning a city or appliance.
   - The benchmark: North County packs are won with 3–50 reviews (02), so **50 Google reviews is the first milestone**, and the pace follows job volume.

### 10.4 Search Console, Bing and monitoring

- **Day 0:**
  - Verify the GSC **Domain** property (DNS TXT).
  - Submit `sitemap-index.xml`.
  - Request indexing for home, the 8 services and the 10 cities.
  - Settings → Search generative AI: **keep "Include"** (05 §4.4).
- **Bing Webmaster Tools:** import from GSC, submit the sitemap, enable **IndexNow** on deploy. Bing Places feeds Copilot (13).
- **Weekly:** GSC coverage (new pages indexed? any "Crawled – not indexed"?), CWV report, booking and call counts from the beacon and Quo.
- **Monthly:**
  - GSC queries by page (watch for brand+city and service+city families against the §3.4 gates).
  - Rank tracking of the doc 04 §9 set (median of ≥3 fetches or GSC average position; never single fetches, 11 §7.5).
  - GBP geogrid.
  - **AI answer panel:** 20 prompts across ChatGPT, Perplexity, Copilot, Google AI Mode and AI Overviews (≈400 Firecrawl credits a month). Log citations and whether the fee and warranty are quoted correctly.
- **Quarterly:**
  - Clean referring domains (DataForSEO `backlinks/list`, spam score <30).
  - Content refresh of the top-impression pages.
  - Re-check the doc 14 facts (water reports publish each summer: update the 2026 data in July–August).

### 10.5 Content calendar: first 3 months after launch

Assumes about 3 publishes a week, each reviewed by a technician, batched into at most one deploy a day. The order follows doc 02 §9.7 and doc 04 §8: competitive opening × intent × volume.

| Week | Publish | Why now | Ops |
|---|---|---|---|
| **1** | Nothing new. Fix anything launch QA finds | Indexing first | GSC + Bing + IndexNow; GBP verification; P0 citations; review flow live; geogrid baseline; AI panel baseline |
| **2** | `/guides/error-codes/` hub; `lg-dryer` (D80 12,100 US/mo); `lg-washer` (OE / UE 9,900 each) | The highest-volume codes; no client data needed | Photos to GBP (2–4) |
| **3** | `/guides/dishwasher-not-draining/` (18,100); `bosch-dishwasher` codes (E24 / E15 4,400 each); `/guides/refrigerator-not-cooling/` (9,900) | The biggest symptoms; Bosch ties to the hard-water story | First job write-ups added to city pages |
| **4** | `/guides/sub-zero-repair-cost/` (open SERP, no AIO; needs client ranges); `sub-zero` service light & codes; `/guides/dryer-not-heating/` (9,900) | The luxury cluster to support `/brands/sub-zero/` | Month-1 report: indexing, CWV, calls, bookings |
| **5** | `samsung-washer` codes (4C / SC 8,100 each); `/guides/washer-not-draining/` (8,100); `/guides/ice-maker-not-working/` (6,600, with Samsung 8,100 and Sub-Zero 720 H2s) | Mass-market volume | P1 citations batch 1 (Angi, Thumbtack, N49, Bunity, ProvenExpert…) |
| **6** | `/guides/refrigerator-repair-cost/` (needs client ranges); `wolf` codes (4910, 3311…); `miele-dishwasher` codes (F70 / F78 / F11) | Cost content for AI answers; luxury codes support the open Miele SERP | Chamber memberships (Coastal, Solana Beach) |
| **7** | `/guides/washer-not-spinning/` (5,400); `/guides/refrigerator-leaking-water/` (4,400); `/guides/dishwasher-leaking/` (2,900) | Remaining wave-2 symptoms | P1 local lists (Say Hey SD, Totally SD, SD Best, Lineup…) |
| **8** | `/guides/oven-not-heating/` (2,400, with Wolf / Viking / Thermador H2s); `/guides/gas-stove-not-lighting/` (1,300). **Wave 2 complete (20 URLs; 68 total)** | Heat-machine coverage | Month-2 report; Awwwards / CSSDA / FWA submission if the photos are in |
| **9** | GSC-driven refresh: expand the 5 pages with the most impressions at positions 8–20. `/guides/dryer-not-drying/` (4,400) | Fastest gains come from pages already ranking | Geogrid + AI panel (month 3) |
| **10** | `/guides/dishwasher-not-cleaning/` (4,400; "smells" 3,600 H2); `/guides/washer-leaking/` (4,400); `/guides/freezer-not-freezing/` (2,900) | Wave 3 symptoms | WasteFreeSD / FIX-IT clinic volunteering pitch |
| **11** | Brand pages for any of KitchenAid, Maytag (washer 720), Frigidaire, JennAir that the owner confirms; `whirlpool-washer` codes (F21, F9E1, Sd, 5d); model-line H2s on Whirlpool (Cabrio 14,800 US) | Mass-market long tail | Day-90 completeness check on all 10 city pages (§3.3) |
| **12** | `/guides/dryer-wont-start/` (2,900; "not spinning" H2); `lg-dishwasher` and `samsung-dishwasher` codes. **If the C-20 is verified:** start the HVAC wave (16 URLs; publish ≥6 weeks before June) | HVAC needs indexing time before the July–October AC season | Month-3 report: clean referring domains (target 15), reviews, conversions; decide on Escondido, Oceanside, Vista and Solana Beach pages |

**Months 4–9 in brief:**
- Finish wave 3: remaining code libraries (`samsung-dryer`, `whirlpool-oven`, `samsung-refrigerator`), the coastal salt-air guide, and owner-approved service pages.
- Launch HVAC by June if licensed.
- Evaluate brand×product, brand×city and service×city candidates against the §3.4 gates using 3 months of GSC data.
- P2 earned links: press pitch built on a charity repair story; Qwoted.
- LSA once eligible.
- Target **40 clean referring domains by month 9**.

---

## Appendix: source map

| Topic | Primary docs |
|---|---|
| Current site audit, old URL inventory, KEEP list | 01 |
| Appliance competitors, pricing norms, BHGS numbers, Lighthouse cohort | 02 |
| HVAC competitors, Precision Air benchmark, repair-only positioning | 03 |
| Keyword universe, URL map, city gate, phasing, redirect map | 04 (corrected by 11 and 14) |
| Local ranking factors, GBP, schema, AI search, California law, copy blocks | 05 |
| Design direction, palette, type, motion, conversion system | 06 |
| Stack, PoC results, budget, Netlify, data model, CI | 07 |
| Admin, lead pipeline, beacon | 09 |
| PageSpeed 100 mechanics | 10 |
| SERP baseline, sitemap validation, brand×city decision | 11 |
| Authority, link opportunities, missed clusters | 12 |
| AI answer baseline and citation formats | 13 |
| Verified city facts (water, CZ, NOAA, ACS, access) | 14 + `data/14-city-facts.json` |
