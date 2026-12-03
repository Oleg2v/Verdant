# 02 — Competitor Teardown: Appliance Repair, San Diego + North County

**Research date:** 2026-12-03
**Scope:** Residential appliance repair, including built-in and luxury brands, in San Diego and North County coastal areas: La Jolla, Del Mar, Solana Beach, Rancho Santa Fe, Encinitas, Carlsbad, Carmel Valley, Rancho Bernardo and Rancho Peñasquitos. HVAC is mentioned only where an appliance competitor also sells it.
**Target:** Out-rank these competitors in organic results, the local pack and AI Overviews. The planned site is a static Astro build on Netlify.
**Rule followed throughout:** No client business facts are invented. Wherever Verdant needs a fact (phone, license number, price, warranty, reviews), this document writes `[CLIENT FACT]`.

---

## 0. TL;DR

1. **Directories own the SERP.** Yelp appears in 24 of 25 tracked queries and is top-3 in all 24 (average position 1.7). Thumbtack appears in 14, Facebook in 10, and Angi, Instagram, Reddit and BBB in 4–5 each. Only about 6 organic slots per query go to actual repair companies. Ranking for these terms is a fight for a handful of slots.
2. **Transactional queries are decided in the local pack, LSAs and AI answers, which all draw on Google Business Profile (GBP) data, not website copy.**
   - The AI Mode answer for "appliance repair san diego" repeated GBP attributes almost word for word: "$90 diagnostic fee credited", "90-day warranty", "$30 discount for seniors and veterans", "since 2005".
   - The site's job is to be the consistent, crawlable source of truth behind GBP, citations and schema. It also has to convert the clicks that GBP sends.
3. **The organic incumbents win on age and reviews, not on site quality.**

   | Site | Visibility | Main weakness |
   |---|---|---|
   | Premier Appliance | 15 of 25 queries | 2010s Joomla site. 11 of 64 sitemap URLs return 404. No JSON-LD. Mobile LCP 6.7 s. |
   | ECH | 12 queries, 7 of them top-3 | The whole site is **9 URLs**. It rides on 545 Yelp and 286 Google reviews. |
   | 858 Appliance | 10 queries, 6 top-3 | WordPress/Elementor. Lab mobile LCP **14.5 s**. TTFB above 1 s. |

   All three are beatable on content depth, architecture and speed. They are not beatable on review volume in the short term.
4. **The real competitive set is the 2024–2026 "AI-era" challengers.** They build programmatic, schema-heavy sites:
   - **Alpha Pro:** 1,336 URLs in a brand × appliance × city matrix.
   - **Axis:** 787 URLs, including 89 error-code pages and 88 guides, built on Astro.
   - **ETS:** 613 URLs.
   - **Spark:** 107 URLs, including cost pages and dense credential schema.
   - **OPUS:** Next.js on Vercel.
   - **Uhauz:** premium positioning, BHGS license in schema.
   - **SD High-End, Smith and subzerorepairsd:** Astro, 8–16 requests per page.

   Several share one template DNA (identical slug sets and section patterns), which suggests the same agency or the same AI build. Verdant has to beat this cohort, not the incumbents.
5. **Price and terms norms (published):**
   - Diagnostic or service call runs **$39–$150**, clustered at **$89–$99**. It is almost always "credited / waived with repair".
   - Luxury-brand diagnostics are sometimes higher (RepairX $145, Alpha Pro commercial $150).
   - Warranty norms are 90 days parts and labor (OPUS, Spark, ETS, RepairX, A-Tech), 90 days labor plus 1 year parts (Alpha Pro), 100 days (Uhauz), or 1 year (SD High-End, Smith, Axis, Tip Top, Mr. Appliance).
   - Verdant must publish its own real numbers `[CLIENT FACT]`. Ranking and AI-answer eligibility now visibly reward stated price and warranty terms.
6. **BHGS registration is the cheapest trust gap to close.** Of 20 competitor sites checked, only **7** state a BHGS registration or "CA license" number:
   - 858 (#46505), Alpha Pro (A51423), Spark (#C 62399), Smith (#A50441), ETS (#A51622), Uhauz (#51562, in the footer and schema) and RepairX (C62449).
   - Premier, ECH, Mr. Appliance, OPUS, Box, A-Tech, Axis, SD High-End, subzerorepairsd, Tip Top, North County, ABC and sd-appliancerepair do not, on the homepages and pages tested.
7. **Many competitor claims are risky under 16 CCR §2751:**
   - Unqualified "24/7" claims.
   - "Factory-trained/certified" claims.
   - "$20 off" and "$30 off" offers with no regular price shown.
   - "FREE service call" banners.

   §2751 is the BHGS false-advertising rule, verbatim in §6. A compliant, precise Verdant site is both safer and more credible.
8. **Performance:** Across 43 competitor URLs (Lighthouse mobile lab), the median Performance score is **65**, median LCP **3.3 s**, median weight **1.36 MB** and median JS **795 KB**. Only 14 of 43 pages meet LCP ≤ 2.5 s, and 18 exceed 4 s (ETS 22.0 s, Box 16.6 s, 858 14.5 s, Alpha Pro brand-city 12.2 s, A-Tech 11.8 s). Only SD High-End (100), subzerorepairsd (100), Smith (97) and RepairX (94) score 90 or above; all are small static builds, and the top three ship about 6 KB of JS. The Verdant preview already scores 99 (407 KB, 11 KB JS), but its LCP is 2.2 s because of a 361 KB hero image. The target is LCP ≤ 1.2 s, ≤ 250 KB and ≤ 30 KB JS (§9.5).
9. **Open SERPs where good pages are missing:**
   - **Miele** (results are localo.site, Facebook and a one-page EMD).
   - **Solana Beach** (directories and EMDs; no strong operator page).
   - **Carmel Valley, Rancho Bernardo and Rancho Peñasquitos** (Premier's thin city pages and EMD microsites).
   - **Sub-Zero repair cost** (no AI Overview; thin answers; an LA company ranks).
   - **Built-in / luxury cost content** in general.
10. **Design bar:**
    - Only **SD High-End** (editorial serif, real kitchen photography, Astro, 16 requests), **Uhauz** (cinematic dark hero, serif display) and **Smith** are above template level.
    - Everyone else ranges from WordPress theme to dated Joomla.
    - The current Verdant preview is a neutral placeholder: centered hero, washed-out photo, `[PHONE]` placeholders, `noindex`. It does not yet meet the "Awwwards-level" goal (see §5.7).

---

## 1. Scope, method, caveats

| Layer | Method | Coverage |
|---|---|---|
| Organic top-10 | Firecrawl search API (Google-backed, US). Recorded the top-10 result domains per query. | 25 queries: core, service, brand and city terms (§2.2) |
| Google SERP features | Scraped google.com with the `uule` geolocation parameter (San Diego, La Jolla, Del Mar, Encinitas, Rancho Santa Fe, Carlsbad). Parsed the local 3-pack, Local Services Ads (LSA), AI Overview / AI Mode and People Also Ask (PAA). | 13 SERPs |
| Architecture | `robots.txt` → sitemap index → URL lists. Path-pattern classification. | 26 domains |
| On-page | Playwright (Chromium 1243). Desktop 1440×900 plus Pixel 7 mobile. Collected title, meta, canonical, robots, H1/H2, word counts, JSON-LD types, microdata, `tel:` links, CTAs, forms, iframes, image/alt stats, DOM size, request count, third-party hosts, tech fingerprint and claim regexes (license, years, warranty, price, reviews, certified, same-day, hours, BBB). Screenshots of every homepage. | 44 competitor URLs on 20 sites, plus the Verdant preview |
| Performance | Lighthouse 12, mobile preset (simulated Moto G Power and slow 4G), Performance and SEO categories, run locally through the egress proxy. | 45 URLs (one returned 404) |
| Legal | BHGS Electronic & Appliance Repair Dealer Registration Law and regulations (16 CCR Div. 27). | §2715, §2721, §2751 verified verbatim |

**Caveats (read before quoting numbers):**
- **Geo.** The egress IP is not in San Diego. In the Google scrapes, local-pack, LSA and AIO data are geolocated by `uule` and are reliable. The *organic* blocks in those scrapes were polluted by national lead-gen sites and are **not** used for rankings. Organic rankings come from the Firecrawl set (§2.1–2.2), which is US-generic, not San Diego-personalized.
- **Lab data, not field data.**
  - The PageSpeed Insights API returned 429 (quota), so no CrUX field data is available.
  - Lighthouse ran on a 4-core container while Playwright extraction ran at the same time. **TBT is inflated and noisy.** Treat it as relative only.
  - LCP, bytes, request counts and JS weight are robust.
- **Not measured:**
  - Backlinks and domain authority (no Ahrefs or Semrush access).
  - Search volumes.
  - GBP categories (not exposed in the scrape).
  - Review velocity.
  - These are the obvious next step, ideally run from a San Diego IP with a rank tracker.
- **Box Appliance** blocks Chrome-like user agents at the edge when they come through the proxy. Playwright got "upstream request failed". Its pages were fetched with `curl` and parsed separately. Lighthouse did load the page.
- SERPs are volatile. This is a single snapshot taken 2026-12-03.

---

## 2. SERP landscape

### 2.1 Organic domain frequency (25 queries, top-10 each)

85 distinct domains appeared. 54 of them appeared exactly once.

| # | Domain | Type | Queries (of 25) | Top-3 hits | Avg pos | Best |
|---|---|---|---|---|---|---|
| 1 | yelp.com | Directory | **24** | **24** | 1.7 | 1 |
| 2 | premierappliancesandiego.com | Operator (legacy, + EMD network) | **15** | 4 | 4.7 | 1 |
| 3 | thumbtack.com | Marketplace | 14 | 0 | 6.5 | 5 |
| 4 | echappliancerepair.com | Operator | **12** | **7** | 4.2 | 1 |
| 5 | 858appliance.com | Operator | 10 | 6 | 4.7 | 1 |
| 6 | facebook.com | Social | 10 | 1 | 6.3 | 2 |
| 7 | mrappliance.com (N. San Diego + Encinitas franchises) | Franchise | 9 | 3 | 4.9 | 1 |
| 8 | uhauz.com | Operator (premium) | 8 | 0 | 6.6 | 4 |
| 9 | alphaproappliancerepair.com | Operator (programmatic) | 7 | 1 | 5.9 | 3 |
| 10 | opusappliancerepair.com | Operator (high-end) | 6 | 0 | 6.2 | 4 |
| 11 | instagram.com | Social | 5 | 0 | 7.6 | 6 |
| 12 | angi.com | Directory | 5 | 0 | 8.8 | 8 |
| 13 | boxappliance.com | Factory-certified Sub-Zero/Wolf/Cove servicer | 4 | 2 | 4.0 | 1 |
| 14 | reddit.com | UGC | 4 | 2 | 4.8 | 2 |
| 15 | bbb.org | Directory | 4 | 1 | 5.8 | 1 |
| 16 | sd-appliancerepair.com | Operator | 4 | 1 | 6.2 | 3 |
| 17 | abc-appliance-repair.com | Operator (same template as #16) | 3 | 0 | 5.0 | 4 |
| 18 | a-techrepair.com | Operator | 3 | 1 | 6.0 | 3 |
| 19 | axisrepair.com | Operator (multi-metro, programmatic) | 3 | 0 | 7.7 | 6 |

Domains with 2 appearances each: smartfxappliance.com, carmelvalleyappliancerepair.com (EMD), northcountyappliancerepairs.com, sparkappliancerepair.us, puls.com, brownesappliance.com, subzerowolfviking.com, homeadvisor.com, smithrepairappliance.com, mapquest.com, etsappliancerepair.com, cserviceappliancerepair.com.

**Directory and social share of all 250 result slots: 97 slots (39%).** These are Yelp, Thumbtack, Facebook, Instagram, Angi, Reddit, BBB, HomeAdvisor, MapQuest, Yahoo Local, Airtasker, Puls and a few local directories (localo.site, tuplaza, homealliance, sandispots).

### 2.2 Query-by-query top 10 (Firecrawl, 2026-12-03)

EMD = exact-match domain. **Bold** = an operator worth studying.

| Query | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| appliance repair san diego | airtasker | yahoo local | yelp | yelp | **sd-appliancerepair** | homeadvisor | yelp | budgetappliancesandiego | appliancerepairservicesandiego.net | sandispots |
| appliance repair near me san diego | yelp | **858** | **ECH** | **Premier** | yelp | thumbtack | brownesappliance | **Spark** | northcountyappliancerepairs | angi |
| sub-zero repair san diego | **Box** | yelp | subzerorepairsd | subzerorefrigeratorrepairsandiego (EMD) | Premier | **OPUS** | yelp | smithrepairappliance | facebook | OPUS |
| wolf appliance repair san diego | **Box** | yelp | a-techrepair | abc-appliance-repair | **Alpha Pro** | subzerorepairsandiego (Premier EMD) | yelp | subzerowolfviking | instagram | cserviceappliancerepair |
| viking appliance repair san diego | yelp | viking-repair-sandiego (Premier EMD) | **Alpha Pro** | skappliance | thumbtack | subzerowolfviking | facebook | **Uhauz** | yelp | Premier |
| thermador repair san diego | thermador.com | yelp | thermadorappliancerepairsandiego (MD Appliance EMD) | **Alpha Pro** | boschrepairsandiego (EMD) | facebook | thumbtack | **Uhauz** | **OPUS** | 858 |
| refrigerator repair san diego | yelp | reddit | sandiegorefrigeration (commercial) | **ECH** | thumbtack | **858** | Premier | angi | **Alpha Pro** | facebook |
| washer repair san diego | **858** | yelp | **ECH** | Premier | reddit | thumbtack | brownesappliance | mrappliance | whirlpoolrepairsandiego (Premier EMD) | yelp |
| dryer repair san diego | yelp | reddit | **858** | **OPUS** | thumbtack | reddit | yelp | yelp | **Axis** | ECH |
| dishwasher repair san diego | yelp | Premier | 858 | sdiegoappliancerepair ("$125–$295, since 2004") | puls | yelp | sd-appliancerepair | instagram | etsappliancerepair | thumbtack |
| oven repair san diego | **ECH** | yelp | 858 | Premier | Box (Wolf page) | thumbtack | dacorrepairsandiego (EMD) | mrappliance | angi | sd-appliancerepair |
| appliance repair la jolla | **Mr. Appliance** | yelp | ECH (city page) | **Uhauz** (/service-areas/la-jolla/) | ace-appliancerepair | bbb | instagram | Premier | Alpha Pro | yelp |
| appliance repair carlsbad | **Tip Top** | yelp | ECH | Mr. Appliance (/encinitas/geo/carlsbad/) | alexappliances | GE/Bodewell | thumbtack | Premier | OPUS (/areas/carlsbad) | carlsbadappliancerepairs (EMD) |
| appliance repair encinitas | yelp | encinitasappliancerepairexperts (EMD) | **North County AR** | Mr. Appliance (/encinitas/) | bodewell | yelp | Alpha Pro | angi | raysappliancerepair | cservice |
| appliance repair rancho santa fe | yelp | appliancerepairranchosantafe (MD EMD, **1-page site**) | ranchosantafeappliancerepair (MD EMD) | ECH | **OPUS** | thumbtack | Uhauz | ellite-appliance-repair | bbb | ranchosantafeappliancerepairmen.us |
| appliance repair del mar | yelp | applianceservice.expert | appliancerepairdelmar (MD EMD) | Premier | facebook | execappl | **Uhauz** | Axis (/del-mar/) | Mr. Appliance | carmelvalleyappliancerepair (EMD) |
| luxury appliance repair san diego | **SD High-End** | yelp | Mr. Appliance (luxury-brands) | facebook | RepairX (cost guide) | Uhauz (/care/) | thumbtack | luxuryappliancecare (Long Island) | aztecappliance (dealer) | Uhauz (/premium-brands/) |
| miele appliance repair san diego | localo.site | facebook | yelp | palaappliancerepairmen.us | facebook | yelp | mielesandiego (EMD) | instagram | mapquest | localo.site |
| appliance repair solana beach | bbb | intownappliancerepairsolanabeach (EMD) | tuplaza | intown… (again) | homealliance | instagram | solanabeachappliancerepairmen.us | theappliancerepairmen | angi | a-techrepair |
| appliance repair carmel valley san diego | carmelvalleyappliancerepair (EMD) | yelp | Mr. Appliance | yelp | Premier | facebook | Uhauz | peaklineappliancerepairsandiego | mapquest | mapquest |
| appliance repair rancho bernardo | yelp | Premier | ranchobernardoappliancerepair (EMD) | Mr. Appliance | smartfxappliance | abc-appliance-repair | bbb | 858 | subzerorepairranchobernardo (EMD) | homeadvisor |
| appliance repair rancho penasquitos | Premier | yelp | smartfxappliance | Alpha Pro | abc-appliance-repair | yelp | facebook | ECH | easyappliancerepair-sd | 858 |
| samsung refrigerator repair san diego | samsung.com | yelp | Premier | samsungappliancerepairsd (Premier EMD) | a-techrepair | ECH | sd-appliance | puls | thumbtack | sandiegotechnicalpros |
| built-in refrigerator repair san diego | 858 | yelp | ECH | Premier | Spark | Uhauz | thumbtack | smithrepairappliance | Box | reddit |
| stove cooktop range repair san diego | yelp | ECH | sd-appliancerepair | OPUS | thumbtack | Axis | facebook | arcsandiego | pro-techappliance ("Flat $95… 90-day parts & labor") | etsappliancerepair |

### 2.3 Google local pack, LSA and AI answers (geolocated with `uule`)

| Query (geo) | Pack #1 | Pack #2 | Pack #3 | Other features |
|---|---|---|---|---|
| appliance repair san diego (SD) | Spark Appliance Repair 5.0 (105), 5+ yrs | Appliance Service Center 4.9 (240), 25+ yrs | 858 Appliance Repair 4.8 (203), 15+ yrs | **AI Mode answer** built from GBP attributes. Spark: "$90 diagnostic fee credited… 90-day warranty". Appliance Service Center: "$30 discount for seniors and veterans". 858: "since 2005". |
| appliance repair san diego (no geo, LSA block) | San Diego Appliance Repair Center 5.0 (184) | 858 4.8 (203) | Appliance Service Center 4.9 (240) | **LSA**: Alpha Pro 5.0 (518) 11+ yrs "$99 service call, credited to repair"; Big Joe 4.9 (367) "$49 standard diagnostic", "Same-day if you call by 11am"; Reliable Appliance, Heating and Air 4.9 (**4.7K**) 34+ yrs "$89 diagnostic, waived on repair". Sponsored pin: Sears 4.6 (629). Text ad: "Get it Fixed from $89". |
| appliance repair near me (SD) | Spark 5.0 (105) | Optimus Appliance Repair 4.9 (188) | ALFA Appliances 4.9 (68), open 24h | PAA (see §2.4). Organic = national lead-gen junk. |
| refrigerator repair san diego | Spark | 858 | ALFA Appliances 4.9 (68) | — |
| washer repair san diego | 858 | Spark | Optimus 4.9 (188) | — |
| dishwasher repair san diego | Spark | 858 | Optimus | PAA: dishwasher cost, "why stop working", "worth servicing" |
| sub-zero repair san diego | Subzero Refrigerator Repair San Diego 4.8 (140) 15+ yrs (Solana Beach) | Sub-zero and Wolf appliance services 5.0 (78) | On-Time Sub-Zero Appliance Repair 5.0 (10) | GBP names = keywords |
| wolf appliance repair san diego | Royal Wolf Appliance Repair San Diego 4.9 (8) | Sub-zero and Wolf appliance services 5.0 (78) (same phone as smithrepairappliance.com) | Sub-Zero & Wolf Repair San Diego 5.0 (14) (Premier network phone/address) | **AIO** summarises the 3 pack listings ("free service call… when you complete a repair", "same-day availability") |
| luxury appliance repair san diego | Luxury Appliance Repair by Zaricci 5.0 (44) | ALFA | Appliance Service Center | — |
| appliance repair la jolla (La Jolla) | A-Tech Appliance Repair 4.8 (441) 7+ yrs | Ace Appliance Repair & Service 4.9 (208) 15+ yrs | Refrigerator & Appliance Repair - La Jolla 5.0 (34) 3+ yrs | — |
| appliance repair del mar (Del Mar) | Refrigerator & Appliance Repair - Del Mar 5.0 (37) | Big Joe Appliance Repair Service Del Mar 5.0 (15) (address: High Bluff Dr Ste 78) | Avalanche Appliance Repair 5.0 (10) | PAA: "Does Sears still repair appliances?", dishwasher cost, 50/50 rule, "Who does GE use…" |
| appliance repair encinitas (Encinitas) | North County Appliance Repair 4.8 (22) 15+ yrs | Mega Appliance Repair Encinitas 4.2 (5) | Mr. Appliance of Encinitas-Carlsbad-San Marcos 5.0 (48) | — |
| appliance repair rancho santa fe (RSF) | North County Appliance Repair | Appliance Service Expert® 5.0 (48) | — | — |
| appliance repair carlsbad (Carlsbad) | Carlsbad Appliance Repair 5.0 (**3**) | Appliance Repair Pros Carlsbad 5.0 (8) | Tip Top Appliance Repair 5.0 (182) 20+ yrs | Two of the three pack listings are city-named GBPs on El Camino Real addresses |
| how much does sub-zero refrigerator repair cost san diego | — | — | — | **No AIO.** Organic: subzerorepairsd.com/contact ("flat $89"), wolf-subzero-cove.com ("$99 diagnostic free with repair"), epicstarcor.com (**LA company**: "sealed-system… $960–$1,300"), adamappliancesexpert.com ("$100–$200 per hour"). |

**What the packs show:**
- **Review count is not the gate.** Packs are won with 3, 8, 10, 14, 15 and 37 reviews when the GBP name contains the city or brand and the pin sits close to the searcher, e.g. "Carlsbad Appliance Repair" 5.0 (3) at #1 in Carlsbad. Proximity and name relevance dominate in the North County suburbs.
- **Keyword-stuffed GBP names are everywhere:**
  - "Refrigerator & Appliance Repair - Del Mar"
  - "Refrigerator & Appliance Repair - La Jolla"
  - "Big Joe Appliance Repair Service Del Mar"
  - "Sub-Zero & Wolf Repair San Diego"
  - "Royal Wolf Appliance Repair San Diego"
  - "Subzero Refrigerator Repair San Diego"

  This violates Google's GBP name guidelines. **Do not copy it.** It is a legitimate opportunity to suggest edits or file redressal reports, which can knock several of them out (see §7).
- **San Diego central packs are won by review leaders** (Spark 105, 858 203, Appliance Service Center 240, Alpha Pro 518 in LSA). The 2025–2026 challenger Spark already holds #1 in four core-city packs. It runs three GBPs ("3 verified locations": Spring Valley, Downtown, Chula Vista), each marked up with its own `HomeAndConstructionBusiness` and `AggregateRating` (336, 117 and 121 reviews in its schema).
- **AI Mode and AIO for transactional queries quote GBP attributes and review snippets.** The facts that surface are diagnostic price and credit, warranty length, years in business, discounts and same-day. Verdant needs these facts on GBP, the website, schema and citations, saying the same thing everywhere.

### 2.4 People Also Ask (content and FAQ targets)

These were collected across the SERPs above. They are good FAQ and article candidates *only* where Verdant can answer from real experience.

- How much is an appliance repair service call?
- What is the 50/50 rule for appliance repair?
- Who does GE use for appliance repair?
- Does Sears still repair appliances?
- What's the average cost to fix a dishwasher?
- Why would a dishwasher suddenly stop working?
- Is it worth getting a dishwasher serviced?
- Who should I call if my dishwasher is not working?
- How do you reset a Wolf oven?
- Who bought out Wolf appliances?
- Which appliance breaks down the most?
- What's the average cost of a Sub-Zero refrigerator?
- Is it worth getting a fridge repaired?
- Can a Sub-Zero refrigerator be rebuilt?

### 2.5 What the SERP tells us

1. **Two different games.**
   - Head terms ("appliance repair san diego", "near me") are decided by GBP: the pack, LSA and AI Mode.
   - Long-tail terms are still winnable organically: brand + city, appliance + symptom, error codes, costs, and the smaller North County cities.
   - Verdant's site should be built for the long tail and for conversion. GBP and reviews carry the head terms.
2. **EMD microsite networks fill the weak SERPs.**

   | Network | Phone / address | Domains |
   |---|---|---|
   | Premier Appliance | 619-377-6388 / 877-379-6200; 7160 Miramar Rd Ste 126 and 7919 Silverton Ave | premierappliancesandiego.com, subzerorepairsandiego.com, viking-repair-sandiego.com, whirlpoolrepairsandiego.com, samsungappliancerepairsd.com; probably boschrepairsandiego.com and dacorrepairsandiego.com. Also the GBP "Sub-Zero & Wolf Repair San Diego". |
   | MD Appliance LLC | 619-339-5682 | thermadorappliancerepairsandiego.com, appliancerepairranchosantafe.com (1 URL), ranchosantafeappliancerepair.com, appliancerepairdelmar.com |
   | Unnamed | 619-759-5384 / 760-496-5437 | carmelvalleyappliancerepair.com (37 URLs, ZIP-92130 service pages), oceansideappliancerepair.com, Instagram |
   | Unnamed | (858) 900-9930 and (858) 402-0800 | sd-appliancerepair.com and abc-appliance-repair.com: same template, same copy ("FAMILY OWNED & OPERATED LOCAL BUSINESS", "Since 2001", "$30 OFF REPAIRS AS A NEW CUSTOMER", "Mon-Sat: 6:00am – 11:00pm") |

   An EMD with one page ranking #2 for "appliance repair rancho santa fe" means **the bar for a city page is very low.** A real, deep, local page should beat it.
3. **Brand queries are soft.** Thermador's #3 and Viking's #2 are EMDs. Wolf's #3–#4 are generic WordPress pages. Miele has no credible local operator page in the top 10.
4. **Box Appliance is the factory-certified Sub-Zero/Wolf/Cove servicer** (CA-wide, 888-782-9653). It ranks #1 for Sub-Zero and Wolf. Independents cannot honestly claim "factory-authorized" for these brands (see §6). The winning independent angle is the *transparent alternative*: same-day, published diagnostic price, model-specific expertise and honest warranty terms. Uhauz already runs a "Factory-certified vs independent Sub-Zero repair in San Diego" section.
5. **HVAC crossover is rare.** Among appliance players, only Reliable Appliance, Heating and Air (LSA, 4.7K reviews) and A-Tech (homepage copy mentions "ac & heating") sell both. Premier's sitemap lists `/appliances/heating-and-air-conditioning`, but it **returns 404**. This is a differentiation lane for Verdant: one technician relationship for the kitchen, the laundry and the AC/heat. HVAC SERPs are a separate teardown.

---

## 3. Competitor map (who matters, and why)

| Tier | Competitor | Why it matters | Threat |
|---|---|---|---|
| A: organic incumbents | Premier Appliance, ECH, 858 Appliance | Most organic appearances. Old domains, many reviews. Weak sites. | High in rankings, low in quality |
| A: franchise | Mr. Appliance N. San Diego–La Jolla–Del Mar, plus Encinitas–Carlsbad–San Marcos | National domain authority, Neighborly network, city /geo/ pages | High for city terms |
| B: AI-era challengers | Alpha Pro, Spark, OPUS, Uhauz, Axis, ETS | Programmatic scale, schema depth, published prices | **Highest**. The direct rivals for Verdant's approach. |
| B: luxury specialists | Box Appliance (factory), SD High-End, Smith, subzerorepairsd, RepairX | Own "Sub-Zero / Wolf / luxury" intent | High for the built-in and luxury segment |
| C: local legacy | Tip Top (Carlsbad), North County Appliance Repair (Encinitas), A-Tech (La Jolla pack 441 reviews), sd-appliancerepair / ABC | Win packs with reviews and proximity despite poor sites | Medium (pack-only) |

---

## 4. Competitor deep dives

Lighthouse numbers are **mobile lab** runs (see the caveats in §1). "Words" means visible body words as rendered, then words inside `main` or the article, when that differs.

### 4.1 Premier Appliance — premierappliancesandiego.com (organic incumbent plus an EMD network)

| Field | Finding |
|---|---|
| Visibility | **15/25 queries** (the most of any operator). Top-3 in 4: #1 Rancho Peñasquitos, #2 dishwasher, #2 Rancho Bernardo. Feeds a network of brand EMDs (§2.5). |
| NAP | (877) 379-6200 and (619) 377-6388 (three different `tel:` formats on one page). 7160 Miramar Rd Ste 126 and 7919 Silverton Ave (from the EMDs). |
| Stack | Joomla, jQuery, GA4, Google Ads, CallRail, Microsoft Clarity, Podium ("Text us" widget), reCAPTCHA, three embedded Yelp review iframes. |
| Architecture | 64 sitemap URLs, about 41 of them `/appliance-repair-in-{city}-ca`. **The sitemap uses `http://` URLs, 11 of the 64 return 404**, and the pages that actually rank (`/subzero-repair-san-diego`, `/refrigerators-repair-san-diego`) are missing from it. The 404s include `/appliances/refrigerators`, `/appliances/dishwasher`, `/appliances/dryers`, `/appliances/ovens`, `/appliances/washer`, `/appliances/heating-and-air-conditioning` and `/company-info`. |
| Titles | Home "Appliance Repair San Diego Refrigerator \| Premier Appliance" (59). City "Appliance repair LA JOLLA CA \| Premier Appliance" (48). Brand "Sub-Zero & Wolf Appliance Repair San Diego" (42). |
| H1 | "Premier Appliance Repair San Diego", "Appliance Repair La Jolla CA", "Sub-Zero & Wolf Appliance Repair San Diego". |
| Meta | 309–382 chars, so truncated. Shouting copy: "We specialize in ALL BRAND AND MODELS -Refrigerator, Washer…". The city page just swaps the city name. |
| Words | Home 755, city 783, brand **411**. |
| Schema | **No JSON-LD at all.** The only microdata is `schema.org/Blog`. **No canonical tags.** |
| Images | Home has 53 images, **46 without alt**, 0 lazy-loaded. |
| Offer / trust | "Service call charges are waived if appliance is repaired" (no price). "$15.00 off your next appliance repair" (no regular price, see §6). "Warranty on Parts & Labor" (no term). Badges: HomeAdvisor Screened, Angie's List Super Service Award **2017**, BBB, United Servicers. No BHGS number. |
| Conversion | On mobile, a logo row and **five stacked full-width buttons** (CALL US / BOOK ONLINE / REPAIR SERVICES / SHOP WITH US / COUPONS) fill most of the first screen before the H1. The Podium "Text us" popup covers body copy. It also sells appliances ("Visit our Appliance Store"). |
| Lighthouse | Home **41**, LCP **6.7 s**, 5.4 MB, 1.8 MB JS, 190 requests, SEO 82. City 54 / LCP 4.5 s. Brand 46 / LCP 6.8 s. |
| Design | 1/5. A 2010s stock-photo hero with "Your Appliance Reliance!" in serif on a translucent box. |

**Why it still ranks:** domain age, 40+ city pages (even thin ones), and a network of EMD microsites that share its phone numbers and addresses. **Exploit:** the content depth and technical hygiene gap is enormous. In every city query where Premier is top-5 (Rancho Peñasquitos #1, Rancho Bernardo #2, Del Mar #4, Carmel Valley #5), a real city page with local specifics, schema, speed and a stated price should out-rank a 783-word template with no schema and 46 alt-less images.

### 4.2 ECH Appliance Repair — echappliancerepair.com (incumbent; reviews beat content)

| Field | Finding |
|---|---|
| Visibility | **12/25, top-3 in 7**: #1 oven; #2 stove/cooktop; #3 near me, washer, La Jolla, Carlsbad, built-in refrigerator. |
| Reviews | "4.9 on Google from 286 reviews" in the top bar. 545 Yelp reviews. |
| Stack | Next.js, Cloudflare, GTM, GA4, Google Ads, **Workiz online-booking iframe embedded in the hero**, FullStory, Amplitude, and an OpenAI CDN host (bzrcdn.openai.com). |
| Architecture | **The sitemap has only 9 URLs.** Home, a few service pages (`/refrigerator-repair-san-diego.html`) and a few city pages (`/appliance-repair-lajolla-ca.html`, Rancho Santa Fe, Carlsbad). No brand pages and no blog. |
| Titles | "ECH Appliance Repair San Diego \| Same-Day Home Service" (54). "Refrigerator Repair San Diego, CA \| Fridge & Freezer \| ECH" (58). "Appliance Repair La Jolla, CA \| Same-Day Service \| ECH" (54). |
| H1 formula | "ECH {Service} {City}, CA. Same-Day {Service} Repair." e.g. "ECH Refrigerator Repair San Diego, CA. Same-Day Fridge Repair." |
| Meta formula | "Same-day {service} in {City}, CA. ECH fixes {list}. Call (619) 642-2444." (144–152 chars, phone included). |
| Words | Home 2,144 (801 in main). Service 2,547 (1,548). City 2,315 (1,225). |
| Schema | Home: LocalBusiness and OpeningHours only. Inner pages add Service, AdministrativeArea and FAQPage. **No og:image.** |
| Offer / trust | Checklist: "Same-day service / Estimate before we start / No hidden fees / Warranty on all repairs". **No price, no warranty term on the homepage, no BHGS number.** The fridge page mentions a "2-year warranty" in body copy. |
| Conversion | 8–16 `tel:` links per page. **Three click-to-call targets above the fold on mobile.** Sticky "Call / Book Online" bar. A 4-step Workiz booking widget sits in the hero. |
| Lighthouse | Home 70 / LCP 2.7 s / 1.3 MB / **1.14 MB JS** (18 scripts). Service 63 / 3.0 s. City 71 / 2.3 s. TBT 1.2–2.0 s. |
| Design | 3/5. The cleanest of the old guard: dark hero, yellow accents. |

**Lesson:** ECH proves that with strong reviews, **9 pages can hold 7 top-3 positions.** Verdant cannot shortcut review accrual. **Exploit:** ECH has zero brand coverage (Sub-Zero, Wolf, Thermador, Miele) and covers only 3 cities. Every brand and city long-tail is open against it.

### 4.3 858 Appliance Repair — 858appliance.com (incumbent; slowest site in the set)

| Field | Finding |
|---|---|
| Visibility | 10/25, top-3 in 6: **#1 washer**, **#1 built-in refrigerator**, #2 near me, #3 dishwasher, oven, dryer. Pack: 4.8 (203) 15+ yrs. |
| Trust | Header bar "License #46505 – Appliance Repair in San Diego County". "since 2005". A "2021 REVIEWS" badge (ambiguous). Email is 858appliance@gmail.com. |
| Stack | WordPress, Elementor, Revolution Slider, jQuery, reCAPTCHA, Clarity, WPConsent cookie banner. |
| Architecture | 207 URLs, but **59 are `/kc-section/` KingComposer template junk** and several are "brand-12"-style placeholder slugs. Service × city pages exist (`/dryer-repair-in-poway-ca/`), plus `/appliance-repair-san-diego/appliance-error-codes/`. |
| Titles | Home "Appliance Repair San Diego \| Washing Machine Repair Service \| Refrigerator Repair" (**81**, truncated). Service "Refrigerator Repair San Diego \| Fast & Reliable Service" (55). Brand "Thermador Appliance Repair \| Expert Service & Repairs" (**no city**). |
| H1 | "San Diego Appliance Repair, Residential Specialist". "San Diego Refrigerator Repair Service". The **Thermador page has no H1**. |
| Words | Home 594, service 919, brand **350**. |
| Schema | Yoast defaults only (Organization, WebSite, WebPage). **No LocalBusiness and no Service.** |
| Offer | Hero carousel "**$39 SERVICE CALL**" (the lowest published in the market). Refrigerator page "$150–$350". Mon–Sun 7am–8pm. |
| Conversion | Three phone numbers displayed, but only **one `tel:` link** on the homepage. 4 forms with 24 inputs. The mobile "Call Now Button" plugin has no visible label. |
| Lighthouse | Home **29**, LCP **14.5 s** (the Revolution Slider background is the LCP element), **TTFB 1,036 ms**, 3.3 MB. Service 33 / 5.5 s. Brand 31 / 7.3 s. CLS up to 0.126. |
| Design | 1.5/5. Carousel hero with overlapping text, cookie banner, three phone numbers. |

**Exploit:** the slowest high-ranking site in the set, with no LocalBusiness schema and thin brand pages. Its washer and built-in rankings are vulnerable to a better page. The $39 service call is a price anchor Verdant should *not* try to match without client data. Compete on clarity and warranty instead.

### 4.4 Mr. Appliance of N. San Diego–La Jolla–Del Mar — mrappliance.com/north-san-diego/ (franchise)

| Field | Finding |
|---|---|
| Visibility | 9/25 (together with the Encinitas–Carlsbad–San Marcos franchise). **#1 "appliance repair la jolla"**. In the Encinitas pack: 5.0 (48). |
| NAP | 7220 Trade St Suite 252, San Diego 92121. (858) 221-4765. On-site "64 Customer Reviews, 5/5". |
| Stack | Neighborly platform, Cloudflare, GTM, GA4, Google Ads, Meta Pixel, Clarity, The Trade Desk (adsrvr) iframes. |
| Architecture | 62 URLs across the two franchises: `/geo/{city}/` and `/geo/{city}/{service}/`, `/residential-services/kitchen/...`, `/about/brands-we-service/luxury-brands/`. |
| Titles | Home "Appliance Repair \| Mr. Appliance of N. San Diego-La Jolla-Del Mar" (65). **The La Jolla geo page is titled "Appliance Repair in Del Mar, California"** (a copy-paste bug, confirmed in static HTML; the H1 correctly says La Jolla). Luxury page "Luxury Appliance Brands We Service \| Mr. Appliance of N. San Diego-La Jolla-Del Mar" (83). |
| Words | Home 3,604. City 911. Luxury brands 2,135 (covers Sub-Zero, Wolf, Cove, Miele, Viking, Thermador, JennAir, Monogram, Dacor, Fisher & Paykel). |
| Schema | HomeAndConstructionBusiness, FAQPage, BreadcrumbList, GeoCoordinates. `areaServed` lists 14 cities, including La Jolla, Del Mar, Solana Beach, Rancho Santa Fe, Carmel Valley, Rancho Bernardo and Rancho Peñasquitos. |
| Offer | "1-year Parts and Labor warranty" (Neighborly Done Right Promise). "$20 Off Any Service" (no regular price). |
| Lighthouse | Home 46 / LCP 4.2 s / 4.4 MB / **3.35 MB JS** / 276 requests / **DOM 3,230 nodes**. City 33 / 5.6 s / CLS 0.145. Luxury 41 / 4.0 s. TBT 5–7.7 s (inflated, but still the worst in the set). |
| Design | 3/5. Corporate orange. **About 290 px of stacked bars** (Neighborly bar, franchise bar, nav, promo banner) before the hero. |

**Exploit:** heavy JS, duplicate and mismatched titles, generic franchise copy with no named technicians. The brand authority is real, though, so Verdant's La Jolla page needs to be clearly better: local specifics, a real price, faster.

### 4.5 Alpha Pro Appliance Repair — alphaproappliancerepair.com (programmatic scale)

| Field | Finding |
|---|---|
| Visibility | 7/25 organic (best #3: Viking). **LSA: 5.0 (518), 11+ yrs, "$99 service call, credited to repair".** The site states "5.0★ from 490 Google reviews". |
| Trust | "License A51423", "Insured up to $1M", "Family-owned and run by Viktor, owner and lead technician", "BBB A+ Rating". Warranty is 90-day labor / 1-year parts. $99 residential and $150 commercial diagnostic, credited. Mon–Sat 7–6. |
| Architecture | **1,336 URLs**, flat slugs. 683 contain a brand. La Jolla appears in 223 and San Diego in 328. **Exactly 11 URLs each** for Del Mar, Solana Beach, Rancho Santa Fe, Encinitas, Carmel Valley, Rancho Bernardo and Rancho Peñasquitos. **Carlsbad: 0.** Examples: `/sub-zero-refrigerator-repair-la-jolla`, `/wolf-range-oven-not-heating-san-diego`, `/fulgor-milano-wine-cooler-repair-la-jolla`. |
| Title formula | "Same-Day {Brand} {Appliance} Repair {City} \| Alpha Pro" (46–58 chars). |
| H1 formula | "Same-Day {Brand} {Appliance} Repair in {City}, CA". |
| Meta formula | "Same-day {x} in {City}, Mon–Sat 7–6. $99 service call credited to repair. 3-mo labor / 1-yr parts warranty. License A51423. Family-owned by Viktor. 5.0★ 490 Google reviews. (619) 877-6701." Runs **153–215 chars**, so the trust tail is cut off in the SERP. |
| Words | **2,880–3,629 per page** (templated). The Sub-Zero La Jolla page has 41 H3s: "series we service", "where to find your model number", "alerts & indicators", "error codes, decoded", "repair or replace". |
| Schema | The deepest in the set: WebSite, WebPage, Service, FAQPage, LocalBusiness + HomeAndConstructionBusiness, **AggregateRating (490)**, Review, Person (founder, with credentials), EducationalOccupationalCredential, Offer, **WarrantyPromise**, OfferCatalog, BreadcrumbList. |
| Price disclosure | The refrigerator page publishes repair ranges ("$185–$375", "$295–$720"). |
| Conversion | Top bar with hours, the $99 offer and phone. "Call Now" plus "Schedule Service". Sticky mobile "Call Now / Text us / Schedule". ZIP availability checker. A "Prepare for service: model first" card. |
| Lighthouse | Home 61 / LCP 3.2 s / 1.8 MB. Service 48 / 4.1 s. City 56 / 3.3 s. **Brand-city 28 / LCP 12.2 s / CLS 0.204** (hero product image). |
| Design | 3.5/5. Clean and trustworthy, but the hero technician image looks generic or stock, and the copy is very dense. |

**Exploit:**
- The 11-URLs-per-city pattern is visibly templated, which is a scaled-content risk under Google's spam policies.
- Self-serving AggregateRating on its own LocalBusiness is not eligible for review stars.
- Meta descriptions are too long.
- The brand-city template has a CLS and LCP problem.
- Carlsbad has no coverage at all.

**Steal:** stating price, warranty, license and owner in the hero and meta; the model-number guidance; publishing price ranges.

### 4.6 Spark Appliance Repair — sparkappliancerepair.us (local-pack leader; best-optimized WordPress)

| Field | Finding |
|---|---|
| Visibility | Only 2/25 organic, but **local pack #1 for "appliance repair san diego", "near me", refrigerator and dishwasher**, and #2 for washer. AI Mode quoted its GBP attributes. |
| GBP strategy | **Three GBPs / "3 verified locations"**: Spring Valley (2637 Summitview Ln), Downtown (688 13th St) and Chula Vista (767 Rutgers Ave). Each has its own `HomeAndConstructionBusiness` node with `AggregateRating` (336, 117 and 121) and its own `areaServed`. |
| Trust | "California BHGS Registration #C 62399" (in body copy and schema), "EPA Section 608 Type I certified" (identifier in schema), "BBB Accredited since February 2026", "Family-owned since 2016", **four named in-house technicians** (Yurii, Alex, Andrew, Paul), "no contractors, no out-of-state dispatch". |
| Offer | "$90 diagnostic credited to the repair", "90-day parts-and-labor warranty", "Calls received before noon get same-day visits", Mon–Sun 7 AM–9 PM, "$20 off your repair — stackable". |
| Stack | WordPress + Elementor (well tuned), Cloudflare, Workiz booking, CallRail, Trustindex live Google reviews, Meta Pixel. |
| Architecture | 107 URLs: `/appliance-repair-in-{city}/`, brand pages (`/lg-refrigerator-repair-san-diego/`), symptom and error pages (`dryer-not-heating`, `lg-oven-f9-error`), **6 cost pages** (`/appliance-repair-cost-san-diego/`, `refrigerator-repair-cost`, `dryer-repair-cost`), commercial, property managers. |
| Titles | Home "Spark Appliance Repair San Diego \| Same-Day, Family-Owned" (57). City "Del Mar Appliance Repair \| Same-Day – Spark" (43). Cost "Appliance Repair Cost San Diego — 2026 Pricing \| Spark", but its meta still says "Our **2025** pricing guide". |
| H1 | "Appliance Repair San Diego — Family-Owned, Three Locations". City "Appliance Repair in Del Mar — Same-Day Help for 92014 Kitchens". Cost "How Much Does Appliance Repair Cost in San Diego? (2026 Pricing Guide)". |
| City-page depth | The Del Mar page names neighborhoods (Village, Heights, Mesa, Beach Colony), ZIP 92014, has a section "Marine Layer, Remodel-Era Kitchens & Del Mar Appliance Patterns", local cost ranges ($220–$640) and "Other North Coastal Areas". **This is the best city page in the set.** |
| Schema | The richest graph: Organization, three HomeAndConstructionBusiness nodes, EducationalOccupationalCredential (BHGS, EPA, BBB) with GovernmentOrganization as `recognizedBy`, Person, OfferCatalog with `PriceSpecification` (90.00 USD) and `WarrantyPromise` (90 DAY), FAQPage, BreadcrumbList, WebSite/SearchAction. |
| Lighthouse | Home **83** / LCP 2.7 s / 870 KB / 206 KB JS. City 79 / 2.9 s. Cost 75 / 3.6 s. |
| Design | 3/5. Real team photos (a strength). Navy and yellow. **The H1 renders low-contrast grey on navy**, and on mobile it starts about 660 CSS px down, under a large team photo. The value proposition text falls below the first screen. Emoji in CTAs. 291 links on the homepage. |

**Lesson:** Spark is the template for "GBP plus credentials plus real people". **Exploit:** almost no organic presence outside the packs. Weak on luxury brands and North County: it serves 17 cities, mostly south and central. There are stale-date inconsistencies, and the mobile hero leads with a photo instead of the offer.

### 4.7 OPUS Appliance Repair — opusappliancerepair.com (high-end positioning, Next.js)

| Field | Finding |
|---|---|
| Visibility | 6/25. Sub-Zero #6 and #10, dryer #4, stove #4, Rancho Santa Fe #5, Carlsbad #9, Thermador #9. |
| Offer / trust | "Trusted since 2016 · Locally owned", "17 High-End Brands", "$90 Diagnostic Fee (Applied to Repair)", "90-Day Parts & Labor Guarantee", "Book Online — Save $20", Mon–Sun 7–9. **No BHGS number. No street address** (service-area business, `GeoCircle` radius 48 km). |
| Stack | Next.js on Vercel, GA4, Google Ads, CallRail. The static HTML and schema carry one number, (858) 788-7973. Client-side dynamic number insertion swaps in per-session numbers, which is correct practice. |
| Architecture | 62 URLs: `/brands/{brand}` (19), `/areas/{city}` (18), `/{service}-repair-san-diego` (11), blog (10). |
| Title formula | "{Topic} San Diego — {Specific differentiator} \| OPUS" (58–62). "Sub-Zero Repair San Diego — Built-In Refrigeration Pros". "Thermador Repair San Diego — Star Burner & ExtraLow". "Dryer Repair San Diego — Heat-Pump & Vented Experts". "Appliance Repair Rancho Santa Fe — Estate Property Pros". **The best title copywriting in the set:** product-line specificity signals expertise. |
| Meta | "Sub-Zero refrigerator and freezer repair in San Diego. BI-, IC-, ID-, UC-, 700-series. Built-in, integrated, columns. $90 diagnostic." (Model-series specificity.) |
| Words | Home 1,177. Brand 2,413. City 1,723. Service 2,388. |
| Schema | Organization, LocalBusiness (no address), GeoCircle, Service, OfferCatalog, FAQPage, **SpeakableSpecification** (`.faq-q`, `.faq-a`), BreadcrumbList. |
| Local depth | Rancho Santa Fe: "Discreet service for Covenant homes", "$15,000 Sub-Zero?". The dryer page has a "Heat-pump dryers rewrote the repair manual" section. |
| Lighthouse | 79–80 on all four pages. LCP 1.7–2.3 s. About 790 KB. **512 KB JS** (Next.js hydration for static content). |
| Design | 3.5/5. Neutral, real technician photos (named "Andrew"), pill CTAs, emoji in "📅 Book & Save $20". |

**Exploit:**
- No license number, no address.
- "$20 off" without a regular price (§6).
- Next.js JS overhead.

Its content quality is decent, so beat it with real local and model-level detail plus speed. **Steal:** model-series vocabulary in titles and meta (BI-36, PRO 48, 700-series, Star Burner, ExtraLow, heat-pump).

### 4.8 Uhauz — uhauz.com (premium independent)

| Field | Finding |
|---|---|
| Visibility | 8/25, never top-3 (best #4, La Jolla). Brand and city pages rank on page 1 for Viking, Thermador, Del Mar, Rancho Santa Fe, Carmel Valley, luxury and built-in. |
| Trust | "Licensed by the California BHGS, #51562" (footer plus `hasCredential` with `GovernmentOrganization`). "5.0 on Google" (no count in the hero). "1,000+ repairs across San Diego County". "Same tech every visit". OEM parts. "100-day guarantee". "Diagnostic fee waived with repair" ($99). "CALL 24/7" (with an "Automated AI" SMS disclaimer); technicians 8 AM–8 PM. |
| NAP | Calle Trevino, San Diego 92127 (no street number). (858) 203-2575. |
| Stack | Custom static site, Cloudflare, GTM, GA4, Google Ads, CallRail, Clarity. |
| Architecture | 91 URLs: `/service-areas/{area}/` (22, including Fairbanks Ranch, Santaluz and Bonsall), `/glossary/` (19), blog (12), brand-service pages (`/sub-zero-refrigerator-repair/`, `/wolf-oven-repair/`, `/thermador-range-oven-repair/`, `/miele-repair/`), `/care/`, `/premium-brands/`, `/same-day-appliance-repair/`. |
| Titles | "Appliance Repair San Diego \| Premium & All Brands \| Uhauz" (57). "Sub-Zero Refrigerator Repair San Diego \| Uhauz" (46). "Premium Appliance Repair La Jolla \| Uhauz" (41). |
| Meta | "San Diego appliance repair: Sub-Zero, Wolf & Thermador specialists who also fix LG, Samsung, GE & Whirlpool. $99 diagnostic, OEM parts, 100-day warranty." (153). |
| Page modules | Symptom selector ("Select the issue you're experiencing"), "Repair That Matches What You Own", **"Factory-certified vs independent Sub-Zero repair in San Diego"**, neighborhood lists, FAQ, related articles. |
| Schema | HomeAndConstructionBusiness, hasCredential, areaServed (20+ places), knowsAbout, OfferCatalog, Brand. Inner pages add Service, FAQPage and BreadcrumbList. |
| Lighthouse | Home 62 / LCP 2.2 s / 2.9 MB / TTFB 450 ms. Brand 76 / 2.0 s / 797 KB. City 76 / **1.3 s**. JS 495 KB. |
| Design | 4/5. A dark, cinematic hero photo (real technician with a homeowner), Playfair serif display, a luxury-brand logo strip, and a 5-point check row under the CTAs. |

**Exploit:**
- "24/7" phrasing is compliance-sensitive (§6).
- No review count is shown.
- Homepage weight is 2.9 MB.
- It never breaks into the top 3: good positioning, low authority.

Verdant competes directly with Uhauz for the premium independent position and should out-do it on proof: named technicians, real job photos, model-level case studies and published terms.

### 4.9 Axis Appliance Repair — axisrepair.com (programmatic error-code library, Astro)

| Field | Finding |
|---|---|
| Visibility | 3/25: dryer #9, Del Mar #8, stove #6. Operates in multiple metros (San Diego, LA, Sacramento). (888) 227-6522 / (760) 439-7522. |
| Trust | "Over 19 Years", "20+ certified technicians", but also "Started in 2010 with a single van" (inconsistent). **Banner "FREE DIAGNOSTIC · With Any Repair" vs body "$90 flat diagnostic fee"** (waived on authorized repair). 1-year parts and labor warranty. |
| Stack | Astro, GA4, Google Ads, reCAPTCHA Enterprise. |
| Architecture | **787 URLs**: `/brands/{brand}/{service}/` (299), **`/error-codes/` (89)**, `/guides/{service}/{symptom}/` (88), `/{city}/{service}/`. |
| Titles | City "Appliance Repair in San Diego, CA — Same-Day Service \| Axis" (59). Error "LG Refrigerator ER IF Error Code — Causes & Fix \| Axis" (54). Home "Axis Appliance Repair — Professional Appliance Repair in California" (67). |
| H1 | Home "Axis Appliance Repair" (brand only). City "Appliance Repair in San Diego". Error "LG refrigerator — Error Code ER IF". |
| Words | **City page 449 (260 main), which is thin.** Error page 864: "What it means / Likely Causes / How to clear / Common replacement parts with prices ($15–40, $50–120, $150–300) / FAQs". |
| Schema | HomeAndConstructionBusiness, FAQPage, BreadcrumbList. No Service. |
| Lighthouse | 74–79. LCP 1.9–3.1 s. 620–980 KB. 406 KB JS. |
| Design | 2.5/5. Stock hero photo, badge strip, cookie banner. |

**Lesson:** the only competitor with a real error-code library, and on a fast stack. **Exploit:**
- Generic multi-state brand.
- Thin city pages.
- The "free" vs "$90" contradiction.

Error-code pages for the brands Verdant actually services (Sub-Zero, Wolf, Thermador, Miele, Bosch, Samsung, LG, Whirlpool, GE) are an open organic lane in San Diego. They need real fixes and safety guidance, not AI filler.

### 4.10 San Diego High-End Appliance — sandiegohighendappliance.com (design benchmark)

| Field | Finding |
|---|---|
| Visibility | **#1 organic for "luxury appliance repair san diego".** |
| Trust / offer | "4.9 on Google & Yelp · 600+ reviews" (combined, unverifiable), "$89 service call… credited toward your repair", "1-Year Workmanship guarantee", "**Same-week** appointments" (not same-day), "Calls answered 24/7", works 8AM–6PM daily, SD **and Orange County**. **No license number. No address** ("Based near San Diego. Routed across SD & OC."). |
| Stack | **Astro, with no third-party scripts detected.** 13–16 requests. |
| Architecture | 71 URLs: service areas (47, including OC), brands (13, including La Cornue and Liebherr), services (6), pricing, FAQ, reviews. |
| Titles | Home "Luxury Appliance Repair — San Diego & Orange County \| Sub-Zero, Wolf, Thermador" (79, truncated). Pricing "Pricing & the $89 Service Call Explained \| San Diego High-End Appliance" (71). |
| H1 | "Luxury appliance repair, beautifully handled." and "Honest pricing, no surprises." (brand voice, **no keywords**). |
| Pricing page | A flat $89 call plus "approximate starting points" ($210, $240, $260…), with the exact quote only after inspection. |
| Schema | HomeAndConstructionBusiness, FAQPage, BreadcrumbList. **AggregateRating attached through a `Product` + `Brand` node**, an attempt to win review stars for a service business. Google's policy treats this as self-serving and ineligible, and it can be read as manipulative markup. |
| Lighthouse | **100 / 100.** LCP 1.5 s (home) and 1.1 s (pricing). **273 KB** and **126 KB**. **6 KB JS.** |
| Design | **4.5/5. The visual benchmark.** Cormorant-style editorial serif with a gold italic accent ("beautifully"), a real kitchen photograph, generous whitespace, a stats row (24/7 · Same-week · 1-Year) and a floating 4.9 rating card. |

**Exploit:**
- Keyword-light H1s.
- No license or address.
- "Same-week", not same-day.
- Split focus with Orange County.
- Questionable Product/Review markup and "24/7" phrasing.

**Steal:** the restraint, typography and performance budget. This is roughly what "Awwwards-level plus perfect CWV" looks like in this niche today, and Verdant has to exceed it.

### 4.11 Box Appliance — boxappliance.com (factory-certified Sub-Zero / Wolf / Cove)

| Field | Finding |
|---|---|
| Visibility | **#1 Sub-Zero, #1 Wolf**, oven #5, built-in #9. (888) 782-9653. |
| Positioning | "Sub-Zero, Wolf and Cove's premier service partner in both SoCal and NorCal, providing Factory Certified repair", and "the exclusive repair partner of Sub-Zero in San Diego County" (meta). Handles both warranty and out-of-warranty service. |
| Stack | WordPress + Yoast. The edge blocks Chrome-like user agents coming through our proxy. |
| Architecture | 105 URLs. Regional brand pages for about 10 California regions (`/sub-zero-repair-san-diego/`, `/wolf-appliance-repair-orange-county/`, `/cove-dishwasher-repair-san-jose/`…), plus 48 blog posts (Wolf and Sub-Zero troubleshooting, maintenance, gaskets, ice makers). **No San Diego city sub-pages.** |
| Titles / H1 | Home "Box Appliance: California's Premier Sub-Zero, Wolf, and Cove Service", with **no H1** (about 440 words). SD page "Sub-Zero Repair San Diego \| Factory Certified \| Box Appliance", H1 "Factory Certified Sub-Zero, Wolf & Cove Appliance Repair in San Diego" (about 1,300 words). |
| Schema | LocalBusiness, Service, BreadcrumbList, GeoCoordinates. |
| Offer | No price published. |
| Lighthouse | Home **32 / LCP 16.6 s / 5.0 MB** (2.9 MB images). SD page **33 / LCP 16.4 s / 5.9 MB** (3.7 MB images). |

**Lesson:** Box's factory status is a moat on *in-warranty* Sub-Zero and Wolf work. Verdant must not imply factory authorization unless it is true (16 CCR §2751(g)). **Exploit:**
- Out-of-warranty and multi-brand kitchens (Sub-Zero plus Thermador plus Miele in one visit).
- Speed: Box's LCP is 16 s.
- Published diagnostic pricing.
- City-level pages inside San Diego County, which Box does not have.

### 4.12 Secondary competitors (short form)

| Competitor | What matters | Notable data |
|---|---|---|
| **Smith Appliance Repair**, smithrepairappliance.com | Sub-Zero and BlueStar specialist. Its phone, (949) 979-4880, is shared with the GBP "Sub-zero and Wolf appliance services" 5.0 (78), which is **#2 in the Sub-Zero and Wolf packs**. | "CA license #A50441" in the hero, "$89 diagnostic, waived on repair", "1 year parts & labor", "98% finished on the first visit", maintenance package $195. Claims "1,284+" / "284+ 5-star reviews" vs 78 on the GBP. Astro, 16 requests, 50 URLs (areas, services, problems, brands, guides, pricing, book). Same section DNA as subzerorepairsd and RepairX ("Work out what is wrong before you call", "Inside the repairs"). LH 97, LCP 2.5 s, 615 KB, 6 KB JS. |
| **subzerorepairsd.com** | Sub-Zero-only site. #3 for Sub-Zero organic. | "$89 covers the call-out and the diagnosis". Claims "1147 reviews". `Product` + AggregateRating markup. Astro, **8 requests**. 57 URLs. Mon–Fri 8–6. LH **100**, LCP 1.3 s, 213 KB, 6 KB JS. |
| **ETS Appliance Repair**, etsappliancerepair.com | Programmatic (613 URLs, 246 of them for Palm Springs). Ranks #9 for dishwasher and #10 for stove. | "CA BHGS License #A51622" in the top bar. "$99.95 diagnostic visit, free ($0) with any completed repair". "2–4h same-day arrival window". 4.8 (51). Homepage has 5,308 words, 112 H3s, 355 links and 3,892 DOM nodes. Schema includes `EmergencyService` and `GovernmentPermit`. Next.js. LH 41, **LCP 22.0 s**, 6.2 MB (5 MB of images). |
| **Repair X**, repairxsd.com | Lemon Grove shop that also repairs phones, tablets and computers (brand dilution). Ranks #5 for the luxury query (cost guide). | "CA BHGS C62449", EPA 608. $95 diagnostic credited, **$145 for luxury**. 90-day warranty. 5.0 (60). 97 URLs (services, service areas, guides, brands, pricing, property managers). LH 94, LCP 2.6 s, 1.2 MB. |
| **A-Tech Appliance Repair**, a-techrepair.com | **La Jolla pack #1: 4.8 (441), 7+ yrs.** Organic #3 Wolf. | WordPress Divi. Slider hero "No. 1 Appliance Repair Service Provider in San Diego". Gmail address. Two H1s. 18 of 37 images missing alt. Home title "Appliance Repair Services San Diego" (35 chars). A "hello-world" post is live in the sitemap. LCP 11.8 s (home) and 11.0 s (Wolf page), TTFB 2.98 s on the Wolf page. Pack strength comes from GBP, not the site. |
| **sd-appliancerepair.com / abc-appliance-repair.com** | One operator template. sd-appliancerepair is **the only operator in the top 10 for the head term "appliance repair san diego"** (#5, via `/location/san-diego-appliance-repair/`). | "Since 2001", "$30 OFF REPAIRS AS A NEW CUSTOMER", "Mon-Sat 6:00am–11:00pm". sd-appliancerepair has **no meta description and no H1 on the homepage**, 80 images, 31 `tel:` links, and loads Lenis/GSAP **and Three.js/WebGL** on a repair homepage; LH 57, LCP 8.5 s, TTFB 2.2 s. 237 URLs (98 long-tail blog posts). ABC: **621 links on the homepage**, 179 URLs (75 blog). ABC LH 85, LCP 3.4 s. |
| **Tip Top Appliance Repair**, tiptopappliance.com | **#1 organic Carlsbad. Pack 5.0 (182), 20+ yrs.** | 13 URLs, **209-word homepage**, 3 H1s, "since 2006" (meta) vs "Since 2004" (H2), 1-year warranty. Proof that GBP and age beat site quality in North County. LH 74, LCP 7.4 s (987 KB of images). |
| **North County Appliance Repair**, northcountyappliancerepairs.com | **Pack #1 Encinitas and Rancho Santa Fe: 4.8 (22), 15+ yrs.** | Wix, **no H1**, 318 words in main, 25 URLs, 160 requests. LH 65, LCP 5.0 s, 3.1 MB, 1.1 MB JS. |

---

## 5. Cross-competitor matrices

### 5.1 Architecture and target-city / brand coverage (sitemap URL paths)

Counts are sitemap URLs whose path contains the city or brand slug. "SD" means `san-diego` appears in the path.

| Site | Total URLs | La Jolla | Del Mar | Solana B. | RSF | Encinitas | Carlsbad | Carmel V. | R. Bernardo | R. Peñasquitos | Brand URLs | Error-code URLs | Cost URLs | Blog / guides |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| alphaproappliancerepair.com | **1,336** | 223 | 11 | 11 | 11 | 11 | **0** | 11 | 11 | 11 | 683 | 9 | 5 | 0 |
| axisrepair.com | 787 | 10 | 9 | 0 | 0 | 10 | 8 | 0 | 0 | 0 | 196 | **89** | 1 | 88 |
| etsappliancerepair.com | 613 | 6 | 4 | 3 | 0 | 3 | 3 | 3 | 0 | 0 | 382 | 6 | 0 | 73 |
| sd-appliancerepair.com | 237 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 66 | 3 | 1 | 98 |
| 858appliance.com | 207 (59 junk) | 0 | 1 | 0 | 0 | 2 | 3 | 1 | 1 | 1 | 7 | 1 | 0 | 6 |
| abc-appliance-repair.com | 179 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 66 | 2 | 0 | 75 |
| cserviceappliancerepair.com | 123 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 30 | 0 | 1 | 4 |
| sparkappliancerepair.us | 107 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 30 | 3 | **6** | 1 |
| boxappliance.com | 105 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 72 | 3 | 1 | 49 |
| repairxsd.com | 97 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 22 | 1 | 4 | 19 |
| uhauz.com | 91 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 31 | 0 | 0 | 31 (incl. glossary) |
| a-techrepair.com | 75 | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 14 | 0 | 0 | 0 |
| sandiegohighendappliance.com | 71 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 12 | 0 | 2 | 0 |
| premierappliancesandiego.com | 64 (11 × 404) | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 2 |
| mrappliance.com (2 franchises) | 62 | 7 | 1 | 1 | 1 | 24 | 3 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| opusappliancerepair.com | 62 | 2 | 2 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 22 | 0 | 0 | 9 |
| subzerorepairsd.com | 57 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 17 | 0 | 0 | 7 |
| smithrepairappliance.com | 50 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 13 | 0 | 1 | 3 |
| carmelvalleyappliancerepair.com (EMD) | 37 | 0 | 1 | 0 | 1 | 0 | 0 | 6 | 0 | 0 | 9 | 0 | 0 | 1 |
| northcountyappliancerepairs.com | 25 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 |
| tiptopappliance.com | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| echappliancerepair.com | **9** | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| appliancerepairranchosantafe.com (EMD) | **1** | — | — | — | 1 | — | — | — | — | — | — | — | — | — |

**Reading:**
- **URL count does not predict visibility.**
  - ECH (9 URLs) shows up in 12 queries. Alpha Pro (1,336) shows up in 7. Axis (787) shows up in 3.
  - The sites that rank broadly with modest counts are OPUS (62), Uhauz (91) and Spark (107). They pair 1.2–2.4k words per page with specific local and brand facts.
  - Verdant should target depth over breadth: roughly 100–140 high-quality URLs at launch (§9.1).
- **Carmel Valley, Rancho Bernardo and Rancho Peñasquitos** have no strong dedicated pages. The only ones are Alpha Pro's templated variants, Premier's 783-word clones, an EMD, Mr. Appliance /geo/ stubs and SD High-End area pages.
- **Solana Beach** has no operator in the organic top 9.

### 5.2 Title, H1 and meta formulas

| Site | Title formula (example) | Length | H1 formula | Meta pattern | Phone in meta | Price in meta | License in meta |
|---|---|---|---|---|---|---|---|
| ECH | "{Service} {City}, CA \| {Qualifier} \| ECH" | 54–58 | "ECH {Service} {City}, CA. Same-Day {X}." | "Same-day {svc} in {City}, CA. ECH fixes {list}. Call {phone}." | Y | — | — |
| Alpha Pro | "Same-Day {Brand} {Appliance} Repair {City} \| Alpha Pro" | 46–58 | "Same-Day {…} Repair in {City}, CA" | Hours + $99 + warranty + license + owner + reviews + phone (153–215 chars) | Y | Y | Y |
| OPUS | "{Topic} San Diego — {Specific differentiator} \| OPUS" | 58–62 | "{Brand/Service} Repair in {City}" | Model series + "$90 diagnostic" + phone | some | Y | — |
| Spark | "{City} Appliance Repair \| Same-Day – Spark" | 43–57 | "Appliance Repair in {City} — Same-Day Help for {ZIP} Kitchens" | Neighborhoods + ZIP + "$90 credited, 90-day warranty" + phone | Y | Y | home only |
| Uhauz | "{Premium} {Service} {City} \| Uhauz" | 41–57 | "{Service} in {City}" | Brands + "$99 diagnostic, OEM parts, 100-day warranty" | — | Y | — |
| Mr. Appliance | "Appliance Repair in {City}, California" (geo) | 39–83 | "Appliance Repair in {City}, California" | Franchise boilerplate | — | — | — |
| Premier | "Appliance repair {CITY} CA \| Premier Appliance" | 42–59 | "Appliance Repair {City} CA" | Caps boilerplate, 309–382 chars | — | — | — |
| 858 | "{Service} San Diego \| {Generic}" | 53–81 | "San Diego {Service} Service" (none on brand pages) | Generic | — | — | — |
| Axis | "{Topic} — {Qualifier} \| Axis" | 54–67 | Brand only (home) / "{Service} in {City}" | Includes the 760 phone on error pages | some | — | — |
| SD High-End | "{Category} — {Region} \| {Brands}" | 71–79 | Brand-voice slogans, no keywords | "$89 service call, calls answered 24/7" | — | Y | — |
| Box | "{Brand} Repair San Diego \| Factory Certified \| Box Appliance" | 60 | "Factory Certified {Brands} Appliance Repair in San Diego" (none on home) | "exclusive repair partner of Sub-Zero in San Diego County" | — | — | — |

**Patterns:**
- Winners put the city in the title and H1 and add **one concrete differentiator**: product line, local hook, or price.
- AI-era challengers stuff verifiable facts into the meta description (price, warranty, license, phone). The tactic is fine, but keep it to 155 characters or less.
- Weak patterns to avoid:
  - Brand-only H1s (Axis home, Box home with no H1, SD High-End).
  - Titles over 60 characters (858 at 81, Mr. Appliance at 83, SD High-End at 79).
  - Copy-paste errors (Mr. Appliance La Jolla is titled "Del Mar").

### 5.3 Structured data

| Site | LocalBusiness type | Service | FAQPage | Breadcrumb | AggregateRating (self) | Credential | Offer / Price | WarrantyPromise | Person | Product (misused) | Speakable | GeoCircle |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Premier | **none** | — | — | — | — | — | — | — | — | — | — | — |
| 858 | **none** (Yoast Organization only) | — | — | — | — | — | — | — | — | — | — | — |
| ECH | LocalBusiness | Y | Y | — | — | — | — | — | — | — | — | — |
| Mr. Appliance | HomeAndConstructionBusiness | — | Y | Y | — | — | — | — | — | — | — | — |
| Alpha Pro | HomeAndConstructionBusiness | Y | Y | Y | Y (490) | Y (license, EPA) | Y | **Y** | Y (founder) | — | — | — |
| Spark | HomeAndConstructionBusiness ×3 | Y | Y | Y | Y (336/117/121) | Y (BHGS, EPA, BBB) | Y (PriceSpecification $90) | **Y** (90 DAY) | Y | — | — | — |
| OPUS | LocalBusiness (no address) | Y | Y | Y | — | — | Y | — | — | — | **Y** | Y (48 km) |
| Uhauz | HomeAndConstructionBusiness | Y | Y | Y | — | **Y** (BHGS #51562) | Y | — | — | — | — | — |
| Axis | HomeAndConstructionBusiness | — | Y | Y | — | — | — | — | — | — | — | — |
| SD High-End | HomeAndConstructionBusiness | — | Y | Y | Y (via Product) | — | — | — | Y | **Y** | — | — |
| Smith | LocalBusiness | — | Y | — | Y | Y (BHGS) | — | — | Y | — | — | — |
| subzerorepairsd | LocalBusiness | — | — | — | Y (via Product) | — | — | — | Y | **Y** | — | — |
| ETS | LocalBusiness + EmergencyService | Y | — | — | Y | Y (GovernmentPermit) | Y | — | Y | — | — | — |
| RepairX | HomeAndConstructionBusiness | Y | — | — | — | Y | Y | — | — | — | — | Y |
| Box | LocalBusiness | Y | — | Y | — | — | — | — | — | — | — | — |
| A-Tech / Tip Top / North County | none | — | — | (A-Tech, Tip Top: Y) | — | — | — | — | — | — | — | — |
| **Verdant preview** | none | — | — | — | — | — | — | — | — | — | — | — |

**Notes:**
- Self-serving `AggregateRating` on your own LocalBusiness or Organization is **not eligible** for review stars (Google policy since 2019). Attaching it to a fake `Product` (SD High-End, subzerorepairsd) is a markup-spam risk. Verdant should show real reviews visibly and link to GBP and Yelp, not chase stars.
- FAQ rich results have been restricted to authoritative government and health sites since August 2023. FAQPage markup no longer earns SERP real estate for repair companies. It still helps machine parsing, AI answers included.
- schema.org has no appliance-repair-specific type. The defensible choice is `HomeAndConstructionBusiness`, multi-typed with `HVACBusiness` because the client also does AC and heating.
- The competitive edge in schema is **credential plus offer plus warranty** (`hasCredential` → BHGS `GovernmentOrganization`; `Offer.priceSpecification`; `warranty` → `WarrantyPromise`). Only Spark and Alpha Pro have all three today.

### 5.4 Offers, pricing, warranty, licensing (as published)

| Site | Diagnostic / service call | Credited? | Warranty | BHGS # shown | Hours / speed claim | Discount |
|---|---|---|---|---|---|---|
| 858 | **$39** service call | not stated | not stated | **#46505** | Mon–Sun 7–8; same/next day | — |
| Big Joe (LSA) | **$49** standard diagnostic | — | — | — | Same-day if you call by 11am | — |
| smartfxappliance (SERP) | $55 service fee | — | — | — | — | — |
| Reliable Appliance, Heating & Air (LSA) | $89 diagnostic | waived on repair | — | — | — | — |
| SD High-End | $89 service call | credited | 1-yr workmanship | — | Same-week; "calls answered 24/7" | — |
| Smith | $89 diagnostic | waived | 1-yr parts and labor | **#A50441** | 8–7 daily; "same-day slots most days" | — |
| subzerorepairsd | $89 call-out + diagnosis | repair quoted as one figure | — | — | Mon–Fri 8–6 | — |
| OPUS | $90 | applied to repair | 90-day parts and labor | — | Mon–Sun 7–9 | "Book & Save $20" |
| Spark | $90 | credited | 90-day parts and labor | **#C 62399** | Mon–Sun 7–9; before noon = same day | "$20 off, stackable" |
| Axis | $90 (banner: "FREE DIAGNOSTIC with any repair") | waived on authorized repair | 1-yr parts and labor | — | Mon–Sat | — |
| pro-techappliance (SERP) | Flat $95 | waived with approved repair | 90-day parts and labor | — | 2-hour arrival window | — |
| RepairX | $95 standard / **$145 luxury** | credited | 90-day | **C62449** | Mon–Sat 9–9, Sun 10–6 | — |
| Alpha Pro | $99 residential / $150 commercial | credited | 90-day labor / **1-yr parts** | **A51423** | Mon–Sat 7–6 | — |
| Uhauz | $99 | waived with repair | **100-day** | **#51562** | "Call 24/7"; techs 8–8 | — |
| ETS | $99.95 | "Free ($0) with any completed repair" | 90-day | **#A51622** | Mon–Sat 8–7; 2–4 h window | — |
| ECH | not published | "Estimate before we start" | "Warranty on all repairs" (term not on homepage) | — | Same-day | — |
| Premier | not published | waived if repaired | "Parts & Labor" (no term) | — | Same-day | "$15 off" |
| Mr. Appliance | not published | — | 1-yr parts and labor | — | — | "$20 Off Any Service" |
| Box | not published | — | (factory warranty work) | — | — | — |
| sd-appliancerepair / ABC | "FREE SERVICE CALL" (ABC CTA) | with repair | "parts & labor" | — | 6am–11pm | "$30 off new customers" |

**Published repair price ranges** (useful only as competitive context; Verdant must publish its own):
- Alpha Pro refrigerator: "$185–$375", "$295–$720".
- 858 refrigerator: "$150–$350".
- Spark cost guide: "$150–$550" by appliance. Spark Del Mar: "$220–$640".
- SD High-End starting points: $210, $240, $260…
- Axis error-code parts: $15–$300.
- Smith maintenance package: $195.
- Steve's dishwasher (SERP): "$125–$295".
- In the cost SERP, LA-based epicstarcor quotes a Sub-Zero sealed-system repair at $960–$1,300.

**Takeaways:**
- The market price signal is **"$89–$99 diagnostic, credited"**, with a 90-day warranty as the floor.
- **1-year parts** (Alpha Pro, Smith, Mr. Appliance, Axis, SD High-End) and **100 days** (Uhauz) are the differentiators.
- Verdant should publish whatever is true `[CLIENT FACT]`, precisely worded. "Credited" and "waived" read better than "free".

### 5.5 Conversion mechanics and tech

| Site | Booking | Mobile click-to-call above the fold | Sticky mobile bar | SMS / text | Call tracking | Notes |
|---|---|---|---|---|---|---|
| ECH | **Workiz iframe in hero** (4 steps) | 3 | Call + Book Online | — | — | Booking inside the hero is the strongest pattern seen, but it costs about 1.1 MB of JS |
| Alpha Pro | Own scheduler + ZIP check | 3 | Call Now · Text us · Schedule | Y | — | "Prepare for service: model first" card |
| OPUS | Online booking, "Save $20" | 4 (visible numbers vary with dynamic number insertion) | Call Now · Book & Save $20 | — | CallRail DNI (static number in HTML) | |
| Spark | Workiz | 1 | Call · Book an Appointment | — | CallRail | Trustindex live reviews |
| Uhauz | Schedule-diagnostic form (20 inputs) | 1 | Schedule · Call 24/7 | Automated AI SMS | CallRail | "Need it fixed today? See same-day service →" |
| Mr. Appliance | Neighborly "Easy Online Booking" | 2 | "Call Now: (858) 221-4765" | — | Platform | App download prompt |
| Smith | Book online | 2 | Call · Text · Book | Separate text number | — | License in hero chips |
| SD High-End | Book online | 2 | none | — | none | No analytics detected at all |
| ETS | Book Online | 1 | Book Online · Call Now | — | GTM | Cookie dialog covers the hero bottom-left |
| Premier | Book Online | 1 ("CALL US") | none | Podium | CallRail | 5 stacked CTA buttons, chat popup over content |
| 858 | 4 forms / 24 inputs | 1 (unlabeled) | none | — | — | Only 1 `tel:` link on the homepage |
| A-Tech | Forms | **0** | none | — | — | |
| **Verdant preview** | Request form (7 inputs) | 0 (placeholder) | "Call now · [PHONE] / Book a repair" | — | — | Floating buttons overlap the Netlify badge |

**Stacks:**
- **Astro:** Axis, SD High-End, Smith, subzerorepairsd.
- **Next.js:** ECH, OPUS (Vercel), ETS.
- **WordPress / Elementor / Divi:** 858, Spark, A-Tech, sd-appliancerepair, ABC, Tip Top, Box.
- **Other:** Joomla (Premier), Wix (North County), Neighborly (Mr. Appliance).

Verdant's Astro choice matches the fastest cohort.

### 5.6 Performance (Lighthouse 12, mobile lab, 2026-12-03)

\*TBT for runs 00–21 (Premier through OPUS brand) is inflated: they ran in parallel with Playwright extraction on a 4-core container. Runs 22–44 ran alone. Use TBT for ranking only, not as absolute values. LCP, weight and JS are not affected materially.

| Page | Perf | SEO | FCP s | LCP s | TBT ms* | CLS | TTFB ms | Weight KB | JS KB | Img KB | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Premier home | 41 | 82 | 2.9 | **6.7** | 979 | 0.062 | 228 | 5,566 | 1,815 | 2,935 | 190 |
| Premier service (/appliances/refrigerators) | 404, not measured | | | | | | | | | | |
| Premier city | 54 | 100 | 2.6 | **4.5** | 962 | 0.062 | 178 | 2,699 | 943 | 1,001 | 110 |
| Premier brand | 46 | 100 | 2.6 | **6.8** | 1032 | 0.062 | 160 | 2,602 | 957 | 960 | 105 |
| ECH home | 70 | 100 | 2.1 | 2.7 | 1228 | 0.000 | 34 | 1,307 | 1,144 | 5 | 54 |
| ECH service | 63 | 100 | 2.6 | 3.0 | 1999 | 0.000 | 32 | 1,312 | 1,145 | 5 | 55 |
| ECH city | 71 | 100 | 2.2 | 2.3 | 1344 | 0.000 | 36 | 1,312 | 1,146 | 5 | 56 |
| 858 home | 29 | 83 | 5.4 | **14.5** | 1802 | 0.041 | 1036 | 3,302 | 1,604 | 1,061 | 108 |
| 858 service | 33 | 92 | 4.9 | **5.5** | 1624 | 0.126 | 1115 | 2,313 | 1,605 | 313 | 100 |
| 858 brand | 31 | 92 | 5.3 | **7.3** | 1398 | 0.114 | 1023 | 2,238 | 1,495 | 381 | 99 |
| Mr. Appliance home | 46 | 85 | 2.9 | **4.2** | 5210 | 0.006 | 54 | 4,441 | 3,353 | 737 | 276 |
| Mr. Appliance city | 33 | 85 | 3.0 | **5.6** | 5572 | 0.145 | 101 | 3,832 | 3,184 | 313 | 249 |
| Mr. Appliance brand | 41 | 92 | 3.7 | 4.0 | 7660 | 0.145 | 59 | 3,357 | 2,978 | 87 | 227 |
| Uhauz home | 62 | 92 | 2.2 | 2.2 | 2215 | 0.000 | 450 | 2,915 | 495 | 733 | 61 |
| Uhauz brand | 76 | 92 | 2.0 | 2.0 | 947 | 0.000 | 241 | 797 | 495 | 176 | 42 |
| Uhauz city | 76 | 92 | 1.2 | 1.3 | 1218 | 0.000 | 140 | 930 | 497 | 310 | 46 |
| Alpha Pro home | 61 | 100 | 3.0 | 3.2 | 1423 | 0.000 | 247 | 1,800 | 1,112 | 232 | 46 |
| Alpha Pro service | 48 | 100 | 4.0 | **4.1** | 2555 | 0.000 | 350 | 1,723 | 1,112 | 15 | 40 |
| Alpha Pro city | 56 | 100 | 3.2 | 3.3 | 1320 | 0.000 | 611 | 1,843 | 1,113 | 336 | 41 |
| Alpha Pro brand-city | 28 | 100 | 3.1 | **12.2** | 1816 | 0.204 | 602 | 1,941 | 1,315 | 216 | 43 |
| OPUS home | 79 | 100 | 1.1 | 2.3 | 842 | 0.000 | 46 | 794 | 512 | 164 | 41 |
| OPUS brand | 79 | 100 | 1.3 | 2.0 | 878 | 0.000 | 30 | 782 | 512 | 119 | 41 |
| OPUS city | 80 | 100 | 1.1 | 2.1 | 821 | 0.000 | 31 | 783 | 513 | 125 | 42 |
| OPUS service | 79 | 100 | 1.1 | 1.7 | 895 | 0.000 | 45 | 789 | 513 | 126 | 41 |
| Spark home | 83 | 100 | 1.2 | 2.7 | 519 | 0.000 | 146 | 870 | 206 | 90 | 45 |
| Spark city | 79 | 100 | 1.2 | 2.9 | 624 | 0.000 | 71 | 799 | 211 | 60 | 42 |
| Spark pricing | 75 | 100 | 1.6 | 3.6 | 593 | 0.000 | 56 | 929 | 211 | 69 | 50 |
| Box home | 32 | 92 | 2.2 | **16.6** | 1896 | 0.112 | 427 | 4,968 | 1,946 | 2,895 | 82 |
| Box brand | 33 | 92 | 1.8 | **16.4** | 2134 | 0.112 | 420 | 5,857 | 1,969 | 3,711 | 103 |
| A-Tech home | 38 | 92 | 3.8 | **11.8** | 1288 | 0.040 | 87 | 2,787 | 946 | 1,271 | 111 |
| A-Tech brand | 45 | 100 | 4.2 | **11.0** | 664 | 0.036 | 2979 | 3,683 | 902 | 2,216 | 85 |
| Axis home | 74 | 100 | 2.1 | 3.1 | 708 | 0.000 | 125 | 981 | 406 | 323 | 42 |
| Axis city | 79 | 100 | 1.8 | 1.9 | 800 | 0.000 | 121 | 621 | 406 | 27 | 21 |
| Axis error-code | 76 | 100 | 1.7 | 2.5 | 940 | 0.000 | 122 | 623 | 406 | 27 | 21 |
| SD High-End home | 100 | 100 | 0.9 | 1.5 | 50 | 0.000 | 96 | 273 | 6 | 155 | 13 |
| SD High-End pricing | 100 | 100 | 0.8 | 1.1 | 66 | 0.000 | 152 | 126 | 6 | 11 | 9 |
| sd-appliancerepair home | 57 | 77 | 3.4 | **8.5** | 202 | 0.040 | 2215 | 3,137 | 433 | 1,936 | 115 |
| Tip Top home | 74 | 92 | 2.0 | **7.4** | 45 | 0.000 | 60 | 1,359 | 106 | 987 | 46 |
| North County AR home | 65 | 100 | 2.2 | **5.0** | 557 | 0.004 | 64 | 3,073 | 1,082 | 154 | 168 |
| Smith home | 97 | 100 | 0.8 | 2.5 | 112 | 0.000 | 172 | 615 | 6 | 496 | 11 |
| subzerorepairsd home | 100 | 100 | 0.9 | 1.3 | 86 | 0.000 | 127 | 213 | 6 | 181 | 11 |
| ETS home | 41 | 100 | 1.5 | **22.0** | 1454 | 0.000 | 32 | 6,173 | 795 | 5,072 | 55 |
| RepairX home | 94 | 100 | 1.8 | 2.6 | 140 | 0.000 | 230 | 1,245 | 190 | 954 | 19 |
| ABC home | 85 | 92 | 2.6 | 3.4 | 163 | 0.000 | 369 | 1,000 | 406 | 294 | 102 |
| **Verdant preview** home | 99 | 66 | 0.9 | 2.2 | 0 | 0.003 | 79 | 407 | 11 | 361 | 11 |

**Summary across 43 competitor URLs:**
- Median Performance score: **65**. Median LCP: **3.3 s**. Median weight: **1.36 MB**. Median JS: **795 KB**.
- Only **14 of 43** pages meet LCP ≤ 2.5 s. **18 of 43 exceed 4 s.** The worst:

  | Page | LCP | Weight |
  |---|---|---|
  | ETS home | 22.0 s | 6.2 MB, 5 MB of images |
  | Box | 16.4–16.6 s | 5–5.9 MB |
  | 858 home | 14.5 s | — |
  | Alpha Pro brand-city | 12.2 s | — |
  | A-Tech | 11.0–11.8 s | — |

- **CLS > 0.1:** 858 service and brand, Mr. Appliance city and brand, Alpha Pro brand-city (0.204), and Box.
- **Score ≥ 90:**

  | Site | Score | JS |
  |---|---|---|
  | SD High-End | 100 / 100 | 6 KB |
  | subzerorepairsd | 100 | 6 KB |
  | Smith | 97 | 6 KB |
  | RepairX | 94 | 190 KB |

  All four are small static builds.
- The incumbents fail badly. Premier is 41–54. 858 is 29–33, with TTFB over 1 s. Mr. Appliance is 33–46, with 3–3.4 MB of JS.
- **Verdant preview baseline:** Performance 99, LCP 2.2 s (the LCP element is a 361 KB hero image), 407 KB, 11 KB JS, 11 requests. SEO 66 only because the preview is correctly `noindex,nofollow` and has no canonical.

### 5.7 Design quality (subjective, from desktop and mobile screenshots)

| Site | Score (1–5) | Observations |
|---|---|---|
| SD High-End | **4.5** | Editorial serif with a gold italic accent, real kitchen photography, whitespace, stats row, floating rating card. The luxury benchmark. |
| Uhauz | 4 | Cinematic dark hero with a real technician and homeowner, Playfair display, luxury logo strip, 5-point check row. |
| Smith | 4 | Dark hero with the technician beside the van (license printed on the van), serif display with gold, fact chips (98% first visit, 1-yr warranty, $89, license). |
| OPUS | 3.5 | Clean neutral cards, real named technicians, but generic layout and emoji in CTAs. |
| Alpha Pro | 3.5 | Clean and trustworthy hierarchy, but the copy is dense and the technician image looks stock. |
| ETS | 3 | Polished SaaS-like dark hero, but a cookie dialog covers the hero and the homepage is 5,300 words long. |
| ECH | 3 | Modern dark hero with the booking widget. Functional. |
| Spark | 3 | Real team photos, but a low-contrast H1, and on mobile the H1 sits below the photo. |
| Mr. Appliance | 3 | Consistent franchise look, but about 290 px of stacked bars before the hero. |
| Axis | 2.5 | Stock photo, badge wall, cookie bar. |
| Box | 2.5 | Brand-consistent but heavy imagery. No H1 on the homepage. |
| A-Tech / 858 / Tip Top / North County | 1.5 | Theme templates, sliders, stock imagery, overlapping text. |
| Premier | 1 | Dated 2010s look. 5 stacked buttons on mobile. Chat popup over content. |
| **Verdant preview** | 2.5 | Neutral, centered hero with a washed-out photo, generic sans, red CTAs and visible placeholders. Fine as a scaffold, but **below the SD High-End, Uhauz and Smith tier** that defines "premium" in this market. |

---

## 6. Compliance lens: BHGS rules that competitors bend

California's Electronic and Appliance Repair Dealer Registration Law (B&P Code §9800 et seq.) and its regulations (16 CCR Div. 27) govern appliance-repair advertising. The text below was verified verbatim from 16 CCR §2751, "Advertising by Service Dealer". Advertising that fails these specifications is deemed untrue or misleading.

| §2751 | Requirement (paraphrased closely) | Competitor examples at risk | Verdant guardrail |
|---|---|---|---|
| (a) | An ad must contain the **firm name and address as shown on the state registration certificate** and the business phone number. | OPUS (no address), SD High-End ("Based near San Diego"), Uhauz (schema address has no street number) | Show the registered name and address `[CLIENT FACT]` in the footer, the contact page and schema |
| (b) | "Guarantee"/"guaranteed"/"no fix-no pay" only if the terms are **clearly and completely stated**: time, parts and/or labor, **and who the guarantor is** | "100-day guarantee" (Uhauz), "90-Day Guarantee" (OPUS), "Fully Guaranteed" (text ad) | One warranty sentence, used everywhere: "{N}-day labor / {N}-day parts warranty provided by {Legal name}" `[CLIENT FACT]` |
| (e) | "Free" only if actually free, **or the conditions are clearly set forth** | Axis "FREE DIAGNOSTIC" banner vs a $90 fee; ABC "FREE SERVICE CALL"; ETS "Free ($0) with any completed repair" (conditioned, stated) | Prefer "credited toward the repair". If "free" is used, put the condition in the same line. |
| (f) | **"24 Hour" or "Day and Night" wording only if service is actually available around the clock. An answering service that relays messages for later scheduling is not enough.** | Uhauz "CALL 24/7"; SD High-End "calls answered 24/7"; A-Tech "24/7 Support"; ECH "24/7" copy | Never say 24/7 unless technicians actually dispatch around the clock `[CLIENT FACT]` |
| (g) | No "Factory Trained", "Factory Authorized", "Authorized", "Licensed", "Certified" **unless true and not misleading** | Widespread "factory-trained" or "factory certified" claims (SD High-End, Spark, A-Tech, ETS, Axis, Tip Top, North County "Factory Certified Parts"). Box's claim is presumably genuine. | Only claims the client can document. Use "independent" honestly, and use brand names as descriptive text, not as logos implying partnership. |
| (h) | "Discount" or "coupon" offers must **prominently display the regular price**, e.g. "$5.00 off regular service call price … regular service call $17.50" | OPUS "Book & Save $20", Spark "$20 OFF", Mr. Appliance "$20 Off Any Service", Premier "$15 off", sd-appliancerepair / ABC "$30 OFF" | If promotions are used, show the regular price next to the discount |
| (i) | If a service-call price is advertised, **no additional charges** beyond it except as allowed by §9844 (written estimate) | Any "$X service call" site that adds trip or after-hours fees | Define exactly what the diagnostic fee covers |

Related rules:
- **§2721** requires the dealer's **name and registration number** on claim receipts.
- **§2715** says the registration number goes on "invoices, claim receipts, estimate forms, advertising and other documents … which require" it.

Showing the BHGS number on the site is therefore consistent with the regime, and only 7 of 20 competitors do it. **Have counsel confirm the exact web-advertising obligations** (this is research, not legal advice). HVAC work falls under CSLB contractor licensing, a separate regime; the preview already carries a `[CSLB DISCLOSURE]` placeholder.

---

## 7. Weaknesses we can exploit (with evidence)

1. **City long-tail is under-served.**
   - Solana Beach: no operator in the top 9.
   - Rancho Santa Fe: a 1-URL EMD sits at #2.
   - Carmel Valley: EMD #1, Premier clone #5.
   - Rancho Bernardo and Rancho Peñasquitos: Premier clones and EMDs.
   - Carlsbad: Tip Top's 13-URL site at #1, and Alpha Pro has 0 Carlsbad URLs.

   → One genuinely local page per city: neighborhoods, ZIPs, housing stock and typical appliances, drive-time / same-day cutoff, local job photos and reviews from that city `[CLIENT FACT]`. That should reach the top 5 against this field.
2. **Brand pages are soft, Miele most of all.**
   - Miele: localo.site, Facebook and an EMD; no operator page.
   - Thermador and Viking: EMDs at #2–#3.
   - Wolf: below Box and Yelp, the results are generic WordPress pages (#3 A-Tech, #4 ABC), EMDs and social posts.
   - Premier-network EMDs (samsungappliancerepairsd, boschrepairsandiego, dacorrepairsandiego) surface on the Samsung, Thermador and oven queries.

   → Brand × appliance pages written with model-line specificity (OPUS-style titles; Alpha Pro-style "series we service", "where to find your model number", "error codes decoded").
3. **No credible San Diego error-code library.** Axis has 89 pages, but multi-state and generic. Spark has a handful; Alpha Pro 9.
   → Code pages for the 11 brands, written from the client's technicians' experience. They target AI Overviews and featured snippets: "what it means / safe checks / when to call / typical part cost range".
4. **Cost content is thin and non-local.**
   - The Sub-Zero cost SERP has **no AIO** and an LA company ranking.
   - Only Spark has a full San Diego cost-guide set (6 URLs), and it shows a stale-date inconsistency (title 2026, meta 2025). Alpha Pro, RepairX and SD High-End have 1–5 pricing pages each.

   → San Diego cost guides with real ranges once the client provides them `[CLIENT FACT]`. This is the best AIO and PAA lever ("How much is an appliance repair service call?" and "50/50 rule" appear in PAA everywhere).
5. **Speed.** Median competitor LCP is 3.3 s, Three of the four most visible operators (Premier, 858, Mr. Appliance) have LCP over 4 s on every tested template, and Alpha Pro's brand-city template reaches 12.2 s. → Astro with ≤30 KB JS lets Verdant win page experience across the board.
6. **Schema gaps.** Premier and 858 (the #2 and #5 domains overall in §2.1) have no LocalBusiness markup. Only Spark and Alpha Pro combine credential, offer and warranty markup. → Full `@graph` with BHGS `hasCredential`, `Offer` and `WarrantyPromise` (§9.3).
7. **Trust specificity.**
   - The BHGS number is missing on 13 of 20 sites.
   - Warranty terms are vague at Premier and ECH.
   - Named technicians appear only at Spark, OPUS, Alpha Pro (owner) and Smith.
   - Real job photography is rare.

   → License, named technicians, job photos and model-level case studies `[CLIENT FACT]`.
8. **Hygiene errors at the incumbents:**
   - Premier: 11 sitemap 404s, `http://` sitemap URLs, no canonicals, 46 of 53 images without alt.
   - Mr. Appliance: duplicate La Jolla / Del Mar title.
   - 858: no H1 on brand pages, 81-char title.
   - Box: no H1 on the homepage.
   - sd-appliancerepair: no meta description and no H1.
   - A-Tech: a "hello-world" post is live.
9. **Compliance-risky claims** (§6). → Precise, verifiable claims are a credibility advantage, especially with luxury homeowners who compare vendors.
10. **Keyword-stuffed GBP names in packs** ("Refrigerator & Appliance Repair - Del Mar/La Jolla", "Royal Wolf Appliance Repair San Diego", "Sub-Zero & Wolf Repair San Diego", "Big Joe … Del Mar"). → Factual edit suggestions or redressal reports can open pack slots in exactly the North County markets Verdant targets.
11. **Mobile UX flaws:**
    - Premier's 5-button wall and chat popup.
    - Spark's mobile hero leads with a photo, which pushes the H1 to the bottom of the first screen.
    - 858's unlabeled call button.
    - Cookie dialogs over CTAs (858, Axis, ETS).
    - A-Tech has no click-to-call above the fold.
12. **Appliance plus HVAC under one roof is unclaimed in the premium segment.** Only Reliable Appliance, Heating & Air (LSA, 4.7K reviews) markets both. → Position as "one trusted technician team for the kitchen, laundry and comfort systems", subject to the HVAC teardown.
13. **Box Appliance's factory monopoly is also a gap.** It has no SD city pages, publishes no prices and has a 16 s LCP. → Own "out-of-warranty Sub-Zero / Wolf repair in {city}" honestly, without implying authorization.

---

## 8. Table stakes (must have at launch to be in the game)

1. **Phone:**
   - Click-to-call in the header, and at least 2 tap targets above the fold on mobile.
   - A sticky mobile bar (Call · Book, and Text if offered).
   - One consistent number in the static HTML and schema. Dynamic number insertion is fine client-side.
2. **Online booking** reachable in one tap, with a ZIP or area check and short forms (5–7 fields), plus "what to prepare": model and serial label, symptom, photos.
3. **Published diagnostic or service-call fee**, whether it is credited, and that a written estimate comes before work. The market anchor is $89–$99. All values `[CLIENT FACT]`.
4. **Warranty**: duration, parts vs labor, and the guarantor (§2751(b)).
5. **BHGS registration number** visible in the header or footer and on the contact page, plus `hasCredential` in schema.
6. **Real reviews:** rating, count and a link to GBP and Yelp. Yelp ranks top-3 on 24 of 25 queries, so the Yelp profile is part of the "site".
7. **Hours and a same-day policy** stated precisely, e.g. "book before {time} for same-day when parts allow" `[CLIENT FACT]`.
8. **Page set:** one page per appliance type (refrigerator, washer, dryer, dishwasher, oven/range/cooktop, built-in/luxury), one per brand (all 11) and one per city (all 10).
9. **Copy depth:** 1,200–2,500 useful words on money pages. The cohort range is OPUS 1.2–2.4k, Uhauz 1.1–1.6k, Spark 1.8–2.1k and Alpha Pro 2.9–3.6k.
10. **Schema:** LocalBusiness graph, Service, BreadcrumbList, FAQPage.
11. **Mobile LCP ≤ 2.5 s and CLS ≈ 0.** The challengers mostly pass; Verdant must be clearly better (§9.5).
12. **GBP:**
    - Correct primary category, services listed with prices, a real photo cadence and review velocity.
    - Plus Yelp, BBB, Angi, Thumbtack, Nextdoor, Apple Business Connect and Bing Places, all with identical NAP.

---

## 9. Implications for Verdant

### 9.1 Information architecture (launch ≈ 100–140 URLs; depth over breadth)

```
/                                   home (San Diego + North County)
/appliance-repair/                  hub
  /refrigerator-repair/  /washer-repair/  /dryer-repair/  /dishwasher-repair/
  /oven-repair/  /range-cooktop-repair/  /built-in-luxury-appliance-repair/
/ac-repair/  /heating-repair/       (per HVAC teardown)
/brands/                            hub
  /brands/{sub-zero|wolf|viking|thermador|miele|dacor|bosch|samsung|lg|whirlpool|ge}/
  /brands/{brand}/{appliance}-repair/   only where the brand makes that appliance and there is demand
                                        (e.g. sub-zero/refrigerator, wolf/range-oven, thermador/range-cooktop, miele/dishwasher)
/areas/                             hub (map + ZIP list)
  /areas/{san-diego|la-jolla|del-mar|solana-beach|rancho-santa-fe|encinitas|carlsbad|carmel-valley|rancho-bernardo|rancho-penasquitos}/
  /areas/{city}/{service}/            phase 2, only where there is evidence (e.g. la-jolla/sub-zero-repair)
/error-codes/{brand}/{code}/        phase 1: 20–30 codes the techs actually see
/guides/{symptom}/                  e.g. sub-zero-not-cooling, wolf-oven-not-heating, dishwasher-not-draining
/cost/                              appliance-repair-cost-san-diego, sub-zero-repair-cost, refrigerator-repair-cost, repair-or-replace (50/50 rule)
/pricing/                           diagnostic fee, estimates, warranty wording (§2751-compliant)
/about/  /technicians/{name}/  /reviews/  /licensing/  /book/  /contact/
```

- Avoid Alpha Pro-style N×M programmatic matrices (scaled-content risk; no visibility payoff in this data).
- Every city or brand page needs unique facts: neighborhoods, ZIPs, model lines, real jobs.

### 9.2 Title / H1 / meta formulas (placeholders, not facts)

| Template | Title (≤ 60 chars) | H1 | Meta (≤ 155 chars) |
|---|---|---|---|
| Home | Appliance Repair San Diego — Sub-Zero, Wolf & All Brands \| {Brand} | Appliance & HVAC Repair in San Diego and North County | {Diagnostic fee} credited to repair · {warranty} · BHGS #{reg}. Same-day when booked by {time}. Call {phone}. |
| Service | {Appliance} Repair San Diego — {specific hook} \| {Brand} | {Appliance} Repair in San Diego | {Symptoms covered}. {Brands}. {Diagnostic fee} credited · {warranty}. |
| Brand | {Brand} Repair San Diego — {model lines} \| {Brand} | {Brand} {Appliance} Repair in San Diego | {Model series} · {what we fix} · independent, not factory-authorized (if true) · {fee}. |
| City | Appliance Repair {City}, CA — {local hook} \| {Brand} | Appliance Repair in {City} | {Neighborhoods}, {ZIP}. {Same-day policy}. {Fee} credited · {warranty}. |
| Error code | {Brand} {Appliance} {Code} Code — Meaning & Fix \| {Brand} | {Brand} {Appliance} Error {Code}: What It Means | What {code} means, safe checks, when to call a technician in San Diego. |
| Cost | {Appliance} Repair Cost San Diego ({year}) \| {Brand} | How Much Does {Appliance} Repair Cost in San Diego? | Real ranges from our jobs: {range}. Diagnostic {fee}, credited. |

### 9.3 Schema blueprint

A site-wide `@graph`:
- `Organization` plus `["HomeAndConstructionBusiness","HVACBusiness"]`, with:
  - `@id`, `name` (as registered), `url`, `telephone`, `address` (as on the BHGS certificate), `geo`
  - `areaServed` (10 `City` nodes), `openingHoursSpecification`
  - `hasCredential` (BHGS registration → `recognizedBy` GovernmentOrganization, "Bureau of Household Goods and Services"; EPA 608 and CSLB only if true)
  - `sameAs` (GBP, Yelp, BBB)
  - `employee` / `Person` (technicians, with consent)
  - `hasOfferCatalog`

Per page:
- `Service` with `provider` → `@id`, `serviceType`, `brand` (on brand pages), `areaServed`, and `offers` → `Offer` with `priceSpecification` (diagnostic fee) and `warranty` → `WarrantyPromise`.
- Plus `BreadcrumbList` and `FAQPage`.
- Optional `speakable` on FAQ and answer blocks for AI and voice.

Do **not**:
- Self-mark `AggregateRating`.
- Wrap the business in `Product`.
- Mark up reviews that are not visible on the page.

### 9.4 GBP, reviews and citations (this is where head terms are won)

- **Name:** the real business name only. No keywords.
- **Categories:** primary "Appliance repair service". Add HVAC categories as applicable (verify the category list in GBP).
- **Locations:** one GBP per real, staffed location (Spark wins with three verified locations; never create virtual offices).
- **Profile content:**
  - Services with prices that mirror the site.
  - Attributes: diagnostic credited, warranty, same-day, discounts only if real.
  - A weekly photo cadence of real jobs.
  - Q&A answered.
- **Review targets** (from the pack data):
  - Central San Diego packs need roughly **100–250 reviews** at 4.8+ (Spark 105, 858 203, Appliance Service Center 240; Alpha Pro 518 in LSA).
  - North County packs are won with **3–50 reviews** plus proximity and relevance.
  - Prioritize review requests from North County jobs, and ask customers to mention the appliance and brand naturally. Never incentivize or script.
- **LSA:** all three LSA slots for the head term are taken by profiles with 367–4.7K reviews. Consider LSA once license and insurance verification is in place.
- **Citations:**
  - Yelp (a must; it is in 24 of 25 SERPs), BBB, Angi/HomeAdvisor, Thumbtack (14 of 25), Nextdoor, Apple Business Connect, Bing Places.
  - All with identical NAP and BHGS number.

### 9.5 Performance budget (to beat SD High-End and Smith, the current best)

| Metric | Best competitor | Verdant target |
|---|---|---|
| Lighthouse mobile Performance | 100 (SD High-End) | 100 on every template |
| LCP (lab, mobile) | 1.1–1.5 s (SD High-End), 1.3 s (subzerorepairsd, Uhauz city) | **≤ 1.2 s** |
| CLS | 0 | 0 |
| TBT | 45–112 ms (Tip Top, Smith) | < 50 ms |
| Page weight | 126–273 KB (SD High-End) | **≤ 250 KB** home, ≤ 200 KB inner |
| JS | 6 KB (SD High-End, Smith, subzerorepairsd) | ≤ 30 KB. Booking widget, maps and analytics loaded on interaction. |
| Requests | 9–16 | ≤ 15 |

**Tactics:**
- AVIF/WebP hero ≤ 80 KB with `fetchpriority="high"`.
- 1–2 self-hosted subset fonts.
- A static map image instead of a Maps iframe.
- No Yelp iframes. No embedded booking iframe in the hero (ECH pays about 1.1 MB of JS for it); open it on tap instead.
- Defer GA4 and Ads tags.

The preview already scores 99. **Its LCP of 2.2 s comes from a 361 KB hero image**, which is the first fix.

### 9.6 Design direction (to clear the bar set by SD High-End, Uhauz and Smith)

**Do:**
- Editorial typography (a display serif plus a clean grotesk) and a restrained palette.
- **Real photography** of the client's technicians, van and jobs in local homes `[CLIENT FACT]`.
- A fact-chip row in the hero: fee credited · warranty · BHGS # · rating and count.
- A "what happens next" timeline.
- A model-number helper (Alpha Pro) and a symptom selector (Uhauz).
- Transparent pricing modules.
- Neighborhood maps on city pages.
- Motion limited to CSS and view transitions.

**Avoid:**
- Sliders, emoji CTAs, button walls and badge walls.
- Cookie dialogs that cover CTAs. If the final tracking plan needs a consent UI, use a compact, non-blocking one, and confirm the requirements with counsel.
- Stock or AI-looking technicians.
- Manufacturer logos that imply authorization (§2751(g)).

### 9.7 Content backlog (first 90 days, ordered by competitive opening × intent)

1. City pages: **Solana Beach, Rancho Santa Fe, Carmel Valley, Rancho Bernardo, Rancho Peñasquitos, Del Mar** (weakest SERPs), then La Jolla, Encinitas, Carlsbad, San Diego.
2. Brand pages: **Miele, Thermador, Viking, Wolf, Sub-Zero**, then Dacor, Bosch, Samsung, LG, Whirlpool, GE.
3. `/pricing/` plus **cost guides**: appliance repair cost San Diego, Sub-Zero repair cost, refrigerator repair cost, repair-or-replace / 50-50 rule. Real data only.
4. Error codes: start with high-frequency codes for Samsung, LG, Bosch, Whirlpool and GE (mass-market volume), plus Sub-Zero and Wolf indicator and fault guides (luxury intent).
5. Symptom guides that answer the PAA list in §2.4.
6. Technician bios, a licensing page and a reviews page (E-E-A-T and AI-answer grounding).

---

## 10. Facts needed from the client (blocking for compliant, competitive copy)

- **Identity and registration:**
  - Legal name and DBA; the BHGS registration number(s) and the **address on the registration certificate**.
  - CSLB license (for HVAC); EPA 608 certification(s); insurance.
- **Contact and service area:**
  - Primary phone number; whether a call-tracking number is used.
  - Physical location vs service-area-only; service-area ZIP codes.
  - Hours, real after-hours availability (affects any "24/7" wording), and the same-day cutoff.
- **Fees, estimates and warranty:**
  - Diagnostic or service-call fee, what it covers, and whether it is credited.
  - Commercial vs residential pricing, if any.
  - The written-estimate process.
  - Warranty: parts and labor durations, and the guarantor.
- **Brands and expertise:**
  - The brands actually serviced, and any factory authorizations or trainings that are documentable.
  - Years in business; technician names, photos, bios and years of experience.
- **Reviews and proof:**
  - Google, Yelp and BBB profile URLs, with current rating and count.
  - Real job photos and case studies, with consent.
  - Typical price ranges by repair type, needed for the cost pages.
- **Payments and languages:** payment methods and languages spoken.

---

## 11. Sources and raw data

**Competitor pages analyzed (Playwright + Lighthouse):**
- premierappliancesandiego.com/ · /appliance-repair-in-la-jolla-ca · /subzero-repair-san-diego · /appliances/refrigerators (404)
- echappliancerepair.com/ · /refrigerator-repair-san-diego.html · /appliance-repair-lajolla-ca.html
- 858appliance.com/ · /refrigerator-repair-san-diego/ · /thermador-appliance-repair/
- mrappliance.com/north-san-diego/ · /geo/la-jolla/ · /about/brands-we-service/luxury-brands/
- uhauz.com/ · /sub-zero-refrigerator-repair/ · /service-areas/la-jolla/
- alphaproappliancerepair.com/ · /refrigerator-repair · /appliance-repair-la-jolla · /sub-zero-refrigerator-repair-la-jolla
- opusappliancerepair.com/ · /brands/sub-zero · /areas/rancho-santa-fe · /dryer-repair-san-diego
- sparkappliancerepair.us/ · /appliance-repair-in-del-mar/ · /appliance-repair-cost-san-diego/
- boxappliance.com/ · /sub-zero-repair-san-diego/
- a-techrepair.com/ · /wolf-appliance-repair-service-near-me/
- axisrepair.com/ · /san-diego/ · /error-codes/lg-refrigerator-er-if/
- sandiegohighendappliance.com/ · /pricing/
- Homepages: sd-appliancerepair.com, tiptopappliance.com, northcountyappliancerepairs.com, smithrepairappliance.com, subzerorepairsd.com, etsappliancerepair.com, repairxsd.com, abc-appliance-repair.com
- Baseline: verdant-sprinkles-6b34bb.netlify.app

**Regulatory:**
- BHGS Electronic & Appliance Repair Dealer Registration Law book (eff. 1-1-24): https://bhgs.dca.ca.gov/laws/ear_law_book-effective_1-1-24_with_links.pdf
- BHGS regulations: https://bhgs.dca.ca.gov/laws/ear_regs.pdf
- 16 CCR §2751: https://www.law.cornell.edu/regulations/california/16-CCR-2751
- 16 CCR §2721: https://www.law.cornell.edu/regulations/california/16-CCR-2721
- 16 CCR §2715: https://www.law.cornell.edu/regulations/california/16-CCR-2715

**Raw data** (scratch, session-local, under `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/appliance/`):
- `serp_fc.json` (25 organic SERPs)
- `gserp/*.json` and `gserp_notes.md` (Google SERP feature captures)
- `sitemaps1.json`, `sitemaps2.json`, `box_page.txt`, `box_post.txt` (sitemaps)
- `pages/*.json` and `pages_summary.txt` (on-page extraction)
- `lhout/*.json` and `lh_summary.json` (Lighthouse)
- `shots/*.png` (desktop and mobile screenshots)

