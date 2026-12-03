# 11. SERP baseline (San Diego, mobile) and validation of the doc 04 sitemap

**Date:** 2026-12-03 · **Scope:** gap-fill for doc 04 §0.5, §6, §7.3 and §8. · **Market:** San Diego County appliance repair. HVAC is out of scope.

**What it tests:**
- Launch with zero service×city pages.
- The home page acts as the San Diego page.
- One page per city.
- Whether to add specific service×city or brand×city pages (e.g. Sub-Zero × La Jolla) at launch.

**No client facts are used or invented here.** Every business, URL and number below comes from public Google results fetched on 2026-12-03.

**Raw data.**
- Raw JSON per SERP: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/serp-baseline/`. This is a session scratchpad and may be cleared.
- Durable copies: `docs/research/data/11-*` (Appendix C).

---

## 0. Verdict

1. **Doc 04's launch sitemap holds: 42 URLs, 0 service×city, 0 brand×city, home = San Diego, 1 page per city.** No page needs to be added at launch. Two wordings in doc 04 need correcting (§7.2 below).

2. **The city modifier is what changes the SERP. The appliance modifier barely does.** This is measured against a test-retest noise floor: the same query fetched twice, 11–30 min apart, in 11 pairs.

   | Comparison (mean Jaccard) | Top-10 URLs | Top-10 domains | Local pack |
   |---|---|---|---|
   | Same query, two fetches (noise floor) | 0.22 | 0.45 | 0.86 |
   | "appliance repair {city}" vs "{fridge/washer/dishwasher/oven} repair {city}" (28 pairs) | 0.13 | 0.31 | **0.77** |
   | Same query, **different city** (105 pairs) | **0.00–0.02** | 0.13–0.28 | **0.01** |
   | "appliance repair {city}" vs "**sub zero** repair {city}" (7 pairs) | 0.03 | 0.22 | **0.06** |

   - **Local pack.** The generic appliance×city pack shows on average **2.4 of the same 3 businesses** as "appliance repair {city}". The pack is merged, as doc 04 says.
   - **Organic.** The organic sets differ more than noise. But the difference goes to directories and generic city pages, not to pages about the searched appliance:
     - The 24 "{appliance} repair {city}" SERPs have 120 top-5 slots.
     - Only **7** go to a page about the queried appliance, and never at #1.
     - **17** go to generic city or home pages.
     - **10** go to a page about a *different* appliance or brand. Examples: a dryer page ranks #3 for "dishwasher repair carlsbad", and a washing-machine page ranks #1 for "dishwasher repair poway".
     - **85 (71%)** go to directories.

3. **A Sub-Zero × La Jolla page is not justified at launch.**
   - Demand: doc 04 records <10/mo for "sub zero" × each of the six cities.
   - In "sub zero repair {city}", **26 of 30 top-5 slots are directories**, and no brand×city page ranks top 5 in any city. "sub zero repair la jolla" is 10/10 directories, with no AIO.
   - The intent is **brand-led and metro-wide**:
     - The same three brand-named businesses fill the Sub-Zero pack in 4–6 of 7 locations.
     - Cross-city pack Jaccard is 0.36 for Sub-Zero against 0.01 for generic queries. Between La Jolla, Del Mar and Rancho Santa Fe it is 0.50–1.00.
   - One `/brands/sub-zero/` page, titled for San Diego, is the right unit. The La Jolla, Del Mar and Rancho Santa Fe city pages carry a built-in/Sub-Zero section that links to it.

4. **San Diego head terms for service pages.** Make the primary keyword **"{appliance} repair san diego"**:
   - refrigerator repair san diego (390)
   - washer repair san diego and washing machine repair san diego (110 + 110)
   - dishwasher repair san diego (110)

   Competing pages are beatable. The #1 for "washer repair san diego" is a 748-word page. The SD refrigerator pages ranking run 740–2,894 words.

   Bare terms ("refrigerator repair" 1,000, "washing machine repair" 1,300, "dishwasher repair" 720):
   - Under San Diego geolocation they are only partly localized: 4 of 20 top-5 slots are San Diego County pages, and the rest are national or out-of-market pages.
   - They are mainly a GBP/pack play.
   - Keep them as secondary keywords. The doc 04 titles ("… in San Diego") already match the one page that wins a bare term (#1 "refrigerator repair": pattersonsappliancerepair.com, 1,211 words).

5. **Directories own the organic results.**
   - They hold **66% of all top-5 slots** (179/270) and **37 of 54 #1 positions**. MapQuest alone has 63 top-5 slots and Yelp 41.
   - AIOs on city queries summarize the three pack businesses and cite GBP, Yelp, MapQuest and Facebook.
   - So for city queries the website competes for roughly positions 2–5. GBP and listings decide the pack and the AIO. This is a doc 05 action, not a sitemap change.

---

## 1. Method

### 1.1 Collection

| Item | Detail |
|---|---|
| Tool | Alexandria `dataforseo` / `serp/google-organic` (live), via Firecrawl MCP |
| Parameters | `language_code: en`, `device: mobile`, `os: android`, `depth: 20` |
| Locations, all accepted, none rejected | Encinitas 1013768; Carlsbad 1013651; Del Mar 1013724; Rancho Santa Fe 1014170; **La Jolla 9061180** (neighbourhood code, accepted; no San Diego substitution needed); Poway 1014162; San Diego 1014218 |
| Query set (a) | appliance / refrigerator / washer / dishwasher / oven / sub zero + "repair {city}" × 6 cities = 36 SERPs |
| Query set (b), from San Diego | appliance repair; appliance repair san diego; refrigerator repair san diego; sub zero refrigerator repair; miele dishwasher repair; wolf oven repair; thermador repair; viking appliance repair; appliance repair cost; samsung washer repair; lg refrigerator repair |
| Added for the Jaccard design | washer / dishwasher / oven / sub zero repair san diego; refrigerator repair; dishwasher repair; washing machine repair = 18 SD SERPs |
| Retests (noise floor) | 11 repeat fetches of the same query and location, 11–30 min later: appliance repair {6 cities + SD}; refrigerator repair san diego; refrigerator / washer / dishwasher repair encinitas |
| Desktop pilot | 3 SERPs (appliance repair Encinitas / La Jolla / RSF). Kept, but not used in the counts. |
| **Total** | **68 DataForSEO SERPs**: 54 mobile primary + 11 mobile retests + 3 desktop |
| AIO content | DataForSEO returns only `asynchronous_ai_overview: true` with no references, and the connector rejects `load_async_ai_overview`. So **22 Google SERPs were scraped with Firecrawl** (`google.com/search?…&uule=`, mobile). The Google footer confirmed the location each time ("Encinitas, California – From your IP address", etc.). These supply AIO text and cited URLs, PAA and a cross-client check. |
| Word counts | **Firecrawl credits ran out during the retest batch.** Five of the eight planned extra retests were refused with no provider executed. Word counts therefore come from **headless Chromium (Playwright, mobile viewport)**: visible `innerText` of the body minus `header`/`nav`/`footer`/`aside`. A static-HTML count was used as fallback for 2 pages. |

### 1.2 Processing

- **Google `goto` redirects resolved.**
  - Every DataForSEO organic URL came back as `google.com/goto?url=…`, which is doc 04 caveat 7.
  - Each one was resolved through a 302 lookup: 1,586 URLs, 0 domain/breadcrumb mismatches.
  - All URLs in this report are the real landing pages.
- **URL normalization for Jaccard:** host without `www.`/`m.`, path without trailing slash, `?amp=1` dropped.
- **Local-pack Jaccard** uses organic pins only. Paid pins (LSA-style "Sponsored") rotate and are excluded; they appeared in 13 of 54 SERPs.
- **Page-type classification** uses host plus path tokens, with two flags.
  - Page types follow the task's 8 types plus 2 residual types: *manufacturer/national chain* (samsung.com, subzero-wolf.com, searshomeservices.com) and *other* (contact, cost blog).
  - **EMD flag:** an exact-match domain naming a city or a brand.
  - **Out-of-market flag:** the page names a place outside San Diego County.
  - Rules:
    - Directory/UGC = Yelp, MapQuest, Facebook, Yahoo Local, BBB, Craigslist, Instagram, Nextdoor, Home Alliance, Thumbtack, ListingPlanner, Airtasker, etc.
    - Brand-EMD + city path = brand×city.
    - City-EMD + service path = service×city.
    - "EMD microsite" = EMD homepage or utility page.
  - The coded rows are in the data CSV (Appendix C). Spot-checked by hand; known edge cases are listed in §1.3.
- **Bucket analysis (§2.3).** Each top-5 page in an "{appliance} repair {city}" SERP was tagged by one question: is it *about the queried appliance*? This uses the path/host tokens: fridge/freezer, washer/washing/laundry, dishwasher, oven/range/stove/cooktop.

### 1.3 Caveats (read before using single ranks)

1. **Organic local SERPs are very unstable.**
   - Same query, same location, 15 minutes apart: top-10 URL Jaccard averaged **0.22**. Del Mar scored 0.00 and Rancho Santa Fe 0.05.
   - Google alternates between a MapQuest/Yelp-heavy layout and a "city hub" layout. Example, "appliance repair del mar":
     - 16:59 fetch: 5 MapQuest listings, Miramar and Country Estates results.
     - 17:14 fetch: 7 Del Mar city hubs in the top 10.
   - DataForSEO and Firecrawl agreed even less: URL Jaccard 0.00–0.14 on the same base queries.
   - **Conclusions therefore rest on aggregates (type shares, Jaccard means against the noise floor), never on a single rank.** Rank tracking for this market must average several fetches, or use GSC average position (§7.5).
2. **Geolocation (uule) localizes the pack and the AIO, but not always the organic results for bare terms.**
   - "washing machine repair" from San Diego returned Wichita, Milwaukee, San Jose, Austin and North Las Vegas pages. It returned no SD page in the top 10.
   - City-modified queries are localized by their text, so they are reliable.
   - Bare-term organic from real SD IPs can only be confirmed with GSC.
3. **The single day is a snapshot** (2026-12-03, 16:55–17:30 UTC).
4. **Not measurable:**
   - 6 `theappliancerepairmen.com` URLs sit behind a Cloudflare challenge. They are lead-gen "brand repair in {city}" pages that Google ranks but bots cannot read.
   - `multiappliances.com/service-area/washer-repair-san-diego/` now returns 404.
   - 2 pages render under 70 visible words (JS-only).
5. **Known classification edge cases** (they do not change any conclusion):
   - `ranchosandiegoappliancerepairmen.us` targets *Rancho San Diego* (East County), not the city.
   - `subzero-repair.com/service-areas` is a Bay Area business.
   - The Atlanta cost blog is counted as a "city hub".

---

## 2. Test 1: does Google merge "{appliance} repair {city}" into "appliance repair {city}"?

### 2.1 Per-city Jaccard: base query vs each appliance query

Cells read **URL / domain / local pack**, top-10 organic. Encinitas refrigerator, washer and dishwasher use a 2×2 design (two fetches of each query, averaged over 4 cross pairs). The others are 2×1 or 1×1.

| City (base retest: URL / dom / pack) | refrigerator | washer | dishwasher | oven | **sub zero** |
|---|---|---|---|---|---|
| Encinitas (0.58 / 0.73 / 1.00) | 0.09 / 0.20 / 0.50 | 0.17 / 0.33 / 1.00 | 0.20 / 0.42 / 0.50 | 0.00 / 0.06 / 0.50 | 0.05 / 0.07 / **0.00** |
| Carlsbad (0.46 / 0.50 / 1.00) | 0.24 / 0.50 / 1.00 | 0.27 / 0.47 / 0.50 | 0.09 / 0.50 / 0.20 | 0.12 / 0.65 / 0.50 | 0.00 / 0.26 / **0.20** |
| Del Mar (0.00 / 0.15 / 1.00) | 0.17 / 0.30 / 0.50 | 0.21 / 0.43 / 1.00 | 0.12 / 0.26 / 1.00 | 0.27 / 0.35 / 1.00 | 0.00 / 0.27 / **0.00** |
| Rancho Santa Fe (0.05 / 0.15 / 1.00) | 0.33 / 0.40 / 0.50 | 0.00 / 0.15 / 1.00 | 0.12 / 0.41 / 1.00 | 0.00 / 0.17 / 1.00 | 0.00 / 0.26 / **0.00** |
| La Jolla (0.19 / 0.71 / 1.00) | 0.08 / 0.24 / 1.00 | 0.06 / 0.26 / 1.00 | 0.00 / 0.30 / 1.00 | 0.16 / 0.36 / 1.00 | 0.00 / 0.34 / **0.00** |
| Poway (0.18 / 0.44 / 0.50) | 0.18 / 0.33 / 0.50 | 0.21 / 0.33 / 0.75 | 0.21 / 0.32 / 0.75 | 0.14 / 0.19 / 0.75 | 0.18 / 0.16 / **0.20** |
| San Diego, "… san diego" (0.11 / 0.33 / 0.50) | 0.07 / 0.30 / 0.75 | 0.03 / 0.27 / 0.75 | 0.05 / 0.19 / 0.75 | 0.00 / 0.12 / 0.75 | 0.00 / 0.16 / **0.00** |
| **Mean** | 0.17 / 0.32 / 0.68 | 0.14 / 0.32 / 0.86 | 0.11 / 0.34 / 0.74 | 0.10 / 0.27 / 0.79 | **0.03 / 0.22 / 0.06** |

**Noise floor, 11 same-query pairs:**

| Measure | Mean | Median | Range |
|---|---|---|---|
| URL | 0.22 | 0.18 | 0.00–0.58 |
| Domain | 0.45 | 0.44 | 0.15–0.89 |
| Pack | 0.86 | 1.00 | 0.50–1.00 |

Retests of the appliance queries themselves (Encinitas):

| Query | URL | Domain | Pack |
|---|---|---|---|
| refrigerator repair encinitas | 0.11 | 0.27 | 1.00 |
| washer repair encinitas | 0.33 | 0.89 | 1.00 |
| dishwasher repair encinitas | 0.11 | 0.30 | 0.50 |

**Pack detail (organic pins).**
- Over 28 generic appliance×city pairs, the pack shares 3/3 businesses in 12 pairs, 2/3 in 15 and 1/3 in 1. The mean is **2.4 of 3**.
- Across the whole city, the extra businesses that appear for appliance queries are few: Mr. Appliance and Viking Professional (Encinitas); ECH and Alex Appliances (Carlsbad); Avalanche (Del Mar); ABC (RSF); none (La Jolla); Constant and Ramics (Poway); 858 Appliance (SD).
- The Sub-Zero pack shares **0 businesses** with the city's appliance packs in 5 of 7 locations. Only Tip Top (Carlsbad) and Poway Appliance Service Center overlap.

### 2.2 Which modifier changes the SERP? (cross-city comparison)

Mean Jaccard over the 21 city pairs, same query:

| Query | URL | Domain | Pack |
|---|---|---|---|
| appliance repair {city} | 0.00 | 0.26 | 0.01 |
| refrigerator repair {city} | 0.01 | 0.15 | 0.01 |
| washer repair {city} | 0.00 | 0.18 | 0.01 |
| dishwasher repair {city} | 0.02 | 0.28 | 0.01 |
| oven repair {city} | 0.00 | 0.13 | 0.01 |
| **sub zero repair {city}** | **0.07** | 0.23 | **0.36** |
| sub zero: Del Mar / La Jolla / RSF pairs | 0.25–0.43 | n/a | **0.50–1.00** |
| appliance repair: Del Mar / La Jolla / RSF pairs | 0.00–0.05 | n/a | 0.00 |

The same three brand-named businesses fill the Sub-Zero packs across locations:

| Business | Reviews | Locations (of 7) |
|---|---|---|
| "Sub-zero and Wolf appliance services" | 78 | 6 |
| "Sub zero, Viking & Wolf repair" | 12 | 5 |
| "Subzero Refrigerator Repair San Diego" | 142 | 4 |

**Reading.**
- **Generic queries.** City changes everything, and appliance changes the pack little and the organic results somewhat. The city page is the correct unit (doc 04 §6.4).
- **Sub-Zero.** The brand changes everything and the city changes little. "sub zero repair la jolla" is answered as a San Diego-wide brand query, so the correct unit is the brand page (doc 04 §6.3), not a brand×city page.

### 2.3 What fills the top 5 of "{appliance} repair {city}"

24 SERPs (6 cities × refrigerator / washer / dishwasher / oven), original fetches:

| Bucket | Top-5 slots (120) | Top-10 slots (240) |
|---|---|---|
| Directory / UGC | 85 (70.8%) | 173 (72.1%) |
| Generic city page or homepage (city hub, city-EMD home) | **17 (14.2%)** | 37 (15.4%) |
| Page about a **different** appliance or brand | **10 (8.3%)** | 16 (6.7%) |
| Page about the **queried** appliance | **7 (5.8%)** | 11 (4.6%) |
| OEM / national chain | 1 | 3 |

**The 7 pages about the queried appliance rank at #2, #3, #4, #4, #4, #5 and #5:**

| Rank | Query | Page |
|---|---|---|
| #2 | dishwasher repair la jolla | sandiegoappliancerepair.org/dishwashers/ (an SD-wide service page, *not* a city page) |
| #3 | oven repair del mar | axisrepair.com/del-mar/oven-repair/ |
| #4 | oven repair encinitas | mrappliance.com/encinitas/…/ovens-stove-tops-ranges/ |
| #4 | refrigerator repair la jolla | appliancerepair-lajollaca.com/freezer-repair |
| #4 | oven repair rancho santa fe | appliance-sd.com/oven-repair-rancho-santa-fe-ca/ |
| #5 | dishwasher repair encinitas | appliance-sd.com/dishwasher-repair-encinitas-ca/ |
| #5 | washer repair carlsbad | oceansideappliancerepair.com/washer-repair-in-carlsbad-ca/ |

**Pages about another appliance, or about one brand, rank as high or higher (10 slots):**

| Rank | Query | Page | Kind |
|---|---|---|---|
| #1 | dishwasher repair poway | home-appliance-repair-san-diego.com/washing-machine-repair-poway/ | wrong appliance |
| #1 | dishwasher repair carlsbad | theappliancerepairmen "dynasty repair" Carlsbad (Dynasty makes ranges) | wrong appliance |
| #2 | refrigerator repair la jolla | theappliancerepairmen "best repair" La Jolla (Best makes range hoods) | wrong appliance |
| #3 | dishwasher repair carlsbad | oceansideappliancerepair.com/dryer-repair-in-carlsbad-ca/ (also #4 for refrigerator repair carlsbad) | wrong appliance (2 slots) |
| #3 | washer repair rancho santa fe | appliance-sd.com/oven-repair-rancho-santa-fe-ca/ | wrong appliance |
| #2 | washer repair carlsbad | oceansideappliancerepair.com/kitchenaid-appliance-repair-carlsbad-92010/ | brand page |
| #3 | oven repair carlsbad | oceansideappliancerepair.com/ge-appliance-repair-carlsbad-92011/ | brand page |
| #3 | oven repair la jolla | theappliancerepairmen "thor kitchen repair" La Jolla | brand page |
| #3 | washer repair la jolla | lajollaappliancerepairmen.us/bosch-800-series-repair/ | brand page |

Also, **ranchosantafehvac.com/**, an HVAC company homepage, is **#1 for "oven repair rancho santa fe"**.

**What this means:** Google rewards *city + domain relevance*, not page-level appliance match. A strong city page that covers every appliance is as eligible for these SERPs as a service×city page.

---

## 3. Test 2: page types in positions 1–5

### 3.1 All 54 mobile SERPs (original fetches)

| Page type | Top-5 slots (270) | Share | Top-10 slots (540) | #1 positions (54) |
|---|---|---|---|---|
| Directory / UGC | 179 | **66.3%** | 364 (67.4%) | **37** |
| City hub | 24 | 8.9% | 56 (10.4%) | 3 |
| Brand×city page | 18 | 6.7% | 39 (7.2%) | 3 |
| Service×city page | 16 | 5.9% | 19 (3.5%) | 4 |
| EMD microsite (home / utility page) | 12 | 4.4% | 26 (4.8%) | 2 |
| Brand page | 6 | 2.2% | 11 (2.0%) | 2 |
| Manufacturer / national chain | 6 | 2.2% | 10 (1.9%) | 1 |
| Other (contact, cost blog) | 4 | 1.5% | 5 (0.9%) | 1 |
| Service page | 3 | 1.1% | 7 (1.3%) | 0 |
| Homepage (non-EMD) | 2 | 0.7% | 3 (0.6%) | 1 |
| *Flag: EMD domain, any type* | *50* | *18.5%* | *95 (17.6%)* | |
| *Flag: explicitly out-of-market* | *15* | *5.6%* | *38 (7.0%)* | |

Directories by top-5 slots:

| Directory | Top-5 slots |
|---|---|
| mapquest.com | 63 |
| yelp.com (incl. m.) | 41 |
| facebook.com | 13 |
| local.yahoo.com | 11 |
| bbb.org | 8 |
| craigslist.org | 6 |
| instagram.com | 6 |
| homealliance.com | 6 |
| nextdoor.com | 4 |

The top 10 across all 54 SERPs hold 144 distinct domains.

### 3.2 By query class, top 5

| Query class (SERPs) | Directory | City hub | Svc×city | Brand×city | EMD home | Brand | Service | Other |
|---|---|---|---|---|---|---|---|---|
| appliance repair {city} (6) | 25/30 | 2 | 2 | 0 | 0 | 0 | 0 | 1 OEM |
| {appliance} repair {city} (24) | 85/120 | 13 | 10 | 6 | 4 | 0 | 1 | 1 OEM |
| sub zero repair {city} (6) | **26/30** | 0 | 0 | **0** | 2 | 0 | 0 | 1 home, 1 OEM |
| "… san diego" (6) | 23/30 | 2 | 3 | 0 | 1 | 0 | 1 | 0 |
| SD bare generic, incl. cost (5) | 10/25 | 7* | 1 | 0 | 1 | 0 | 1 | 4 other, 1 home |
| SD brand terms (7) | 10/35 | 0 | 0 | **12** | 4 | 6 | 0 | 3 OEM |

\* Five of the 25 SD bare-term slots are explicitly out-of-market (Temecula, Wichita, Atlanta, Los Angeles…).

By city, top-5 slots across that city's 6 SERPs:

| City | Directory (of 30) | Other slots |
|---|---|---|
| Encinitas | 21 | 4 city hubs, 3 EMD, 2 svc×city |
| Carlsbad | 20 | 5 svc×city, 3 brand×city, 1 EMD, 1 OEM |
| Del Mar | 22 | 7 city hubs, 1 svc×city |
| Rancho Santa Fe | 23 | 3 city hubs, 2 EMD, 2 svc×city |
| La Jolla | 24 | 3 brand×city, 1 city hub, 1 service, 1 svc×city |
| Poway | 26 | 2 OEM, 1 svc×city, 1 homepage |

Two concentrations stand out:
- 7 of Carlsbad's 8 service×city and brand×city slots belong to **one Oceanside EMD network** (oceansideappliancerepair.com, 5 URLs).
- La Jolla's brand×city slots are **lead-gen templates** (theappliancerepairmen.com, lajollaappliancerepairmen.us).

---

## 4. Test 3: service×city and brand×city pages in the top 5, with word counts

Word count = visible words in the rendered body minus header, nav, footer and aside (§1.1). "n/m" = not measurable (§1.3).

### 4.1 Service×city pages in the top 5 (13 URLs; 16 top-5 slots in the original fetches, plus 1 in a retest)

| URL | Ranks (query) | Words | Notes |
|---|---|---|---|
| apexapplianceservice.com/san-diego-ca/washer-repair/ | #1 washer repair san diego | 748 | SD service page on a multi-city site; the equivalent of our `/washer-repair/` |
| pattersonsappliancerepair.com/refrigerator-repair/california/san-diego | #1 refrigerator repair (bare, SD location) | 1,211 | SD service page; the only SD page in the bare-term top 9 |
| home-appliance-repair-san-diego.com/washing-machine-repair-poway/ | #1 dishwasher repair poway | 885 | **Wrong appliance** |
| oceansideappliancerepair.com/washer-repair-in-carlsbad-ca/ | #1 appliance repair carlsbad; #5 washer repair carlsbad | 529 | EMD network |
| oceansideappliancerepair.com/refrigerator-repair-in-carlsbad-ca/ | #4 appliance repair carlsbad; #1 in the retest | 521 | EMD network |
| oceansideappliancerepair.com/dryer-repair-in-carlsbad-ca/ | #3 dishwasher repair carlsbad; #4 refrigerator repair carlsbad | 403 | **Wrong appliance** for both |
| axisrepair.com/del-mar/oven-repair/ | #3 oven repair del mar | 1,000 | |
| appliance-sd.com/oven-repair-rancho-santa-fe-ca/ | #4 oven repair RSF; #3 washer repair RSF | 463 | Wrong appliance for washer |
| appliancerepair-lajollaca.com/freezer-repair | #4 refrigerator repair la jolla | 673 | City EMD |
| www.mrappliance.com/encinitas/residential-services/kitchen/ovens-stove-tops-ranges/ | #4 oven repair encinitas | 700 | National franchise |
| ranchosandiegoappliancerepairmen.us/dishwasher-repair/ | #4 dishwasher repair san diego | 1,731 | Targets *Rancho San Diego*, a different community |
| appliance-sd.com/dishwasher-repair-encinitas-ca/ | #5 dishwasher repair encinitas | 488 | |
| multiappliances.com/service-area/washer-repair-san-diego/ | #5 washer repair san diego | n/m (404) | Ranks while returning 404 |

**Median 687 words (range 403–1,731, n = 12).**
- Of the 16 top-5 slots these URLs hold in the original fetches:
  - 10 match the query's appliance.
  - **4 are for an appliance the page is not about.**
  - 2 are for the generic "appliance repair carlsbad".
- **8 of the 13 URLs sit on EMD networks** that publish city×service grids, the pattern doc 04 §7.2 rates as high doorway risk.

### 4.2 Brand×city pages in the top 5 (20 URLs; 18 top-5 slots in the original fetches, plus retest hits)

| URL | Ranks (query) | Words | Market |
|---|---|---|---|
| wolf-subzero-cove.com/sub-zero-refrigerator-repair-san-diego/ | #1 sub zero refrigerator repair | 697 | SD |
| wolf-subzero-cove.com/san-diego/ | #2 sub zero refrigerator repair | 703 | SD (same template as the row above) |
| wolfandsubzeroprofessionals.com/san-diego/ | #2 wolf oven repair | 796 | SD |
| viking-appliance-repair.com/san-diego/ | #2 viking appliance repair | 635 | SD |
| premierappliancesandiego.com/samsung-repair-san-diego | #3 samsung washer repair | 380 | SD |
| lajollaappliancerepairmen.us/bosch-800-series-repair/ | #3 washer repair la jolla | 1,229 | La Jolla EMD; a brand page, not washer-specific |
| oceansideappliancerepair.com/kitchenaid-appliance-repair-carlsbad-92010/ | #2 washer repair carlsbad; #4 appliance repair carlsbad (retest) | 1,396 | Carlsbad |
| oceansideappliancerepair.com/ge-appliance-repair-carlsbad-92011/ | #3 oven repair carlsbad | 1,393 | Carlsbad |
| ftp.theappliancerepairmen.com/loc/CA/san-diego-county/carlsbad/dynasty/-repair | #1 dishwasher repair carlsbad | n/m | Lead-gen template |
| ftp.theappliancerepairmen.com/…/la-jolla/best-repair | #2 refrigerator repair la jolla; #1 appliance repair la jolla (retest) | n/m | Lead-gen template |
| ftp.theappliancerepairmen.com/…/la-jolla/garland-repair | #2 appliance repair la jolla (retest) | n/m | Lead-gen template |
| ftp.theappliancerepairmen.com/…/la-jolla/thor-kitchen-repair | #3 oven repair la jolla | n/m | Lead-gen template |
| ftp.theappliancerepairmen.com/…/encinitas/avanti/-repair | #2 appliance repair encinitas (retest) | n/m | Lead-gen template |
| thermador-repair-group.com/{santa-ana, costa-mesa, west-town (IL), tustin, huntington-beach}/ | #1–#5 thermador repair (SD location) | 1,787–1,859 | **Out of market** (all 10 of the top 10 are this site) |
| wolf-appliance-repair-expert.com/wolf-appliance-repair-los-angeles/ | #3 wolf oven repair | 1,334 | Out of market (LA) |
| laappliancefix.org/lg-fridge-repair-los-angeles/ | #3 lg refrigerator repair | 424 | Out of market (LA) |

**Brand×city pages only win brand head terms. No brand×city page ranks top 5 for any "sub zero repair {city}" query.**
- The SD-market brand pages that win run **380–796 words** (median ≈ 697).
- In city SERPs, the brand×city pages that rank are lead-gen or EMD templates whose brand rarely matches the query:
  - Dynasty (ranges) for a dishwasher query.
  - Best (range hoods) for a refrigerator query.
  - Thor, GE, KitchenAid and Bosch 800 pages for oven and washer queries.

### 4.3 Reference: other page types in the top 5 (what a city or brand page competes with)

| Type | n (measured) | Median words | Range | Examples |
|---|---|---|---|---|
| City hub (SD County targets only) | 18 | ≈930 | 253–3,043 | sdiegoappliancerepair.com/service-areas/del-mar/ 3,043 (#1 appliance repair del mar, retest); echappliancerepair.com/appliance-repair-rancho-santa-fe-ca.html 925 (#1 refrigerator repair RSF); bigcityhomeservice.com/service-areas/la-jolla/ 525 (#2 appliance repair la jolla); premierappliancesandiego.com/appliance-repair-in-del-mar-ca 375 (#3, retest); axisrepair.com/del-mar/ 253 (#3 washer repair del mar) |
| EMD microsite home | 12 | ≈990 | 207–1,858 | subzerorepaircarlsbad.com/ 746 (#1 sub zero repair carlsbad); appliancerepairranchosantafe.com/ 1,274 (#3); encinitasappliancerepairexperts.com/ 1,292 (#2 oven repair encinitas) |
| Brand page, no city in URL | 5 | 898 | 223–1,984 | oscarappliancerepair.com/lg-appliance-repair/ 886 (**#1 lg refrigerator repair**); oscarappliancerepair.com/miele-appliance-repair/ 898 (**#1 miele dishwasher repair**); appliancerepair-sd.com/brands/miele-dishwasher-repair/ 989 (#4) |
| SD head-term competitor pages (appliance / refrigerator repair san diego, all fetches incl. Firecrawl) | 10 | ≈940 | 411–2,894 | sparkappliancerepair.us/ 1,655; 858appliance.com/ 425 (AIO-cited); premierappliancesandiego.com/ 717; 858appliance.com/refrigerator-repair-san-diego/ 740; echappliancerepair.com/refrigerator-repair-san-diego.html 1,137; sandiegoappliancerepairmen.us/refrigerator-repair/ 2,894; appliancerepair-sd.com/location/san-diego-appliance-repair/ 1,214 (AIO-cited); constantappliance.com/areas/san-diego/ 1,604 |

**There is no word-count threshold in this market.** Pages of 253–400 words rank top 5 next to 3,000-word pages. Doc 04's uniqueness standard (§7.4) is what protects against doorway risk; length is not what ranks.

---

## 5. AIO and PAA

**AIO presence (DataForSEO flag, 54 mobile SERPs): 39/54.**

| Query class | SERPs with AIO |
|---|---|
| appliance repair {city} | 6/6 |
| {appliance} repair {city} | 21/24 |
| **sub zero repair {city}** | **0/6** |
| "… san diego" | 5/6 |
| SD bare terms | 3/5 |
| SD brand terms | 4/7 |

**AIO content (Firecrawl, 22 SERPs, 16 with an AIO).** Local AIOs are rendered as an "AI Mode" reply that **summarizes the three local-pack businesses** and cites their Google Business Profiles plus directories. Appendix B has the full list.

Website pages cited on city and SD queries:

| Query | Cited website page(s) |
|---|---|
| appliance repair carlsbad | certifiedappliancerepaircarlsbad.com/ (homepage) |
| appliance repair rancho santa fe | abc-appliance-repair.com/ (homepage); ranchosantafeappliancerepairmen.us/lg-stackable-repair/ (brand page on a city EMD) |
| appliance repair la jolla | ace-appliancerepair.com/whirlpool-appliance-repair/; encinitasappliancerepairservice.com/service-areas/la-jolla (city hub) |
| refrigerator repair la jolla | refrigeratorandappliancerepair.com/la-jolla (city hub); a-techrepair.com/, bestrepairsd.com/ and ace-appliancerepair.com/ (homepages of pack businesses) |
| appliance repair san diego | appliancerepair-sd.com/location/san-diego-appliance-repair/ (SD hub); expertise.com (listicle) |
| refrigerator repair san diego (desktop) | 858appliance.com/ (homepage of a pack business) |

- **No service×city page was cited in any AIO.** Citations go to homepages and city hubs, mostly of businesses that are in the pack.
- On brand queries, AIOs cite brand pages and booking links:
  - miele dishwasher repair: oscarappliancerepair.com/miele-appliance-repair/, mielesandiego.com
  - wolf oven repair: subzerorepairsandiego.com, luxuryfixups.com
  - samsung washer repair: appliancerepair-sd.com/services/, sparkappliancerepair.us/appliance-repair-in-san-diego/, searshomeservices.com/repair/samsung
- No AIO appeared on "sub zero refrigerator repair", "thermador repair", "lg refrigerator repair" or "appliance repair cost" (Firecrawl fetch).

**PAA** is present in 52/54 SERPs. Most frequent:

| Question | SERPs (of 54) |
|---|---|
| What is the 50/50 rule for appliance repair? | **26** |
| Where is the best place to buy appliance parts online? | 9 |
| What's the average cost to fix a dishwasher? | 8 |
| How much is an appliance repair service call? | 8 |
| Is it expensive to repair a refrigerator? | 7 |
| Is it worth getting a dishwasher serviced? / What is the most common problem with a dishwasher? / Are washer repairs expensive? | 6 each |
| How long does an oven repair take? / Does Sears still repair appliances? | 5 each |

Sub-Zero PAAs: "Can a Sub-Zero refrigerator be rebuilt?", "Is it worth repairing a Sub-Zero refrigerator?", "What is the average lifespan of a Sub-Zero refrigerator?" and "Is there a reset button for a Sub-Zero refrigerator?" These belong on `/brands/sub-zero/` and the wave-2 Sub-Zero cost guide, not on a city page.

---

## 6. San Diego head terms: what a dedicated service page can realistically target

| Term (SD/mo, doc 04) | What ranks (DFS mobile + Firecrawl) | Realistic for | Verdict |
|---|---|---|---|
| **appliance repair san diego** (1,000; Ads groups dryer/oven/repairman SD into it) | DFS fetch 1: 9 directories + bestway-appliancerepair.com/san-diego/ #4 (471 words). DFS fetch 2: 10/10 directories. Firecrawl: expertise.com, appliancerepair-sd.com/location/san-diego-appliance-repair/ (#2, AIO-cited), constantappliance.com/areas/san-diego/ #4 | **Home page** | Non-directory winners are `/san-diego/` hubs of multi-city firms. For an SD-only firm that page is the home page. Doc 04 rule 3 confirmed. |
| **refrigerator repair san diego** (390 incl. fridge/freezer SD) | Firecrawl desktop: 858appliance.com/ #2 (AIO-cited), premierappliancesandiego.com/ #3, sparkappliancerepair.us/ #5, echappliancerepair.com/refrigerator-repair-san-diego.html #6 (1,137 words). DFS: directories + bestway #10; retest: appliancerepairservicesandiego.net #6, sandiegoappliancerepairmen.us/refrigerator-repair/ #11 (2,894) | `/refrigerator-repair/` | **Primary.** Beatable: dedicated SD fridge pages run 740–2,894 words. |
| **washer repair san diego** (110) + **washing machine repair san diego** (110) | apexapplianceservice.com/san-diego-ca/washer-repair/ **#1** (748), opukrinc.com/washing-machine-repair #4 (893), a 404 page #5 | `/washer-repair/` | **Primary** (both). A 748-word page holds #1. |
| **dishwasher repair san diego** (110) | appliancerepair-poway.com/location/appliance-repair-san-diego/ #3 (934, a generic hub), a Rancho San Diego EMD #4, home-appliance-repair-san-diego.com/services/ #8 | `/dishwasher-repair/` | **Primary.** Weakest competition: no SD dishwasher page in the top 3. |
| oven repair san diego (inside the 1,000 group) | 5/5 top are Yelp/Facebook; sparkappliancerepair.us commercial hub #6; generic oven pages #8, #10 | `/oven-repair/` | Secondary. |
| refrigerator repair (1,000) | pattersonsappliancerepair.com/refrigerator-repair/california/san-diego **#1** (1,211 words; title "Refrigerator Repair in San Diego, CA"); 858appliance.com/refrigerator-repair-san-diego/ #10; the rest Fresno, Riverside, San Jose | `/refrigerator-repair/` (secondary) | **Winnable by an SD-titled service page**, which is exactly doc 04 rule 4. Pack: Spark, Optimus, ALFA. |
| dishwasher repair (720) | appliancerepairsd.com/ #3 (EMD home, 1,306); the rest out-of-market (Tulsa, Kansas City, Wichita…) | `/dishwasher-repair/` (secondary) | Partially localized; mainly a pack term (Spark, Optimus, ASC). |
| washing machine repair (1,300) | **0 SD pages in the top 10** (Wichita, Milwaukee, San Jose, Austin, North Las Vegas) | GBP / pack | Do not make it the page's *primary* keyword (§7.2). Verify in GSC. |
| appliance repair (1,000) | sd-appliance.com/oceanside-… #1 and oceansideappliancerepair.com/appliance-repair-encinitas/ #2 (SD County EMD hubs); the rest out-of-market | Home page + GBP | Pack: Spark, ASC, Optimus. |
| sub zero refrigerator repair (210) | wolf-subzero-cove.com SD pages #1 and #2 (≈700 words, one template); subzero-repair.com (Bay Area) #4; no AIO; pack of brand-named businesses + paid pin | `/brands/sub-zero/` | **Primary for the brand page.** About 700 words of SD-specific Sub-Zero content competes for the top 3. |
| miele dishwasher repair (140) | oscarappliancerepair.com/miele-appliance-repair/ **#1** (898, no city in URL); fixdaddy.us (Virginia) #3; appliancerepair-sd.com/brands/miele-dishwasher-repair/ #4 (989); no pack (knowledge panel) | `/brands/miele/` | A brand page without a city path wins #1. |
| lg refrigerator repair (590) | oscarappliancerepair.com/lg-appliance-repair/ **#1** (886); LA pages #2–#4 | `/brands/lg/` | Same pattern. |
| samsung washer repair (1,000) | samsung.com #1 and #4; premierappliancesandiego.com/samsung-repair-san-diego #3 (380); samsungappliancerepairsd.com #5 (564) | `/brands/samsung/` (brand×product gated, doc 04 §6.9) | Beatable at #3–#5 with ≈400–600 words. |
| wolf oven repair (40); viking repair (50) | wolfandsubzeroprofessionals.com/san-diego/ #2 (796); viking-appliance-repair.com/san-diego/ #2 (635) | `/brands/wolf/`, `/brands/viking/` | Brand page titled for San Diego. |
| thermador repair (70 + 70) | **10/10 out-of-market** city pages of one site (≈1,800 words each); no SD page | `/brands/thermador/` | **Open SERP.** Any solid SD Thermador page is the only local candidate. |
| appliance repair cost (SD) | Yelp SD cost pages #1 and #3; LA, Atlanta and Indianapolis cost pages; repairprosd.com/blog/appliance-repair-cost-san-diego/ #6 | `/appliance-repair-cost/` | Confirms doc 04 TL;DR 7: no strong SD cost page exists. |

---

## 7. Verdict on doc 04 and the changes to make

### 7.1 Confirmed, no change

| Doc 04 decision | Evidence |
|---|---|
| §0.5 / §7.2 / §8: **zero service×city pages at launch; delete the 162-page matrix** | Page-level appliance match does not predict ranking: 7 of 120 top-5 slots, never #1 (§2.3). 4 of the 16 service×city top-5 slots are for an appliance the page is not about (§4.1). The pages that do rank are thin (median 687 words), and 8 of 13 sit on doorway-pattern EMD networks. Demand is ≥50/mo for only 3 appliance×city terms (doc 04 §6.9). |
| §6.4: **one page per city** | The city modifier is what Google uses to split SERPs: cross-city URL Jaccard 0.00–0.02, pack 0.01 (§2.2). Generic city pages hold 17 of 35 non-directory top-5 slots in appliance×city SERPs, and are the type most often cited in local AIOs (§5). |
| §6.0 rule 3: **home = San Diego, no `/san-diego/` URL** | For SD head terms, the non-directory winners are SD-only firms' homepages (858appliance.com/ #2 and AIO-cited; premierappliancesandiego.com/ #3; sparkappliancerepair.us/ #5) or `/san-diego/` hubs of multi-city firms (§6). |
| §6.0 rule 4: **service pages = bare term + "San Diego"** | The #1 for bare "refrigerator repair" from SD is an SD-titled service page (1,211 words). The #1 for "washer repair san diego" is a 748-word SD washer page. |
| §6.3: **brand pages without a city path** | Brand pages with no city in the URL hold #1 for "lg refrigerator repair" and "miele dishwasher repair". The SD-titled Sub-Zero, Wolf and Viking pages at #1–#2 are what `/brands/{brand}/` becomes on a site whose home is San Diego. |
| §8: **42 URLs at launch** | Unchanged. |

### 7.2 Wording to correct in doc 04

1. **§0.5 (TL;DR 5) and §7.3.1, "Google treats '{appliance} repair {city}' as the same query" / "A searcher typing any of these gets one local result set".**

   Replace with:

   > "Google Ads reports them as one keyword group, and the local pack is nearly identical: 2.4 of 3 businesses shared; pack Jaccard 0.77 against 0.86 for the same query fetched twice. Organic results overlap less than the noise floor (top-10 URL Jaccard 0.13 vs 0.22). But Google fills the difference with directories and generic city pages, not with appliance-specific pages: 7 of 120 top-5 slots (doc 11 §2)."

   The decision stays the same; the claim becomes accurate.

2. **§6.2 `/washer-repair/` primary keyword.**
   - Change it from "washing machine repair (1,300)" to **"washer repair san diego + washing machine repair san diego (110 + 110)"**.
   - Keep the bare term as secondary. Under SD geolocation it returned no SD page in the top 10 (§6); its traffic comes via the pack and GBP until GSC shows otherwise.
   - The title ("Washer Repair in San Diego | Washing Machine Service") does not change.

3. **§6.9 gate text, "Google already groups these with the city page's intent".**
   - Add: *except brand queries*.
   - "sub zero repair {city}" is a separate intent from "appliance repair {city}": pack Jaccard 0.06, organic URL Jaccard 0.03, no AIO in 6/6.
   - It is a *San Diego-wide brand* intent, so it maps to `/brands/sub-zero/`, not to the city page and not to a new brand×city page.

### 7.3 Sub-Zero × La Jolla (and brand×city in general): do not build at launch

**The evidence against building it now:**

| Factor | Finding |
|---|---|
| Demand | <10/mo for "sub zero" × each of La Jolla, Del Mar, RSF, Encinitas, Carlsbad and Poway (doc 04 §3.6). The SD-wide Sub-Zero family is ≈510/mo, owned by `/brands/sub-zero/`. |
| Competition | "sub zero repair la jolla" is 10/10 directories. Across 6 cities, 26/30 top-5 slots are directories and 0 are brand×city pages. |
| Intent | City-insensitive. The Sub-Zero pack is the same three brand-named businesses across the metro; coastal-trio pack Jaccard is 0.50–1.00. |
| Doorway risk | A Sub-Zero La Jolla page would differ from `/brands/sub-zero/` mainly by the city name. That is the pattern doc 04 §7.1 quotes from Google's doorway policy. |

**Do instead, at launch:**
1. **The La Jolla, Rancho Santa Fe and Del Mar city pages** each get an H2 on built-in / luxury refrigeration: Sub-Zero, Wolf, Thermador, Miele. It links to `/brands/sub-zero/` and the luxury hub.
   - Doc 04 already lists "sub zero / wolf (implicit)" for La Jolla and "Sub-Zero, Wolf" in the RSF title.
   - The section needs job-log proof from those cities once the client supplies it: `[CLIENT FACT]`.
2. **`/brands/sub-zero/`** gets a short "coastal San Diego" paragraph naming La Jolla, Del Mar, Rancho Santa Fe and Carmel Valley. Do not add separate URLs. It answers the Sub-Zero PAAs (rebuild vs replace, lifespan, reset/service light).
3. **Tracking (doc 04 §9).** Add these keywords:
   - "sub zero repair la jolla", "sub zero repair rancho santa fe", "sub zero repair del mar"
   - "refrigerator repair {city}" for the 6 cities

   Report a 3-fetch average, or GSC average position, never a single fetch (§1.3).

**Gate for a brand×city page later.** Use doc 04 §7.6 with one added condition: GSC shows that the brand+city query family lands on `/brands/sub-zero/` *or* the city page at an average position >10 for 3 consecutive months. That condition means neither page is satisfying it.
- If any brand×city page is ever built, the first candidates are **Sub-Zero × La Jolla / Rancho Santa Fe**, because the brand-led SERP is distinct.
- Refrigerator × city is not a candidate, because its intent merges into the city page.

### 7.4 Implications outside the sitemap (for doc 05)

- **Directories hold 66% of top-5 slots, and MapQuest alone holds 23%.** Local AIOs summarize the pack and cite GBP, Yelp, MapQuest, Facebook and Nextdoor.
- Complete and consistent listings on those platforms, plus GBP reviews, decide most local visibility. City pages compete for the remaining positions, roughly #2–#5.
- Paid pins appear in 13/54 packs, and an LSA block was flagged in 13/54.

### 7.5 Measurement note for the tracking set (doc 04 §9)

Single-fetch ranks are not reliable here:
- Same-query top-10 URL overlap averages 0.22 and can be 0.00.
- DataForSEO and a browser fetch agreed at 0.00–0.14.

Use GSC average position and impressions for city and service pages. If a rank tracker is used, take ≥3 fetches per keyword per week and report the median.

---

## Appendix A: per-SERP record (68 DataForSEO fetches)

All fetches were on 2026-12-03, Google mobile (Android), en, via DataForSEO `serp/google-organic` live, depth 20. Organic URLs are resolved from `google.com/goto` redirects.

- **Full top 20 per SERP:** `data/11-serp-baseline-top20-typed.csv` (1,240 rows, every URL typed) and `data/11-serp-baseline-serps.json`.
- **Type codes:** D directory/UGC · H homepage · C city hub · S service page · SC service×city · B brand page · BC brand×city · E EMD microsite · M manufacturer/national chain · O other.
- **Flags:** `*` = exact-match domain; `†` = explicitly out-of-market.
- **Pack:** organic pins; `$` = paid/sponsored pin.
- **AIO:** "yes" = DataForSEO flagged an (asynchronous) AI Overview slot. "FC" = whether the matching Firecrawl browser fetch showed one; citations are in Appendix B.

| # | Query (fetch) | Location | Top 5 organic (type code + page) | Local pack, organic pins: name rating (reviews); paid pins marked $ | AIO | People also ask |
|---|---|---|---|---|---|---|
| 1 | appliance repair encinitas | Encinitas | D craigslist.org<br>D yelp.com<br>C americanservicealliance.com/encinitas/<br>D thumbtack.com<br>D encinitasappliancerepairgroup.weebly.com | North County Appliance Repair 4.8 (22)<br>APEX Appliance Service 4.6 (257)<br>Mega Appliance Repair Encinitas 4.2 (5) | yes; FC: yes | Does Sears still repair appliances? · What qualifications do I need to repair appliances? · Where is the best place to buy appliance parts online? · How much is an appliance repair service call? |
| 2 | appliance repair encinitas (retest +15 min) | Encinitas | D craigslist.org<br>BC theappliancerepairmen.com/loc/CA/san-diego-county/encini…<br>D thumbtack.com<br>D encinitasappliancerepairgroup.weebly.com<br>D yelp.com | North County Appliance Repair 4.8 (22)<br>APEX Appliance Service 4.6 (257)<br>Mega Appliance Repair Encinitas 4.2 (5) | yes | Does Sears still repair appliances? · What is Encinitas, California famous for? · How much is an appliance repair service call? · Is it common to tip an appliance repairman? |
| 3 | refrigerator repair encinitas | Encinitas | D mapquest.com<br>D bbb.org<br>D craigslist.org<br>D mapquest.com<br>C 5starappliancerepair.pro/encinitas/ | North County Appliance Repair 4.8 (22)<br>APEX Appliance Service 4.6 (257)<br>Mr. Appliance of Encinitas-Carlsba 5 (48) | yes; FC: yes | Is it expensive to repair a refrigerator? · What is the 50/50 rule for appliance repair? · How much does Maytag charge for a service call? · How much do fridge freezer repairs cost? |
| 4 | refrigerator repair encinitas (retest +15 min) | Encinitas | D bbb.org<br>E* encinitasappliancerepairservice.com/faq/<br>O livinginencinitas.com/local-guide/appliance-repair/<br>D mapquest.com<br>H encinitas.reparacionderefrigeradoresca.com/ | $RESET Appliance repair 4.7 (274)<br>North County Appliance Repair 4.8 (22)<br>APEX Appliance Service 4.6 (257)<br>Mr. Appliance of Encinitas-Carlsba 5 (48) | — | What is the average price to repair a refrigerator? · Is it worth it to have a fridge repaired? · What is the most common refrigerator repair? · How much does a refrigerator repairman charge per hour? |
| 5 | washer repair encinitas | Encinitas | D facebook.com<br>D craigslist.org<br>D homeyou.com<br>D mapquest.com<br>C 5starappliancerepair.pro/encinitas/ | North County Appliance Repair 4.8 (22)<br>Mega Appliance Repair Encinitas 4.2 (5)<br>APEX Appliance Service 4.6 (257) | yes | Are washer repairs expensive? · What is the 50/50 rule for appliance repair? · What is the most common problem with a washing machine? · Which washing machine brand to stay away from? |
| 6 | washer repair encinitas (retest +15 min) | Encinitas | D bbb.org<br>D facebook.com<br>D homeyou.com<br>C 5starappliancerepair.pro/encinitas/<br>D craigslist.org | North County Appliance Repair 4.8 (22)<br>Mega Appliance Repair Encinitas 4.2 (5)<br>APEX Appliance Service 4.6 (257) | yes | Are washer repairs expensive? · Is it common to tip an appliance repairman? · What is the 50/50 rule for appliance repair? · What is the most common problem with a washing machine? |
| 7 | dishwasher repair encinitas | Encinitas | D craigslist.org<br>D bbb.org<br>D facebook.com<br>D craigslist.org<br>SC* appliance-sd.com/dishwasher-repair-encinitas-ca/ | $RESET Appliance repair 4.7 (274)<br>North County Appliance Repair 4.8 (22)<br>Mega Appliance Repair Encinitas 4.2 (5)<br>Mr. Appliance of Encinitas-Carlsba 5 (48) | yes | What is the average cost to repair a dishwasher? · Is it worth having a dishwasher repaired? · What is the most common problem with a dishwasher? · How much is a call out for dishwasher repair? |
| 8 | dishwasher repair encinitas (retest +15 min) | Encinitas | D mapquest.com<br>D encinitasappliancerepairgroup.weebly.com<br>D thumbtack.com<br>D mapquest.com<br>D facebook.com | $That appliance kid 5 (143)<br>North County Appliance Repair 4.8 (22)<br>Mr. Appliance of Encinitas-Carlsba 5 (48)<br>APEX Appliance Service 4.6 (257) | — | What is the 50/50 rule for appliance repair? · What is the most common problem with a dishwasher? · What is Encinitas, California famous for? · Where is the best place to buy appliance parts online? |
| 9 | oven repair encinitas | Encinitas | D yelp.com<br>E* encinitasappliancerepairexperts.com/<br>C raysappliancerepair.com/appliance-repair-encinitas-ca<br>SC mrappliance.com/encinitas/residential-services/kitchen/o…<br>E* northcountyappliancerepairs.com/ | North County Appliance Repair 4.8 (22)<br>Mega Appliance Repair Encinitas 4.2 (5)<br>Viking Professional Repair Center 5 (24) | yes | Is it worth repairing an oven? · What's the average lifespan of an oven? · How much does it cost to fix an oven? · Is it cheaper to fix an oven or buy a new one? |
| 10 | sub zero repair encinitas | Encinitas | D bbb.org<br>D mapquest.com<br>D mapquest.com<br>E* wolfandsubzeroprofessionals.com/<br>D bbb.org | Subzero Refrigerator Repair San Di 4.8 (142)<br>Mason & Reed SubZero Service n/r (0)<br>Sub zero, Viking & Wolf repair 5 (12) | —; FC: no | Who makes Sub-Zero refrigerators? · How much does an appliance repairman cost per hour? · Which appliance breaks down the most? · What is the phone number for Sub-Zero warranty inquiries? |
| 11 | appliance repair carlsbad | Carlsbad | SC* oceansideappliancerepair.com/washer-repair-in-carlsbad-ca/<br>D yelp.com<br>D facebook.com<br>SC* oceansideappliancerepair.com/refrigerator-repair-in-carl…<br>D bbb.org | $Low Rates Appliance Repair, Inc. 4.3 (215)<br>Tip Top Appliance Repair 5 (182)<br>Carlsbad Appliance Repair 5 (3)<br>Appliance Repair Pros Carlsbad 5 (9) | yes; FC: yes | — |
| 12 | appliance repair carlsbad (retest +15 min) | Carlsbad | SC* oceansideappliancerepair.com/refrigerator-repair-in-carl…<br>D facebook.com<br>D mapquest.com<br>BC* oceansideappliancerepair.com/kitchenaid-appliance-repair…<br>D yelp.com | Tip Top Appliance Repair 5 (182)<br>Carlsbad Appliance Repair 5 (3)<br>Appliance Repair Pros Carlsbad 5 (9) | yes | How to maintain household appliances? · Does Sears still repair appliances? · Where is the best place to buy appliance parts online? · Who does GE use for appliance repair? |
| 13 | refrigerator repair carlsbad | Carlsbad | D closebypros.com<br>D mapquest.com<br>D yelp.com<br>SC* oceansideappliancerepair.com/dryer-repair-in-carlsbad-ca/<br>D mapquest.com | Tip Top Appliance Repair 5 (182)<br>Carlsbad Appliance Repair 5 (3)<br>Appliance Repair Pros Carlsbad 5 (9) | yes | Is it expensive to repair a refrigerator? · What is the 50/50 rule for appliance repair? · How much does Maytag charge for a service call? · How much do fridge freezer repairs cost? |
| 14 | washer repair carlsbad | Carlsbad | D facebook.com<br>BC* oceansideappliancerepair.com/kitchenaid-appliance-repair…<br>D yelp.com<br>D yelp.com<br>SC* oceansideappliancerepair.com/washer-repair-in-carlsbad-ca/ | $Low Rates Appliance Repair, Inc. 4.3 (215)<br>Tip Top Appliance Repair 5 (182)<br>Carlsbad Appliance Repair 5 (3)<br>ECH Appliance Repair 5 (138) | yes | Are washer repairs expensive? · What is the 50/50 rule for appliance repair? · What is the most common problem with a washing machine? · Is a 7 year old washing machine worth fixing? |
| 15 | dishwasher repair carlsbad | Carlsbad | BC theappliancerepairmen.com/loc/CA/san-diego-county/carlsb…<br>D yelp.com<br>SC* oceansideappliancerepair.com/dryer-repair-in-carlsbad-ca/<br>D yelp.com<br>D facebook.com | $Mr. Appliance of Encinitas-Carlsba 5 (47)<br>Tip Top Appliance Repair 5 (182)<br>ECH Appliance Repair 5 (138)<br>Alex Appliances 4.9 (141) | yes | What's the average cost to fix a dishwasher? · What is the 50/50 rule for appliance repair? · Is it worth getting a dishwasher serviced? · What is the most common problem with a dishwasher? |
| 16 | oven repair carlsbad | Carlsbad | D facebook.com<br>D local.yahoo.com<br>BC* oceansideappliancerepair.com/ge-appliance-repair-carlsba…<br>D yelp.com<br>D nextdoor.com | Tip Top Appliance Repair 5 (182)<br>ECH Appliance Repair 5 (138)<br>Carlsbad Appliance Repair 5 (3) | yes | How long does an oven repair take? · Where is the best place to buy appliance parts online? · What is the 50/50 rule for appliance repair? · How often should an oven be serviced? |
| 17 | sub zero repair carlsbad | Carlsbad | E* subzerorepaircarlsbad.com/<br>D yelp.com<br>M subzero-wolf.com/owners/service-locator<br>D nextdoor.com<br>D local.yahoo.com | Sub-zero and Wolf appliance servic 5 (78)<br>Sub zero, Viking & Wolf repair 5 (12)<br>Tip Top Appliance Repair 5 (182) | — | Is it worth repairing a Sub-Zero refrigerator? · What is the average lifespan of a Sub-Zero refrigerator? · How much does it cost to fix a Sub-Zero fridge? · Can Sub-Zero refrigerators be repaired? |
| 18 | appliance repair del mar | Del Mar | D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D yelp.com<br>D mapquest.com | Refrigerator & Appliance Repair - 5 (37)<br>California Major Appliance Repair. 5 (10)<br>Big Joe Appliance Repair Service D 5 (15) | yes; FC: yes | Does Sears still repair appliances? · What's the average cost to fix a dishwasher? · How much does it cost to get someone to fix a dryer? · What is the 50/50 rule for appliance repair? |
| 19 | appliance repair del mar (retest +15 min) | Del Mar | C* sdiegoappliancerepair.com/service-areas/del-mar/<br>D yelp.com<br>C* premierappliancesandiego.com/appliance-repair-in-del-mar…<br>C* carmelvalleyappliancerepair.com/del-mar/<br>C uhauz.com/service-areas/del-mar/ | Refrigerator & Appliance Repair - 5 (37)<br>California Major Appliance Repair. 5 (10)<br>Big Joe Appliance Repair Service D 5 (15) | yes | How much does it cost for an appliance repairman to come out? · What is the 50/50 rule for appliance repair? · Is it worth it to fix an appliance? · Who has the best repair service for appliances? |
| 20 | refrigerator repair del mar | Del Mar | D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com | Refrigerator & Appliance Repair - 5 (37)<br>California Major Appliance Repair. 5 (10)<br>Avalanche Appliance Repair 5 (10) | yes | Is it expensive to repair a refrigerator? · What is the 50/50 rule for appliance repair? · Does Lowes have refrigerator repair service? · How much does Maytag charge for a service call? |
| 21 | washer repair del mar | Del Mar | D yelp.com<br>C* carmelvalleyappliancerepair.com/del-mar/<br>C axisrepair.com/del-mar/<br>C arcsandiego.com/del-mar-appliance-repair<br>C alphaproappliancerepair.com/appliance-repair-del-mar | California Major Appliance Repair. 5 (10)<br>Refrigerator & Appliance Repair - 5 (37)<br>Big Joe Appliance Repair Service D 5 (15) | yes | What is the average cost to repair a washer? · Is it cheaper to fix a washer or replace it? · Is it worth it to repair a washer? · How much should a washing machine service cost? |
| 22 | dishwasher repair del mar | Del Mar | D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com | California Major Appliance Repair. 5 (10)<br>Refrigerator & Appliance Repair - 5 (37)<br>Big Joe Appliance Repair Service D 5 (15) | yes | What's the average cost to fix a dishwasher? · What is the 50/50 rule for appliance repair? · Is it worth getting a dishwasher serviced? · What is the most common problem with a dishwasher? |
| 23 | oven repair del mar | Del Mar | D yelp.com<br>C* sdiegoappliancerepair.com/service-areas/del-mar/<br>SC axisrepair.com/del-mar/oven-repair/<br>C uhauz.com/service-areas/del-mar/<br>C alphaproappliancerepair.com/appliance-repair-del-mar | Refrigerator & Appliance Repair - 5 (37)<br>Big Joe Appliance Repair Service D 5 (15)<br>California Major Appliance Repair. 5 (10) | yes | How much does it typically cost to repair an oven? · Is it worth it to repair an oven? · How much does it cost to fix an oven? · What is the average lifespan of an oven? |
| 24 | sub zero repair del mar | Del Mar | D mapquest.com<br>D profile.listingplanner.com<br>D mapquest.com<br>D mapquest.com<br>D nextdoor.com | Subzero Refrigerator Repair San Di 4.8 (142)<br>Sub-zero and Wolf appliance servic 5 (78)<br>Sub zero, Viking & Wolf repair 5 (12) | — | How can I contact Sub-Zero refrigerator technical support? · How much does it cost to fix a Sub-Zero fridge? · Is it worth repairing a GE refrigerator? · Where and how to call for a GE refrigerator technician? |
| 25 | appliance repair rancho santa fe | Rancho Santa Fe | D homealliance.com<br>D expertise.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com | Emergency Appliance Repair Rancho n/r (0)<br>North County Appliance Repair 4.8 (22)<br>Appliance Service Expert® 5 (49) | yes; FC: yes | How much is an appliance repair service call? · What are 10 appliances used at home? · Who does GE use for appliance repair? · Are appliances worth repairing? |
| 26 | appliance repair rancho santa fe (retest +15 min) | Rancho Santa Fe | D yelp.com<br>C echappliancerepair.com/appliance-repair-rancho-santa-fe-…<br>C* premierappliancesandiego.com/appliance-repair-in-rancho-…<br>E* appliancerepairranchosantafe.com/<br>D thumbtack.com | Emergency Appliance Repair Rancho n/r (0)<br>North County Appliance Repair 4.8 (22)<br>Appliance Service Expert® 5 (49) | yes | How much does it cost for an appliance repairman to come out? · What is the 50/50 rule for appliance repair? · Who has the best repair service for appliances? · Is it worth getting appliances repaired? |
| 27 | refrigerator repair rancho santa fe | Rancho Santa Fe | C echappliancerepair.com/appliance-repair-rancho-santa-fe-…<br>D yelp.com<br>E* appliancerepairranchosantafe.com/<br>C* premierappliancesandiego.com/appliance-repair-in-rancho-…<br>C alphaproappliancerepair.com/appliance-repair-rancho-sant… | North County Appliance Repair 4.8 (22)<br>ABC Appliance Repair 5 (171)<br>Emergency Appliance Repair Rancho n/r (0) | yes | What is the average cost to repair a refrigerator? · Is it worth calling a refrigerator repairman? · How much does a refrigerator repairman charge per hour? · What is the most common repair on a refrigerator? |
| 28 | washer repair rancho santa fe | Rancho Santa Fe | D yelp.com<br>D yelp.com<br>SC* appliance-sd.com/oven-repair-rancho-santa-fe-ca/<br>D local.yahoo.com<br>D mapquest.com | Emergency Appliance Repair Rancho n/r (0)<br>North County Appliance Repair 4.8 (22)<br>Appliance Service Expert® 5 (49) | — | Can I service my washing machine myself? · Are washer repairs expensive? · What is the 50/50 rule for appliance repair? · Is a 7 year old washing machine worth fixing? |
| 29 | dishwasher repair rancho santa fe | Rancho Santa Fe | D homealliance.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com | $That appliance kid 5 (143)<br>North County Appliance Repair 4.8 (22)<br>Appliance Service Expert® 5 (49)<br>Emergency Appliance Repair Rancho n/r (0) | — | What's the average cost to fix a dishwasher? · What is the 50/50 rule for appliance repair? · Who does GE use for appliance repair? · What is the most common problem with a dishwasher? |
| 30 | oven repair rancho santa fe | Rancho Santa Fe | E* ranchosantafehvac.com/<br>D yelp.com<br>D yelp.com<br>SC* appliance-sd.com/oven-repair-rancho-santa-fe-ca/<br>D mapquest.com | North County Appliance Repair 4.8 (22)<br>Appliance Service Expert® 5 (49)<br>Emergency Appliance Repair Rancho n/r (0) | yes | How long does an oven repair take? · Is it worth repairing an electric oven? · What is the 50/50 rule for appliance repair? · Which appliance breaks down the most? |
| 31 | sub zero repair rancho santa fe | Rancho Santa Fe | D profile.listingplanner.com<br>D mapquest.com<br>D mapquest.com<br>D homealliance.com<br>D mapquest.com | $RESET Appliance repair 4.7 (274)<br>Sub-zero and Wolf appliance servic 5 (78)<br>Sub zero, Viking & Wolf repair 5 (12)<br>Subzero Refrigerator Repair San Di 4.8 (142) | — | Who manufactures Sub-Zero refrigerators? · Is it worth fixing a stand up freezer? · How much does it cost to fix a GE refrigerator? · How to reset sub-zero fridge? |
| 32 | appliance repair la jolla | La Jolla | D mapquest.com<br>C bigcityhomeservice.com/service-areas/la-jolla/<br>D yelp.com<br>D mapquest.com<br>D mapquest.com | $Low Rates Appliance Repair, Inc. 4.3 (215)<br>A-Tech Appliance Repair 4.8 (441)<br>Ace Appliance Repair & Service 4.9 (208)<br>Refrigerator & Appliance Repair - 5 (34) | yes; FC: yes | Does Sears still repair appliances? · What qualifications do I need to repair appliances? · Where is the best place to buy appliance parts online? · How much is an appliance repair service call? |
| 33 | appliance repair la jolla (retest +15 min) | La Jolla | BC theappliancerepairmen.com/loc/CA/san-diego-county/la-jol…<br>BC theappliancerepairmen.com/loc/CA/san-diego-county/la-jol…<br>C bigcityhomeservice.com/service-areas/la-jolla/<br>D mapquest.com<br>E* la-jolla-appliance-fixer.com/ | A-Tech Appliance Repair 4.8 (441)<br>Ace Appliance Repair & Service 4.9 (208)<br>Refrigerator & Appliance Repair - 5 (34) | yes | Does Sears still repair appliances? · What qualifications do I need to repair appliances? · Where is the best place to buy appliance parts online? · How much is an appliance repair service call? |
| 34 | refrigerator repair la jolla | La Jolla | D yellowpages.com<br>BC theappliancerepairmen.com/loc/CA/san-diego-county/la-jol…<br>D hellosuper.com<br>SC* appliancerepair-lajollaca.com/freezer-repair<br>D yelp.com | A-Tech Appliance Repair 4.8 (441)<br>Ace Appliance Repair & Service 4.9 (208)<br>Refrigerator & Appliance Repair - 5 (34) | yes; FC: yes | Is it expensive to repair a refrigerator? · What is the most common problem with a Samsung refrigerator? · What's the average lifespan of an LG refrigerator? · What is the best way to get rid of an old refrigerator? |
| 35 | washer repair la jolla | La Jolla | D instagram.com<br>D yelp.com<br>BC* lajollaappliancerepairmen.us/bosch-800-series-repair/<br>D instagram.com<br>D mapquest.com | A-Tech Appliance Repair 4.8 (441)<br>Ace Appliance Repair & Service 4.9 (208)<br>Refrigerator & Appliance Repair - 5 (34) | yes | Are washer repairs expensive? · Where is the best place to buy appliance parts online? · What is the 50/50 rule for appliance repair? · What is the most common problem with a washing machine? |
| 36 | dishwasher repair la jolla | La Jolla | D instagram.com<br>S* sandiegoappliancerepair.org/dishwashers/<br>D yelp.com<br>D mapquest.com<br>D mapquest.com | Refrigerator & Appliance Repair - 5 (34)<br>Ace Appliance Repair & Service 4.9 (208)<br>A-Tech Appliance Repair 4.8 (441) | yes | What are the most common problems with GE dishwashers? · What's the average cost to fix a dishwasher? · What is the 50/50 rule for appliance repair? · Is it worth getting a dishwasher serviced? |
| 37 | oven repair la jolla | La Jolla | D instagram.com<br>D bbb.org<br>BC theappliancerepairmen.com/loc/CA/san-diego-county/la-jol…<br>D craigslist.org<br>D mapquest.com | Ace Appliance Repair & Service 4.9 (208)<br>A-Tech Appliance Repair 4.8 (441)<br>Refrigerator & Appliance Repair - 5 (34) | — | How long does an oven repair take? · Where is the best place to buy appliance parts online? · Can I get my KitchenAid mixer repaired? · Which appliance breaks down the most? |
| 38 | sub zero repair la jolla | La Jolla | D mapquest.com<br>D profile.listingplanner.com<br>D mapquest.com<br>D yelp.com<br>D nextdoor.com | On-Time Sub-Zero Appliance Repair 5 (10)<br>Sub zero, Viking & Wolf repair 5 (12)<br>Sub-zero and Wolf appliance servic 5 (78) | —; FC: no | How can I contact Sub-Zero refrigerator technical support? · How much does it cost to fix a Sub-Zero fridge? · How to reset Sub-Zero fridge? · How long is a warranty on a Sub-Zero refrigerator? |
| 39 | appliance repair poway | Poway | D local.yahoo.com<br>M contractorfinder.geappliances.com/contractors-poway-ca<br>D mapquest.com<br>D facebook.com<br>D local.yahoo.com | Poway Appliance Service Center 4.9 (186)<br>SEF Appliance repair 5 (5)<br>Good Guy Appilance Repair 4.8 (18) | yes; FC: yes | How much is an appliance repair service call? · Where is the best place to buy appliance parts online? · Are appliances worth repairing? · Does Home Depot have appliance repair? |
| 40 | appliance repair poway (retest +15 min) | Poway | M contractorfinder.geappliances.com/contractors-poway-ca<br>D mapquest.com<br>D yelp.com<br>D mapquest.com<br>D home8.org | Poway Appliance Service Center 4.9 (186)<br>Good Guy Appilance Repair 4.8 (18)<br>Constant Appliance Service 4.6 (208) | yes | How much is an appliance repair service call? · Where is the best place to buy appliance parts online? · Are appliances worth repairing? · Does Home Depot have appliance repair? |
| 41 | refrigerator repair poway | Poway | D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D local.yahoo.com<br>D mapquest.com | $RESET Appliance repair 4.7 (274)<br>Poway Appliance Service Center 4.9 (186)<br>Ramics Refrigerators Repair 4.8 (66)<br>Good Guy Appilance Repair 4.8 (18) | yes | How much does it cost for a refrigerator repairman to come out? · Is it worth it to have a fridge repaired? · What is the most common refrigerator repair? · What is the most common problem with a refrigerator? |
| 42 | washer repair poway | Poway | D facebook.com<br>D loc8nearme.com<br>D local.yahoo.com<br>D mapquest.com<br>D facebook.com | $Low Rates Appliance Repair, Inc. 4.3 (215)<br>Poway Appliance Service Center 4.9 (186)<br>Constant Appliance Service 4.6 (208)<br>Good Guy Appilance Repair 4.8 (18) | yes | How can I contact Maytag customer service about my washer? · Are washer repairs expensive? · What is the 50/50 rule for appliance repair? · What is the most common problem with a washing machine? |
| 43 | dishwasher repair poway | Poway | SC* home-appliance-repair-san-diego.com/washing-machine-repa…<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D home8.org | Poway Appliance Service Center 4.9 (186)<br>Constant Appliance Service 4.6 (208)<br>Good Guy Appilance Repair 4.8 (18) | yes | What is the 50/50 rule for appliance repair? · Is it worth getting a dishwasher serviced? · How much does a refrigerator repairman charge per hour? · What is the most common problem with a dishwasher? |
| 44 | oven repair poway | Poway | D powayapplianceservicecenter.godaddysites.com<br>D yelp.com<br>D instagram.com<br>M searshomeservices.com/locations/ca/poway<br>D yelp.com | $Gold Fox Appliance & Equipment Rep 4.8 (53)<br>Poway Appliance Service Center 4.9 (186)<br>Constant Appliance Service 4.6 (208)<br>Good Guy Appilance Repair 4.8 (18) | yes | How long does an oven repair take? · How much does Maytag charge for a service call? · Who does GE use for appliance repair? · Which appliance breaks down the most? |
| 45 | sub zero repair poway | Poway | H poway.reparacionderefrigeradoresca.com/<br>D a-zbusinessfinder.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com | Poway Appliance Service Center 4.9 (186)<br>Sub-zero and Wolf appliance servic 5 (78)<br>Box Appliance 4.9 (1500) | — | — |
| 46 | appliance repair san diego | San Diego | D handymanreviewed.com<br>D local.yahoo.com<br>D yelp.com<br>C bestway-appliancerepair.com/san-diego/<br>D mapquest.com | Spark Appliance Repair 5 (105)<br>Appliance Service Center 4.9 (240)<br>ECH Appliance Repair 4.9 (297) | yes; FC: yes | Does Sears still repair appliances? · Where is the best place to buy appliance parts online? · How much is an appliance repair service call? · Does Home Depot have appliance repair? |
| 47 | appliance repair san diego (retest +15 min) | San Diego | D airtasker.com<br>M searshomeservices.com/locations/ca/san-diego/sears-appli…<br>D yelp.com<br>D instagram.com<br>D yelp.com | Spark Appliance Repair 5 (105)<br>858 Appliance Repair 4.8 (203)<br>ECH Appliance Repair 4.9 (297) | — | How much does it cost for an appliance repairman to come out? · What is the 50/50 rule for appliance repair? · Is it worth getting appliances repaired? · Who has the best repair service for appliances? |
| 48 | refrigerator repair san diego | San Diego | D yellowpages.com<br>D facebook.com<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com | Spark Appliance Repair 5 (105)<br>858 Appliance Repair 4.8 (203)<br>ECH Appliance Repair 4.9 (297) | yes; FC: yes | Is it expensive to repair a refrigerator? · My fridge and freezer are not cooling, but the light is on. What could be causing this? · What is the 50/50 rule for appliance repair? · How much do fridge freezer repairs cost? |
| 49 | refrigerator repair san diego (retest +15 min) | San Diego | D mapquest.com<br>D mapquest.com<br>D facebook.com<br>D craigslist.org<br>D mapquest.com | Spark Appliance Repair 5 (105)<br>858 Appliance Repair 4.8 (203)<br>ECH Appliance Repair 4.9 (297) | yes | Is it expensive to repair a refrigerator? · My fridge and freezer are not cooling, but the light is on. What could be causing this? · What is the 50/50 rule for appliance repair? · How much do fridge freezer repairs cost? |
| 50 | washer repair san diego | San Diego | SC apexapplianceservice.com/san-diego-ca/washer-repair/<br>D instagram.com<br>D yelp.com<br>S opukrinc.com/washing-machine-repair<br>SC multiappliances.com/service-area/washer-repair-san-diego/ | Spark Appliance Repair 5 (105)<br>ECH Appliance Repair 4.9 (297)<br>858 Appliance Repair 4.8 (203) | yes | Are washer repairs expensive? · How can I report a water leak in San Diego? · Where is the best place to buy appliance parts online? · What is the 50/50 rule for appliance repair? |
| 51 | dishwasher repair san diego | San Diego | D servicedirect.com<br>D mapquest.com<br>C* appliancerepair-poway.com/location/appliance-repair-san-…<br>SC* ranchosandiegoappliancerepairmen.us/dishwasher-repair/<br>D bbb.org | Spark Appliance Repair 5 (105)<br>858 Appliance Repair 4.8 (203)<br>ECH Appliance Repair 4.9 (297) | yes | What's the average cost to fix a dishwasher? · What is the 50/50 rule for appliance repair? · Is it worth getting a dishwasher serviced? · What is the most common problem with a dishwasher? |
| 52 | oven repair san diego | San Diego | D yelp.com<br>D yelp.com<br>D yelp.com<br>D facebook.com<br>D yelp.com | $Low Rates Appliance Repair, Inc. 4.3 (215)<br>Spark Appliance Repair 5 (105)<br>858 Appliance Repair 4.8 (203)<br>ECH Appliance Repair 4.9 (297) | — | How long does an oven repair take? · Where is the best place to buy appliance parts online? · What is the 50/50 rule for appliance repair? · Can ovens be repaired? |
| 53 | sub zero repair san diego | San Diego | D homealliance.com<br>D bbb.org<br>E* wolfandsubzeroprofessionals.com/<br>D mapquest.com<br>D facebook.com | Subzero Refrigerator Repair San Di 4.8 (142)<br>Sub-Zero & Wolf Repair San Diego 5 (14)<br>Sub-zero and Wolf appliance servic 5 (78) | yes | How can I contact Sub-Zero refrigerator technical support? · Is it worth fixing an ice maker? · What is the average lifespan of a Sub-Zero refrigerator? · Is there a reset button for a Sub-Zero refrigerator? |
| 54 | appliance repair | San Diego | C* sd-appliance.com/oceanside-ca-appliance-repair/<br>C* oceansideappliancerepair.com/appliance-repair-encinitas/<br>D yelp.com<br>C† onsiteappliance.com/appliance-repair/california/temecula/<br>D yelp.com | Spark Appliance Repair 5 (105)<br>Appliance Service Center 4.9 (240)<br>Optimus Appliance Repair 4.9 (188) | — | Does Sears still repair appliances? · Is a 7 year old washing machine worth fixing? · What is the most common refrigerator repair? · How much is an appliance repair service call? |
| 55 | appliance repair cost | San Diego | D yelp.com<br>D lp.ezhomeservices.us<br>D yelp.com<br>O*† laappliancefix.com/how-much-does-appliance-repair-cost.htm<br>C*† appliancecareofatlanta.com/blog/appliance-repair-cost-at… | Spark Appliance Repair 5 (105)<br>Best & Beyond Appliance Repair 5 (74)<br>Appliance Repair Local 4.9 (188) | yes; FC: no | Is it expensive to repair a refrigerator? · Is it cheaper to repair a washing machine or get a new one? · How much is an appliance repair service call? · Are appliances worth repairing? |
| 56 | dishwasher repair | San Diego | O appliance-repair-usa.com/find-us/<br>C appliance-repair-usa.com/locations/<br>E* appliancerepairsd.com/<br>D local.yahoo.com<br>D local.yahoo.com | Spark Appliance Repair 5 (105)<br>Optimus Appliance Repair 4.9 (188)<br>Appliance Service Center 4.9 (240) | yes | What's the average cost to fix a dishwasher? · Is a 7 year old washing machine worth fixing? · What is the 50/50 rule for appliance repair? · Is it worth getting a dishwasher serviced? |
| 57 | lg refrigerator repair | San Diego | B oscarappliancerepair.com/lg-appliance-repair/<br>D† fixitlocal.net<br>BC*† laappliancefix.org/lg-fridge-repair-los-angeles/<br>M† lg.care/LosAngeles.html<br>E* lgappliancesrepair.com/contact | LG Refrigerator Repair Center 5 (35)<br>Max Subzero & LG repair 5 (1)<br>LG Appliance Repair 4 (23) | —; FC: no | Can an LG refrigerator be repaired? · How can I contact LG TV customer service? · What is the cost to replace a compressor on an LG refrigerator? · How do I reset my LG refrigerator? |
| 58 | miele dishwasher repair | San Diego | B oscarappliancerepair.com/miele-appliance-repair/<br>D yelp.com<br>B fixdaddy.us/miele/<br>B* appliancerepair-sd.com/brands/miele-dishwasher-repair/<br>D facebook.com | none (knowledge panel) | yes; FC: yes | What's the average cost to fix a dishwasher? · What are the common problems with Miele? · How much is a Miele call out fee? · How do I contact Miele customer service? |
| 59 | refrigerator repair | San Diego | SC pattersonsappliancerepair.com/refrigerator-repair/califo…<br>O onsiteappliance.com/appliance-repair/california/<br>D† yellowpages.com<br>O fridgefix.us/appliance-repair-service/<br>D yelp.com | Spark Appliance Repair 5 (105)<br>Optimus Appliance Repair 4.9 (188)<br>ALFA Appliances 4.9 (68) | yes | Is it expensive to repair a refrigerator? · What is the 50/50 rule for appliance repair? · How do you fix a refrigerator that's not cooling? · What is the most common refrigerator repair? |
| 60 | samsung washer repair | San Diego | M samsung.com/us/support/service/<br>D yelp.com<br>BC* premierappliancesandiego.com/samsung-repair-san-diego<br>M samsung.com/us/support/service/locations/<br>E* samsungappliancerepairsd.com/ | none (knowledge panel) | yes; FC: yes | Is it worth repairing a Samsung washing machine? · What is the most common problem with the Samsung washing machine? · How much does it cost to fix a Samsung washer? · How much does it cost for a Samsung technician to come out? |
| 61 | sub zero refrigerator repair | San Diego | BC* wolf-subzero-cove.com/sub-zero-refrigerator-repair-san-d…<br>BC* wolf-subzero-cove.com/san-diego/<br>D youtube.com<br>B* subzero-repair.com/service-areas<br>D yelp.com | $Low Rates Appliance Repair, Inc. 4.3 (215)<br>Max Subzero & LG repair 5 (1)<br>SUB ZERO APPLIANCE REPAIR n/r (0)<br>Sub-Zero & Wolf Repair San Diego 5 (14) | —; FC: no | What is the most common refrigerator repair? · Can a Sub-Zero refrigerator be rebuilt? · Does LG have their own repair service? · Is it worth fixing an ice maker? |
| 62 | thermador repair | San Diego | BC*† thermador-repair-group.com/santa-ana/<br>BC*† thermador-repair-group.com/costa-mesa/<br>BC*† thermador-repair-group.com/west-town/<br>BC*† thermador-repair-group.com/tustin/<br>BC*† thermador-repair-group.com/huntington-beach/ | $Teckrom Appliance Repair Services 4.8 (111)<br>Thermador Repair Pros 5 (3)<br>Elite Thermador Appliance Repair 5 (4)<br>Thermador Complete Repair 5 (1) | yes; FC: no | How much is an appliance repair service call? · Is Thermador owned by Bosch? · Who does GE use for appliance repair? · What is the 50/50 rule for appliance repair? |
| 63 | viking appliance repair | San Diego | D yelp.com<br>BC* viking-appliance-repair.com/san-diego/<br>B theappliancerepairmen.com/loc/CA/viking/viking-professio…<br>E* viking-appliance.repair/services/<br>E* vikingrepairco.com/ | Viking Appliance Repair Center 5 (15)<br>Viking Professional Repair Center 5 (24)<br>Kenmore Repair Service in San Dieg 5 (40) | —; FC: yes | Do Viking appliances have a lifetime warranty? · How much does it cost for an appliance repairman to come out? · What happened to Viking appliances? · What is the 50/50 rule for appliance repair? |
| 64 | washing machine repair | San Diego | C appliancerepairhl.com/locations<br>H victoriallc.net/<br>S americasbestappliancerepair.com/services/washer-repair<br>C*† appliancerepairlawrenceks.com/kansas/wichita/<br>D local.yahoo.com | Spark Appliance Repair 5 (105)<br>Optimus Appliance Repair 4.9 (188)<br>Appliance Service Center 4.9 (240) | — | Can I service my washing machine myself? · What is the 50/50 rule for appliance repair? · How much does it usually cost to repair a washer? · Is it good to repair a washing machine? |
| 65 | wolf oven repair | San Diego | D homealliance.com<br>BC* wolfandsubzeroprofessionals.com/san-diego/<br>BC*† wolf-appliance-repair-expert.com/wolf-appliance-repair-l…<br>D yelp.com<br>D† homealliance.com | Sub-zero and Wolf appliance servic 5 (78)<br>Sub-Zero & Wolf Repair San Diego 5 (14)<br>Royal Wolf Appliance Repair San Di 4.9 (8) | yes; FC: yes | How do you reset a Wolf oven? · How long does a Frigidaire wall oven last? · What is the 50/50 rule for appliance repair? · Does Wolf make electric ovens? |
| 66 | appliance repair encinitas [desktop] | Encinitas | D craigslist.org<br>D mapquest.com<br>D mapquest.com<br>D mapquest.com<br>D bbb.org | North County Appliance Repair 4.8 (22)<br>APEX Appliance Service 4.6 (257)<br>Mega Appliance Repair Encinitas 4.2 (5) | yes; FC: yes | Does Sears still repair appliances? · Where is the best place to buy appliance parts online? · What are 10 appliances used at home? · How much is an appliance repair service call? |
| 67 | appliance repair rancho santa fe [desktop] | Rancho Santa Fe | D bbb.org<br>D mapquest.com<br>M† searshomeservices.com/locations/ca/santa-fe-springs/sear…<br>D† angi.com<br>D† angi.com | Emergency Appliance Repair Rancho n/r (0)<br>North County Appliance Repair 4.8 (22)<br>Appliance Service Expert® 5 (49) | yes; FC: yes | How much is an appliance repair service call? · Who does GE use for appliance repair? · Are appliances worth repairing? · Does Home Depot have appliance repair? |
| 68 | appliance repair la jolla [desktop] | La Jolla | BC* lajollaappliancerepairmen.us/bosch-800-series-repair/<br>D mapquest.com<br>D mapquest.com<br>D yelp.com<br>D sayellow.com | A-Tech Appliance Repair 4.8 (441)<br>Ace Appliance Repair & Service 4.9 (208)<br>Refrigerator & Appliance Repair - 5 (34) | yes; FC: yes | — |

## Appendix B: AIO citations (Firecrawl Google fetches, uule-geolocated, mobile unless marked)

Cited URLs are resolved and deduplicated. "Google Business Profile source(s)" counts citations that point to a GBP and not to a web page.

| Query | Location | AIO shown (Firecrawl) | Cited URLs (resolved) |
|---|---|---|---|
| refrigerator repair san diego [desktop] | San Diego | yes | https://www.858appliance.com/<br>+ 2 Google Business Profile source(s) |
| appliance repair carlsbad | Carlsbad | yes | https://m.yelp.com/biz/carlsbad-appliance-repair-experts-carlsbad<br>https://nextdoor.com/topics/appliance-repair-service/carlsbad/ca<br>https://www.zeemaps.com/map/ophlo?group=7141590<br>https://www.facebook.com/fb-answers/dishwasher-repair-carlsbad-ca/<br>https://www.mapquest.com/us/california/carlsbad-reliable-appliance-repair-716308627<br>https://nextdoor.com/pages/kitchenaid-repair-carlsbad-carlsbad-ca/<br>https://www.certifiedappliancerepaircarlsbad.com/<br>https://www.yelp.com/search?find_desc=Maytag+Repair&find_loc=Carlsbad%2C+CA<br>https://www.yelp.com/search?find_desc=Maytag+Repair&find_loc=Carlsbad,+CA<br>+ 1 Google Business Profile source(s) |
| appliance repair del mar | Del Mar | yes | https://www.yelp.com/biz/california-major-appliance-service-del-mar<br>https://www.mapquest.com/us/california/all-state-appliance-repair-del-mar-800137145<br>https://www.facebook.com/fb-answers/commercial-appliance-repair-del-mar/<br>https://www.yelp.com/search?find_desc=Appliances&find_loc=Del+Mar%2C+CA+92014<br>https://m.yelp.com/search?find_desc=Refrigerator+Repair&find_loc=Del+Mar%2C+CA<br>+ 3 Google Business Profile source(s) |
| appliance repair | Encinitas | yes | —<br>+ 3 Google Business Profile source(s) |
| appliance repair encinitas | Encinitas | yes | https://m.yelp.com/biz/north-county-appliance-repair-encinitas-7<br>https://about.me/mrepairencinitas<br>https://www.mapquest.com/us/california/apex-appliance-repair-service-346043320<br>https://www.facebook.com/fb-answers/washer-repair-encinitas/<br>+ 2 Google Business Profile source(s) |
| refrigerator repair encinitas | Encinitas | yes | —<br>+ 3 Google Business Profile source(s) |
| sub zero repair encinitas | Encinitas | no | — |
| appliance repair la jolla | La Jolla | yes | https://ace-appliancerepair.com/whirlpool-appliance-repair/<br>https://m.yelp.com/search?find_desc=Whirlpool+Appliance+Repair&find_loc=La+Jolla%2C+San+…<br>https://encinitasappliancerepairservice.com/service-areas/la-jolla<br>+ 4 Google Business Profile source(s) |
| refrigerator repair la jolla | La Jolla | yes | https://www.refrigeratorandappliancerepair.com/la-jolla<br>https://a-techrepair.com/<br>https://www.bestrepairsd.com/<br>https://ace-appliancerepair.com/<br>+ 6 Google Business Profile source(s) |
| sub zero repair la jolla | La Jolla | no | — |
| appliance repair poway | Poway | yes | —<br>+ 3 Google Business Profile source(s) |
| appliance repair rancho santa fe | Rancho Santa Fe | yes | https://www.mapquest.com/us/california/rancho-santa-fe-appliance-repair-doctors-785372145<br>https://m.yelp.com/search?find_desc=Television+Repair&find_loc=Rancho+Santa+Fe%2C+CA<br>https://m.yelp.com/search?find_desc=Television+Repair&find_loc=Rancho+Santa+Fe,+CA<br>https://abc-appliance-repair.com/<br>https://ranchosantafeappliancerepairmen.us/lg-stackable-repair/<br>+ 2 Google Business Profile source(s) |
| appliance repair cost | San Diego | no | — |
| appliance repair san diego | San Diego | yes | https://www.expertise.com/home-improvement/home-appliance-repair/california/san-diego<br>https://appliancerepair-sd.com/location/san-diego-appliance-repair/<br>+ 4 Google Business Profile source(s) |
| lg refrigerator repair | San Diego | no | — |
| miele dishwasher repair | San Diego | yes | http://mielesandiego.com/<br>http://oscarappliancerepair.com/<br>https://speedmates.com/locations/california/san-diego/<br>https://www.miele.com.au/domestic/warranty-and-service-packages-279.htm<br>https://oscarappliancerepair.com/miele-appliance-repair/<br>https://app.squareup.com/appointments/book/kxau5o6r2m4tdc/K5JKWPZZ1TAGJ/start?service_id…<br>https://book.housecallpro.com/book/Life-Long-Appliance-Repair/32dbc1294c1042f7b5190de5c2…<br>https://book.housecallpro.com/book/Patch-Plumbing-Solutions/18f7e9eab1874e06b4e54e087b6a…<br>+ 1 Google Business Profile source(s) |
| refrigerator repair san diego | San Diego | yes | —<br>+ 1 Google Business Profile source(s) |
| samsung washer repair | San Diego | yes | https://appliancerepair-sd.com/services/<br>https://sparkappliancerepair.us/appliance-repair-in-san-diego/<br>https://www.lifelongappliance.com/<br>https://speedmates.com/locations/california/san-diego/<br>https://www.searshomeservices.com/repair/samsung<br>https://book.housecallpro.com/book/Life-Long-Appliance-Repair/32dbc1294c1042f7b5190de5c2…<br>https://app.squareup.com/appointments/book/kxau5o6r2m4tdc/K5JKWPZZ1TAGJ/start?service_id…<br>https://www.yelp.com/search?find_desc=Samsung+Appliance+Repair&find_loc=Long+Beach%2C+CA<br>https://www.yelp.com/search?find_desc=Samsung+Appliance+Repair&find_loc=Long+Beach,+CA<br>+ 3 Google Business Profile source(s) |
| sub zero refrigerator repair | San Diego | no | — |
| thermador repair | San Diego | no | — |
| viking appliance repair | San Diego | yes | https://m.yelp.com/biz/viking-professional-service-san-diego-san-diego<br>+ 4 Google Business Profile source(s) |
| wolf oven repair | San Diego | yes | https://subzerorepairsandiego.com/<br>https://luxuryfixups.com/<br>https://www.yelp.com/biz/wolf-appliances-repair-san-diego<br>+ 3 Google Business Profile source(s) |

## Appendix C: data files and reproducibility

| File | Contents |
|---|---|
| `docs/research/data/11-serp-baseline-serps.json` | All 68 DataForSEO SERPs, slimmed: keyword, location and code, fetch time, Google check URL, item types, top-20 organic (resolved URL and title), local pack (name, rating, reviews, paid flag, CID), AIO flag, PAA. Also the 22 Firecrawl Google fetches: organic, AIO flag, cited URLs, GBP-source count, PAA, Google footer location. |
| `docs/research/data/11-serp-baseline-top20-typed.csv` | One row per organic result (1,240 rows): SERP, keyword, location, retest flag, query class, rank, URL, domain, page type, EMD flag, market flag, city match, appliance match, title. |
| `docs/research/data/11-serp-top5-pages-wordcounts.tsv` | Every non-directory URL that ranked top 5 (82 URLs): page type, flags, rendered content words, body words, method, ranks held, title. |
| Raw API responses (session scratchpad) | `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/serp-baseline/{device}__{location}__{keyword}[__retest].json` (68 files) and `…/serp-baseline/firecrawl-google/fc-*.json` (22 files). Scripts are in `…/research/tools/`: `ingest2.py`, `resolve.py`, `build.py`, `classify2.py`, `analyze2.py`, `pagetypes.py`, `render-wc.cjs`, `appendix.py`. |

**To rerun:**
1. Fetch the same query set with the parameters in §1.1. Use one SERP per MCP call: about 15 s each, against a 60 s MCP timeout.
2. Resolve the `goto` links (302 `Location` header) at concurrency 1. Retry when the response is a transient 200.
3. Run `build.py`, then `analyze2.py` (Jaccard and noise floor) and `pagetypes.py` (type counts).

**Next refresh.** Rerun this baseline 8–12 weeks after launch. Pair it with GSC data before applying any §7.6 gate.

**Cost of this run:**
- 68 DataForSEO SERPs at 20 Firecrawl credits each.
- 22 Firecrawl Google scrapes.
- The account's daily Firecrawl credits ran out before the last 5 planned retests. Those calls were refused before execution and not billed.
