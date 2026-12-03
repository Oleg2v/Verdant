# 04 — Keyword research and keyword-to-URL map

> Track 04 of the Verdant research set. Researched 2026-12-03.
> **Scope:** the keyword universe and URL architecture for the Astro/Netlify rebuild of a small residential **appliance + HVAC repair** company. Coverage is San Diego and coastal/inland North County. The goals are organic rankings, the local pack and AI Overviews (AIO).
> **Rule followed throughout:** business facts (name, phone, address, BHGS/CSLB numbers, prices, warranty, reviews, hours, same-day policy) are **unknown**, and nothing here invents them. Where a page needs one, it says `[CLIENT FACT: …]`. The brand is written `{BRAND}`.
> **Companion docs:**
> - `01-current-site-audit.md`: the prototype, with 201 pages, a 162-page city×service matrix, area tiers and a La Jolla dispatch origin.
> - `02-competitors-appliance.md` and `03-competitors-hvac.md`: who ranks and why.
> **Raw data:** `docs/research/data/04-keywords-*.tsv|txt` (Appendix A).

---

## 0. TL;DR

1. **Local demand is mostly implicit.**
   - In the San Diego DMA, unmodified and "near me" searches outnumber "san diego" searches by about 2–12× for every service:

     | Service | Unmodified | "near me" | "san diego" |
     |---|---|---|---|
     | Appliance repair | 1,000 | 1,300 | 1,000 |
     | Refrigerator repair | 1,000 | 880 | 390 |
     | AC repair | 2,900 | 2,400 | 720 |
     | Furnace repair | 880 | 880 | 210 |

   - These searches are answered by **Google Business Profile (GBP) proximity, plus pages that rank for the *unmodified* term from San Diego IPs**. City-named URLs do not win them.
   - The home page has to be the San Diego page and the GBP landing page. There should be no separate `/san-diego/` URL.
2. **Appliance demand is flat; HVAC demand is seasonal and expensive.**

   | | Appliance terms | HVAC terms |
   |---|---|---|
   | CPC | $7–21 | $41–106 (furnace repair near me $91.28, mini split repair $105.97, ac repair san diego $66.61) |
   | Seasonality | Flat all year | AC swings from 880 searches (Jan) to 6,600 (Aug/Oct) |
   | Local pack / LSA | Beatable (Spark 105 reviews, 858 Appliance 203, Appliance Service Center 240) | Locked by review giants: ASI 7,800, Anderson 6,700, Bill Howe 6,100, Sherlock 4,400 |

   HVAC is also **gated on the CSLB licence** (audit §2). Launch appliance-only, and keep HVAC as a ready-to-ship wave.
3. **Mass-market brand×product searches beat luxury searches 5–10× on volume.**
   - Mass-market (SD/mo):
     - samsung washer repair and whirlpool washer repair: 1,000 each
     - bosch dishwasher repair, samsung refrigerator repair, maytag washer repair: 720 each
     - lg refrigerator, lg washer and lg dryer repair: 590 each
   - Luxury:
     - sub zero refrigerator repair: 210 (CPC $79.46)
     - miele dishwasher repair: 140
     - thermador dishwasher and thermador oven repair: 70 each
     - viking repair: 50
     - wolf oven repair: 40
   - **Luxury searches are rare but carry the highest ticket and face the weakest competition.** Doc 02 found open SERPs for Miele and for Sub-Zero repair cost.
   - Recommendation: give every serviced brand a hub page, with the luxury brands first.
4. **City demand runs opposite to the prototype's priorities.**

   | City | Explicit demand (SD/mo, all services) | Prototype tier |
   |---|---|---|
   | Oceanside | ≈630 | Optional boundary |
   | Escondido | ≈600 | Optional boundary |
   | San Marcos | ≈580 | Draft |
   | Encinitas | ≈450 | Primary |
   | Poway | ≈380 | Draft |
   | Carlsbad | ≈310 | Primary |
   | Vista | ≈310 | Optional boundary |
   | La Jolla | ≈150 | Primary |
   | Del Mar | ≈140 | Primary |
   | Rancho Santa Fe | ≈100 | Primary |
   | Rancho Bernardo | ≈80 | Primary |
   | Carmel Valley | ≈50 | Primary |
   | Rancho Peñasquitos | ≈20 | Primary |

   **Solana Beach and 11 queried sub-areas return no volume (<10).** The sub-areas: 4S Ranch, Leucadia, Olivenhain, Torrey Hills, Sorrento Valley, Pacific Highlands Ranch, Santaluz, Carmel Mountain, Sabre Springs, Fairbanks Ranch and Clairemont.
5. **Google treats "{appliance} repair {city}" as the same query as "appliance repair {city}".**
   - Washer/dryer repair Encinitas has the same 260 volume and the same monthly series as appliance repair Encinitas. The same holds in Escondido, Oceanside, Poway and La Jolla.
   - Almost every service×city combination is below 10 searches.
   - Together with Google's doorway policy (§7), this means: **delete the 162-page matrix, ship one strong page per city, and launch zero service×city pages.** They come back later only behind a data-plus-proof gate (§7.6).
6. **Informational demand is large nationally and winnable by a local firm.**

   | Query | US/mo |
   |---|---|
   | dishwasher not draining | 18,100 |
   | ac not blowing cold air | 14,800 |
   | lg dryer d80 code | 12,100 |
   | refrigerator not cooling | 9,900 |
   | dryer not heating | 9,900 |
   | lg washer oe code | 9,900 |
   | lg washer ue code | 9,900 |
   | how long do dishwashers last | 9,900 |
   | samsung washer 4c code | 8,100 |

   - AIOs already cite small repair companies: lbkappliance.com on "refrigerator not cooling" and donsappliances.com on repair-vs-replace.
   - Local repair firms from Sunrise, FL and Cedar Rapids, IA rank nationally for "lg washer oe code".
   - San Diego's share of US volume is about 1% for appliance queries, 0.8% for AC and 0.45% for heating.
7. **No cost SERP gives a San Diego answer.**
   - The organic results for "appliance repair cost" are Homeyou city pages for Omaha, Cincinnati, Seattle and Phoenix.
   - The PAA box "How much is an appliance repair service call?" shows on the SD head-term SERP.
   - A San Diego cost page carrying the client's real diagnostic fee `[CLIENT FACT]` is the cheapest AIO and PAA win available.
8. **Proposed site: about 42 URLs at launch, about 66 after wave 2, about 80–95 after wave 3 and about 100–110 once HVAC ships (the prototype has 201).**
   - Home, acting as the San Diego page
   - 8 appliance service pages, including a luxury/built-in hub
   - 13 brand pages
   - 10 city pages
   - A cost hub
   - Then wave 2: 24 guide URLs (2 hubs, 10 symptom guides, 7 error-code libraries, 4 cost and decision pages, and a San Diego hard-water explainer)
9. **Owner decisions move the map.** §10 has the full list. The main ones:
   - CSLB licence date (opens the HVAC wave)
   - Whether Escondido, Oceanside and Vista are served. Their combined explicit demand is about 1,540/mo, versus about 540 for the six smallest primary areas (La Jolla, Del Mar, Rancho Santa Fe, Rancho Bernardo, Carmel Valley, Rancho Peñasquitos).
   - Dryer vent cleaning: 1,300 + 480 + 390 searches/mo at $25 CPC
   - Garbage disposal repair: 720/mo at $46 CPC
   - Built-in microwave repair: 480/mo
   - Kenmore: 390/mo
   - AC tune-ups: 590 + 480/mo
10. **Compliance shapes keywords.**
    - Do not target "authorized / certified / factory" variants unless they are true. Examples: sub zero certified repair (10), viking authorized service (10). The BHGS false-advertising rule (16 CCR §2751) applies; see doc 02 §6.
    - Do not put "same-day" or "24 hour" in titles unless the owner confirms it.
    - Do not publish HVAC service pages before the CSLB licence exists (B&P Code §7027.1 restricts advertising by unlicensed contractors; confirm with CSLB or counsel).

---

## 1. Method, sources and caveats

| Source | What was collected | Size |
|---|---|---|
| Google Autocomplete (`suggestqueries.google.com`, `client=chrome`, `hl=en`, `gl=us`) | Round 1: 1,598 seeds made of service × brand × city × symptom × question stems and a–z expansions. Round 2: 79 seeds on luxury, local and climate topics. | 15,492 raw suggestions. 13,419 kept after a noise filter that removed San Antonio, car AC, jobs, schools, hotels and similar. 14,233 unique in total. |
| Google Ads search volume via DataForSEO, **San Diego DMA** (location 200825) | Volume, CPC, competition index and the monthly series for Nov 2025–Oct 2026 | 912 transactional/local keywords, which collapse to 489 distinct volume groups |
| Google Ads search volume via DataForSEO, **US** (2840) | Informational, symptom, cost, lifespan and error-code keywords | 1,000 keywords, which collapse to 668 groups |
| DataForSEO Labs (US) | Suggestions and ideas for Sub-Zero, Wolf, Viking, Thermador, Miele and error codes, plus keyword difficulty (KD) | about 800 relevant rows |
| Google SERPs (DataForSEO, `San Diego, California`, mobile, 2026-12-03) | Local pack, LSA, PAA, AIO, related searches and organic titles | 10 SERPs (§5) |
| Utility and CEC pages | Water hardness and climate zones, for unique city content | see Appendix B |

**Caveats (read before quoting a number):**

1. **Google groups close variants.** Close variants come back with identical volume, CPC and monthly series. I collapsed them by that signature, so **never add the members of one group together.**
   - For example, "appliance repair san diego" (1,000) is one group with *dryer repair san diego, oven repair san diego, appliance repairman san diego*, and so on.
   - Every number in this doc is a **group** number unless a row says otherwise.
2. **Volumes are Google Ads buckets** (10, 20, 30, 40, 50, 70, 90, 110, 140, 170, 210, 260, 320, 390, 480, 590, 720, 880, 1,000, 1,300…). A value of 0 or null means fewer than about 10, **not** "no demand".
3. **October 2026 looks anomalous.** Appliance terms collapse that month (washing machine repair 320 against 1,300–1,600 in every other month; dishwasher repair 70), while HVAC terms spike (ac repair near me 8,100). All the "avg" figures below are **12-month means**. The headline "SD/mo" number is Google's own figure for the period.
4. **Google Ads returns null for any phrasing containing "error code(s)".** Error-code demand comes from Ads where the keyword reads "… code" without "error", and otherwise from DataForSEO Labs (US). Labs groups variants too: 15 phrasings of "sub zero refrigerator repair" all read 12,100 US.
5. **US-to-SD estimate.** Where only US data exists, I give *SD est.* = US × a ratio measured on matched head terms:

   | Category | Matched head terms | Ratio used |
   |---|---|---|
   | Appliance | appliance repair 1,097 vs 110,000 (1.0%); refrigerator repair 1,129 vs 90,500 (1.2%); dishwasher repair 659 vs 74,000 (0.9%); oven repair 263 vs 27,100 (1.0%) | **1%** |
   | AC | ac repair 2,890 vs 368,000 | **0.8%** |
   | Heating | furnace repair 911 vs 201,000 | **0.45%** |

   These are **estimates**, and they are flagged "est." wherever used.
6. **KD (Labs, US) is of little use for local queries.** Almost everything scores ≤24:
   - appliance repair near me: 20
   - hvac san diego: 24
   - refrigerator not cooling: 18
   - dishwasher repair san diego and washer repair san diego: 16
   - appliance repair san diego: 14
   - lg refrigerator repair is the outlier at 44.

   Local difficulty is really set by GBP reviews and proximity (docs 02 and 03).
7. **SERP limits.** On mobile SERPs the organic URLs came back as `google.com/goto` redirects, so only titles are reported. AIOs on local queries load asynchronously and returned no text. The local pack, LSA and PAA data are reliable.

---

## 2. Demand overview (San Diego DMA, Google Ads)

### 2.1 Head terms

| Keyword group (members) | SD/mo | 12-mo avg | CPC | Comp. idx | Note |
|---|---|---|---|---|---|
| hvac | 3,600 | 3,808 | $20.37 | 35 | Too broad (jobs, schools, supply). Not a page target. |
| ac repair \| air conditioner repair \| air conditioning repair | 2,900 | 2,890 | $41.71 | 10 | Seasonal |
| ac repair near me (+ air conditioner/conditioning) | 2,400 | 2,516 | $57.21 | 7 | |
| appliance repair near me \| home appliance repair near me \| appliance repairman near me | 1,300 | 1,280 | $16.10 | 42 | |
| washing machine repair | 1,300 | 1,358 | $17.26 | 87 | Larger than "washer repair" (260) |
| dryer vent cleaning | 1,300 | 1,192 | $25.28 | 96 | Service not confirmed |
| appliance repair \| appliance repairman | 1,000 | 1,097 | $13.16 | 55 | |
| **appliance repair san diego** (+ home appliance…, appliance repairman…, *dryer repair san diego*, *oven repair san diego*…) | 1,000 | 1,125 | $11.47 | 89 | **Home page primary** |
| refrigerator repair | 1,000 | 1,129 | $20.56 | 55 | |
| hvac san diego | 1,000 | 977 | $27.69 | 100 | |
| samsung washer repair | 1,000 | 1,039 | $15.82 | 29 | |
| whirlpool washer repair | 1,000 | 1,124 | $18.31 | 35 | |
| refrigerator repair near me \| fridge repair near me | 880 | 801 | $17.09 | 17 | |
| hvac near me \| heating and cooling near me | 880 | 918 | $28.87 | 59 | |
| furnace repair | 880 | 911 | n/a | 3 | |
| furnace repair near me | 880 | 790 | **$91.28** | 1 | |
| dryer repair | 720 | 661 | $13.62 | 40 | |
| dishwasher repair | 720 | 659 | $6.92 | 75 | |
| garbage disposal repair | 720 | 758 | $46.36 | 21 | Service not confirmed |
| ac repair san diego (+ air conditioner/conditioning) | 720 | 706 | **$66.61** | 81 | |
| hvac repair | 720 | 687 | $24.18 | 9 | |
| ac installation | 720 | 752 | $42.21 | 5 | **Exclude** (repair-only) |
| bosch dishwasher repair | 720 | 728 | $19.55 | 18 | |
| samsung refrigerator repair | 720 | 660 | $14.84 | 41 | |
| maytag washer repair | 720 | 788 | $17.80 | 46 | |
| hvac repair near me | 590 | 628 | $45.72 | 4 | |
| ac maintenance | 590 | 524 | $55.53 | 18 | Owner decision: tune-ups? |
| lg refrigerator repair / lg washer repair / lg dryer repair | 590 each | 542 / 632 / 595 | $22.75 / $23.37 / $8.94 | | |
| microwave repair | 480 | 487 | $9.60 | 45 | Built-in only? |
| sears appliance repair | 480 | 451 | $9.54 | 24 | Navigational. Answer in FAQ, don't target. |
| refrigerator repair san diego \| fridge… \| freezer repair san diego | 390 | 438 | $13.04 | 97 | |

### 2.2 Modifier mix: why the home and service pages have to rank for *unmodified* terms

| Service | Unmodified | "near me" | "san diego" | Share with "san diego" |
|---|---|---|---|---|
| Appliance repair | 1,000 | 1,300 | 1,000 (group also absorbs dryer/oven SD) | 30% |
| Refrigerator | 1,000 + fridge repair 170 | 880 | 390 | 16% |
| Washer | washing machine repair 1,300 + washer repair 260 | 210 + 110 | 110 + 110 | 10% |
| Dishwasher | 720 | 110 | 110 | 12% |
| AC repair | 2,900 | 2,400 | 720 | 12% |
| Furnace / heating | 880 + 390 | 880 + 390 | 210 | 8% |
| HVAC (repair + generic) | 720 + 3,600 | 590 + 880 | 260 + 1,000 | 18% |

**Implication:** 70–92% of local demand carries no city name. Ranking for it requires all of the following:
- **GBP** with the right primary category, proximity and reviews.
- **Service pages that target the bare term**, with "San Diego" in the title and H1 as the location signal.
- **Consistent NAP and LocalBusiness schema.**

"Near me" should not appear in titles or copy (it reads unnaturally and Google ignores it). It is satisfied by location relevance.

### 2.3 Seasonality (SD DMA, monthly searches)

| Group | Nov-25 | Dec | Jan-26 | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct-26 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ac repair | 2,900 | 1,000 | 880 | 1,300 | 2,400 | 1,000 | 1,300 | 1,900 | 4,400 | **6,600** | 4,400 | **6,600** |
| ac repair near me | 1,900 | 1,900 | 2,900 | 2,900 | 2,400 | 1,300 | 590 | 1,300 | 1,600 | 2,400 | 2,900 | 8,100 |
| ac repair san diego | 480 | 390 | 210 | 320 | 720 | 390 | 480 | 1,000 | 1,000 | 1,300 | 1,300 | 880 |
| emergency ac repair | 30 | 20 | 20 | 10 | 90 | 140 | 90 | 90 | 390 | 320 | 210 | 590 |
| furnace repair | 2,400 | 880 | 880 | 720 | 390 | 260 | 320 | 320 | 880 | 590 | 390 | 2,900 |
| heating repair | **1,600** | 110 | 90 | 40 | 50 | 30 | 30 | 90 | 170 | 70 | 260 | **1,900** |
| heat pump repair | 590 | 320 | 140 | 110 | 140 | 50 | 70 | 90 | 140 | 170 | 90 | 1,000 |
| appliance repair san diego | 1,300 | 1,000 | 1,300 | 1,000 | 1,000 | 1,000 | 1,300 | 1,000 | 1,300 | 1,300 | 1,000 | 1,000 |
| refrigerator repair | 1,300 | 1,600 | 1,300 | 1,300 | 1,300 | 880 | 1,000 | 1,000 | 1,300 | 1,300 | 880 | 390* |
| dishwasher repair | 880 | 1,300 | 1,000 | 1,000 | 720 | 590 | 590 | 480 | 480 | 480 | 320 | 70* |

\* October anomaly (caveat 3).

**What this means for timing:**
- **AC:** pages, reviews and the AC guides must be indexed **by June** to catch the July–October peak, which in San Diego includes the September–October heat. If CSLB approval slips past spring 2027, the first AC season is mostly lost to organic search, and LSA/PPC becomes the bridge.
- **Heating:** demand is a two-month spike (Oct–Nov). Furnace pages should be live by September.
- **Appliance:** flat. Launch whenever ready.

### 2.4 Value per click (CPC as a proxy for lead value)

| Cluster | Typical CPC | Highest |
|---|---|---|
| Appliance generic and local | $7–21 | dishwasher repair $6.92; refrigerator repair $20.56 |
| Mass-market brand×product | $9–28 | frigidaire refrigerator $69.42 (outlier); ge dryer $47.82 |
| Luxury brand | $40–80 | sub zero refrigerator repair $79.46; viking refrigerator $75.39; thermador refrigerator $62.38; miele dishwasher $52.33; wolf range repair san diego $229.43 (10/mo) |
| HVAC repair | $41–106 | mini split repair $105.97; ac repair cost $100.83; furnace repair near me $91.28; hvac service san diego $89.26 |
| HVAC install (excluded) | $41–76 | furnace replacement near me $75.68 |

---

## 3. Keyword universe

The full grouped data is in `data/04-keywords-sd-dma-google-ads.tsv` (489 groups) and `data/04-keywords-us-informational-google-ads.tsv` (668 groups). The tables below are the working set.

### 3.1 Appliance service terms (SD DMA)

| Appliance | Unmodified | Near me | San Diego | Other variants |
|---|---|---|---|---|
| Refrigerator / fridge | refrigerator repair 1,000; fridge repair 170 | 880 | 390 (incl. freezer) | emergency refrigerator repair 10; same day refrigerator repair 10; refrigerator repair cost 50 |
| Freezer | freezer repair 210 | 40 | (in fridge SD group) | sub zero freezer repair 30 |
| Ice maker | ice maker repair 320 | 40 | 10 | sub zero ice maker repair 50; ice maker repair cost 10. *Exclude "ice machine repair" (commercial).* |
| Washer | washing machine repair 1,300; washer repair 260 | 210 + 110 | 110 + 110 (incl. "washer and dryer repair san diego") | washer and dryer repair 70; washer repair cost 40 |
| Dryer | dryer repair 720 | 260 | (in appliance SD group) | dryer repair cost 30 |
| Dishwasher | dishwasher repair 720 | 110 | 110 | dishwasher repair cost 20 |
| Oven | oven repair 260 | 70 | (in appliance SD group) | wall oven repair 10; oven repair cost 10; oven repair la jolla 10 |
| Stove / range / cooktop | gas stove repair 320; stove repair 90; cooktop repair 10; range repair 10; induction cooktop repair 30 | stove/range 50; gas stove 20; cooktop 10; induction 10 | stove/range 20; gas stove 10 | range hood repair 10; stove repair cost 10 |
| Microwave | 480 | 70 | 30 | (wolf microwave repair 10) |
| Wine storage | wine fridge repair 20; wine cooler repair 10 | 10 + 10 | 10 | sub zero wine cooler repair 10; wine cooler repair cost 10 |
| Built-in / luxury | built in refrigerator repair 10; luxury appliance repair 10; high end appliance repair 10 | 10 | n/a | (demand sits in the brand terms, §3.4) |
| Generic | appliance repair 1,000; appliance repair service 170; appliance service 30; home appliance repair 20; appliance technician 20; appliance repair company 30 | 1,300; appliance repair service near me 70; appliance service near me 10; appliance repair companies near me 50 | 1,000; appliance repair service SD 110; best appliance repair SD 50 | same day appliance repair 70; emergency appliance repair 10; 24 hour appliance repair 10; local appliance repair 10; affordable appliance repair SD 10 |
| *Optional:* dryer vent cleaning | 1,300 | 480 | 390 | CPC $25–38 |
| *Optional:* garbage disposal repair | 720 | 20 | 20 | CPC $46–142 |

### 3.2 HVAC service terms (SD DMA). Gated on CSLB.

| Service | Unmodified | Near me | San Diego | Other |
|---|---|---|---|---|
| AC repair | 2,900 | 2,400 | 720 | ac service 480 / near me 480 / SD 170 (incl. "ac maintenance san diego"); emergency ac repair 170; 24 hour ac repair 50; ac repair cost 70; best ac repair SD 20 |
| AC maintenance | 590 | 260 | (in ac service SD) | Only if tune-ups are offered |
| Furnace / heating | furnace repair 880; heating repair \| heater repair 390 | 880; 390 | 210 (furnace \| heating \| heater) | emergency furnace repair 70; furnace repair cost 20 |
| Heat pump | 260 | 210 | 40 | heat pump repair cost 10 |
| Mini split | 170 ($105.97) | 20 | 10 | daikin mini split repair 90; mitsubishi 40; lg 20 |
| HVAC generic | hvac repair 720; hvac service 260; hvac company 590; heating and cooling 140; heating and air conditioning 70 | hvac 880; hvac repair 590; hvac service 260; hvac company 590; heating and air conditioning 90 | hvac 1,000; hvac repair 260; hvac company 480; hvac service 90; heating and cooling 140; heating and air conditioning 50 | best hvac company SD 110; hvac repair cost 20; emergency hvac 10 |
| Thermostat | thermostat repair 50 | 10 | 10 | nest thermostat repair 50 |
| **Exclude (install)** | ac installation 720; ac replacement 260; furnace replacement 90 | 590; 210; 320 | 320; 170; 70 | Capture only through repair-vs-replace content (§6.7) |

### 3.3 Brand modifiers: mass market (SD DMA, "{brand} {product} repair")

| Brand | Washer | Dryer | Refrigerator | Dishwasher | Oven/range | Generic brand terms | Total |
|---|---|---|---|---|---|---|---|
| Samsung | **1,000** | 390 | **720** | 390 | 140 | samsung repair 90; near me 50; appliance 40 | ≈2,820 |
| LG | **590** | **590** | **590** | 390 | 110 | lg appliance repair 90; lg repair 30 | ≈2,390 |
| Whirlpool | **1,000** | 260 | 320 | 390 | 210 | whirlpool appliance repair 30 | ≈2,210 |
| GE (incl. Profile/Café) | 390 | 170 | 170 | 320 | 90 | ge appliance repair 90; ge repair near me 30 | ≈1,260 |
| Maytag | **720** | 170 | 50 | n/a | n/a | maytag repair near me 30; maytag repair 20 | ≈990 |
| Bosch | 40 | n/a | 50 | **720** | 50 | bosch appliance repair 20 | ≈880 |
| KitchenAid | n/a | n/a | 140 | 320 | 110 | kitchenaid repair 40 | ≈610 |
| Frigidaire | n/a | n/a | 390 | n/a | 110 | frigidaire repair 10 | ≈510 |
| Kenmore *(not in prototype list)* | 210 | 110 | 70 | n/a | n/a | kenmore appliance repair 10 | ≈400 |
| Electrolux *(not in list)* | group 90 (repair/washer/refrigerator) | | | | | | ≈100 |

"{brand} {product} repair san diego" variants are all 10–40 (e.g. bosch × SD group 40, lg × SD group 40). The city modifier adds almost nothing, so brand pages should target the bare brand×product term.

### 3.4 Brand modifiers: luxury / built-in

| Brand | SD DMA (Google Ads) | US (Ads or Labs) | Autocomplete evidence |
|---|---|---|---|
| **Sub-Zero** (SD ≈510) | sub zero refrigerator repair **210** ($79.46); sub zero repair \| subzero repair 70; sub zero repair san diego 50; sub zero ice maker repair 50; sub zero refrigerator repair san diego 40; sub zero repair near me 30; sub zero freezer repair 30; sub zero appliance repair 20; sub zero wine cooler repair 10 | sub zero refrigerator repair 12,100 (Labs); sub zero ice maker repair 2,900; sub zero repair 2,400; sub zero freezer repair 1,600; sub zero ice maker not working 720 (Ads); how long do sub zero refrigerators last 320 (Ads); sub zero not making ice 210 | sub zero error code 40 1 40 / 24 / 40 9 40 / 95 2 00 / ec; sub zero service light flashing / reset (models 650, 695, 632, 642, 700TC); sub zero refrigerator not making ice / not cooling / not cooling enough / not cold |
| **Miele** (SD ≈290) | miele dishwasher repair **140** ($52.33); miele repair 50; miele washer repair 30; miele repair san diego 20; miele dishwasher repair san diego 10; miele appliance repair (SD) 10 | miele dishwasher repair 8,100 (Labs); miele repair 2,400 (Ads); miele dryer repair 2,400; miele washer repair 1,900; miele coffee machine repair 1,000; miele oven repair 590; miele dishwasher not draining 390; miele steam oven repair 210; f70 / f78 fault 170 each; f11 140 (Ads); f24 / f14 70 | miele dishwasher error code f70 / f51 / e24 / 14; error lights / drain; miele steam oven repair; miele warming drawer repair |
| **Thermador** (SD ≈270) | thermador dishwasher repair **70**; thermador oven repair **70**; thermador refrigerator repair 30 ($62.38); thermador appliance repair 20; thermador range repair 20; thermador repair / SD / near me 10 each | thermador oven repair 4,400; dishwasher repair 3,600; refrigerator repair 1,900; cooktop/range repair 1,000; thermador repair 720 (Ads); thermador dishwasher e15 210 (Ads); thermador oven not heating 210; ice maker not working 170 | (BSH platform, so Bosch E-codes apply) |
| **Viking** (SD ≈140) | viking repair \| viking oven repair \| viking range repair **50**; viking refrigerator repair 30 ($75.39); viking appliance repair 20; viking repair SD / near me / oven SD 10 each | viking range/oven repair 2,400; viking refrigerator repair 1,300; viking range repair near me 480; viking oven not heating up 50; viking refrigerator not cooling 50 | viking oven not heating / range not igniting |
| **Wolf** (SD ≈120) | wolf oven repair **40**; wolf range \| cooktop repair 10; wolf appliance repair 10 / SD 10; wolf range repair san diego 10 (**$229.43**); wolf microwave repair 10 | wolf oven repair 3,600 (Ads); wolf range/cooktop repair 720; wolf induction cooktop repair 210; wolf oven not heating up 70 | wolf oven error code 4910 / 3311 / 6120 / 6020 / 3312; wolf oven not heating up / igniting / turning on; wolf warming drawer repair; wolf steam oven repair; wolf dual fuel range repair |
| **Dacor** (SD ≈100) | dacor oven repair \| dacor range repair 40; dacor repair / SD / near me / refrigerator 10 each | dacor repair 390 (Ads) | dacor warming drawer repair |
| **Fisher & Paykel** (SD ≈100) | fisher and paykel dishwasher repair 70; repair / near me / refrigerator 10 each | n/a | DishDrawer queries (phrasing varies) |
| **Monogram / GE Monogram** (SD ≈80) | monogram repair, appliance, refrigerator, oven, near me; ge monogram repair / SD / appliance: all 10 | n/a | |
| **JennAir** (SD ≈60) | jennair oven repair 20; repair / appliance / near me / refrigerator 10 each | n/a | |
| Long tail (all ≤10 SD) | Gaggenau, Bertazzoni, U-Line, Scotsman, BlueStar, La Cornue, Liebherr, Perlick, Marvel, ZLINE, Café, Asko, Speed Queen, Smeg | | Sections on the luxury hub and on `/brands/`; no own pages |
| **Do not target unless true** | sub zero certified repair 10; sub zero authorized service 10; wolf authorized service 10; viking certified repair 10; viking authorized service 10; thermador / miele certified / authorized 10 | "miele authorized repair near me" 390 (Labs) | 16 CCR §2751 (doc 02 §6) |
| **Navigational: exclude** | | sub zero customer service 1,300; thermador customer service 1,600; miele customer service 1,300 | Users want the manufacturer |

### 3.5 HVAC brand modifiers (SD DMA). Gated.

daikin ac repair 140; goodman furnace repair 90; daikin mini split repair 90; lennox furnace repair 50; nest thermostat repair 50; carrier ac repair 40; mitsubishi mini split repair 40; lennox ac repair 30; rheem furnace repair 30; fujitsu ac repair 30; carrier furnace 20; trane ac 20; trane furnace 20; mitsubishi ac 20; lg mini split repair 20 ($133.34); all others 10 or less.

These become "brands we repair" blocks on the AC, furnace and mini-split pages. No HVAC brand pages unless Search Console shows demand.

### 3.6 Location modifiers (SD DMA, explicit city queries)

Every city was queried with: appliance / refrigerator / washer / dryer / dishwasher / oven / ac / hvac / furnace / sub zero.

| City | appliance repair {city} group | Other appliance × city | ac repair {city} | hvac {city} | furnace repair {city} | **Explicit total** | Prototype tier (audit) |
|---|---|---|---|---|---|---|---|
| *San Diego* | 1,000 | fridge 390; washer 110; washing machine 110; dishwasher 110; microwave 30; stove 20; ice maker 10 | 720 | 1,000 (+ hvac repair SD 260) | 210 | ≈3,970 | *Home page* |
| Oceanside | 260 (incl. washer/dryer) | fridge 30; dishwasher 10 | 170 | 140 | 20 | **≈630** | Optional boundary |
| Escondido | 260 (incl. washer/dryer/oven) | fridge 30; dishwasher 10; sub zero 10 | 140 | 140 | 10 | **≈600** | Optional boundary |
| San Marcos | 140 | fridge 90; washer 40; dryer 40 | 170 | 50 | 50 | **≈580** | North draft |
| Encinitas | 260 (incl. washer/dryer) | fridge + dishwasher 70; oven 30 | 40 | 40 | 10 | **≈450** | Primary |
| Poway | 170 (incl. washer/dryer) | fridge 40; dishwasher 30 | 90 | 40 | 10 | ≈380 | North draft |
| Carlsbad | 90 | fridge 30; washer/dryer 10; dishwasher 10 | 70 | 90 | 10 | ≈310 | Primary |
| Vista | 140 | washer/dryer 10; fridge 10; dishwasher 10; oven 10 | 50 | 70 | 10 | ≈310 | Optional ("South Vista") |
| La Jolla | 90 (incl. fridge/washer/dishwasher) | oven 10 | 10 | 40 | <10 | ≈150 | Primary |
| Del Mar | 40 | fridge 50; dishwasher 30 | 10 | 10 | <10 | ≈140 | Primary |
| Rancho Santa Fe | 40 | fridge 30 | <10 | 20 | 10 | ≈100 | Primary |
| Rancho Bernardo | 30 | n/a | 20 | 20 | 10 | ≈80 | Primary |
| Carmel Valley | 30 | fridge 10 | 10 | <10 | <10 | ≈50 | Primary |
| Pacific Beach | 30 | n/a | 10 | 10 | <10 | ≈50 | (in San Diego) |
| Cardiff | 10 | dishwasher 10; oven 10 | <10 | <10 | <10 | ≈30 | North draft, becomes an Encinitas section |
| Mira Mesa | 10 | n/a | 10 | 10 | <10 | ≈30 | (in San Diego) |
| Rancho Peñasquitos | 10 | n/a | 10 | <10 | <10 | ≈20 | Primary |
| Scripps Ranch | 10 | n/a | 10 | <10 | <10 | ≈20 | (in San Diego) |
| Point Loma / University City | 10 / n/a | n/a | n/a | n/a | n/a / 10 | ≈10 each | (in San Diego) |
| "north county" | appliance repair north county 30; …north county san diego 10 | n/a | 10 | 10 (north county SD) | 10 | ≈70 | n/a |
| **No volume (<10 on every service)** | Solana Beach, Leucadia, Olivenhain, 4S Ranch, Torrey Hills, Sorrento Valley, Pacific Highlands Ranch, Santaluz, Carmel Mountain, Sabre Springs, Fairbanks Ranch, Clairemont | | | | | 0 | Primary (Solana) / drafts |

**Reading the table:**
- **Inland and boundary cities hold the explicit demand.** Their AC share is also higher: San Marcos AC 170 > appliance 140.
- **The coastal enclaves (La Jolla, Del Mar, RSF, Carmel Valley) are small in volume but high in ticket.** Their value sits in the luxury brand terms, which those homeowners search without a city name.
- **Google merges "{appliance} repair {city}" into "appliance repair {city}"** (Encinitas, Escondido, Oceanside, Poway and La Jolla groups). That is the strongest data argument against service×city pages.

### 3.7 Symptom queries (US Google Ads, with SD estimate)

| Cluster (page) | Member keywords (US/mo) | Cluster US | SD est. |
|---|---|---|---|
| Dishwasher not draining | dishwasher not draining \| not emptying water 18,100; dishwasher won't drain 4,400; why is my dishwasher not draining 2,900; not pumping out water 1,900; how to fix 480; not emptying 320; not fully draining 320 | ≈28,400 | ≈285 |
| Dryer not heating | dryer not heating 9,900; not getting hot 6,600; why is my dryer not getting hot 3,600; not heating up 1,900; dryer won't heat 1,000; not producing heat 480; not blowing hot air 390; not getting hot enough 390 | ≈24,300 | ≈240 |
| Refrigerator not cooling | refrigerator \| fridge not cooling / not getting cold 9,900; why is my fridge not cooling 3,600; not cooling but freezer is 1,900; not cold enough 1,900; not working but freezer is 1,600; fridge not working 1,000; how to fix 880; not as cold 590; not staying cold 260 | ≈21,600 | ≈215 |
| Ice maker not working | samsung ice maker not working 8,100; ice maker not making ice 6,600; ice maker not working 3,600; refrigerator not making ice 1,300; sub zero ice maker not working 720; sub zero not making ice 210 | ≈20,500 | ≈205 |
| Washer not draining | washing machine not draining \| washer won't drain 8,100; washer not draining 2,900; why is my washer not draining 2,900; not draining water 1,900; not draining all the way 390; how to fix 260 | ≈16,450 | ≈165 |
| Dryer not drying | dryer not drying 4,400; not drying clothes 2,900; why not drying 2,400; …my clothes 1,600; not drying well 1,000; takes forever 720; takes too long 590; multiple cycles 320 | ≈14,200 | ≈140 |
| Dishwasher not cleaning / smells | dishwasher not cleaning 4,400; dishwasher smells 3,600; smells bad 2,900; not cleaning well 1,000; not getting dishes clean 480 | ≈12,600 | ≈125 |
| Refrigerator leaking water | refrigerator leaking water 4,400; why… leaking 2,900; leaking inside 1,900; dripping inside 1,000; from bottom 720; underneath 320 | ≈11,200 | ≈110 |
| Washer leaking | washer leaking from bottom 4,400; washer leaking 2,400; leaking water 1,900; lg washer leaking from bottom 1,000; lg washer leaking 590 | ≈10,300 | ≈100 |
| Washer not spinning | washer \| washing machine not spinning 5,400; washer won't spin 3,600; how to fix 720 | ≈9,700 | ≈95 |
| Dishwasher leaking | dishwasher leaking 2,900; from bottom 2,900; from bottom of door 1,900; why… leaking 720 | ≈8,400 | ≈85 |
| Dryer won't start | dryer won't turn on 2,900; won't start 2,400; not turning on 1,600; not starting 880; not turning on but has power 260 | ≈8,000 | ≈80 |
| Freezer not freezing | freezer not freezing 2,900; why… 1,300; freezer frosting up 1,300; not cold enough 1,000; freezer not working 720 | ≈7,200 | ≈70 |
| Oven not heating | oven not heating up 2,400; gas oven not heating 1,000; oven won't heat up 880; why… 880; oven not heating 590; not getting hot enough 390; not getting hot 320; not heating properly 320 | ≈6,800 | ≈70 |
| Dryer not spinning | dryer not spinning \| rotating 3,600; dryer won't spin 1,600; not spinning but heating 1,000 | ≈6,200 | ≈60 |
| Microwave not heating | microwave not heating 2,900; not heating food 880 | ≈3,800 | ≈40 |
| Stove burner / gas stove not lighting | gas stove not lighting 1,300; …but clicking 720; electric stove burner not working 590; stove burner not working 390; stove not lighting 260 | ≈3,300 | ≈35 |
| *HVAC:* AC not cooling / blowing warm air | ac not blowing cold air 14,800; ac blowing warm \| hot air 9,900; ac not cooling 6,600; not blowing cold air in house 6,600; running but not cooling 4,400; not cooling house 3,600; why… blowing hot air 2,900; blowing but not cold 2,400; central air not blowing cold 1,900; not cooling but fan running 1,600; not getting cold 1,300 | ≈55,000 | ≈440 |
| *HVAC:* AC leaking water | ac leaking water 6,600; why… leaking 5,400; leaking inside 2,400; why… dripping 720; …inside 590 | ≈15,700 | ≈125 |
| *HVAC:* Thermostat problems | honeywell thermostat blinking "cool on" 8,100; thermostat not working 2,400; "heat on" 1,000; thermostat blank 880; not turning on heat 720; not turning on ac 480; nest blinking red 390 | ≈14,000 | ≈110 |
| *HVAC:* AC not turning on | ac not turning on 6,600; outside unit not turning on 4,400; not running outside 1,600; not spinning outside 480 | ≈13,100 | ≈105 |
| *HVAC:* Frozen AC | ac frozen coil 4,400; ac frozen 1,900; why… freezing up 1,600; frozen outside 1,300; frozen over 720; why… frozen 480 | ≈10,400 | ≈85 |
| *HVAC:* Furnace blowing cold air | heater blowing cold air 3,600; furnace blowing cold air 2,900; why… heater 2,900; furnace not blowing hot air 1,900; heater… in house 1,300; why… furnace 1,300; heater not blowing hot air 1,000 | ≈14,900 | ≈65 (×0.45%) |
| *HVAC:* Furnace not turning on | furnace not turning on 3,600; furnace not working 1,300; won't turn on 1,300; not igniting 880; won't ignite 720; won't kick on 590; furnace blinking red light 1,600; green light 720 | ≈10,700 | ≈50 |
| *HVAC:* Heat pump / mini split | heat pump not heating 880; heat pump blowing cold air 720; mini split leaking 590; mini split not cooling 390; mini split not heating 390; mini split not blowing cold 320 | ≈3,300 | ≈20 |

### 3.8 Error-code queries (US)

| Library page | Codes (US/mo; A = Google Ads, L = Labs) | Cluster US | SD est. |
|---|---|---|---|
| LG washer | OE 9,900 A; UE 9,900 A; LE 5,400 A; IE 5,400 L; CL 4,400 L; DE 1,300 L; tCL 880 L; PE 480 L; dr 320 L | ≈38,000 | ≈380 |
| Samsung washer | 4C 8,100 A; SC 8,100 L; UE 1,300 A; DC 1,300 L; UB 720 L; LC 590 L; OE 590 L; 5C 210 L; SUD (autocomplete) | ≈20,900 | ≈210 |
| LG dryer | D80 12,100 L; D90 2,900 L; CL 1,000 L; NP 590 L; D95 480 L | ≈17,100 | ≈170 |
| LG dishwasher | AE 4,400 A; CL 2,400 L; bE 2,400 L; OE 1,300 A; HE 390 L; nE 210 L; IE 170 L | ≈11,300 | ≈110 |
| Bosch dishwasher | E24 4,400 A; E15 4,400 A; E25 1,300 A (1,900 L); E22 480 L; H01 320 L; E09 140 L | ≈11,000 | ≈110 |
| Samsung dishwasher | LC 6,600 A; OC 1,300 L; 4C 720 A; SC 140 L; LE 140 L | ≈8,900 | ≈90 |
| Samsung dryer | DC 1,600 L; HC 1,300 L; CL9 590 L; 3C 260 L; 9C1 260 L | ≈4,000 | ≈40 |
| Samsung refrigerator | diagnostic codes 1,000 L; red light blinking 720 L; FF 210 L; 5E 210 L | ≈2,100 | ≈20 |
| Whirlpool washer | Duet F21 720 L; SD 590 L; 5d 590 L; F20 320 L; F9E1 140 A | ≈2,400 | ≈25 |
| Miele dishwasher | F70 170 L; F78 170 L; F11 140 A; F24 70 L; F14 70 L; autocomplete: F51, E24 | ≈620 | ≈6 |
| Thermador dishwasher | E15 210 A; (shares BSH codes with Bosch) | ≈210 | ≈2 |
| Sub-Zero | **No volume reported** by Ads or Labs. Autocomplete: error code 40 1 40, 24, 40 9 40, 95 2 00, EC; service light flashing/reset (650 / 695 / 632 / 642 / 700TC) | unknown | small but high-ticket |
| Wolf | **No volume reported.** Autocomplete: oven error code 4910 (+ "reset button"), 3311, 6120, 6020, 3312, 01 | unknown | small but high-ticket |
| *HVAC:* furnace / mini split | furnace blinking red light 1,600 A; green light 720 A; blinking 3 times 140 A; daikin mini split fault codes 1,300 L; fujitsu 1,000 L; daikin blinking green light 260 A; lennox furnace diagnostic codes 320 L; goodman 260 L | ≈5,600 | ≈30 |

### 3.9 Cost queries

| Topic | SD DMA | US | SERP note |
|---|---|---|---|
| Appliance repair cost (generic) | appliance repair cost \| prices 10; appliance diagnostic fee 10; "appliance repair cost san diego" <10 | appliance repair cost 720 | Organic = Homeyou city pages (Omaha, Cincinnati, Seattle, Phoenix). PAA "How much is an appliance repair service call?" |
| Service call / diagnostic fee | n/a | autocomplete: appliance repair service call cost / fee / price; appliance repair no diagnostic fee; sears appliance repair diagnostic fee | Doc 02: SD market $39–150, clustered at $89–99, usually credited |
| Refrigerator | refrigerator repair cost 50; refrigerator compressor replacement cost 20 | refrigerator repair cost 3,600; compressor replacement 1,600; how much does it cost to fix a refrigerator 320; fridge repair costs average 260 | PAA on the Sub-Zero SERP: "How much do fridge freezer repairs cost?" |
| Sub-Zero | sub zero repair cost 10; sub zero refrigerator repair cost 10 | (purchase-price terms like "cost of sub zero refrigerator" 4,400 are a different intent) | Doc 02: open SERP; an LA company ranks |
| Washer / dryer / dishwasher / oven | washer 40; dryer 30; dishwasher 20; oven 10; stove 10; ice maker 10 ($44.22); wine cooler 10 | washer 5,400; dryer 3,600; dishwasher 2,400; oven 720; stove 210; dryer heating element 390 | |
| *HVAC:* AC | ac repair cost 70 (**$100.83**); ac compressor replacement cost 140; ac capacitor replacement cost 110; ac unit replacement cost 90; freon recharge cost 10 | ac compressor replacement cost 18,100; capacitor 14,800; ac repair cost 5,400; how much is ac repair 720; freon recharge 390 | Related search on the SD AC SERP: "Ac repair san diego cost". PAA "How much does AC cost in San Diego?" |
| *HVAC:* furnace / other | furnace repair cost 20; furnace replacement cost 70; hvac repair cost 20; heat pump / mini split / hvac service call cost 10 each | furnace repair cost 3,600; hvac repair cost 2,400; heat pump repair cost 390; thermostat repair cost 210; how much is a service call for hvac 210; mini split repair cost 140 | |

### 3.10 Repair-vs-replace and lifespan

| Topic | US/mo | Evidence |
|---|---|---|
| how long do dishwashers last | 9,900 | |
| how long do refrigerators last | 8,100 | PAA on "refrigerator not cooling" |
| how long do ac units last | 8,100 | (HVAC) |
| how long do furnaces last | 6,600 | (HVAC) |
| how long do washers last / dryers last | 3,600 / 3,600 | |
| how long do sub zero refrigerators last | 320 | PAA "Can a Sub-Zero refrigerator be rebuilt?" |
| is it worth repairing a refrigerator | 140 | Autocomplete: …washing machine, dishwasher, microwave, dryer |
| repair or replace dishwasher / refrigerator | 140 / 110 | PAA: "Is it cheaper to repair or replace a refrigerator?", **"What is the 50/50 rule for appliance repair?"** (also on the Encinitas SERP), "Is it cheaper to repair a washing machine or get a new one?" |
| when to replace furnace / ac unit | 210 / 170 | PAA on SD AC and furnace SERPs: **"What is the $5000 AC rule?" / "What is the $5,000 rule for HVAC systems?"** |
| should I repair or replace my … | n/a | Autocomplete: washing machine, furnace, stove, refrigerator, dishwasher |

### 3.11 San Diego-specific informational queries (autocomplete; volumes not reported, assumed small)

| Theme | Autocomplete strings | Use |
|---|---|---|
| Need for AC | "do people have ac in san diego", "do you need ac in san diego reddit"; PAA "Is air conditioning needed in San Diego?" | HVAC explainer (gated) |
| Heat pump vs AC | "heat pump vs ac in san diego", "heat pump san diego reddit", "heat pump rebates san diego", "heat pump repair san diego" | HVAC explainer and the heat-pump page |
| Mini splits | "mini split repair san diego", "mini split cleaning san diego", "mitsubishi mini split san diego", "mirage mini split san diego" | Mini-split page |
| Hard water | "does san diego have hard water" | **Appliance explainer** (dishwasher, ice maker, washer, steam oven scale). Ungated. |
| Salt air | "ac condenser corrosion protection", "ac condenser coil corrosion", "salt air conditioner" | Coastal city pages and AC content |
| Local brand | "san diego appliance repair center", "appliance repair near la jolla san diego ca", "appliance repair la jolla ca" | Home and city pages |
| Reddit / reviews | "appliance repair san diego reddit", "appliance repair san diego yelp" (10), "appliance repair san diego reviews" (10) | Reviews page; off-site presence (doc 02/03 "barnacle SEO") |

### 3.12 Modifiers: urgency, trust and compliance

| Modifier | SD volume | Rule |
|---|---|---|
| same day appliance repair | 70 | Use in a title or H1 **only if** `[CLIENT FACT: same-day policy]` is true. Otherwise use copy such as "next available appointment". |
| emergency / 24 hour (appliance) | 10 / 10 | Same rule |
| emergency ac repair / 24 hour ac repair | 170 / 50 | HVAC, same rule |
| best appliance repair san diego / best hvac company san diego | 50 / 110 | Do not self-declare "best" in titles. Earn it through reviews and listicle placements: the #1 organic result for "appliance repair san diego" is the listicle "The 5 Best Options for Appliance Repair in San Diego [2026]". |
| affordable / cheap | 10 | Use only with published prices |
| authorized / certified / factory | 10 each | **Never**, unless true (§3.4) |

### 3.13 Exclusion list (negative keywords for PPC and topics the site does not target)

Install or replace (ac installation 720, ac installation near me 590, ac installation SD 320, furnace replacement near me 320, ac replacement 260…); jobs, school, salary, union, hvac supply; appliance parts, stores, warehouse, outlet; Sears, Home Depot, Lowe's service (navigational); "ice machine repair" (commercial); vacuum repair (Miele vacuum 1,600 US); manufacturer customer-service numbers; car AC; "san antonio" (an autocomplete collision with "san").

**Hold for an owner decision:** dryer vent cleaning, garbage disposal, microwave, wine coolers, built-in coffee systems (Miele coffee machine repair 1,000 US), AC tune-ups.

---

## 4. Intent clusters and the page type for each

| # | Cluster | Intent | What Google shows (SD) | Page type | Example keywords | SD demand |
|---|---|---|---|---|---|---|
| 1 | Generic local appliance | Local-transactional | Local pack + directories + listicle | **Home** (= San Diego) | appliance repair san diego / near me / appliance repair | ≈3,300 |
| 2 | Appliance type | Local-transactional | Local pack + organic | **Service page** | refrigerator repair (+SD, near me), washing machine repair, dishwasher repair | ≈9,000 |
| 3 | Brand × product (mass) | Commercial / transactional | Organic: manufacturer support, directories, operators | **Brand page** (sections) → later brand×product pages | samsung washer repair, bosch dishwasher repair | ≈12,000 |
| 4 | Luxury brand | High-ticket transactional | Local pack of EMD-named GBPs + knowledge panel | **Brand page** + luxury hub | sub zero refrigerator repair, miele dishwasher repair | ≈1,700 |
| 5 | Explicit city | Local-transactional | Local pack (thin: 5–48 reviews in Encinitas) + EMDs | **City page** | appliance repair encinitas / escondido | ≈4,000 (all cities except San Diego) |
| 6 | Symptom | Informational → diagnostic | AIO + PAA + YouTube/Reddit/manufacturer; sometimes a local pack | **Guide** | dishwasher not draining, dryer not heating | ≈2,100 est. (appliance) |
| 7 | Error code | Informational (urgent) | AIO + Reddit/YouTube + repair firms ranking nationally | **Code library** by brand×appliance | lg washer oe code, bosch e24 | ≈1,100 est. |
| 8 | Cost | Commercial investigation | Out-of-town cost pages + PAA + local pack | **Cost hub + cost guides** | appliance repair cost, refrigerator repair cost | low SD volume; high AIO value |
| 9 | Repair vs replace / lifespan | Commercial investigation | AIO (Consumer Reports, Bob Vila, a dealer) + PAA + local pack | **Decision guides** | 50/50 rule, how long do refrigerators last | ≈280 est. |
| 10 | San Diego local-info | Informational | Reddit + AIO | **Local explainers** | does san diego have hard water | unknown (small) |
| 11 | HVAC service | Local-transactional (seasonal) | LSA (8 ads, 80–7,800 reviews) + local pack + directories | **HVAC service pages** (gated) | ac repair san diego, furnace repair | ≈13,000 repair terms (≈18,000 incl. service, maintenance and "company" terms) |
| 12 | Navigational / other trade | n/a | n/a | **None** (FAQ answer at most) | sears appliance repair, sub zero customer service | n/a |
| 13 | Install / replace | Transactional (install) | n/a | **Excluded** | ac installation | ≈2,800 |

---

## 5. SERP evidence (Google, San Diego, mobile, 2026-12-03)

| Query | Local pack / LSA | PAA (verbatim) | AIO / organic | Implication |
|---|---|---|---|---|
| appliance repair san diego | Spark 5.0 (105), 858 Appliance 4.8 (203), Appliance Service Center 4.9 (240) | Does Sears still repair appliances? · Where is the best place to buy appliance parts online? · How much is an appliance repair service call? · Does Home Depot have appliance repair? | Organic #1: "The 5 Best Options for Appliance Repair in San Diego [2026]" (listicle) | The pack is reachable with about 100–250 reviews. Cost/fee and "Sears" answers belong in the FAQ. Get into listicles. |
| ac repair san diego | Same Day Heating, Cooling, Plumbing 4.7 (1,900); Friar's 4.9 (684); One Hour 4.9 (1,100) | How much does AC cost in San Diego? · What AC brands to stay away from? · Is air conditioning needed in San Diego? · What is the $5000 AC rule? | People also search: "Ac repair san diego cost" | HVAC pack needs 700–2,000 reviews, so organic, cost and AIO content is the realistic entry. |
| furnace repair (SD) | LSA: Bill Howe 4.8 (6,100), Anderson 4.8 (6,700), One Hour (1,100), Bob Jenson (1,600), Sherlock (4,400), ASI (7,800), John Stevenson (3,400), Peak Air (80). Pack adds Smith & Sons 5.0 (366), Guthrie 4.9 (1,700) | How to troubleshoot a home furnace? · What is the $5,000 rule for HVAC systems? | n/a | Peak Air (80 reviews) proves LSA entry is possible once licensed and verified. |
| sub zero refrigerator repair (SD) | Knowledge panel + pack: "Subzero Refrigerator Repair San Diego" 4.8 (140), "Sub-zero and Wolf appliance services" 5.0 (78), "SUB ZERO APPLIANCE REPAIR" | What is the most common refrigerator repair? · Can a Sub-Zero refrigerator be rebuilt? · How much do fridge freezer repairs cost? · Does LG have their own repair service? | Titles: "Sub-Zero Refrigerator Repair in San Diego", "Sub-Zero Repair & Service \| Same-Day San Diego Specialists" | Brand-named GBPs win (a GBP-guideline grey zone; do not copy). The site needs a deep Sub-Zero page plus "rebuild vs replace" and cost content. |
| refrigerator not cooling | No pack | How long do refrigerators typically last? · What's the average cost to repair a refrigerator? · Why is my refrigerator freezing food? · How does a refrigerator work? | AIO cites google, youtube, ifixit, whirlpool, maytag, **lbkappliance.com** (a repair company), owner.frigidaire.com | A repair company can be an AIO source. Lifespan and cost PAAs link to the decision and cost guides. |
| ac blowing warm air | n/a | Why is my AC blowing really hot air? · What is the 3 minute rule for air conditioners? · How do I reset my air conditioner? · Can AC cause sinus issues? | AIO cites carrier, lennox, reddit, youtube, airflowdesigns | Answer "3-minute rule" and "reset" explicitly on the AC guide. |
| appliance repair cost | Spark, Appliance Repair Local 4.9 (188), Appliance Service Center | Is it cheaper to repair a washing machine or get a new one? · How much is an appliance repair service call? · How much does it cost to get someone to fix a dryer? | Organic: Homeyou cost pages for Omaha, Cincinnati, Seattle, Phoenix | **No San Diego cost page exists.** Publish one with real fees. |
| repair or replace refrigerator | Pack present | Is it cheaper to repair or replace a refrigerator? · What is the 50/50 rule for appliance repair? · What is the most common problem with a refrigerator? | AIO cites consumerreports, bobvila, **donsappliances**, beaconsaves | A dealer/repair site is cited, so the 50/50 explainer is a realistic AIO target. |
| lg washer oe code | n/a | What does the "OE" error code mean on an LG front-loader washing machine? · How much does it cost to replace an LG washer drain pump? · How do I know if my washing machine drain is clogged? · How do I force my LG front load washer to drain? | AIO cites reddit, youtube, beaconsaves. Organic includes **iFixExpress (Sunrise, FL)** and "LG washing machine repair in Cedar Rapids for error code OE" | Local repair firms rank nationally for codes. Each code section must answer the four PAAs. |
| appliance repair encinitas | North County Appliance Repair 4.8 (22), Mr. Appliance 5.0 (48), Mega 4.2 (5) | How much does it cost for an appliance repairman to come out? · What is the 50/50 rule for appliance repair? · Is it worth getting appliances repaired? · Who has the best repair service for appliances? | n/a | The Encinitas pack is won with dozens of reviews, not thousands. Encinitas is a top-4 explicit-demand city. |

**AIO playbook derived from these SERPs** (applies to every guide and to the cost and FAQ pages):
- Answer the query in the **first 40–60 words**. Use a **table of causes**, ordered by likelihood with a DIY / pro split, plus numbered steps. Give **stated numbers** (fees, lifespans, temperatures), original photos, a "when to call a technician" box with a safety note, and FAQPage markup that uses the exact PAA wording above.
- Every guide ends with a scoped CTA to the matching service or brand page, and links to the city page only where the job log proves it.

---

## 6. Keyword-to-URL map

### 6.0 Rules

1. **One primary intent per URL.** Every keyword in §3 maps to exactly one URL (below) or to the exclusion list.
2. **URL format:**
   - Lowercase, hyphenated, trailing slash, no `.html`, at most 3 levels.
   - Astro settings: `trailingSlash: 'always'` and `build.format: 'directory'`.
   - Canonical = self.
   - Netlify redirects `/*.html` to the clean URL with a 301.
3. **The home page is the San Diego page.**
   - There is no `/san-diego/` URL; it 301s to `/`.
   - GBP links to `/`.
   - "San Diego" appears in the home title, H1, intro, schema `areaServed` and footer NAP.
4. **Service pages target the bare term plus "San Diego"** in the title and H1. They do not target "near me".
5. **Brand pages own "{brand} {product} repair".** The service pages link to brand pages but do not use brand terms in their titles. Exception: brand names may appear in a service-page title as a differentiator, e.g. "Dishwasher Repair … Bosch, Miele".
6. **City pages own "appliance repair {city}"** plus the whole merged "{appliance} repair {city}" group. Service pages never put a city other than San Diego in their title.
7. **Guides are informational.** Their titles never include "San Diego" unless the topic is local (hard water, AC need, cost). They link down to service and brand pages.
8. **HVAC pages stay unpublished until the CSLB licence exists.** At that point, update the titles of the home page and of the Poway, San Marcos, Escondido and Rancho Bernardo city pages (variants are given below).
9. **Titles are ≤60 characters.** The number in parentheses after each title is its computed length. The brand is carried by the WebSite `name`/`og:site_name`, which Google uses for the site-name line. Append ` | {BRAND}` only where it still fits.

### 6.1 Core, hub and utility pages

| URL | Primary keyword (SD/mo) | Secondary keywords | Intent | Title tag | H1 | Wave |
|---|---|---|---|---|---|---|
| `/` | **appliance repair san diego** (1,000 group) | appliance repair near me (1,300); appliance repair (1,000); appliance repairman / home appliance repair san diego (grouped); appliance repair service san diego (110); best appliance repair san diego (50); appliance repair north county san diego (10); built-in & luxury appliance repair (hub link) | Local-transactional | Appliance Repair in San Diego \| Luxury & Everyday Brands (56) · after CSLB: Appliance & AC Repair in San Diego \| Repair-Only Service (56) | Appliance repair in San Diego and North County · after CSLB: Appliance and AC repair in San Diego and North County | Launch |
| `/services/` | appliance repair service (170) | appliance service (30); appliance repair company (30) | Navigational hub | Appliance Repair Services in San Diego \| What We Fix (52) | What we repair | Launch |
| `/brands/` | appliance repair by brand (no volume) | samsung repair (90); lg appliance repair (90); ge appliance repair (90); long-tail luxury brands ≤10 each (Gaggenau, Bertazzoni, Liebherr, Perlick, U-Line, Scotsman, BlueStar, La Cornue, ZLINE, Asko, Smeg) | Navigational hub | Appliance Brands We Repair in San Diego (39) | Brands we repair | Launch |
| `/service-areas/` | appliance repair north county (30) | appliance repair north county san diego (10); San Diego neighbourhood list (Pacific Beach 30, Mira Mesa 10, Scripps Ranch 10, Point Loma 10, Clairemont, University City) | Navigational hub | Service Areas: San Diego & North County Appliance Repair (56) | Where we work: San Diego and North County | Launch |
| `/appliance-repair-cost/` | appliance repair cost (US 720; SD 10) | appliance repair service call cost / fee (autocomplete); appliance diagnostic fee (10); washer repair cost (40 / US 5,400); dryer repair cost (30 / US 3,600); dishwasher repair cost (20 / US 2,400); oven repair cost (10 / US 720); stove repair cost (10); ice maker repair cost (10); appliance repair no diagnostic fee | Commercial investigation | Appliance Repair Cost in San Diego: Fees & Price Ranges (55) | How much does appliance repair cost in San Diego? | Launch |
| `/faq/` | (PAA set) | How much is an appliance repair service call? · Does Sears still repair appliances? · Does Home Depot have appliance repair? · What is the 50/50 rule? · Is it worth getting appliances repaired? · Who has the best repair service for appliances? | Informational | Appliance Repair FAQ: Fees, Warranty & Scheduling (49) | Frequently asked questions | Launch |
| `/guides/` | appliance troubleshooting (hub) | error codes hub link; cost and decision guides | Informational hub | Appliance Repair Guides & Error Codes for Homeowners (52) | Repair guides, error codes and cost guides | Wave 2 |
| `/reviews/` | {BRAND} reviews | appliance repair san diego reviews (10); …yelp (10) | Navigational / trust | `Reviews \| {BRAND}` | `[CLIENT FACT: rating]` from `[CLIENT FACT: count]` customer reviews | Launch |
| `/about/` | {BRAND} | BHGS registration `[CLIENT FACT]`; CSLB `[CLIENT FACT]` | Trust | `About {BRAND} \| Independent Appliance Repair` | About {BRAND} | Launch |
| `/contact/` | {BRAND} phone | book appliance repair | Transactional | `Book a Repair \| {BRAND}` | Book an appliance repair | Launch |
| `/privacy/`, `/terms/` | n/a | n/a | n/a | `Privacy Policy \| {BRAND}` | Privacy policy | Launch |

### 6.2 Appliance service pages

| URL | Primary keyword (SD/mo) | Secondary keywords | Intent | Title tag | H1 | Wave |
|---|---|---|---|---|---|---|
| `/refrigerator-repair/` | **refrigerator repair san diego** (390 group incl. fridge / freezer repair san diego) | refrigerator repair (1,000); refrigerator repair near me \| fridge repair near me (880); fridge repair (170); freezer repair (210); freezer repair near me (40); built in refrigerator repair (10); emergency refrigerator repair (10); refrigerator repair cost (50 → cost guide) | Local-transactional | Refrigerator Repair in San Diego \| Fridge & Freezer (51) | Refrigerator and freezer repair in San Diego | Launch |
| `/ice-maker-repair/` | **ice maker repair** (320) | ice maker repair near me (40); ice maker repair san diego (10); sub zero ice maker repair (50 → brand page); undercounter ice maker repair (U-Line, Scotsman); ice maker repair cost (10) | Local-transactional | Ice Maker Repair in San Diego \| Built-In & Undercounter (55) | Ice maker repair in San Diego | Launch (if undercounter units confirmed; else a section of the fridge page) |
| `/washer-repair/` | **washing machine repair** (1,300) + washer repair san diego (110) | washing machine repair san diego \| washer and dryer repair san diego (110); washer repair (260); washer repair near me (210); washing machine repair near me (110); washer and dryer repair (70); washer and dryer repair near me (50); washer repair cost (40) | Local-transactional | Washer Repair in San Diego \| Washing Machine Service (52) | Washing machine repair in San Diego | Launch |
| `/dryer-repair/` | **dryer repair** (720) + dryer repair san diego (in appliance SD group) | dryer repair near me (260); gas dryer repair; dryer repair cost (30); *dryer vent cleaning (1,300 / 480 / 390) only if offered: then a section here or its own page* | Local-transactional | Dryer Repair in San Diego \| Gas & Electric Dryers (49) | Dryer repair in San Diego | Launch |
| `/dishwasher-repair/` | **dishwasher repair san diego** (110) | dishwasher repair (720); dishwasher repair near me (110); panel-ready dishwasher repair; dishwasher repair cost (20) | Local-transactional | Dishwasher Repair in San Diego \| Bosch, Miele & More (52) | Dishwasher repair in San Diego | Launch |
| `/oven-repair/` | **oven repair** (260) + oven repair san diego (grouped) | oven repair near me (70); wall oven repair (10); steam oven repair, speed oven, warming drawer (autocomplete); oven repair cost (10) | Local-transactional | Oven Repair in San Diego \| Wall, Range & Steam Ovens (52) | Oven repair in San Diego | Launch |
| `/stove-cooktop-repair/` | **gas stove repair** (320) + stove repair san diego \| range repair san diego (20) | stove repair (90); stove \| range repair near me (50); gas stove repair near me (20); induction cooktop repair (30); cooktop repair (10); range repair (10); rangetop / dual fuel range repair (autocomplete); range hood repair (10); stove repair cost (10) | Local-transactional | Stove, Range & Cooktop Repair in San Diego (42) | Stove, range and cooktop repair in San Diego | Launch |
| `/luxury-appliance-repair/` | **luxury appliance repair** \| high end appliance repair (10 each) | built in refrigerator repair (10 / near me 10); panel-ready / integrated refrigerator repair (autocomplete); wine column repair; warming drawer repair; steam oven repair; links to every luxury brand page; long-tail brands (Gaggenau, Liebherr, Perlick, BlueStar, La Cornue…) | Commercial / transactional | Built-In & Luxury Appliance Repair in San Diego (47) | Built-in and luxury appliance repair in San Diego | Launch |
| `/microwave-repair/` | **microwave repair** (480) | microwave repair near me (70); microwave repair san diego (30); built-in / drawer microwave | Local-transactional | Microwave Repair in San Diego \| Built-In & Drawer Models (56) | Built-in microwave repair in San Diego | Wave 3, **owner decision** |
| `/wine-cooler-repair/` | **wine fridge repair** (20) | wine cooler repair (10); wine fridge / cooler repair near me (10 / 10); wine cooler repair san diego (10); sub zero wine cooler repair (10) | Local-transactional | Wine Cooler & Wine Fridge Repair in San Diego (45) | Wine cooler repair in San Diego | Wave 3, **owner decision** (until then a section of the luxury hub) |
| `/dryer-vent-cleaning/` | **dryer vent cleaning** (1,300) | dryer vent cleaning near me (480); dryer vent cleaning san diego (390) | Local-transactional | Dryer Vent Cleaning in San Diego \| Lint & Airflow Fix (53) | Dryer vent cleaning in San Diego | **Owner decision** (the audit says "not confirmed") |
| `/garbage-disposal-repair/` | **garbage disposal repair** (720) | garbage disposal repair near me (20); san diego (20) | Local-transactional | Garbage Disposal Repair in San Diego (36) | Garbage disposal repair in San Diego | **Owner decision** (often a plumbing job) |

### 6.3 Brand pages

Every brand page carries:
- Product-line sections, each with an H2 per product (e.g. "Samsung washer repair").
- Model-family notes and the top error codes, linked to the code library.
- Typical failures `[from job log]`.
- Parts sourcing `[CLIENT FACT]`.
- A no-affiliation disclaimer (no "authorized" unless true).

| URL | Primary keyword (SD/mo) | Secondary keywords | Intent | Title tag | H1 | Wave |
|---|---|---|---|---|---|---|
| `/brands/sub-zero/` | **sub zero refrigerator repair** (210; US 12,100 L) | sub zero repair (70); sub zero repair san diego (50); sub zero ice maker repair (50); sub zero refrigerator repair san diego (40); sub zero repair near me (30); sub zero freezer repair (30); sub zero appliance repair (20); sub zero wine cooler repair (10); service light flashing / reset; not cooling / not making ice | High-ticket transactional | Sub-Zero Refrigerator Repair in San Diego (41) | Sub-Zero refrigerator, freezer and wine storage repair | Launch |
| `/brands/wolf/` | **wolf oven repair** (40; US 3,600) | wolf range \| cooktop repair (10); wolf appliance repair (10 / SD 10); wolf range repair san diego (10); wolf microwave repair (10); wolf induction cooktop repair (US 210); warming drawer; steam oven; dual fuel; oven not heating / igniting | High-ticket transactional | Wolf Oven, Range & Cooktop Repair in San Diego (46) | Wolf oven, range and cooktop repair in San Diego | Launch |
| `/brands/viking/` | **viking repair \| viking oven repair \| viking range repair** (50) | viking refrigerator repair (30; US 1,300); viking appliance repair (20); viking repair san diego (10); viking oven not heating up | High-ticket transactional | Viking Range & Refrigerator Repair in San Diego (47) | Viking range, oven and refrigerator repair in San Diego | Launch |
| `/brands/thermador/` | **thermador dishwasher repair** (70) + **thermador oven repair** (70) | thermador refrigerator repair (30); thermador appliance repair (20); thermador range repair (20); thermador repair san diego (10); cooktop repair (US 1,000); thermador dishwasher e15 (US 210) | High-ticket transactional | Thermador Oven, Dishwasher & Fridge Repair, San Diego (53) | Thermador repair in San Diego | Launch |
| `/brands/miele/` | **miele dishwasher repair** (140; US 8,100 L) | miele repair (50); miele washer repair (30); miele repair san diego (20); miele dishwasher repair san diego (10); miele oven / steam oven repair; miele dryer repair (US 2,400); F70 / F78 / F11 codes | High-ticket transactional | Miele Dishwasher & Appliance Repair in San Diego (48) | Miele dishwasher, laundry and oven repair in San Diego | Launch |
| `/brands/dacor/` | **dacor oven repair \| dacor range repair** (40) | dacor repair (10); dacor repair san diego (10); dacor refrigerator repair (10); dacor warming drawer | Transactional | Dacor Oven & Range Repair in San Diego (38) | Dacor oven and range repair in San Diego | Launch |
| `/brands/monogram/` | **monogram appliance repair** (10) | monogram refrigerator / oven repair (10 each); ge monogram repair (10); ge monogram repair san diego (10) | Transactional | Monogram Appliance Repair in San Diego (38) | Monogram refrigerator and oven repair in San Diego | Launch |
| `/brands/fisher-paykel/` | **fisher and paykel dishwasher repair** (70) | fisher and paykel repair \| appliance repair (10); …refrigerator repair (10); DishDrawer repair | Transactional | Fisher & Paykel DishDrawer & Fridge Repair, San Diego (53) | Fisher & Paykel repair in San Diego | Launch |
| `/brands/bosch/` | **bosch dishwasher repair** (720) | bosch refrigerator repair (50); bosch oven repair (50); bosch washer repair (40); bosch dishwasher repair san diego group (40); bosch appliance repair (20); E24 / E15 / E25 codes | Commercial / transactional | Bosch Dishwasher & Appliance Repair in San Diego (48) | Bosch dishwasher and appliance repair in San Diego | Launch |
| `/brands/samsung/` | **samsung washer repair** (1,000) | samsung refrigerator repair (720); samsung dryer repair (390); samsung dishwasher repair (390); samsung oven repair (140); samsung repair (90); samsung repair near me (50); samsung appliance repair (40); 4C / SC / UE / LC codes | Commercial / transactional | Samsung Washer & Refrigerator Repair in San Diego (49) | Samsung appliance repair in San Diego | Launch |
| `/brands/lg/` | **lg refrigerator repair** (590) + lg washer repair (590) + lg dryer repair (590) | lg dishwasher repair (390); lg oven repair (110); lg appliance repair (90); lg repair (30); OE / UE / D80 codes | Commercial / transactional | LG Refrigerator, Washer & Dryer Repair in San Diego (51) | LG appliance repair in San Diego | Launch |
| `/brands/whirlpool/` | **whirlpool washer repair** (1,000) | whirlpool dishwasher repair (390); whirlpool refrigerator repair (320); whirlpool dryer repair (260); whirlpool oven repair (210); whirlpool appliance repair (30) | Commercial / transactional | Whirlpool Washer & Appliance Repair in San Diego (48) | Whirlpool appliance repair in San Diego | Launch |
| `/brands/ge/` | **ge washer repair** (390) | ge dishwasher repair (320); ge refrigerator repair (170); ge dryer repair (170); ge oven repair (90); ge appliance repair (90); GE Profile, Café | Commercial / transactional | GE, Profile & Café Appliance Repair in San Diego (48) | GE, GE Profile and Café appliance repair in San Diego | Launch |
| `/brands/kitchenaid/` | **kitchenaid dishwasher repair** (320) | kitchenaid refrigerator repair (140); kitchenaid oven repair (110); kitchenaid repair (40); kitchenaid repair san diego (30) | Commercial / transactional | KitchenAid Dishwasher & Fridge Repair in San Diego (50) | KitchenAid appliance repair in San Diego | Wave 3 |
| `/brands/maytag/` | **maytag washer repair** (720) | maytag dryer repair (170); maytag refrigerator repair (50); maytag repair near me (30) | Commercial / transactional | Maytag Washer & Dryer Repair in San Diego (41) | Maytag washer and dryer repair in San Diego | Wave 3 (earlier if job mix supports it) |
| `/brands/frigidaire/` | **frigidaire refrigerator repair** (390) | frigidaire oven repair (110); frigidaire repair (10) | Commercial / transactional | Frigidaire Refrigerator & Oven Repair in San Diego (50) | Frigidaire refrigerator and oven repair in San Diego | Wave 3 |
| `/brands/jennair/` | **jennair oven repair** (20) | jennair appliance repair (10); jennair refrigerator repair (10) | Transactional | JennAir Oven & Refrigerator Repair in San Diego (47) | JennAir appliance repair in San Diego | Wave 3 |
| `/brands/kenmore/` | **kenmore washer repair** (210) | kenmore dryer repair (110); kenmore refrigerator repair (70) | Commercial / transactional | Kenmore Washer, Dryer & Fridge Repair in San Diego (50) | Kenmore appliance repair in San Diego | **Owner decision** |

### 6.4 City pages

**Launch set: 10 cities**, the audit's primary list minus Solana Beach, plus Poway and San Marcos (both have demand). Escondido, Oceanside and Vista follow if the owner confirms coverage (they sit at the ~30-mile boundary, audit §2). Every city page must pass the §7.4 gate before it ships.

| URL | Primary keyword (SD/mo) | Secondary keywords | Intent | Title tag | H1 | Wave |
|---|---|---|---|---|---|---|
| `/service-areas/la-jolla/` | **appliance repair la jolla** (90 group incl. refrigerator / washer / dishwasher repair la jolla) | oven repair la jolla (10); hvac la jolla (40, post-CSLB); ac repair la jolla (10); sub zero / wolf (implicit); 92037 | Local-transactional | Appliance Repair in La Jolla \| Built-In & Luxury Brands (55) | Appliance repair in La Jolla | Launch |
| `/service-areas/del-mar/` | **appliance repair del mar** (40) | refrigerator repair del mar (50); dishwasher repair del mar (30); hvac del mar (10); Solana Beach section; 92014 | Local-transactional | Appliance Repair in Del Mar & Solana Beach (42) (if Solana is merged) | Appliance repair in Del Mar and Solana Beach | Launch |
| `/service-areas/rancho-santa-fe/` | **appliance repair rancho santa fe** (40) | refrigerator repair rancho santa fe (30); hvac rancho santa fe (20); Fairbanks Ranch and Santaluz sections; 92067 / 92091 | Local-transactional | Appliance Repair in Rancho Santa Fe \| Sub-Zero, Wolf (52) | Appliance repair in Rancho Santa Fe | Launch |
| `/service-areas/encinitas/` | **appliance repair encinitas** (260 group incl. washer / dryer repair encinitas) | refrigerator \| dishwasher repair encinitas (70); oven repair encinitas (30); ac repair encinitas (40); hvac encinitas (40); Cardiff (appliance 10, dishwasher 10, oven 10), Leucadia and Olivenhain sections; 92024 / 92007 | Local-transactional | Appliance Repair in Encinitas, Cardiff & Leucadia (49) | Appliance repair in Encinitas, Cardiff and Leucadia | Launch |
| `/service-areas/carlsbad/` | **appliance repair carlsbad** (90) | refrigerator repair carlsbad (30); washer \| dryer repair carlsbad (10); dishwasher repair carlsbad (10); hvac carlsbad (90); ac repair carlsbad (70); La Costa, Aviara and Bressi Ranch sections `[if jobs]` | Local-transactional | Appliance Repair in Carlsbad, CA \| Fridge, Washer, Oven (55) | Appliance repair in Carlsbad | Launch |
| `/service-areas/carmel-valley/` | **appliance repair carmel valley** (30) | refrigerator repair carmel valley (10); ac repair carmel valley (10); Torrey Hills, Pacific Highlands Ranch and Sorrento Valley sections; 92130 | Local-transactional | Appliance Repair in Carmel Valley, San Diego (92130) (52) | Appliance repair in Carmel Valley | Launch |
| `/service-areas/rancho-bernardo/` | **appliance repair rancho bernardo** (30) | ac repair rancho bernardo (20); hvac rancho bernardo (20); furnace repair rancho bernardo (10); 4S Ranch, Santaluz-adjacent, Carmel Mountain and Sabre Springs sections; 92127 / 92128 | Local-transactional | Appliance Repair in Rancho Bernardo & 4S Ranch (46) · after CSLB: Appliance & AC Repair in Rancho Bernardo & 4S Ranch (51) | Appliance repair in Rancho Bernardo and 4S Ranch | Launch |
| `/service-areas/rancho-penasquitos/` | **appliance repair rancho penasquitos** (10) | ac repair rancho penasquitos (10); "PQ"; 92129 | Local-transactional | Appliance Repair in Rancho Peñasquitos, San Diego (49) | Appliance repair in Rancho Peñasquitos | Launch |
| `/service-areas/poway/` | **appliance repair poway** (170 group incl. washer / dryer repair poway) | refrigerator repair poway (40); dishwasher repair poway (30); ac repair poway (90); hvac poway (40); furnace repair poway (10); 92064 | Local-transactional | Appliance Repair in Poway, CA \| Fridge, Washer, Oven (52) · after CSLB: Appliance & AC Repair in Poway, CA (34) | Appliance repair in Poway | Launch |
| `/service-areas/san-marcos/` | **appliance repair san marcos** (140) | refrigerator repair san marcos (90); washer repair san marcos (40); dryer repair san marcos (40); ac repair san marcos (170); hvac san marcos (50); furnace repair san marcos (50); San Elijo Hills section `[if jobs]`; 92069 / 92078 | Local-transactional | Appliance Repair in San Marcos, CA & San Elijo Hills (52) · after CSLB: Appliance & AC Repair in San Marcos, CA (39) | Appliance repair in San Marcos | Launch |
| `/service-areas/escondido/` | **appliance repair escondido** (260 group incl. washer / dryer / oven repair escondido) | refrigerator repair escondido (30); dishwasher repair escondido (10); sub zero repair escondido (10); ac repair escondido (140); hvac escondido (140) | Local-transactional | Appliance Repair in Escondido, CA \| Fridge, Washer, Oven (56) | Appliance repair in Escondido | **Owner decision** |
| `/service-areas/oceanside/` | **appliance repair oceanside** (260 group incl. washer / dryer repair oceanside) | refrigerator repair oceanside (30); dishwasher repair oceanside (10); ac repair oceanside (170); hvac oceanside (140); furnace repair oceanside (20) | Local-transactional | Appliance Repair in Oceanside, CA \| Fridge, Washer, Oven (56) | Appliance repair in Oceanside | **Owner decision** |
| `/service-areas/vista/` | **appliance repair vista** (140) | washer \| dryer repair vista (10); refrigerator / dishwasher / oven repair vista (10 each); hvac vista (70); ac repair vista (50) | Local-transactional | Appliance Repair in Vista, CA \| Fridge, Washer, Oven (52) | Appliance repair in Vista | **Owner decision** (the audit only covers "South Vista") |
| `/service-areas/solana-beach/` | appliance repair solana beach (<10) | n/a | Local-transactional | Appliance Repair in Solana Beach, CA (36) | Appliance repair in Solana Beach | **Only with proof** (≥5 completed jobs plus reviews); otherwise a section of the Del Mar page |

**Merged sub-areas** (sections with their own H2, never their own URL):
- Encinitas page: Cardiff, Leucadia, Olivenhain.
- Carmel Valley page: Torrey Hills, Pacific Highlands Ranch, Sorrento Valley (residential only; the audit notes no commercial work).
- Rancho Santa Fe page: Fairbanks Ranch, Santaluz.
- Rancho Bernardo page: 4S Ranch, Carmel Mountain Ranch, Sabre Springs.
- Rancho Peñasquitos page: Torrey Highlands.
- `/service-areas/` index, under "City of San Diego neighbourhoods": Pacific Beach, Clairemont, University City / UTC, Mira Mesa, Scripps Ranch, Point Loma. No pages. Their demand is ≤30 each, and the home page is the San Diego page.

### 6.5 Symptom guides (`/guides/…`)

| URL | Primary keyword (US/mo) | Secondary keywords | SD est. | Title tag | H1 | Wave |
|---|---|---|---|---|---|---|
| `/guides/dishwasher-not-draining/` | dishwasher not draining (18,100) | dishwasher won't drain (4,400); why is my dishwasher not draining (2,900); not pumping out water (1,900); how to fix (480); not fully draining (320) | ≈285 | Dishwasher Not Draining? Causes and Step-by-Step Fixes (54) | Dishwasher not draining: causes and fixes | Wave 2 |
| `/guides/dryer-not-heating/` | dryer not heating (9,900) | dryer not getting hot (6,600); why is my dryer not getting hot (3,600); not heating up (1,900); won't heat (1,000); gas vs electric | ≈240 | Dryer Not Heating? Gas & Electric Causes and Fixes (50) | Dryer not heating: gas and electric causes | Wave 2 |
| `/guides/refrigerator-not-cooling/` | refrigerator not cooling (9,900 group) | why is my fridge not cooling (3,600); not cooling but freezer is (1,900); not cold enough (1,900); not working but freezer is (1,600); how to fix (880); PAA "Why is my refrigerator freezing food?" | ≈215 | Refrigerator Not Cooling? Causes, Fixes & When to Call (54) | Refrigerator not cooling: what to check first | Wave 2 |
| `/guides/ice-maker-not-working/` | ice maker not making ice (6,600) | samsung ice maker not working (8,100, H2); ice maker not working (3,600); refrigerator not making ice (1,300); sub zero ice maker not working (720, H2) | ≈205 | Ice Maker Not Working? Samsung, Sub-Zero & Built-In Fixes (57) | Ice maker not making ice: causes and fixes | Wave 2 |
| `/guides/washer-not-draining/` | washing machine not draining (8,100) | washer not draining (2,900); why is my washer not draining (2,900); not draining water (1,900); not draining all the way (390) | ≈165 | Washer Not Draining? Pump, Filter & Hose Fixes (46) | Washing machine not draining: causes and fixes | Wave 2 |
| `/guides/washer-not-spinning/` | washer not spinning (5,400) | washer won't spin (3,600); how to fix (720); lid lock / unbalanced load | ≈95 | Washer Not Spinning? Causes and Fixes by Washer Type (52) | Washer not spinning: causes and fixes | Wave 2 |
| `/guides/refrigerator-leaking-water/` | refrigerator leaking water (4,400) | why is my refrigerator leaking water (2,900); leaking inside (1,900); dripping inside (1,000); from bottom (720) | ≈110 | Refrigerator Leaking Water? Inside & Underneath Fixes (53) | Refrigerator leaking water: inside, under or behind | Wave 2 |
| `/guides/dishwasher-leaking/` | dishwasher leaking (2,900) | leaking from bottom (2,900); from bottom of door (1,900); why is my dishwasher leaking (720) | ≈85 | Dishwasher Leaking? Door, Bottom & Hose Causes (46) | Dishwasher leaking: where the water comes from | Wave 2 |
| `/guides/oven-not-heating/` | oven not heating up (2,400) | gas oven not heating (1,000); oven won't heat up (880); why is my oven not heating up (880); wolf / viking / thermador oven not heating (H2s) | ≈70 | Oven Not Heating Up? Gas, Electric & Wall Oven Causes (53) | Oven not heating: gas, electric and wall ovens | Wave 2 |
| `/guides/gas-stove-not-lighting/` | gas stove not lighting (1,300) | …but clicking (720); stove burner not working (390); electric stove burner not working (590); stove not lighting (260) | ≈35 | Gas Stove Not Lighting? Igniter & Burner Fixes (46) | Gas stove burner not lighting: causes and fixes | Wave 2 |
| `/guides/dryer-not-drying/` | dryer not drying (4,400) | not drying clothes (2,900); why… (2,400); takes forever / too long (720 / 590); **dryer vent** (links to the vent page if offered) | ≈140 | Dryer Not Drying Clothes? Airflow, Heat & Sensor Fixes (54) | Dryer not drying: causes and fixes | Wave 3 |
| `/guides/dryer-wont-start/` | dryer won't turn on (2,900) | dryer won't start (2,400); not turning on (1,600); not spinning (3,600, H2) | ≈80 | Dryer Won't Start or Spin? Causes and Fixes (43) | Dryer won't start or spin | Wave 3 |
| `/guides/dishwasher-not-cleaning/` | dishwasher not cleaning (4,400) | dishwasher smells (3,600); smells bad (2,900); not cleaning well (1,000); hard-water film (links to the hard-water guide) | ≈125 | Dishwasher Not Cleaning or Smells? Fixes That Work (50) | Dishwasher not cleaning well (or smells) | Wave 3 |
| `/guides/washer-leaking/` | washer leaking from bottom (4,400) | washer leaking (2,400); leaking water (1,900); lg washer leaking (1,000 / 590) | ≈100 | Washer Leaking From the Bottom? Causes and Fixes (48) | Washer leaking: causes and fixes | Wave 3 |
| `/guides/freezer-not-freezing/` | freezer not freezing (2,900) | why is my freezer not freezing (1,300); freezer frosting up (1,300); freezer not cold enough (1,000) | ≈70 | Freezer Not Freezing? Frost, Fans & Defrost Fixes (49) | Freezer not freezing: causes and fixes | Wave 3 |

### 6.6 Error-code libraries (`/guides/error-codes/…`)

There is one page per brand×appliance, with one H2 per code: meaning → DIY checks → when it is a part → typical repair `[CLIENT FACT: price range]`. A code gets its own page only once it has ≥5,000 US/mo **and** the library page ranks top 10 for it. LG D80 and LG OE/UE are the likely first spin-outs.

| URL | Primary keyword (US/mo) | Secondary keywords | Title tag | H1 | Wave |
|---|---|---|---|---|---|
| `/guides/error-codes/` | appliance error codes (hub) | links to all libraries | Appliance Error Codes: LG, Samsung, Bosch, Sub-Zero (51) | Appliance error codes, explained | Wave 2 |
| `/guides/error-codes/lg-washer/` | lg washer oe code (9,900) | UE (9,900); LE (5,400); IE (5,400); CL (4,400); dE (1,300); tCL (880); PE (480) | LG Washer Error Codes: OE, UE, LE, IE, CL & dE Fixes (52) | LG washer error codes | Wave 2 |
| `/guides/error-codes/lg-dryer/` | lg dryer d80 code (12,100 L) | D90 (2,900); CL (1,000); nP (590); D95 (480) | LG Dryer Error Codes: D80, D90, D95, CL & nP (44) | LG dryer error codes | Wave 2 |
| `/guides/error-codes/samsung-washer/` | samsung washer 4c code (8,100) | SC (8,100 L); UE (1,300); dC (1,300); Ub (720); LC (590); OE (590); Sud | Samsung Washer Error Codes: 4C, SC, UE, dC, Ub & Sud (52) | Samsung washer error codes | Wave 2 |
| `/guides/error-codes/bosch-dishwasher/` | bosch dishwasher e24 (4,400) | E15 (4,400); E25 (1,300); E22 (480); H01 (320); E09 (140); Thermador shares the platform | Bosch Dishwasher Error Codes: E24, E15, E25, E22 Fixes (54) | Bosch dishwasher error codes | Wave 2 |
| `/guides/error-codes/sub-zero/` | sub zero service light flashing (n/a) | sub zero error code 40 1 40 / 24 / 95 2 00 / EC; service light reset (650, 695, 632, 642, 700TC) | Sub-Zero Service Light & Error Codes: What They Mean (52) | Sub-Zero service light and error codes | Wave 2 |
| `/guides/error-codes/wolf/` | wolf oven error code 4910 (n/a) | 3311; 6120; 6020; 3312; "4910 reset button" | Wolf Oven Error Codes: 4910, 3311, 6120 & 6020 (46) | Wolf oven error codes | Wave 2 |
| `/guides/error-codes/miele-dishwasher/` | miele dishwasher fault f70 (170 L) | F78 (170); F11 (140); F24 (70); F14 (70); F51; "error lights" | Miele Dishwasher Fault Codes: F70, F78, F11 & F24 (49) | Miele dishwasher fault codes | Wave 2 |
| `/guides/error-codes/lg-dishwasher/` | lg dishwasher ae code (4,400) | CL (2,400); bE (2,400); OE (1,300); HE (390); nE (210) | LG Dishwasher Error Codes: AE, OE, bE, HE & nE (46) | LG dishwasher error codes | Wave 3 |
| `/guides/error-codes/samsung-dishwasher/` | samsung dishwasher lc code (6,600) | OC (1,300); 4C (720); SC; LE; blinking lights | Samsung Dishwasher Error Codes: LC, OC, 4C & HE (47) | Samsung dishwasher error codes | Wave 3 |
| `/guides/error-codes/samsung-dryer/` | samsung dryer dc code (1,600 L) | HC (1,300); CL9 (590); 3C (260); 9C1 (260) | Samsung Dryer Error Codes: dC, HC, 9C1, 3C & CL9 (48) | Samsung dryer error codes | Wave 3 |
| `/guides/error-codes/whirlpool-washer/` | whirlpool duet washer f21 code (720 L) | Sd (590); 5d (590); F20 (320); F9E1 (140) | Whirlpool Washer Error Codes: F21, F9E1, Sd & 5d (48) | Whirlpool washer error codes | Wave 3 |

### 6.7 Cost, decision and local explainer guides

| URL | Primary keyword | Secondary keywords | Intent | Title tag | H1 | Wave |
|---|---|---|---|---|---|---|
| `/guides/refrigerator-repair-cost/` | refrigerator repair cost (SD 50; US 3,600) | compressor replacement cost (SD 20; US 1,600); how much does it cost to fix a refrigerator (320); fridge repair costs average (260); is it worth repairing a refrigerator (140) | Commercial investigation | Refrigerator Repair Cost in San Diego: Parts & Labor (52) | Refrigerator repair cost in San Diego | Wave 2 |
| `/guides/sub-zero-repair-cost/` | sub zero repair cost (SD 10) | sub zero refrigerator repair cost (10); PAA "Can a Sub-Zero refrigerator be rebuilt?"; how long do sub zero refrigerators last (US 320); sealed-system repair vs replacement | Commercial investigation | Sub-Zero Repair Cost: Sealed System, Ice Maker & More (53) | What Sub-Zero repairs cost, and when a rebuild makes sense | Wave 2 |
| `/guides/repair-or-replace-appliance/` | repair or replace refrigerator (US 110) | 50/50 rule (PAA ×2); repair or replace dishwasher (140); is it worth repairing a washing machine / dryer / dishwasher (autocomplete); is it cheaper to repair a washing machine… (PAA) | Commercial investigation | Repair or Replace an Appliance? The 50/50 Rule Explained (56) | Repair or replace? Using the 50/50 rule | Wave 2 |
| `/guides/appliance-lifespan/` | how long do dishwashers last (US 9,900) | refrigerators (8,100); washers (3,600); dryers (3,600); sub zero (320); PAA "How long do refrigerators typically last?" | Informational | How Long Do Appliances Last? Fridge, Washer, Dishwasher (55) | How long appliances last, and what shortens their life | Wave 2 |
| `/guides/san-diego-hard-water-appliances/` | does san diego have hard water (autocomplete) | dishwasher hardness setting; ice maker scale; washer / steam-oven descaling; water softener brine rules | Local informational | San Diego Hard Water: Settings for Dishwashers & Ice Makers (59) | San Diego's hard water and your appliances | Wave 2 |
| `/guides/coastal-salt-air-appliances/` | ac condenser corrosion (autocomplete) | salt air corrosion appliances; outdoor refrigerator / grill corrosion `[if serviced]`; condenser coil corrosion protection (AC section after CSLB) | Local informational | Salt Air and Your Appliances: Coastal San Diego Guide (53) | Salt air, corrosion and coastal appliances | Wave 3 |

### 6.8 HVAC wave (publish only after the CSLB licence is confirmed)

| URL | Primary keyword (SD/mo) | Secondary keywords | Intent | Title tag | H1 |
|---|---|---|---|---|---|
| `/hvac-repair/` | **hvac repair san diego** (260) + hvac san diego (1,000) | hvac repair (720); hvac repair near me (590); hvac company san diego (480); hvac service san diego (90); heating and cooling san diego (140); heating and air conditioning san diego (50); best hvac company san diego (110); thermostat repair (50) and nest thermostat repair (50) as a section; HVAC brand block | Local-transactional | HVAC Repair in San Diego \| AC, Furnace & Heat Pump (50) | HVAC repair in San Diego (repair only, no system sales) |
| `/ac-repair/` | **ac repair san diego** (720) | ac repair (2,900); ac repair near me (2,400); ac service (480) / near me (480) / san diego (170); emergency ac repair (170, only if true); 24 hour ac repair (50, only if true); ac maintenance (590, if tune-ups are offered); best ac repair san diego (20); daikin ac repair (140); carrier ac repair (40) | Local-transactional | AC Repair in San Diego \| Air Conditioner Repair (47) | Air conditioner repair in San Diego |
| `/furnace-repair/` | **furnace repair san diego \| heating repair san diego** (210) | furnace repair (880); furnace repair near me (880); heating \| heater repair (390); …near me (390); emergency furnace repair (70); goodman (90) / lennox (50) / rheem (30) furnace repair | Local-transactional | Furnace & Heater Repair in San Diego (36) | Furnace and heater repair in San Diego |
| `/heat-pump-repair/` | **heat pump repair** (260) | heat pump repair near me (210); heat pump repair san diego (40); heat pump vs ac in san diego (autocomplete) | Local-transactional | Heat Pump Repair in San Diego \| Heating & Cooling (49) | Heat pump repair in San Diego |
| `/mini-split-repair/` | **mini split repair** (170) | mini split repair near me (20); mini split repair san diego (10); daikin mini split repair (90); mitsubishi mini split repair (40); lg mini split repair (20); fujitsu ac repair (30) | Local-transactional | Mini Split Repair in San Diego \| Ductless AC Service (52) | Ductless mini-split repair in San Diego |
| `/guides/ac-repair-cost/` | ac repair cost (70; US 5,400) | ac compressor replacement cost (140; US 18,100); ac capacitor replacement cost (110; US 14,800); ac unit replacement cost (90); how much is ac repair (US 720); freon recharge cost (10; US 390); "ac repair san diego cost" (related search) | Commercial investigation | AC Repair Cost in San Diego: Capacitor, Compressor & More (57) | AC repair cost in San Diego |
| `/guides/furnace-repair-cost/` | furnace repair cost (20; US 3,600) | hvac repair cost (20; US 2,400); furnace replacement cost (70); hvac service call cost (10); heat pump repair cost (US 390); mini split repair cost (US 140); thermostat repair cost (US 210) | Commercial investigation | Furnace & Heating Repair Cost in San Diego (42) | Furnace and heating repair cost in San Diego |
| `/guides/repair-or-replace-ac/` | what is the $5000 rule for hvac (PAA) | when to replace furnace (210); when to replace ac unit (170); how long do ac units last (8,100); how long do furnaces last (6,600); hvac cost to replace (6,600, install intent, comparison only) | Commercial investigation | Repair or Replace Your AC or Furnace? The $5,000 Rule (53) | Repair or replace your AC or furnace? |
| `/guides/do-you-need-ac-in-san-diego/` | do people have ac in san diego (autocomplete) | PAA "Is air conditioning needed in San Diego?"; heat pump vs ac in san diego; coastal vs inland heat (CEC climate zones) | Local informational | Do You Need AC in San Diego? Coast vs Inland Explained (54) | Do you need air conditioning in San Diego? |
| `/guides/ac-not-cooling/` | ac not blowing cold air (US 14,800) | ac blowing warm air (9,900); ac not cooling (6,600); running but not cooling (4,400); not cooling house (3,600); PAA "3 minute rule", "How do I reset my air conditioner?" | Informational | AC Blowing Warm Air? Why Your AC Isn't Cooling (46) | AC not cooling or blowing warm air |
| `/guides/ac-leaking-water/` | ac leaking water (US 6,600) | why is my ac leaking water (5,400); leaking inside (2,400); mini split leaking (590) | Informational | AC Leaking Water Inside? Drain Line & Coil Causes (49) | AC leaking water: causes and fixes |
| `/guides/ac-not-turning-on/` | ac not turning on (US 6,600) | outside unit not turning on (4,400); not running outside (1,600); ac tripping breaker (170) | Informational | AC Not Turning On? Thermostat, Breaker & Capacitor (50) | AC won't turn on: what to check |
| `/guides/ac-frozen-coil/` | ac frozen coil (US 4,400) | ac frozen (1,900); why is my ac freezing up (1,600); frozen outside (1,300) | Informational | Frozen AC Coil? Why It Happens and What to Do (45) | Frozen AC coil: causes and fixes |
| `/guides/furnace-blowing-cold-air/` | heater blowing cold air (US 3,600) | furnace blowing cold air (2,900); furnace not blowing hot air (1,900); furnace not turning on (3,600, H2); furnace blinking red light (1,600, H2) | Informational | Furnace Blowing Cold Air or Not Turning On? Fixes (49) | Furnace blowing cold air or not turning on |
| `/guides/thermostat-problems/` | honeywell thermostat blinking cool on (US 8,100) | thermostat not working (2,400); blank (880); "heat on" blinking (1,000); nest blinking red (390) | Informational | Thermostat Not Working? Blinking, Blank & No-Heat Fixes (55) | Thermostat not working: blinking, blank or no heat |
| `/guides/heat-pump-mini-split-problems/` | heat pump not heating (US 880) | heat pump blowing cold air (720); mini split not cooling / heating (390 / 390); daikin / fujitsu fault codes (1,300 / 1,000) | Informational | Heat Pump or Mini Split Not Heating or Cooling? Fixes (53) | Heat pump and mini-split problems |

### 6.9 Gated later pages: brand×product and service×city

**Brand×product** (`/brands/{brand}/{product}-repair/`). Wave 3 or later. Ship only when **all** of the following hold:
- (a) SD volume is ≥590 for the first tier (≥390 for the next tier listed below).
- (b) The brand page already ranks top 20 for the term but not top 5, which means a focused page is needed.
- (c) The page can carry ≥3 model-specific failure write-ups from the job log.

| Candidate | SD/mo | CPC |
|---|---|---|
| `/brands/samsung/washer-repair/` | 1,000 | $15.82 |
| `/brands/whirlpool/washer-repair/` | 1,000 | $18.31 |
| `/brands/bosch/dishwasher-repair/` | 720 | $19.55 |
| `/brands/samsung/refrigerator-repair/` | 720 | $14.84 |
| `/brands/maytag/washer-repair/` | 720 | $17.80 |
| `/brands/lg/refrigerator-repair/` | 590 | $22.75 (KD 44) |
| `/brands/lg/washer-repair/` | 590 | $23.37 |
| `/brands/lg/dryer-repair/` | 590 | $8.94 |

Next in line at 390: samsung dryer, samsung dishwasher, lg dishwasher, whirlpool dishwasher, ge washer, frigidaire refrigerator. Example titles:
- Samsung Washer Repair in San Diego | Top & Front Load (53)
- Bosch Dishwasher Repair in San Diego | E24, E15, Leaks (54)

**Service×city** (`/service-areas/{city}/{service}/`). None at launch. Candidates, all of them HVAC and therefore post-CSLB:

| Candidate | SD/mo |
|---|---|
| ac repair san marcos | 170 |
| ac repair oceanside | 170 |
| ac repair escondido | 140 |
| ac repair poway | 90 |
| ac repair carlsbad | 70 |

The only appliance×city terms ≥50 are refrigerator repair san marcos (90), refrigerator \| dishwasher repair encinitas (70) and refrigerator repair del mar (50). Google already groups these with the city page's intent, so they stay as H2 sections. The gate is in §7.6.

Example title: AC Repair in Poway, CA | Inland Heat, Repair Only (49). H1: "AC repair in Poway".

### 6.10 Prototype URL → new URL (301s)

The prototype was never indexable: robots `Disallow: /`, noindex, and the production domain never served it (audit §1.3). These redirects are therefore insurance for shared links and QA bookmarks, not equity transfer.

| Prototype | New |
|---|---|
| `/san-diego`, `/index.html` | `/` |
| `/refrigerator` | `/refrigerator-repair/` |
| `/washer-dryer` | `/washer-repair/` (with a dryer link above the fold) |
| `/dishwasher` | `/dishwasher-repair/` |
| `/oven-range-cooktop` | `/oven-repair/` |
| `/luxury-appliances`, `/premium-service-candidates` | `/luxury-appliance-repair/` |
| `/ac-repair`, `/heating-furnace` | `/ac-repair/`, `/furnace-repair/` once HVAC is live; until then `/services/` (302) |
| `/{kept-city}` (×10) | `/service-areas/{city}/` |
| `/cardiff`, `/leucadia`, `/olivenhain` | `/service-areas/encinitas/` |
| `/torrey-hills`, `/sorrento-valley`, `/pacific-highlands-ranch` | `/service-areas/carmel-valley/` |
| `/fairbanks-ranch` | `/service-areas/rancho-santa-fe/` |
| `/4s-ranch` | `/service-areas/rancho-bernardo/` |
| `/utc` and other unkept hubs | `/service-areas/` |
| `/solana-beach` | `/service-areas/del-mar/` (or its own page if the proof gate is met) |
| all 162 `/{city}-{service}-repair` | `/service-areas/{city}/` (or the parent city) |
| `/*.html` | extensionless equivalent |

Generate these lines at build time. Netlify `:placeholder` tokens match whole path segments only, so `/:city-refrigerator-repair` will not work as a pattern.

---

## 7. Doorway-page risk and how to make city pages unique

### 7.1 Google's definition (verbatim, developers.google.com/search/docs/essentials/spam-policies)

> "Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination. Examples of doorway abuse include: … Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page … Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy"

> "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. … no matter how it's created. … Using generative AI tools or other similar tools to generate many pages without adding value for users"

### 7.2 Risk assessment

| Plan | Pages with a city in the URL | Similarity evidence | Explicit search demand served | Risk |
|---|---|---|---|---|
| Prototype | 24 hubs + 162 city×service | 156 generated pages share about 70% of 5-word shingles with the city name masked; one rotating local sentence (audit §0) | 162 pages chasing combos that are mostly <10/mo, which Google merges into "appliance repair {city}" anyway | **High.** This is the textbook "pages targeted at specific … cities that funnel users to one page". |
| Competitors (doc 03 §0.6) | Dozens to 1,336 (Alpha Pro brand×appliance×city) | EZ Breezy 100%, Same Day 88%, Pacific Cool Air 70% similar | n/a | Their exposure, and an opening for us |
| **Proposed** | 10 at launch (≤13 with the boundary cities) | Target <30% masked 5-gram overlap between any two city pages; 0 service×city pages | Every launch city has measurable explicit demand (except Rancho Peñasquitos at 10, which stays because the owner lists it as a primary area and it sits next to Carmel Valley and RB) | **Low**, provided §7.4 is enforced |

### 7.3 What the keyword data says (not just the policy)

1. **Google merges the intents.** "washer repair encinitas" and "dryer repair encinitas" return the same volume and monthly series as "appliance repair encinitas" (260). The same is true for Escondido (plus oven), Oceanside, Poway, and La Jolla (refrigerator, washer and dishwasher). A searcher typing any of these gets one local result set, so one excellent city page that covers every appliance answers all of them.
2. **Most combinations are below 10/mo.** Of 912 SD keywords, the city×service combinations at ≥50 are:
   - Appliance: 3 (refrigerator in San Marcos, Encinitas and Del Mar).
   - HVAC: about 10.
3. **Sub-areas have no explicit demand.** Eleven sub-areas (plus Solana Beach) return <10 on every service. A URL for Olivenhain or 4S Ranch can only be a doorway. As an H2 on the parent page it is genuinely useful (access notes, water district, ZIP).

### 7.4 City-page uniqueness standard (the gate before a city page ships)

**Required unique blocks.** Each must contain facts specific to that city, sourced, and **not** produced by swapping the city name.

| # | Block | Content | Source |
|---|---|---|---|
| 1 | **Local job proof** | ≥3 anonymised completed jobs in that city: appliance/brand, symptom, cause found, fix, visit count, month. Plus ≥2 original photos taken there (no faces or house numbers). | `[CLIENT FACT: job log]` |
| 2 | **Local reviews** | ≥2 reviews from customers in that city, quoted with permission and linked to the GBP. No review schema on self-collected reviews, per Google's self-serving review rule. | `[CLIENT FACT]` |
| 3 | **Water** | The utility serving the city (or each part of it) and its published hardness, with the dishwasher hardness setting to use. The OMWD page says outright: "If you are setting up a dishwasher, water softener, or other appliance… these are the values you should use." | Utility CCR / water-quality page |
| 4 | **Climate and coast** | CEC Title 24 climate zone (by ZIP), coastal exposure (salt air: outdoor kitchens, condenser coils, appliance cabinets near the beach) vs inland heat (AC load, garage fridges and freezers working hard in heat) | CEC climate-zone lookup; NOAA normals |
| 5 | **Housing stock and appliance mix** | Median year built (ACS 5-year table **B25035**, by ZIP/ZCTA), the typical kitchen (estate built-ins vs 1970s–90s tract vs new construction) and which brands the client actually sees there | Census ACS + job log |
| 6 | **Access and logistics** | Gated-community check-in, HOA work-hour rules, parking/loading notes, typical arrival window from the dispatch origin | `[CLIENT FACT]` + HOA rules where public |
| 7 | **Local Q&A** | 3–5 questions people in that city actually ask: city-SERP PAAs, GBP Q&A, calls | SERP + call log |
| 8 | **Coverage map and ZIPs** | ZIP list, sub-areas covered as H2s, the boundary statement | `[CLIENT FACT: service area]` |

**Templated parts are allowed** (service list, booking widget, fees, warranty) but must stay **under about 30% of the main-content words**.

**Machine checks in CI** (an Astro build step):
- Mask the city and sub-area names, then compute 5-gram shingle Jaccard similarity against every other city page. **Fail the build at >0.30.**
- Require ≥2 local photos (EXIF date, but **strip GPS before publishing**).
- Require ≥3 job entries.
- Require ≥600 main-content words, of which ≥350 sit in city-specific blocks.
- A page that fails ships `noindex` and stays out of the sitemap and nav until it passes.

**Never do any of the following:**
- City names in alt text or in footer link farms.
- A "cities we serve" grid of 30+ links on every page.
- Copying the GBP description.
- Fake "local office" addresses: a service-area business hides its address in GBP, and the site must match.

### 7.5 City fact sheet (starting data; "verify" marks items not checked in this research)

| City (page) | ZIPs (verify with USPS) | Water supplier → published hardness | Coastal vs inland | CEC climate zone | Unique angle to develop (hypothesis; confirm with job log) |
|---|---|---|---|---|---|
| La Jolla | 92037 | City of San Diego PUD → **≈16 gr/gal (276 ppm), range 16–18 gr/gal** (verified, sandiego.gov) | Coastal | 7 (verify) | Salt air near the coast; remodelled kitchens with Sub-Zero/Wolf built-ins; condo HOA/elevator rules |
| Carmel Valley | 92130 | City of San Diego PUD → ≈16 gr/gal (verified) | Near-coastal | 7 (verify) | Newer master-planned homes; covers Torrey Hills and Pacific Highlands Ranch |
| Rancho Bernardo | 92127, 92128 | City of San Diego PUD → ≈16 gr/gal (verified for the city system; confirm RB is served by it) | Inland | 10 (verify) | Inland summer heat (AC section after CSLB); covers 4S Ranch, Carmel Mountain, Sabre Springs |
| Rancho Peñasquitos | 92129 | City of San Diego PUD (verify) | Inland | verify | Tract-era housing (check ACS B25035) |
| Encinitas | 92024, 92007 | **Split:** Olivenhain MWD → **up to ≈250 ppm (≈15 gpg)** (verified, olivenhain.com); San Dieguito WD for Cardiff/Leucadia/old Encinitas (hardness: verify) | Coastal + inland (Olivenhain) | 7 (verify) | Two water districts inside one city gives different dishwasher settings by neighbourhood, a fact no template can fake |
| Del Mar (+ Solana Beach) | 92014 (+ 92075) | City of Del Mar / Santa Fe Irrigation District (verify) | Coastal | 7 (verify) | Beachfront salt air; small lots and parking |
| Rancho Santa Fe | 92067, 92091 | Santa Fe Irrigation District; parts in Olivenhain MWD (verify) | Inland of coast | verify | Estate kitchens with multiple built-ins; gated enclaves (Fairbanks Ranch, Santaluz): gate check-in |
| Carlsbad | 92008–92011 | Carlsbad MWD; parts Olivenhain MWD / Vallecitos WD (verify) | Coastal + inland | 7 (verify) | Multiple utilities; master-planned communities |
| Poway | 92064 | City of Poway (verify) | Inland | 10 (likely; verify) | Inland heat; larger lots and garage appliances |
| San Marcos | 92069, 92078 | Vallecitos WD (verify) | Inland | 10 (likely; verify) | AC searches outnumber appliance searches (170 vs 140); newer housing (San Elijo Hills) |
| Escondido | 92025–92027, 92029 | City of Escondido / Rincon del Diablo MWD (verify) | Inland | 10 (likely; verify) | Highest inland demand; at the 28–30 mi boundary (audit §2) |
| Oceanside | 92054, 92056–92058 | City of Oceanside (verify) | Coastal + inland | 7 / 10 (verify) | Highest explicit demand of any non-SD city; at the ≈30 mi boundary |
| Vista | 92081, 92083, 92084 | Vista Irrigation District (verify) | Inland | 10 (likely; verify) | Beyond the ≈31–34 mi boundary; the audit covers only "South Vista" |

San Diego County spans CEC climate zones **7, 10, 14 and 15**. Zone 7 is the coastal zone (reference station San Diego-Lindbergh). Look up each ZIP before publishing (see Appendix B).

### 7.6 Gate for any service×city or extra city page

A service×city page (`/service-areas/{city}/{service}/`) or a new city page ships only if **all** of the following hold:

1. Search Console shows **≥100 impressions per month for 3 consecutive months** for that city+service query family, **landing on the parent city page**. This shows Google wants a page for it and the parent is not satisfying it.
2. **≥5 completed jobs** of that service in that city in the job log, with ≥3 photos and ≥2 reviews mentioning the service.
3. The page passes the §7.4 similarity check against **both** the parent city page **and** the matching service page (<0.30).
4. It adds at least one fact that the parent does not have. Examples: Poway AC, the inland design-temperature effect on capacitor and compressor failures; Encinitas dishwashers, the split water districts.

---

## 8. Phasing and page counts

| Wave | When | Pages | Count | Running total |
|---|---|---|---|---|
| **Launch** | Site go-live | `/`, `/services/`, `/brands/`, `/service-areas/`, `/appliance-repair-cost/`, `/faq/`, `/reviews/`, `/about/`, `/contact/`, `/privacy/`, `/terms/` (11); 8 appliance service pages incl. the luxury hub (ice maker conditional); 13 brand pages (Sub-Zero, Wolf, Viking, Thermador, Miele, Dacor, Monogram, Fisher & Paykel, Bosch, Samsung, LG, Whirlpool, GE); 10 city pages | 42 | ≈42 |
| **Wave 2** | Weeks 2–8 | `/guides/` hub; 10 symptom guides; error-code hub + 7 libraries (LG washer, LG dryer, Samsung washer, Bosch dishwasher, Sub-Zero, Wolf, Miele dishwasher); refrigerator-repair-cost; sub-zero-repair-cost; repair-or-replace-appliance; appliance-lifespan; san-diego-hard-water-appliances | 24 | ≈66 |
| **Wave 3** | Months 3–6 | KitchenAid, Maytag, Frigidaire, JennAir (+ Kenmore if serviced); 5 more symptom guides; 4 more code libraries; coastal salt-air guide; microwave / wine cooler / dryer vent / disposal pages **if confirmed**; Escondido / Oceanside / Vista **if confirmed**; first brand×product pages **if gated in** | 15–30 | ≈80–95 |
| **HVAC wave** | When the CSLB licence is confirmed; ideally by **June** for the AC season | 5 HVAC service pages + 11 HVAC guides (§6.8); retitle home, Poway, San Marcos, RB (and Escondido/Oceanside if added); add the HVAC GBP category | 16 | ≈100–110 |
| **Gated** | Data-driven | Service×city and brand×product per §6.9 / §7.6 | n/a | n/a |

---

## 9. Tracking set (rank tracker geo-set to San Diego, mobile; plus a GBP grid)

**Appliance (launch):**
- appliance repair san diego · appliance repair · refrigerator repair san diego · refrigerator repair
- washing machine repair · washer repair san diego · dryer repair · dishwasher repair san diego · dishwasher repair
- oven repair · gas stove repair · ice maker repair
- sub zero refrigerator repair · sub zero repair san diego · wolf oven repair · viking repair · thermador dishwasher repair · miele dishwasher repair
- bosch dishwasher repair · samsung washer repair · samsung refrigerator repair · whirlpool washer repair · lg refrigerator repair · maytag washer repair
- appliance repair la jolla / del mar / rancho santa fe / encinitas / carlsbad / carmel valley / rancho bernardo / poway / san marcos
- appliance repair cost

**Guides (wave 2):** dishwasher not draining · dryer not heating · refrigerator not cooling · lg washer oe code · lg dryer d80 code · samsung washer 4c code · bosch dishwasher e24 · sub zero service light flashing · how long do refrigerators last · 50/50 rule appliance repair. Also track AIO citations for each by hand, or with a tool that records AIO sources.

**HVAC (after CSLB):** ac repair san diego · ac repair · furnace repair · hvac repair san diego · mini split repair · heat pump repair · ac repair cost · ac repair poway · ac repair san marcos.

**GBP grid:** a 7×7 grid, about 1.5 mi spacing, centred on `[CLIENT FACT: GBP pin / service-area centroid]`, for "appliance repair", "refrigerator repair", "sub zero repair", "washer repair" and, after licensing, "ac repair". Run it monthly.

---

## 10. Owner decisions and placeholders

| # | Decision | Why it matters (data) | Affects |
|---|---|---|---|
| 1 | CSLB licence status and date (C-20 class) | HVAC ≈13k SD searches/mo at $41–106 CPC; the AC season peaks Jul–Oct | §6.8, home and city titles, GBP categories |
| 2 | Serve Escondido / Oceanside / Vista? | ≈600 / 630 / 310 explicit searches/mo; together ≈1,540, almost 3× the six smallest primary areas (≈540) | 3 city pages |
| 3 | Solana Beach: real jobs and reviews? | 0 explicit volume, but an open SERP (doc 02) | Own page vs Del Mar section |
| 4 | Dryer vent cleaning? | 1,300 + 480 + 390 SD/mo, $25–38 CPC | New page or a dryer-page section |
| 5 | Garbage disposal repair? | 720 SD/mo, $46 CPC | New page |
| 6 | Built-in microwave, wine coolers, undercounter ice makers, built-in coffee systems? | 480 / 20 / 320 (incl. in-fridge) / Miele coffee machine repair 1,000 US | Wave 3 pages or hub sections |
| 7 | Which brands are actually serviced (Kenmore 390/mo, Electrolux 90, Gaggenau, Bertazzoni, Liebherr, Perlick, U-Line, Scotsman, BlueStar, La Cornue, Asko, Speed Queen, Smeg, ZLINE) | The brand page list and the luxury hub | §6.3 |
| 8 | Any manufacturer authorisation? (Sub-Zero/Wolf, Miele, Thermador…) | "authorized / certified" terms are allowed only if true (16 CCR §2751) | Brand-page titles and copy |
| 9 | Same-day, emergency or 24-hour availability | same day appliance repair 70; emergency ac repair 170 | Titles and H1s |
| 10 | AC tune-ups / maintenance offered? | ac maintenance 590 + ac service 480 | `/ac-repair/` section |
| 11 | Diagnostic fee, warranty, typical price ranges | Cost pages; AIO repeats GBP and stated fees (doc 02 §0.2) | `/appliance-repair-cost/`, cost guides, FAQ |
| 12 | GBP setup: address vs service-area business, name, categories, one GBP vs the separate install brand (audit §2) | GBP drives 70–90% of local demand (§2.2) | Home page, NAP, schema |
| 13 | Job log export (city, brand, symptom, fix, photos) | Required for the §7.4 gate | All city pages |
| 14 | Final brand name and domain | Titles and schema | Everywhere |

**Placeholders used on pages:**
- `{BRAND}`
- `[CLIENT FACT: phone]`, `[CLIENT FACT: hours]`
- `[CLIENT FACT: BHGS registration #]`, `[CLIENT FACT: CSLB #]`
- `[CLIENT FACT: diagnostic fee]`, `[CLIENT FACT: warranty]`, `[CLIENT FACT: price range for {repair}]`
- `[CLIENT FACT: same-day policy]`
- `[CLIENT FACT: rating]`, `[CLIENT FACT: review count]`
- `[CLIENT FACT: jobs completed in {city}]`, `[CLIENT FACT: service area]`
- `[CLIENT FACT: GBP pin]`

---

## Appendix A — Data files (reproducibility)

| File | Content |
|---|---|
| `docs/research/data/04-keywords-sd-dma-google-ads.tsv` | 489 Google Ads volume groups, San Diego DMA: volume, 12-month avg, CPC, competition index, monthly Nov 2025–Oct 2026, and the member keywords |
| `docs/research/data/04-keywords-us-informational-google-ads.tsv` | 668 US groups: symptoms, cost, lifespan, codes |
| `docs/research/data/04-keywords-us-labs-luxury-errorcodes.tsv` | 798 DataForSEO Labs rows (US volume, KD) for luxury brands and error codes, noise removed |
| `docs/research/data/04-keywords-google-autocomplete.txt` | 14,233 unique autocomplete suggestions (both rounds, after the noise filter) |

Scratch scripts and raw API responses are in `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/kw/`: `scripts/ac.py` (the autocomplete harvester), `scripts/seeds.py`, `scripts/listSD.py`, `scripts/listUS.py`, `*_raw.json`.

## Appendix B — Sources

- Google Search spam policies, "Doorway abuse" and "Scaled content abuse": https://developers.google.com/search/docs/essentials/spam-policies
- City of San Diego water hardness ("averages about 16 grains per gallon … 276 parts per million … range from 16 to 18 gr/gal"): https://www.sandiego.gov/public-utilities/water-quality
- Olivenhain MWD hardness ("up to about 250 PPM … approximately 15 GPG"; dishwasher setting guidance): https://www.olivenhain.com/your-water-supplies/potable-water/
- California Energy Commission, building climate zones (ZIP-to-zone tool and maps): https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/climate-zone-tool-maps-and ; Appendix B, Energy Standards climate zones (PDF): https://www.energy.ca.gov/sites/default/files/2020-06/Appendix-B_EnergyStandardsClimatZones_ada.pdf
- San Diego weather reference data (Lindbergh Field station): https://aee-san-diego.github.io/aeesd-member-resources/San-Diego-Weather-Data
- US Census ACS 5-year table B25035 (median year structure built), by ZCTA: https://data.census.gov/table?q=B25035
- 16 CCR §2751 (BHGS advertising), quoted verbatim in `02-competitors-appliance.md` §6
- Google Autocomplete endpoint: `https://suggestqueries.google.com/complete/search?client=chrome&hl=en&gl=us&q=…`
- DataForSEO (Google Ads search volume, Labs keyword ideas/suggestions/difficulty, Google SERP), accessed via Firecrawl Alexandria, 2026-12-03
