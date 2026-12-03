# 03 — Competitor teardown: HVAC / AC / heating / furnace repair, San Diego + North County

> Track 03 of the Verdant research set. Researched 2026-12-03.
> Scope: who ranks for HVAC **repair** in the client's ten service areas, and how a small, **repair-only** appliance + HVAC company can out-rank them in organic results, the local pack and AI answers.
> Client facts (name, phone, address, CSLB number, prices, warranty, reviews, hours) are **unknown**. This document never states them. Where a page needs one, it shows a `{PLACEHOLDER}`.

---

## 0. TL;DR

1. **The field is fragmented.**
   - No business site appeared in more than 15 of 32 tracked query result sets; Anderson was the most frequent.
   - Two different search indexes agree on very little. Cool Guys appeared in 6 of 12 TinyFish sets but 0 of 20 G-proxy sets. Mauzy and Coastal Comfort show the opposite pattern.
   - Nobody "owns" San Diego HVAC repair in organic search, so it is winnable.
2. **Directories own the head terms.**
   - Yelp, Reddit, Angi, Home Depot, Facebook, Thumbtack and similar sites hold **42% of G-proxy top-10 slots** (84 of 200).
   - Yelp is in **20 of 20** G-proxy result sets and ranks **#1 in 13**.
   - For "ac repair san diego" and "hvac repair san diego", 6 of the top 10 results are directories or user-generated content.
   - The client needs a website strategy *and* a directory/UGC strategy ("barnacle SEO", meaning getting listed on the sites that already rank).
3. **Every top-15 competitor sells system installs.**
   - All of them push replacements: "AC + furnace installed for as low as $11,777", "$1,500 AC trade-in credit", "installs from $7,995", "FREE water heater with new HVAC system".
   - At least three of the biggest local brands are owned by private equity or roll-up platforms: Anderson, Mauzy (Apex Service Partners) and ASI Hastings (Service Champions / CenterOak).
   - Reddit threads about San Diego HVAC are full of distrust of upselling.
   - **A repair-only company that also fixes the fridge and the dryer on the same visit has a position nobody else holds.** It should be the spine of the brand and of the copy.
4. **Precision Air (precision-ac.com, Encinitas) is the real benchmark in the client's coastal North County.**
   - Hand-built static HTML: 287–371 KB, 16–20 requests, Lighthouse mobile performance 83–91.
   - CSLB number on every page and hyper-local copy (92024, Leucadia, salt-air corrosion).
   - 572 URLs, including 35 cities × brand-repair pages. Has llms.txt.
   - Weaknesses: **Mon–Fri 8–5 only**, no appliance repair, no reviews markup, no published prices.
5. **Most rivals are heavy.**
   - Homepages and service pages weigh 1–13 MB, with 100–266 requests and 20–49 third-party hosts.
   - Lighthouse mobile performance is 26–78 for the big brands: Straight Shooter 26, One Hour 38, West Coast 38–54, Bill Howe 44, Mauzy 47–56, EZ Breezy 39–48, Airmaxx 57–58, Anderson 64–70.
   - Only light, small sites score 83 or more: Precision 83–91, Free Air 89, Kuya's 85 on its AC page, and Coastal Comfort 85. Same Day reaches 87–92 by deferring its scripts until interaction.
   - An Astro static build that stays under ~250 KB per page with zero third-party scripts before interaction would be the fastest site in the set.
6. **City pages are mostly templates.**
   - City-name-masked text similarity between two city pages: EZ Breezy **100%**, Same Day **88%**, Pacific Cool Air **70%**, Coastal Comfort **57%**.
   - Only Cool Guys, Anderson, Kuya's and Mauzy stay below 20%.
   - Google's site-reputation and helpful-content systems devalue that kind of page. The client's current preview site has the same problem (see 01-current-site-audit).
7. **Schema is a mess.**
   - Four of the big brands wrap their own review stars in a `Product` type to sneak rich results: Anderson, Mauzy, Bill Howe and Straight Shooter.
   - One Hour's Encinitas page marks up its **national** 204,087-review total.
   - Do not copy either. Correct HVACBusiness markup with areaServed, the CSLB credential and FAQPage is still uncommon (Precision, ASI, Cool Guys and Kuya's do it).
8. **Exact-match-domain lead-gen sites rank #1 for small-city queries.** Examples: expertacrepairencinitas.com, acrepairlajolla.com, acrepairsolanabeach.com. They have no licence number, no real address and template copy. A real local entity can displace them.
9. **Informational and cost queries are wide open.**
   - "ac repair cost san diego" is answered by Reddit plus cost guides from small firms.
   - Only Kuya's ($129 diagnostic, credited toward the repair) and Straight Shooter (repair price ranges) publish real numbers.
   - Transparent pricing is the cheapest differentiator available, once the client provides numbers.
10. **Caveat.** The Google local pack and AI Overviews could not be observed directly (Google blocks automated access). Organic rankings come from two independent search indexes geolocated to San Diego. Treat positions as directional.

---

## 1. Method and caveats

| Item | Detail |
|---|---|
| SERP sampling | **G-proxy** = Firecrawl search, location "San Diego, California", 20 queries (head terms + 10 city × service terms). **TinyFish** search (different index), 12 queries. One supplemental WebSearch. Top 10 recorded per query. Raw data: `serps.json`. |
| What is *not* observed | The Google Maps/local pack, AI Overviews, ads (LSA/PPC) and personalised results. Direct Google scraping was refused, so no attempt was made to bypass it. |
| Page extraction | Playwright Chromium, desktop 1440×900, through the session proxy. 42 URLs (home + AC-repair page + one city page for ~16 competitors + client preview): 37 loaded; Airmaxx returned 502 (bot block ×3) and Free Air returned a Cloudflare 520 (×2). Captured per page: title, meta, H1–H3, word counts, JSON-LD types, AggregateRating, licence/offer/guarantee text, tel links, forms, CTAs, fonts, image formats, request/byte breakdown, third-party hosts, widgets and timings. |
| Lab performance | Lighthouse 12.8.2, mobile preset (simulated throttling), one run per URL, 25 URLs, all completed. Airmaxx and Free Air loaded under Lighthouse even though they blocked Playwright. Run-to-run variance is about ±10 points: EZ Breezy home scored 39 and 48 in two runs. The proxy inflates absolute timings in the Playwright numbers; use request counts, bytes and Lighthouse scores for comparison. |
| Site architecture | robots.txt + XML sitemap crawl for 16 domains (`sitemaps.json`), URL pattern counts. |
| Duplication | 5-word shingle Jaccard between two city pages of the same template, with city names masked (`scripts/dupe.py`). 1.00 = identical apart from the city name. |
| AI readiness | `/llms.txt` fetched for 14 domains. robots.txt checked for AI-crawler rules. |
| Ownership | Public sources only (PitchBook profile pages, a portfolio page, a San Diego Business Journal article, company history pages). Attributions are as reported by those sources and were not independently confirmed. |
| Not measured | Backlink profiles, traffic, Google Business Profile categories and review velocity, ad spend. These need paid tools (Ahrefs/Semrush, Local Falcon/BrightLocal) or manual checks in a browser. |

---

## 2. SERP landscape

### 2.1 Top-10 per query

Domains are shortened (`anderson…` = andersonplumbingheatingandair.com, `onehour…` = onehourheatandair.com, `westcoast…` = westcoastheatingairsolar.com, `globalheating…` = globalheatingairconditioning.com). _Italic_ = directory / UGC / aggregator.

| # | Engine | Query | Top-10 domains in rank order (_italic_ = directory/UGC/aggregator) | Dir. slots |
|---|---|---|---|---|
| 1 | G-proxy | ac repair san diego | _yelp_, _reddit_, _reddit_, _yelp_, _quora_, ezbreezyac, samedaysd, precisiontemperature.net, anderson…, _angi_ | 6/10 |
| 2 | G-proxy | air conditioning repair san diego | _yelp_, anderson…, _reddit_, precisiontemperature.net, samedaysd, onehour…, ezbreezyac, _angi_, straightshooter.ac, _homedepot_ | 4/10 |
| 3 | G-proxy | hvac repair san diego | _reddit_, _yelp_, _facebook_, _quora_, ezbreezyac, samedaysd, _consumeraffairs_, sdair, smithandsonsheatandair, _angi_ | 6/10 |
| 4 | G-proxy | furnace repair san diego | _yelp_, heatingrepairsandiegoca, samedaysd, _thumbtack_, anderson…, _homedepot_, indoorclimatesolutions.net, _facebook_, ars, _bbb.org_ | 5/10 |
| 5 | G-proxy | heating repair san diego | _yelp_, samedaysd, anderson…, smithandsonsheatandair, _homedepot_, onehour…, _angi_, straightshooter.ac, anderson…, _youtube_ | 4/10 |
| 6 | G-proxy | heater repair san diego | _yelp_, thaheatingandair, globalheating…, onehour…, _thumbtack_, _reddit_, sdair, premoelectric, anderson…, _reddit_ | 4/10 |
| 7 | G-proxy | heat pump repair san diego | johnstevensonplumbing, _yelp_, _reddit_, _yelp_, _quora_, comfortacandheating, _reddit_, pumpman, kuyascc, _consumeraffairs_ | 6/10 |
| 8 | G-proxy | mini split repair san diego | mauzy, _yelp_, minisplitexpressac, carinihome, westcoast…, hurnmechanical, anderson…, samedaysd, comfortacandheating, comfortacandheating | 1/10 |
| 9 | G-proxy | emergency ac repair san diego | _yelp_, ezbreezyac, samedaysd, onehour…, _yelp_, westcoast…, freeairmechanical, _yelp_, evergladeheatingandair, _yelp_ | 4/10 |
| 10 | G-proxy | ac repair carlsbad ca | _thumbtack_, _yahoo_, _yelp_, precision-ac, _facebook_, _mapquest_, _todayshomeowner_, southwestheatingandac, _yelp_, _homeadvisor_ | 8/10 |
| 11 | G-proxy | furnace repair carlsbad | _yelp_, prestigioushvac, anderson…, _angi_, coastalbreezesd, kuyascc, fallbrookheating, coastalcomfortsandiego, _homedepot_, _facebook_ | 4/10 |
| 12 | G-proxy | ac repair encinitas | expertacrepairencinitas, _yelp_, mauzy, anderson…, samedaysd, calibreezehvac, acunaspolaraire, sandiegosgreenhvac, coastalcomfortsandiego, _homedepot_ | 2/10 |
| 13 | G-proxy | ac repair rancho bernardo | _yelp_, mauzy, asiheatingandair, freeairmechanical, _spotify_, _tumblr_, climateprosd, _facebook_, anderson…, acrepairranchobernardo | 4/10 |
| 14 | G-proxy | hvac repair la jolla | _yelp_, lajollahvac, acrepairlajolla, asiheatingandair, samedaysd, akkohvac, ars, westcoast…, bluediamond.tech, _yelp_ | 2/10 |
| 15 | G-proxy | ac repair la jolla | _yelp_, samedaysd, acrepairlajolla, precisiontemperature.net, _homeadvisor_, lajollahvac, asiheatingandair, fixomega, comfortacandheating, _bbb.org_ | 3/10 |
| 16 | G-proxy | ac repair del mar ca | _yelp_, precisiontemperature.net, _homedepot_, mauzy, precision-ac, straightshooter.ac, trustedsandiego…(EMD), freeairmechanical, coastalcomfortsandiego, comfortacandheating | 2/10 |
| 17 | G-proxy | hvac repair rancho santa fe | westcoast…, _yelp_, asiheatingandair, kphmechanical, _homedepot_, _bryant_, anderson…, _angi_, straightshooter.ac, _youtube_ | 5/10 |
| 18 | G-proxy | ac repair carmel valley san diego | _yelp_, coastalcomfortsandiego, sdacplumbing, bluediamond.tech, _sdlocalpros_, professionallajolla…(EMD), _whopicksup_, billhowe, pelicanheatingandair, _yelp_ | 4/10 |
| 19 | G-proxy | heater repair solana beach | precision-ac, sandiegosgreenhvac, _yelp_, coastalcomfortsandiego, acrepairsolanabeach, kuyascc, _angi_, mauzy, kphmechanical, acrepairsolanabeach | 2/10 |
| 20 | G-proxy | ac repair rancho penasquitos | _yelp_, _mapquest_, _facebook_, _yelp_, _reddit_, pelicanheatingandair, _yelp_, bluediamondplumbing.net, _instagram_, _yelp_ | 8/10 |
| 21 | TinyFish | ac repair san diego | instateservicegroup, ezbreezyac, pacificcoolair, onehour…, coolguyssd, precision-ac, sterlingairsd, progressiveairconditioning, _yelp_, samedaysd | 1/10 |
| 22 | TinyFish | hvac repair san diego | instateservicegroup, ezbreezyac, onehour…, coolguyssd, acrightway, airmaxx, thaheatingandair, _yelp_, 75hvac, gorgisac | 1/10 |
| 23 | TinyFish | air conditioning repair san diego | pacificcoolair, goldenstateheatingandair, ezbreezyac, onehour…, coolguyssd, 75hvac, sterlingairsd, airmaxx, anderson…, _yelp_ | 1/10 |
| 24 | TinyFish | furnace repair san diego | pacificcoolair, instateservicegroup, westcoast…, anderson…, _yelp_, atlascoolingandheating, asiheatingandair, indoorclimatesolutions.net, 75hvac, coolguyssd | 1/10 |
| 25 | TinyFish | heating repair san diego | 75hvac, coolguyssd, allegianceheatingandairsd, globalheating…, billhowe, aimmechanicalsd, anderson…, precision-ac, _houzz_, _yahoo_ | 2/10 |
| 26 | TinyFish | heat pump repair san diego | bluhvac, legacyhomeenergy, legacyhomeenergy, _yelp_, guthrieandsons, guthrieandsons, atlascoolingandheating, reliablestandard, aimmechanicalsd, _localspark_ | 2/10 |
| 27 | TinyFish | mini split repair san diego | abcminisplitrepair, precision-ac, hurnmechanical, redwoodhvacsandiego, westcoast…, minisplitexpressac, acsheatandair, coolguyssd, carinihome, precision-ac | 0/10 |
| 28 | TinyFish | emergency ac repair san diego | emergencyacsandiego, icehvacsd, onehour…, arcticairflowsd, maxcomfortheatandair, bluhvac, redwoodhvacsandiego, evergladeheatingandair, pacificcoolair, _reddit_ | 1/10 |
| 29 | TinyFish | ac repair carlsbad | carlsbadautosmog, pelicanheatingandair, coastalrefrigerationheatingandair, onehour…, _mapquest_, pelicanheatingandair, prestigioushvac, precision-ac, calibreezehvac, dynamicairservices | 1/10 |
| 30 | TinyFish | ac repair encinitas | encinitasstarsmog, encinitasacrepair, trane-ac-repair, precision-ac, freeairmechanical, expertacrepairencinitas, anderson…, precision-ac, encinitasairconditioningpros, sandiegosgreenhvac | 0/10 |
| 31 | TinyFish | ac repair rancho bernardo | acrepairranchobernardo, ranchobernardoairconditioning.net, ranchobernardoappliancerepair, anderson…, asiheatingandair, airbenderssd, evercoolservices, climateprosd, coastalbreezesd, ventus-hvac | 0/10 |
| 32 | TinyFish | hvac repair la jolla | _yelp_, _nextdoor_, asiheatingandair, precision-ac, freeairmechanical, premiumlajollaheatingcooling, acrepairlajolla, evergladeheatingandair, aimmechanicalsd, _localspark_ | 3/10 |

Supplemental informational queries (G-proxy / WebSearch, top results only):

| Query | Top results |
|---|---|
| ac repair cost san diego | Reddit thread, then cost guides from globalheatingairconditioning.com, hurnmechanical.com, fallbrookheating.com, abchomeservicesinc.com |
| best hvac company san diego | Reddit, Yelp list, ConsumerAffairs, Angi, hurnmechanical.com, sandispots.com ("best of" listicle) |
| best ac repair north county | Yelp North County list (Cali Breeze, Right Way, Coastal Comfort, Thompson), Reddit r/northcounty, sandispots.com, Thumbtack |

### 2.2 Frequency

Queries: 32 (20 G-proxy + 12 TinyFish). Count = number of queries where the domain appears in the top 10 (each domain counted once per query).

**Business sites (top 25)**

| Rank | Domain | Appearances (of 32) | G-proxy (of 20) | TinyFish (of 12) | Top-3 finishes | Best pos. |
|---|---|---|---|---|---|---|
| 1 | andersonplumbingheatingandair.com | 15 | 10 | 5 | 3 | 2 |
| 2 | samedaysd.com | 11 | 10 | 1 | 4 | 2 |
| 3 | onehourheatandair.com | 9 | 4 | 5 | 2 | 3 |
| 4 | precision-ac.com | 9 | 3 | 6 | 2 | 1 |
| 5 | ezbreezyac.com | 7 | 4 | 3 | 4 | 2 |
| 6 | asiheatingandair.com | 7 | 4 | 3 | 3 | 3 |
| 7 | westcoastheatingairsolar.com | 6 | 4 | 2 | 2 | 1 |
| 8 | coolguyssd.com | 6 | 0 | 6 | 1 | 2 |
| 9 | mauzy.com | 5 | 5 | 0 | 3 | 1 |
| 10 | freeairmechanical.com | 5 | 3 | 2 | 0 | 4 |
| 11 | coastalcomfortsandiego.com | 5 | 5 | 0 | 1 | 2 |
| 12 | precisiontemperature.net | 4 | 4 | 0 | 1 | 2 |
| 13 | straightshooter.ac | 4 | 4 | 0 | 0 | 6 |
| 14 | comfortacandheating.com | 4 | 4 | 0 | 0 | 6 |
| 15 | pacificcoolair.com | 4 | 0 | 4 | 3 | 1 |
| 16 | 75hvac.com | 4 | 0 | 4 | 1 | 1 |
| 17 | kuyascc.com | 3 | 3 | 0 | 0 | 6 |
| 18 | evergladeheatingandair.com | 3 | 1 | 2 | 0 | 8 |
| 19 | sandiegosgreenhvac.com | 3 | 2 | 1 | 1 | 2 |
| 20 | acrepairlajolla.com | 3 | 2 | 1 | 2 | 3 |
| 21 | pelicanheatingandair.com | 3 | 2 | 1 | 1 | 2 |
| 22 | instateservicegroup.com | 3 | 0 | 3 | 3 | 1 |
| 23 | aimmechanicalsd.com | 3 | 0 | 3 | 0 | 6 |
| 24 | sdair.com | 2 | 2 | 0 | 0 | 7 |
| 25 | smithandsonsheatandair.com | 2 | 2 | 0 | 0 | 4 |

**Directories / UGC / aggregators**

| Domain | Appearances (of 32) | G-proxy (of 20) | Top-3 finishes |
|---|---|---|---|
| yelp.com | 26 | 20 | 21 |
| reddit.com | 7 | 6 | 4 |
| angi.com | 7 | 7 | 0 |
| homedepot.com | 7 | 7 | 1 |
| facebook.com | 6 | 6 | 2 |
| quora.com | 3 | 3 | 0 |
| thumbtack.com | 3 | 3 | 1 |
| mapquest.com | 3 | 2 | 1 |
| consumeraffairs.com | 2 | 2 | 0 |
| bbb.org | 2 | 2 | 0 |
| youtube.com | 2 | 2 | 0 |
| yahoo.com | 2 | 1 | 1 |
| homeadvisor.com | 2 | 2 | 0 |

Directory and UGC share of all top-10 slots: 97 of 320 (30%) overall, and 84 of 200 (42%) in the G-proxy engine. Yelp appears in all 20 G-proxy queries and is #1 in 13.

### 2.3 What the SERPs say

- **Head terms are directory-heavy, and city terms are not.** "ac repair san diego" has 6 directory/UGC results in the G-proxy top 10. "ac repair encinitas", "hvac repair la jolla", "ac repair del mar" and "heater repair solana beach" have only 2 each. **The client's realistic first wins are city × service terms in coastal North County, not "ac repair san diego".**
- **The two indexes disagree a lot.** This is a sign that rankings are soft. Cool Guys (Astro, 165 service × city pages) is strong in TinyFish and absent from the G-proxy results. Mauzy and Coastal Comfort show the reverse. Precision is the most consistent small player, with 9 appearances, #1 for "heater repair solana beach", and 6 of 12 TinyFish sets.
- **Inland vs coastal split.**
  - West Coast, Pacific Cool Air and Straight Shooter build pages mostly for East County and South Bay (El Cajon, La Mesa, Santee, Chula Vista).
  - In the client's coastal set (Del Mar, Solana Beach, Encinitas, Carlsbad, RSF, Carmel Valley, La Jolla), the recurring organic names are Precision, Coastal Comfort, Mauzy, Anderson, Same Day, ASI, Free Air, Kuya's, Pelican, sandiegosgreenhvac and the EMD sites.
- **Rancho Bernardo and Rancho Peñasquitos are under-served.**
  - "ac repair rancho penasquitos" has 8 of 10 directory slots and only two real HVAC businesses (Pelican and Blue Diamond Plumbing).
  - "ac repair rancho bernardo" includes Spotify and Tumblr pages in the G-proxy top 10, plus an **appliance** repair company (ranchobernardoappliancerepair.com) in TinyFish.
  - Thin competition: **the easiest organic wins in the client's list.**
- **Informational demand is unserved by the big brands.** Cost and "best" queries go to Reddit, ConsumerAffairs and small-firm cost guides. AI Overviews and LLM answers usually cite exactly these source types, so an honest cost page with real numbers can surface as a cited source.
- **Search-index noise.** TinyFish returns smog-check shops for "ac repair carlsbad" and "ac repair encinitas" (carlsbadautosmog, encinitasstarsmog): "AC repair" is ambiguous with auto AC. Use "home AC repair" and "air conditioner repair" phrasing in at least some copy and titles to disambiguate.

---

## 3. The exact-match-domain (EMD) lead-gen network

| Domain | Seen for | Pattern |
|---|---|---|
| expertacrepairencinitas.com | **#1** "ac repair encinitas" (G-proxy), #6 TinyFish | Title: "Expert AC Repair {City} CA \| +1 (phone) \| Expert HVAC Company {City}" |
| acrepairlajolla.com | #3 in both La Jolla queries, #7 TinyFish | same template family |
| acrepairsolanabeach.com | #5 and #10 "heater repair solana beach" | same |
| emergencyacsandiego.com | #1 "emergency ac repair san diego" (TinyFish) | same |
| heatingrepairsandiegoca.com | #2 "furnace repair san diego" | same |
| acrepairranchobernardo, ranchobernardoairconditioning.net, encinitasacrepair, encinitasairconditioningpros, premiumlajollaheatingcooling, professionallajolla…, trustedsandiego… | city queries | similar city-named microsites |

What they look like:
- HVACBusiness + PostalAddress schema, but no CSLB licence number anywhere.
- Footer line: "All work is completed by licensed & insured contractors". This is typical of pay-per-call lead resellers.

What this means:
- **Google ranks them only because the city queries are thin.** They carry exact-match keyword relevance and nothing else: no reviews, no real address, no licence, no E-E-A-T.
- A real business with a verified GBP in the same city, a unique city page and a visible CSLB number should outrank them.
- They also signal that these keywords have paid-call value: someone is monetising them.

**Do not imitate this.** No exact-match domains and no doorway microsites. Google's spam policies treat doorway pages and site-reputation abuse as manual-action risks.

---

## 4. Who the players are

| Segment | Players | Ownership / model (public sources) | Footprint vs client areas | Threat |
|---|---|---|---|---|
| Regional multi-trade brands, PE or roll-up backed | **Anderson** Plumbing, Heating & Air (since 1978) | Private-equity owned per a San Diego Business Journal article and a PE portfolio page (parityops.com lists OMERS Private Equity). Anderson's own history says it bought the local One Hour and Benjamin Franklin franchises in 2006. | County-wide, El Cajon / San Marcos offices, 15 area hubs | High on head terms, low on hyper-local |
| | **Mauzy** (since 1969) | Apex Service Partners platform (PitchBook) | 56 city hubs + 22 ac-repair city pages, incl. Encinitas | Medium–high |
| | **ASI Hastings** (since 1952) | Acquired by Service Champions (CenterOak Partners) in 2020 | 28 area pages incl. La Jolla | Medium |
| | **Bill Howe** (since 1980) | Family brand (ownership not checked) | County-wide; plumbing-led | Low–medium for HVAC |
| Franchise / national | **One Hour Heating & Air** (Central San Diego franchise) | National franchise brand; ~7 local URLs on a 6,167-URL national domain | San Diego + `/areas-we-service/{city}-ca/` | Medium (domain strength, thin local) |
| | **Sears Home Services** | National; SD location pages combine **appliance + HVAC repair** | `/locations/ca/san-diego/…/4575-la-jolla-village-dr` ≈3,900 words incl. an HVAC section and a Spanish section | **The closest analog to the client's offer**; generic, phone-centre experience |
| | Aire Serv (Neighborly) | Lists San Diego as an *available* franchise territory | Not present yet | Future |
| | Home Depot, Angi/HomeAdvisor, Thumbtack | Lead marketplaces / install services | Appear in 7 / 7 / 3 G-proxy sets | Compete for clicks, not jobs |
| Independent HVAC-focused, mid-size | **Same Day** Heating & Air, **West Coast** Heating Air Solar Plumbing (since 1996), **EZ Breezy**, **Airmaxx** (since 1995), **Cool Guys**, **Pacific Cool Air**, **Straight Shooter**, In-State Service Group, 75 HVAC | Owner-operated; most use ServiceTitan | Mostly central / inland; Cool Guys targets small coastal and rural CDPs | Medium |
| Small specialists / family | **Precision Air** (Encinitas, 2014), **Free Air Mechanical** (Escondido, 2001), **Kuya's Climate Control**, **Coastal Comfort** (Carlsbad, 2024), Pelican, sandiegosgreenhvac, Global Heating, Hurn Mechanical, Fallbrook Heating | Owner-operated | Coastal / North County overlap with the client | **Highest on the client's exact terms** |
| Lead gen | EMD network (§3) | Pay-per-call | Small-city queries | Low quality, easy to displace |

Reading:
- The big four or five are multi-trade (plumbing, electrical, drains, solar) and install-driven.
- None does appliance repair; Sears is the only overlap, and it is a national phone-centre brand.
- None positions itself as repair-only.

---

## 5. Teardown cards

Notes on the data:
- "Words" = main-content words on the page.
- "LH" = Lighthouse mobile performance score.
- "Network" = desktop Playwright transfer through the proxy.
- Full tables are in §6.

### 5.1 Anderson Plumbing, Heating & Air — andersonplumbingheatingandair.com
**Visibility.** Most frequent business domain: 15 of 32 query sets, best position #2. Strong on head terms ("air conditioning repair san diego" #2; "heating/furnace repair san diego").

**Positioning and head.**
- Home title: "Anderson Plumbing, Heating & Air: HVAC & Plumber San Diego". Home H1: the slogan "Nobody wows clients like we do!®", which wastes the keyword slot.
- AC page `/air-conditioning/ac-repairs/`:
  - Title "San Diego AC Repair | Anderson Plumbing Heating & Air"; H1 "Expert AC Repair Services In San Diego County".
  - 1,193 words. H2s: signs, common problems, repair vs replace, why us, FAQ.

**Architecture.**
- 389 URLs: 274 blog posts, 28 plumbing, 15 service-area hubs, ~23 HVAC service pages.
- **No service × city pages.** The Encinitas hub is a generic "HVAC and Plumbing Services in Encinitas" page (1,127 words, 0.12 similarity to other hubs).

**Schema.**
- HVACBusiness and Organization, plus FAQPage and Service on the AC page.
- Review stars come from **AggregateRating 4.8 / 4,827 on a `Product`**, a self-serving rating disguised as a product.
- No areaServed. No CSLB number found on the pages tested.

**Trust and offers.**
- "Since 1978", "3,000+ Five Star Google Reviews", BBB, "100% Satisfaction Guaranteed", maintenance membership.
- "$99 rebate for HVAC repairs", "$0 diagnostic fee for new customers".
- Lead CTA: "FREE Water Heater with new HVAC System!", an install upsell even on the repair page.

**Conversion.**
- 12–13 tel links (five different numbers, CallRail call tracking), "Schedule Online", 2 forms.
- Widgets: UserWay accessibility overlay, Elfsight reviews, GTM, GA4, Facebook pixel, Microsoft Clarity, Amazon ads, Bing.

**Performance.**
- 110–124 requests, 2.4–2.6 MB, 34–40 third-party hosts.
- LH 64 (home) and 70 (AC page). TBT 722–959 ms on simulated mobile. Accessibility 100.

**Exploit.**
- No city × service depth, so hyper-local pages beat them in each coastal city.
- The install upsell on repair pages contradicts a "repair" search intent.
- Self-serving Product stars are a policy risk.
- No licence number on page, while California requires it in advertising.

**Steal.**
- The FAQ block on the service page.
- The "repair vs replace" section. For a repair-only company this becomes "when we'll tell you it's *not* worth fixing".

### 5.2 Same Day Heating & Air — samedaysd.com
**Visibility.** 11 of 32 sets (10 of 20 G-proxy), 4 top-3 finishes. #2 "heating repair san diego", #2 "ac repair la jolla".

**Positioning and head.**
- The guarantee is the brand. Home H1 "Heating and AC Repair In San Diego On The Same Day…"; AC page H1 "AC Repair On The Same Day – Or You Don't Pay!".
- La Jolla page: title "AC Repair & Heating Service in La Jolla, CA | Same Day Heating & Air", H1 "EXPRESS La Jolla Heating & Cooling Services".

**Architecture.**
- 622 URLs, of which 516 are `/blog/`, and **404 of those are `/blog/tag/` archive pages** (thin, crawl waste).
- 37 `/locations/` pages at **0.88 similarity** (city-swap templates).

**Schema.** HVACBusiness, AggregateRating 4.7 / 1,848, Service, OfferCatalog, areaServed, BreadcrumbList; FAQPage on the AC page.

**Trust and offers.**
- "LIC# 1059444" with a "License Check" link (good practice).
- "Two-year money back guarantee on all replacements or repairs".
- $29 AC / furnace tune-up, "$99 if no repair/replacement", "Home Shield" membership, financing.
- Hero banner: "AC + FURNACE INSTALLED FOR AS LOW AS $11,777".

**Conversion.** ScheduleEngine (ServiceTitan) booking, one prominent phone number, 3–11 forms per page (coupon forms).

**Performance.**
- ~200 requests, 3.4–4.3 MB, 43–49 third-party hosts, accessiBe overlay.
- Yet LH mobile **87–92**: most third-party scripts are deferred until user interaction, so lab tests look good.
- Field INP and real-user LCP after the overlays load are probably worse. Accessibility only 82–86, despite the overlay.

**Exploit.**
- Location pages are duplicates.
- Same-day is a promise, not proof. The client can show *evidence*, for example "today's open slots" (only if real).
- Install offers on a repair brand.

**Steal.**
- A guarantee as H1 copy, if the client can truly back one. Only use it if the client confirms the policy.
- A licence-check link.

### 5.3 One Hour Heating & Air Conditioning (Central San Diego) — onehourheatandair.com
**Visibility.** 9 of 32 sets, best position #3. Benefits from a national domain.

**Positioning and head.**
- `/san-diego/` title "San Diego AC Repair & Installation Company | 24/7 HVAC Services", H1 "San Diego HVAC Services", "License: 1107267".
- Encinitas page: title "Encinitas | One Hour Heating & Air Conditioning of Central San Diego", H1 "Encinitas Heating Repair", 1,668 words.

**Architecture.** Only about 7 local URLs (`/san-diego/` + `/areas-we-service/{city}-ca/`) on a 6,167-URL national domain. Local depth is thin.

**Schema.**
- Local page: HVACBusiness 4.9 / 1,105.
- Encinitas page: `Organization` AggregateRating **4.82 / 204,087**, the national franchise total shown on a city page. This is misleading and self-serving.

**Offers.** "$0 Service Call Fee with repair", "always on time… or you don't pay" (brand promise), 36 months 0% financing, senior/military discounts, membership.

**Performance.** 113–157 requests, 1.8–4.4 MB, 40–48 third-party hosts. LH **38**: the worst Total Blocking Time measured, 2.7 s. Accessibility 79, SEO 77.

**Exploit.** Thin local content. National boilerplate. Slow on mobile. Franchise ratings are not local proof.

### 5.4 Precision Air Inc — precision-ac.com — the benchmark
**Visibility.**
- 9 of 32 sets and 6 of 12 TinyFish.
- **#1 "heater repair solana beach"**, #4 "ac repair carlsbad ca", #5 "ac repair del mar ca".
- Present in La Jolla and Encinitas sets.

**Positioning and head.**
- Family-owned, founded 2014, Encinitas, "Heating & Cooling Experts".
- Home title "Encinitas & North County HVAC | Precision Air Inc", H1 "Heating and air conditioning for San Diego County homes and businesses".
- **City formula:** title "AC Repair in Encinitas, CA | Precision Air Inc", H1 "AC repair in Encinitas, CA" (sentence case, exact match).

**Content.**
- 1,000–1,160 words per city page, 11–14 H2s, 6 FAQs.
- Genuinely local details: ZIP 92024, Leucadia, Neptune Avenue, salt-air corrosion of coastal condensers.

**Architecture (572 URLs).**
- 35 cities × (hub + Bryant / Carrier / Mitsubishi / Trane repair pages).
- 11 cities × 4 core services, plus 6 cities × 2 more.
- 86 brand pages and 223 root-level blog posts.
- Duplication is low-moderate: 0.22 for AC-repair city pages, 0.26 for brand × city pages.

**Schema.** Best in the set:
- HVACBusiness + LocalBusiness, Service, OfferCatalog, FAQPage, BreadcrumbList.
- **EducationalOccupationalCredential** (the CSLB licence modelled as a credential) and areaServed.
- No AggregateRating; the "4.9★ Google rating" is plain text, which is policy-compliant.

**Trust.** "CSLB #996275" in the header, footer and body. A header job ticker reads "49,587 jobs completed since 2014 · last one…". It is JS-driven, and **the raw HTML says "Sample data"**, so its authenticity is unclear.

**Conversion.** "Call (760) 858-8000", "Request an Estimate", 1 form, 5–8 tel links. No online booking. Hours shown: **Monday–Friday, 8–5**, with an answering service after hours.

**Performance.**
- Custom static HTML on Cloudflare: **16–20 requests, 287–371 KB, 3 third-party hosts**.
- LH **83–91**, accessibility 100, best practices 100, SEO 100.
- Desktop CLS was 0.107–0.13 in the Playwright run (header ticker and fonts); the Lighthouse mobile CLS was 0.

**AI readiness.** Detailed llms.txt (company, services, areas, licence) and an explicit allow-all robots.txt for GPTBot, ClaudeBot, PerplexityBot and others.

**Exploit.**
- Weekday-only hours: no evening or weekend coverage in coastal North County.
- No appliance repair.
- No online booking and no published prices.
- The design is clean but generic: Montserrat type and stock-like imagery.
- The "Sample data" ticker is a credibility risk if noticed.

**Steal.**
- Exact-match H1 / title formula, CSLB credential schema, hyper-local facts per city, brand × service pages, llms.txt, near-zero third-party JS.
- **This is the minimum bar for the client's site.**

### 5.5 EZ Breezy Heating & Air — ezbreezyac.com
**Visibility.** 7 of 32 sets, 4 top-3 finishes (#2 "emergency ac repair san diego"; top 7 for all three head terms).

**Head.** Uppercase H1s ("AC REPAIR, AC INSTALLATION & AC MAINTENANCE", "AC REPAIR", "AC PRO REPAIR"). Titles: "AC Repair | AC Troubleshooting Solutions | San Diego, CA" and "AC Pro Repair | Carlsbad, CA | EZ Breezy Heating & Air".

**Architecture.**
- Hibu platform, 166 URLs.
- 126 `/sap/{service}/{city}-ca` pages (3 services × 42 cities) at **1.00 similarity**: identical apart from the city name.
- Its llms.txt is just a dump of those pages.

**Schema and trust.**
- LocalBusiness AggregateRating 4.97 / 650 (self-serving, will not show stars).
- "84 years" combined experience, senior and military discounts, coupons.
- **No licence number found.**

**Conversion.** "Call or Text", "Request Call Back", Termly cookie banner.

**Performance.** 111–138 requests, **4.2–4.5 MB** (1.6–1.8 MB images), LH **39–48**, TBT 2.3–3.1 s.

**Exploit.** Pure doorway-style city pages, a heavy page, no licence. It ranks on brand and domain age, not on quality.

### 5.6 ASI Hastings — asiheatingandair.com
**Visibility.** 7 of 32 sets. Top 4 in La Jolla and RSF; #3 "ac repair rancho bernardo".

**Head.**
- Home H1 "San Diego's White Glove Guys for Plumbing, Drains, AC & Heating".
- AC title "AC Repair San Diego | Same-Day Service, 8000+ Reviews | ASI": the review count goes in the title.
- AC H1 "Expert AC Repair Near Me In San Diego County". **2,126 words, 12 H2s**, the deepest AC page in the set.

**Architecture.** 376 URLs: 275 blog, 28 service-area pages (0.40 similarity), 11 coupon pages. Rank Math llms.txt (auto-generated).

**Schema.** HVACBusiness + Plumber + Electrician with AggregateRating 4.8 / 7,795; Service, OfferCatalog, FAQPage, areaServed, BreadcrumbList.

**Offers.** $87 AC maintenance, $50 off any AC repair, $57 drain special, maintenance plan. "Since 1952". Mascot babies in uniforms.

**Conversion.** "Book Now" (ServiceTitan), phone, no forms.

**Performance.** 44–54 requests, 1.2–1.5 MB. LH **66–78**: the AC page's LCP was 7.1 s simulated (hero image). Accessibility 91–95.

**Exploit.** City pages are mid-quality. Multi-trade dilutes HVAC focus. Owned by an out-of-county platform.

**Steal.** Content depth on the main AC page; the review count in the title (only once the client has a real count).

### 5.7 West Coast Heating Air Solar Plumbing — westcoastheatingairsolar.com
**Visibility.** 6 of 32 sets. **#1 "hvac repair rancho santa fe"** (G-proxy).

**Head.** "AC Repair San Diego, CA | Same-Day Service | West Coast"; H1 "AC REPAIR SERVICES IN SAN DIEGO, CA" (Barlow Condensed). CSLB #810930 in the footer.

**Architecture.**
- 663 URLs: plumbing 191, posts 142, solar 70.
- **124 HVAC service × city pages**, concentrated in East County (San Diego 19, El Cajon 15, La Mesa 12, Chula Vista, Lakeside, Santee, Poway, Escondido, Ramona).
- The Rancho Santa Fe page that ranks #1 is only **563 words** and covers "HVAC, Solar & Plumbing" together. The query is so thin that a generic page wins.

**Schema.** HVACBusiness or LocalBusiness + Service + areaServed; **no AggregateRating, no FAQPage**.

**Offers.** "Service call fee waived when we do the repair", "$1,500 A/C trade-in credit", $500 off a water heater, membership.

**Conversion.** 15–16 tel links, "Schedule Online ↗" (ServiceTitan scheduler), text-to-chat.

**Performance.** The heaviest JS in the set: **4.2 MB of script, 5.8–6.2 MB total**, 139–161 requests. LH **38–54**. CLS 0.13–0.14 on desktop.

**Exploit.** The RSF #1 is a 563-word multi-trade page. A dedicated, genuinely local "AC & furnace repair in Rancho Santa Fe" page should take it.

### 5.8 Cool Guys — coolguyssd.com
**Visibility.** 6 of 12 TinyFish sets (top 5 for all head terms there), 0 of 20 G-proxy.

**Stack.** **Astro**, the same stack the client plans, with a cartoon-mascot hero.

**Head.** "AC Repair in Del Mar, CA | Cool Guys" with H1 "AC Repair in Del Mar, CA", the same exact-match formula as Precision.

**Architecture.**
- 325 URLs. **165 service × city pages**: AC repair / install / maintenance, heating, mini-split and heat pump × ~16 communities.
- The communities are deliberately the long tail: Fairbanks Ranch, Eucalyptus Hills, Harbison Canyon, Lake San Marcos, Hidden Meadows, Camp Pendleton N/S, Sorrento Valley, Del Mar, RSF, Solana Beach.
- **0.10 similarity**: the most unique city copy in the set.
- 36 resources and 27 blog pages.

**Schema.** HVACBusiness, Service, OfferCatalog, areaServed, FAQPage. No AggregateRating ("5.0 Rated on Google" is text).

**Offers (the most transparent big-ish player).**
- "$49 dispatch fee, waived when you move forward with the repair".
- $88 tune-up, Cool Club $225/yr.
- Installs "from $7,995" with a "$500 Apples-to-Apples price guarantee".
- **"Upload Your Quote — free second opinion"** CTA.
- CSLB #1156890 shown.

**Performance.** 45–109 requests, 0.7–2.3 MB. LH 60–75: Astro, but images and a heavy hero hold it back (inner-page LCP 6.9 s simulated mobile). Accessibility, best practices and SEO all 100.

**Exploit.** Install-led. The mascot design undercuts premium coastal positioning.

**Steal.** The "upload your quote / second opinion" CTA is gold for a repair-only brand: "Got a $12k replacement quote? Let us check whether it just needs a $X repair." The client can own this angle. Also the long-tail CDP page targeting.

### 5.9 Mauzy Heating, Air, Plumbing & Electrical — mauzy.com
**Visibility.** 5 of 20 G-proxy sets, 3 top-3. **#1 "mini split repair san diego"**, #2 "ac repair rancho bernardo", #3 "ac repair encinitas".

**Head.** "AC Repairs in Encinitas, CA | Mauzy"; H1 "THE "COOLEST" AC REPAIRS IN ENCINITAS, CA". Penguin mascots. "C20 #1120624".

**Architecture.** 603 URLs. `/areas-served/{city}/{service}`: 26 plumbing, 22 ac-repair and 22 electrical city pages; 56 city hubs. City pages run ~1,800 words with 0.20 similarity: decent.

**Schema.**
- HomeAndConstructionBusiness + Organization.
- **Product AggregateRating 4.8 / 7,024** (self-serving, disguised).
- "5,000+ 5 STAR REVIEWS". No areaServed, no FAQPage.

**Performance.** Home **13.4 MB** (10.4 MB images). City AC page 4.1 MB. ~100 requests. LH **47** (LCP 29.6 s, TBT 643 ms, 5,921 KiB) home; **56** (LCP 6.1 s, TBT 492 ms, 3,896 KiB) Encinitas AC page.

**Exploit.** Image bloat, multi-trade, PE platform, mascot. City pages lack FAQ schema.

### 5.10 Airmaxx — airmaxx.com
**Visibility.** 2 TinyFish head-term sets. Strong reviews.

**Access.** Blocks headless browsers (HTTP 502 to Playwright ×3). Data comes from TinyFish fetch and llms.txt.

**Profile.**
- Elementor / WordPress, family-owned since 1995.
- Positioned as "Engineered HVAC Performance… transparent, data-driven service".
- Reviews: Yelp 2,100+ (4.9), Google 730+ (4.9), Angi 160+, Facebook 40+.
- Hours Mon–Sun 7:30–7. NATE, ACCA, Carrier dealer.
- 100 URLs, with 55 `/service-area/` hubs.

**Performance.** Lighthouse did load the site: perf **57–58**, TBT 1.4–1.5 s, 1.7–2.0 MB, 108–131 requests.

**Exploit.** Install-centric "engineered performance" positioning. The bot blocking may also block some AI crawlers.

**Lesson.** **Yelp review volume is Airmaxx's moat.** For the client, a review-generation system is not optional.

### 5.11 Shorter cards

**Free Air Mechanical (freeairmechanical.com)**
- Escondido, father and son, since 2001; 5.0 / 105 Google reviews (per their site and search snippet).
- 5 appearances: #4 "ac repair rancho bernardo"; Del Mar, La Jolla and Encinitas sets.
- 108 URLs, including flat `/hvac-services-{city}/` pages (4S Ranch, Carmel Valley, Del Mar, Encinitas, La Jolla, Rancho Bernardo, Rancho Peñasquitos…).
- Long-form problem pages: "ac-freezing-up-san-diego", "ac-leaking-water-san-diego", "ac-repair-cost-san-diego", "ac-repair-vs-replacement-the-5000-decision".
- Rich llms.txt (14.7 KB). Playwright got a Cloudflare 520, but Lighthouse loaded the home page: perf **89**, 1.25 MB, 30 requests.
- **Lesson:** problem-symptom pages localised to San Diego rank for long-tail and feed AI answers.

**Kuya's Climate Control (kuyascc.com)**
- Astro + headless WordPress, 75 URLs. CSLB C-20 #1155355, 5.0 / 43 Google reviews.
- **Publishes prices:**
  - $129 residential diagnostic (Mon–Fri 7–4), credited toward the repair;
  - $249 commercial diagnostic;
  - $199 tune-up;
  - plan $29.95/mo or $349/yr;
  - after-hours rate stated.
- **Case studies** under `/projects/` with real readings (e.g. 56 °F supply / 76 °F return split).
- Space Grotesk + Inter: the most modern typography in the set.
- 15–19 requests. LH home **71** (LCP 4.8 s, TBT 274 ms, 718 KiB).
- **Lesson:** price transparency + case studies + modern type = closest to what the client should be, but Kuya's is commercial-leaning and small.

**Coastal Comfort San Diego (coastalcomfortsandiego.com)**
- Carlsbad. Astro. "Honest HVAC" positioning. Licence #1149074.
- LocalBusiness 5 / 17 (small review base); founded 2024 (its llms.txt claims 30+ years of experience).
- 76 URLs: 14 location pages at 0.57 similarity, 40 resources including "Best HVAC Contractors in Carlsbad: An Honest 2026 Comparison", a self-authored listicle that ranks itself.
- Appears in 5 G-proxy coastal sets (Carmel Valley #2).
- Home transfers **8.9 MB** (6.8 MB hero video), yet scores well because the video loads after LCP. LH **85** (LCP 3.5 s, TBT 194 ms, 8,885 KiB).
- **Lesson:** "honest comparison" content works for "best X in {city}" queries. It needs real, verifiable competitor facts (this report is a start). The video hero is a performance anti-pattern.

**Bill Howe (billhowe.com)**
- Licences 488413 / 906704 (970643 also shown). Product AggregateRating 4.7 / 7,486.
- Plumbing-led. The Carmel Valley AC page shows **plumbing H2s (template bleed)** and 37 H2s.
- Desktop CLS **1.3**, LCP 5.2 s, 266 requests, 8.9 MB. LH home **44** (LCP 8.2 s, TBT 2,554 ms, 3,553 KiB).
- **Lesson:** big-brand city pages can be sloppy; quality beats size.

**Straight Shooter (straightshooter.ac)**
- Publishes **repair price ranges**: capacitor $75–150, refrigerant $150–400 / $350–1,000 by type, blower motor $150–350, compressor $1,200–3,000+, and others.
- Product AggregateRating 5 / 24.
- 70 `/service-areas/{city}-ca-hvac-services/` pages.
- FCP 12.5 s (desktop, proxy); LH **26** (LCP 15.9 s, TBT 1,300 ms, 5,539 KiB).
- **Lesson:** price ranges on page match "cost" intent and AI-answer extraction.

**Pacific Cool Air (pacificcoolair.com)**
- Ranks #1 / #1 in TinyFish for "air conditioning repair" and "furnace repair san diego".
- 10 services × 10 cities (Chula Vista, El Cajon, La Mesa, Lakeside, Lemon Grove, National City, Poway, San Diego, Santee, Spring Valley) at **0.70 similarity**.
- South and East County focus, little overlap with the client's coast.

**ranchobernardoappliancerepair.com**
- An **appliance** repair company ranking for "ac repair rancho bernardo" (TinyFish #3) with an "AIR CONDITIONING REPAIR" page (1,417 words, FAQPage). TTFB 3.2 s.
- Proof that the appliance + HVAC combo can rank on thin city queries.

**Sears Home Services**
- SD location pages combine appliance + HVAC repair (~3,900 words, HVAC sub-section, Spanish section).
- National phone-centre experience, no local proof.
- The client should position as "the local alternative to the big-box repair line".

---

## 6. Comparison matrices

### 6.1 Architecture and scale

| Site | Sitemap URLs | Service × city pages | City hubs | Blog / resources | City-page similarity |
|---|---|---|---|---|---|
| Anderson | 389 | none | 15 | 274 | 0.12 (hubs) |
| Same Day | 622 | none | 37 | 516 (404 are tag pages) | **0.88** |
| One Hour (national domain) | 6,167 (≈7 SD) | none | ~6 | national | — |
| **Precision** | 572 | 11 × 4 core + 6 × 2; 35 × 4 brand-repair | 35 | 223 | 0.22 / 0.26 |
| EZ Breezy | 166 | 126 (3 × 42) | — | ~0 | **1.00** |
| ASI Hastings | 376 | none | 28 | 275 | 0.40 |
| West Coast | 663 | 124 HVAC (inland-heavy) | 31 | 142 | 0.32 |
| **Cool Guys** | 325 | 165 (≈10 svc × 16 CDPs) | 34 | 63 | **0.10** |
| Mauzy | 603 | 22 ac-repair (+ plumbing / electrical) | 56 | ~380 root-level posts | 0.20 |
| Airmaxx | 100 | none | 55 | 16 | n/a (blocked) |
| Free Air | 108 | flat `/hvac-services-{city}` ≈30 | — | most of the rest (root-level articles) | n/a (blocked) |
| Kuya's | 75 | 31 `/service-area/` | — | 14 projects | 0.16 |
| Coastal Comfort | 76 | 14 locations | 14 | 40 | 0.57 |
| Bill Howe | 375 | within 79 `/services/` URLs | — | 215 + 35 resources + 12 case studies | — |
| Straight Shooter | 133 | 70 area pages | 70 | 34 | n/a |
| Pacific Cool Air | 101 | 10 × 10 | — | — | 0.70 |
| *Client preview (01-audit)* | *201, all noindex* | *city × service grid* | — | — | *high (see 01)* |

Pattern:
- The sites that rank in the coastal city queries (Precision, Cool Guys, Mauzy) all have **dedicated service × city pages with low duplication**.
- Sites with high duplication (EZ Breezy, Same Day, Pacific) rank on head terms through brand and domain age, not through those pages.

### 6.2 Title and H1 formulas

| Site | Service-page title | City-page title | City-page H1 |
|---|---|---|---|
| Precision | — | `AC Repair in Encinitas, CA \| Precision Air Inc` | `AC repair in Encinitas, CA` |
| Cool Guys | `AC Repair in San Diego, CA \| Same-Day Service \| Cool Guys` | `AC Repair in Del Mar, CA \| Cool Guys` | `AC Repair in Del Mar, CA` |
| Mauzy | — | `AC Repairs in Encinitas, CA \| Mauzy` | `THE "COOLEST" AC REPAIRS IN ENCINITAS, CA` |
| Same Day | `Fast AC Repair Services in San Diego \| Same Day Air Conditioning` | `AC Repair & Heating Service in La Jolla, CA \| Same Day Heating & Air` | `EXPRESS La Jolla Heating & Cooling Services` |
| ASI | `AC Repair San Diego \| Same-Day Service, 8000+ Reviews \| ASI` | `La Jolla HVAC & Plumbing Services \| ASI Hastings` | `Trusted HVAC & Plumbing Services in La Jolla, CA` |
| West Coast | `AC Repair San Diego, CA \| Same-Day Service \| West Coast` | `HVAC, Solar & Plumbing in Rancho Santa Fe, CA \| West Coast` | `HVAC, SOLAR & PLUMBING SERVICES IN RANCHO SANTA FE, CA` |
| Anderson | `San Diego AC Repair \| Anderson Plumbing Heating & Air` | `Trusted Encinitas Plumbing & HVAC \| Anderson` | `Expert HVAC And Plumbing Services In Encinitas, CA` |
| Kuya's | `Heat Pump Repair in San Diego \| Upfront Pricing` | `AC & Furnace Repair in Carlsbad, CA \| Licensed C-20` | `HVAC Repair in Carlsbad, California` |
| EZ Breezy | `AC Repair \| AC Troubleshooting Solutions \| San Diego, CA` | `AC Pro Repair \| Carlsbad, CA \| EZ Breezy Heating & Air` | `AC PRO REPAIR` |
| One Hour | `San Diego AC Repair & Installation Company \| 24/7 HVAC Services` | `Encinitas \| One Hour Heating & Air Conditioning of Central San Diego` | `Encinitas Heating Repair` |
| EMD network | — | `Expert AC Repair {City} CA \| +1 (phone) \| Expert HVAC Company {City}` | — |

Winning formula (consensus of the top city-page rankers):
- **Title:** `{Service} in {City}, CA | {differentiator} | {Brand}`, with a differentiator such as "Same-Day", "Repair-Only" or "Licensed C-20".
- **H1:** `{Service} in {City}, CA`, plain and exact.
- Kuya's puts the differentiator in the title instead of the brand ("Upfront Pricing", "Licensed C-20"). That is a good click-through tactic.

### 6.3 Schema matrix (JSON-LD on the pages tested)

| Site | Business type | AggregateRating | Self-serving trick? | Service / OfferCatalog | FAQPage | areaServed | Licence in schema | Breadcrumb |
|---|---|---|---|---|---|---|---|---|
| Precision | HVACBusiness + LocalBusiness | none (text only) | no | yes / yes | yes | yes | **yes (EducationalOccupationalCredential)** | yes |
| Kuya's | HVACBusiness | none | no | yes / yes | yes | yes | yes (home) | yes |
| Cool Guys | HVACBusiness | none | no | yes / yes | yes | yes | no | yes |
| ASI | HVACBusiness + Plumber + Electrician | 4.8 / 7,795 | LocalBusiness self-rating | yes / yes | yes | yes | no | yes |
| Same Day | HVACBusiness | 4.7 / 1,848 | LocalBusiness self-rating | yes / yes | AC page | yes | no | yes |
| One Hour | HVACBusiness / Organization | 4.9 / 1,105; **4.82 / 204,087 national** | yes (national total on a city page) | yes / yes | home | home | no | home |
| EZ Breezy | LocalBusiness | 4.97 / 650 | LocalBusiness self-rating | no | home | no | no | yes |
| Coastal Comfort | LocalBusiness | 5 / 17 | LocalBusiness self-rating | yes | yes | yes | no | yes |
| West Coast | HVACBusiness / LocalBusiness | none | no | yes | no | yes | no | yes |
| Anderson | HVACBusiness + Organization | 4.8 / 4,827 **on Product** | **yes (Product wrapper)** | AC page | AC page | no | no | yes |
| Mauzy | HomeAndConstructionBusiness | 4.8 / 7,024 **on Product** | **yes** | no | no | no | no | yes |
| Bill Howe | Plumber / Organization | 4.7 / 7,486 **on Product** | **yes** | home | no | home | no | yes |
| Straight Shooter | HVACBusiness | 5 / 24 **on Product** | **yes** | no | yes | no | no | yes |

Notes:
- Since 2019 Google does not show review stars for LocalBusiness / Organization markup about the business itself ("self-serving reviews").
- Wrapping the same rating in `Product` to force stars breaks the review-snippet guidelines and risks a structured-data manual action.
- **Recommendation for the client:**
  - HVACBusiness (plus a second type for appliance repair, e.g. `HomeAndConstructionBusiness` or a `LocalBusiness` with `knowsAbout`), with an `@id`;
  - `areaServed` as `City` / `AdministrativeArea` entities with Wikidata `sameAs`;
  - `hasCredential` for the CSLB licence, once the client provides the number;
  - `Service` per page, `FAQPage`, `BreadcrumbList`;
  - **no AggregateRating** until it can point to first-party reviews collected on the site.

### 6.4 Trust signals

| Site | Licence on page | Years / since | Review claim on page | Guarantee | Accessibility overlay |
|---|---|---|---|---|---|
| Precision | **CSLB #996275 everywhere** | since 2014 | "4.9★ Google rating" | — | none |
| Same Day | LIC# 1059444 + License Check link | — | 4.7 / 1,848 | Same-day or you don't pay; 2-yr money back | accessiBe |
| One Hour | License 1107267 | — | 4.9 / 1,105 | "on time or you don't pay", 2-yr satisfaction | — |
| West Coast | CSLB #810930 (footer) | since 1996 | — | — | — |
| Cool Guys | CSLB #1156890 | — | 5.0 Google | $500 price guarantee (installs) | — |
| Mauzy | C20 #1120624 | since 1969 | 5,000+ 5-star | — | — |
| Kuya's | CSLB C-20 #1155355 | — | 5.0 / 43 Google | — | — |
| Coastal Comfort | #1149074 | since 2024 | 5 / 17 | — | — |
| Bill Howe | 488413 / 906704 | since 1980 | 4.7 / 7,486 | — | — |
| Anderson | **not found** | since 1978 | "3,000+ Five Star Google Reviews" | 100% satisfaction | UserWay |
| ASI | **not found on tested pages** | since 1952 | "8000+ Reviews" (title) | — | — |
| EZ Breezy | **not found** | "84 years combined" | 4.97 / 650 | — | — |
| EMD network | **none** | — | — | — | — |

- California Business & Professions Code §7030.5 requires the contractor's licence number in all advertising, and CSLB rules count websites as advertising.
- A visible, linked CSLB number is therefore both a legal requirement and a trust signal. Several big brands handle it badly.
- Because the client also repairs appliances, its Bureau of Household Goods and Services (BHGS) Electronic & Appliance Repair Dealer registration (if held) is a second credential no HVAC competitor can show. **Confirm with the client; do not assume.**

### 6.5 Offers and pricing

| Site | Diagnostic / trip fee | Repair offer | Tune-up / plan | Install push on repair pages | Published repair prices |
|---|---|---|---|---|---|
| Kuya's | **$129, credited toward repair** (commercial $249) | — | $199 tune-up; $29.95/mo or $349/yr | low | **yes (diagnostic, plan)** |
| Straight Shooter | — | — | plan | medium | **yes (part ranges $75–3,000+)** |
| Cool Guys | **$49 dispatch, waived with repair** | — | $88 tune-up; $225/yr | high ("from $7,995") | dispatch only |
| West Coast | service call **waived with repair** | — | plan | high ($1,500 trade-in) | no |
| One Hour | **$0 service call with repair** | — | plan, $75/mo financing | high | no |
| Anderson | $0 diagnostic (new customers) | $99 rebate on HVAC repair | membership | **high (free water heater)** | no |
| Same Day | "$99 if no repair/replacement" | — | $29 tune-up, Home Shield | **high ($11,777 installed)** | no |
| ASI | — | $50 off any AC repair | $87 AC maintenance | medium | no |
| Bill Howe | — | — | $79 furnace tune-up | high ($1,500 off system) | no |

The market norm is a $0–129 diagnostic that is waived or credited if the customer goes ahead with the repair. Almost everyone hides repair prices. **Opportunity:** publish the diagnostic fee and typical repair ranges (only the client's real numbers), plus a "repair, not replace" promise.

### 6.6 Conversion stack

| Site | Online booking | Tel links / page | Call tracking | Chat / text | Forms | Third-party hosts |
|---|---|---|---|---|---|---|
| Same Day | ScheduleEngine (ServiceTitan) | 3–4 | — | — | 3–11 | 43–49 |
| One Hour | ServiceTitan | 5 | yes | — | 2 | 40–48 |
| ASI | ServiceTitan "Book Now" | 7–9 | — | — | 0 | 8 |
| West Coast | ServiceTitan scheduler | 8–16 | — | text-to-chat | 0–1 | 35 |
| Mauzy | "Book online now" (ServiceTitan) | 4 | — | — | 1–2 | 15 |
| Bill Howe | ServiceTitan | 5 | — | Trustindex, Hotjar | 0 | 38–42 |
| Anderson | "Schedule Online" | 12–13 | **CallRail** (5 numbers) | Elfsight | 2 | 34–40 |
| EZ Breezy | — | 5 | — | "Call or Text", callback | 1–2 | 21–26 |
| Cool Guys | request forms | 11–15 | — | "Upload your quote" | 0 | 6 |
| Precision | — (estimate form) | 5–8 | — | — | 1 | 3 |
| Kuya's | "Book service" | 6 | — | — | 0 | 4 |
| *Client preview* | *form* | ***0*** | — | — | *1* | *0* |

ServiceTitan is the de facto stack for the bigger players. Booking is a real conversion expectation, but the embeds cost 1–3 MB of JS. The client can offer booking without that cost (see §9.4).

### 6.7 Performance

**Lighthouse 12.8.2, mobile preset, simulated throttling, one run each.** Higher is better for scores; lower is better for timings.

| Page (URL path) | Perf | A11y | Best-pr. | SEO | FCP s | LCP s | TBT ms | CLS | SI s | Weight KiB | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **client preview** (SEO 66 = noindex) `/` | 99 | 95 | 100 | 66 | 0.8 | 1.7 | 87 | 0.003 | 1.5 | 407 | 12 |
| sameday-lajolla `/locations/la-jolla/` | 92 | 86 | 100 | 100 | 1.5 | 3.3 | 76 | 0.002 | 1.9 | 891 | 47 |
| **precision-encinitas-acrepair** `/service-areas/encinitas/ac-repair/` | 91 | 100 | 100 | 100 | 1.6 | 2.4 | 292 | 0.000 | 2.3 | 287 | 20 |
| freeair-home `/` | 89 | 100 | 100 | 100 | 2.1 | 3.0 | 151 | 0.001 | 3.7 | 1,250 | 30 |
| sameday-home `/` | 87 | 82 | 100 | 92 | 1.5 | 3.3 | 250 | 0.000 | 1.9 | 930 | 71 |
| kuyas-acrepair `/ac-repair-san-diego/` | 85 | 96 | 100 | 100 | 2.7 | 3.1 | 213 | 0.000 | 2.7 | 482 | 16 |
| coastalcomfort-home `/` | 85 | 93 | 79 | 100 | 2.2 | 3.5 | 194 | 0.000 | 2.2 | 8,885 | 72 |
| **precision-home** `/` | 83 | 100 | 100 | 100 | 2.0 | 3.3 | 335 | 0.000 | 2.3 | 326 | 22 |
| asi-home `/` | 78 | 95 | 82 | 92 | 2.0 | 3.8 | 291 | 0.039 | 4.6 | 1,140 | 48 |
| coolguys-home `/` | 75 | 100 | 100 | 100 | 2.5 | 3.4 | 505 | 0.002 | 3.3 | 1,285 | 48 |
| kuyas-home `/` | 71 | 96 | 100 | 100 | 2.7 | 4.8 | 274 | 0.000 | 4.3 | 718 | 17 |
| anderson-acrepair `/air-conditioning/ac-repairs/` | 70 | 100 | 96 | 100 | 2.1 | 3.6 | 722 | 0.000 | 2.1 | 548 | 58 |
| asi-acrepair `/air-conditioning/ac-repair/` | 66 | 91 | 82 | 92 | 2.3 | 7.1 | 250 | 0.039 | 4.7 | 1,503 | 46 |
| anderson-home `/` | 64 | 100 | 75 | 100 | 2.6 | 3.6 | 959 | 0.001 | 3.3 | 1,028 | 84 |
| coolguys-acrepair `/air-conditioning/ac-repair` | 60 | 100 | 100 | 100 | 2.2 | 6.9 | 464 | 0.000 | 4.3 | 717 | 45 |
| airmaxx-acrepair `/hvac-repair/air-conditioning/` | 58 | 94 | 79 | 92 | 2.2 | 3.6 | 1,418 | 0.000 | 5.2 | 1,698 | 108 |
| airmaxx-home `/` | 57 | 94 | 79 | 92 | 2.2 | 3.8 | 1,486 | 0.000 | 5.1 | 2,001 | 131 |
| mauzy-encinitas-acrepair `/areas-served/encinitas/ac-repair/` | 56 | 92 | 79 | 100 | 2.3 | 6.1 | 492 | 0.000 | 7.5 | 3,896 | 96 |
| westcoast-home `/` | 54 | 88 | 75 | 92 | 2.3 | 3.7 | 1,809 | 0.007 | 6.1 | 5,809 | 147 |
| ezbreezy-home (run 2) `/` | 48 | 91 | 79 | 85 | 2.7 | 5.0 | 2,324 | 0.000 | 3.2 | 7,120 | 115 |
| mauzy-home `/` | 47 | 92 | 79 | 100 | 2.9 | 29.6 | 643 | 0.000 | 7.2 | 5,921 | 103 |
| billhowe-home `/` | 44 | 91 | 57 | 77 | 1.8 | 8.2 | 2,554 | 0.001 | 3.9 | 3,553 | 157 |
| ezbreezy-home (run 1) `/` | 39 |  |  |  | 3.1 | 8.2 | 3,103 | 0.000 | 4.1 | 7,124 | 115 |
| onehour-home `/san-diego/` | 38 | 79 | 96 | 77 | 3.4 | 6.9 | 2,716 | 0.022 | 4.7 | 3,838 | 85 |
| westcoast-acrepair-sd `/air-conditioning/ac-repair-san-diego-ca` | 38 | 90 | 75 | 100 | 2.2 | 8.1 | 1,840 | 0.000 | 8.4 | 6,131 | 146 |
| straightshooter-hvacrepair `/hvac-services/hvac-repair/` | 26 | 89 | 71 | 100 | 8.3 | 15.9 | 1,300 | 0.138 | 11.3 | 5,539 | 184 |

**Desktop network profile (Playwright through proxy; absolute timings inflated by the proxy; use the request and byte columns).**

| Page | Requests | Transfer KB | JS KB | Img KB | 3rd-party hosts | DOM nodes | TTFB ms | FCP ms | LCP ms | CLS | Stack / widgets |
|---|---|---|---|---|---|---|---|---|---|---|---|
| anderson-home | 124 | 2,366 | 1,501 | 481 | 34 | 3,349 | 343 | 1,564 | 1,564 | 0.002 | callrail, fbpixel, clarity, userway, elfsight, gmaps, wp |
| anderson-acrepair | 110 | 2,598 | 2,049 | 181 | 40 | 2,452 | 318 | 1,040 | 1,656 | 0.008 | callrail, fbpixel, clarity, userway, elfsight, gmaps, wp |
| sameday-home | 203 | 3,429 | 2,092 | 339 | 44 | 1,145 | 485 | 556 | 788 | 0.058 | servicetitan, fbpixel, accessibe, wp |
| sameday-acrepair | 196 | 3,404 | 2,092 | 327 | 43 | 1,236 | 507 | 612 | 952 | 0.074 | servicetitan, fbpixel, accessibe, wp |
| sameday-lajolla | 191 | 4,313 | 2,999 | 840 | 49 | 2,065 | 387 | 992 | 1,112 | 0.046 | servicetitan, fbpixel, accessibe, gmaps, wp |
| onehour-home | 157 | 4,403 | 2,682 | 1,110 | 48 | 1,643 | 337 | 872 | 1,332 | 0.013 | servicetitan, gmaps |
| onehour-encinitas | 113 | 1,844 | 1,067 | 442 | 40 | 1,147 | 135 | 412 | 680 | 0.039 |  |
| precision-home | 18 | 371 | 204 | 105 | 3 | 2,101 | 506 | 1,144 | 1,144 | 0.13 |  |
| precision-encinitas-acrepair | 16 | 286 | 204 | 19 | 3 | 1,986 | 469 | 836 | 1,028 | 0.108 |  |
| ezbreezy-home | 138 | 4,476 | 2,010 | 1,606 | 26 | 2,699 | 321 | 460 | 1,036 | 0.018 | fbpixel, termly, hibu |
| ezbreezy-acrepair | 111 | 4,249 | 1,830 | 1,783 | 21 | 2,096 | 215 | 928 | 1,308 | 0.011 | fbpixel, termly, hibu |
| asi-home | 54 | 1,203 | 428 | 614 | 8 | 1,310 | 357 | 1,024 | 1,040 | 0.061 | servicetitan, wp |
| asi-acrepair | 44 | 1,522 | 427 | 930 | 8 | 1,279 | 242 | 752 | 820 | 0.006 | servicetitan, wp |
| westcoast-home | 161 | 6,182 | 4,202 | 1,243 | 35 | 1,123 | 252 | 1,152 | 1,152 | 0.144 | servicetitan, fbpixel |
| westcoast-acrepair-sd | 139 | 6,222 | 4,192 | 1,499 | 35 | 940 | 207 | 876 | 876 | 0.128 | servicetitan, fbpixel |
| coolguys-home | 102 | 2,331 | 713 | 248 | 6 | 2,148 | 677 | 868 | 1,632 | 0.002 | astro |
| coolguys-acrepair-delmar | 109 | 1,246 | 819 | 149 | 6 | 1,465 | 205 | 332 | 452 | 0.001 | astro |
| mauzy-home | 101 | 13,468 | 2,180 | 10,464 | 15 | 4,630 | 451 | 1,048 | 1,216 | 0 | servicetitan, elfsight, wp |
| mauzy-encinitas-acrepair | 98 | 4,125 | 2,148 | 1,259 | 15 | 3,679 | 374 | 940 | 1,924 | 0.001 | servicetitan, elfsight, wp |
| kuyas-home | 19 | 1,577 | 215 | 1,221 | 4 | 758 | 438 | 1,264 | 1,264 | 0 | wp, astro |
| kuyas-heatpump | 15 | 616 | 215 | 262 | 4 | 518 | 191 | 648 | 648 | 0 | wp, astro |
| coastalcomfort-home | 71 | 8,910 | 383 | 1,560 | 6 | 818 | 199 | 584 | 584 | 0.035 | astro |
| coastalcomfort-delmar | 90 | 1,364 | 862 | 289 | 8 | 493 | 102 | 316 | 316 | 0.041 | gmaps, astro |
| billhowe-home | 265 | 5,551 | 2,771 | 1,314 | 38 | 2,278 | 466 | 592 | 1,384 | 0.026 | servicetitan, fbpixel, hotjar, clarity, trustindex, wp |
| billhowe-carmelvalley | 266 | 8,857 | 3,484 | 4,441 | 42 | 2,308 | 1137 | 2,412 | 5,212 | 1.3 | servicetitan, fbpixel, hotjar, clarity, trustindex, gmaps, wp |
| straightshooter-hvacrepair | 179 | 5,538 | 2,888 | 1,404 | 23 | 3,421 | 1158 | 12,532 | 13,336 | 0 | servicetitan, elfsight, wp |
| rbappliance-ac | 114 | 3,634 | 669 | 684 | 7 | 1,349 | 3167 | 5,652 | 7,512 | 0.049 | gmaps, wp |
| client-current | 12 | 417 | 12 | 384 | 0 | 280 | 592 | 884 | 1,216 | 0 |  |

Reading:
- Precision, Kuya's and Free Air prove that a light HVAC site (under ~1 MB, under 30 requests) can rank.
- The client preview already scores 99 (12 requests, 407 KiB). Its SEO 66 is only the deliberate `noindex`. The rebuild must keep that weight while adding real content, images and booking.
- Same Day shows that lab scores can be gamed by delaying third-party scripts until interaction. **Real-user CrUX data is what Google uses.** The client should be fast *without* tricks: no tag manager or chat widget before interaction, and no overlay.
- Lab numbers come from a single run through a proxy. Re-check finalists in PageSpeed Insights (field data) before quoting them publicly.

### 6.8 Content duplication across city pages

| Site | Pair compared | Jaccard (city-masked) | Verdict |
|---|---|---|---|
| EZ Breezy `/sap/` | two cities, same service | **1.00** | doorway template |
| Same Day `/locations/` | two cities | **0.88** | near-duplicate |
| Pacific Cool Air | two cities, same service | 0.70 | heavy template |
| Coastal Comfort | two locations | 0.57 | template + some local |
| ASI | two area pages | 0.40 | partial template |
| West Coast | two service × city pages | 0.32 | partial |
| Precision (brand × city) | two cities | 0.26 | mostly unique |
| Precision (ac-repair × city) | two cities | 0.22 | mostly unique |
| Mauzy | two ac-repair city pages | 0.20 | mostly unique |
| Kuya's | two area pages | 0.16 | unique |
| Anderson | two hubs | 0.12 | unique |
| Cool Guys | two service × city pages | **0.10** | unique |

Target for the client: **under 0.20** between any two city pages. The shared template is fine; the body copy, FAQs, examples and photos must differ.

### 6.9 AI readiness

| Site | llms.txt | Notes |
|---|---|---|
| Precision | yes (7 KB, hand-written) | + robots.txt explicitly allows GPTBot, ClaudeBot, PerplexityBot and others |
| Bill Howe | yes (64 KB) | brand overview, services, areas |
| ASI | yes (24 KB, Rank Math auto) | sitemap dump |
| EZ Breezy | yes (19 KB) | city-page dump only |
| Coastal Comfort | yes (18 KB) | |
| Free Air | yes (15 KB) | |
| Kuya's | yes (6 KB) | |
| Same Day | yes (5 KB) | |
| Airmaxx | yes (2 KB) | but blocks headless browsers |
| Mauzy | yes (1.5 KB) | |
| Anderson | no (301) | |
| Cool Guys | no (301, unresolved) | |
| West Coast | no (404) | |
| Pacific Cool Air | no (empty) | |

10 of 14 have an llms.txt; it is now table stakes in this niche. Its ranking effect is unproven. What matters more for AI answers is crawlable HTML, clear entity facts (name, licence, areas, hours, prices) stated in plain sentences, FAQ blocks, and third-party corroboration (Yelp, Reddit, BBB, news).

---

## 7. Design teardown

From the homepage contact sheet (`montage.jpg`, 1440×900):

- **The genre:**
  - Van and technician photos, uniforms, cartoon mascots (ASI babies, Mauzy penguins, Cool Guys characters).
  - Saturated reds, blues and oranges.
  - Condensed uppercase display fonts: Open Sans Condensed (Anderson), Impact (Same Day), Oswald (EZ Breezy), Barlow Condensed (West Coast), Bebas Neue (Coastal Comfort), PT Sans Narrow (One Hour).
  - Coupon grids, review-badge carousels.
- **Cookie or consent banners cover the hero on about half the homepages** (≈7 of 14), and chat or accessibility widgets stack in the corners.
- **Most modern:** Kuya's (Space Grotesk + Inter, editorial layout, project case studies) and Precision (Montserrat, calm, whitespace). Neither is Awwwards-level: no art direction, no motion system, stock-feel imagery.
- **Nobody** uses real local photography of San Diego neighbourhoods, editorial typography, or interaction that explains the product (for example, a diagnostic-flow explainer or a "what does a repair cost" estimator).

**Implication.** The Awwwards bar is not set by this niche at all. A restrained, editorial, type-led design with real job photography and one or two purposeful interactive islands would stand out immediately. Examples of such islands: a symptom → likely cause → typical cost explorer, or a live "service area" map. Keep both under the performance budget.

---

## 8. Consumer sentiment (Reddit and review snippets)

Recurring themes in r/sandiego and r/northcounty threads on AC / HVAC companies:

- **Upsell distrust.**
  - "they are not in the repair business… just want to replace".
  - "If they can afford billboards you're the one paying for it".
  - "Lots of AC companies are now owned by larger conglomerates".
- Users recommend small owner-operators by name. They value honesty ("told me it was just a capacitor") over speed.
- Common pain points: the "$89–$129 just to show up" fee, membership pressure, and 4-hour arrival windows.

**Positioning that answers this:**
- *"We repair. We don't sell systems."*
- *"Your diagnostic is credited to the repair"* (only if true).
- *"If it isn't worth fixing, we'll say so, and we won't be the ones selling you the replacement."*
- *"One visit for the AC and the dishwasher."*

No top-15 competitor can credibly say these things, because their business model is replacement revenue.

---

## 9. How a small local repair-only company beats them

### 9.1 Against directories (Yelp, Angi, Thumbtack, Home Depot, Reddit)
- **Join them** ("barnacle SEO"). Get complete, consistent profiles on Yelp, Angi, Thumbtack, Nextdoor, BBB, Apple Business Connect, Bing Places and Facebook. Yelp is in 100% of head-term SERPs, so a strong Yelp profile *is* a page-1 result.
- Earn **genuine** mentions in the r/sandiego and r/northcounty recommendation threads by doing good work and asking satisfied customers to share their experience. Never astroturf.
- Reddit and Yelp are also what AI Overviews and LLMs cite most for "best HVAC repair in {city}".

### 9.2 Against PE-backed multi-trade brands (Anderson, Mauzy, ASI, Bill Howe)
- Out-focus them: dedicated pages per **service × city** in the ten client areas, where they have none (Anderson) or generic multi-trade copy (ASI, West Coast).
- Out-trust them: repair-only, owner-operated, transparent pricing, with the licence linked to CSLB.
- Out-perform them technically: about 10× lighter pages, no overlays, no self-serving schema.

### 9.3 Against nationals (One Hour, Sears, Aire Serv later)
- They have ~7 thin local URLs, or none. Local proof (named neighbourhoods, local job stories, local photos, local reviews) beats national boilerplate.
- Sears is the only appliance + HVAC competitor and runs on a call-centre model. "The local, owner-run alternative" is the frame.

### 9.4 Against local specialists (Precision, Cool Guys, Kuya's, Coastal Comfort, Free Air)
Match their SEO hygiene (exact-match H1s, credential schema, llms.txt, low duplication, light pages), then win on:

| Lever | Precision | Cool Guys | Kuya's | Coastal Comfort | **Client opportunity** |
|---|---|---|---|---|---|
| Evening / weekend coverage | Mon–Fri 8–5 | ? | Mon–Fri 7–4 residential | ? | **If the client offers it, say it on every page** |
| Appliance + HVAC in one visit | no | no | no | no | **Unique** |
| Repair-only (no system sales) | no | no | no | no | **Unique** |
| Published diagnostic / repair prices | no | dispatch only | **yes** | no | **Yes (client numbers)** |
| Online booking without heavy JS | no | no | partial | no | **Yes**: a lightweight form or an embed loaded on click |
| Real job stories | no | no | **yes** | no | **Yes**: per city |
| Design quality | clean / generic | mascot | modern | template | **Editorial, Awwwards-level** |

### 9.5 Against EMD lead-gen sites
A verified GBP in the area, a real NAP (name, address, phone), the CSLB number, unique city pages and a review profile. These are exactly the four things those sites lack.

### 9.6 Local pack (not observed in this study; recommendations from general practice)
- GBP primary category: `HVAC contractor` or `Air conditioning repair service`. Add secondary categories such as `Appliance repair service`, `Furnace repair service` and `Heating contractor`, confirming the options in GBP.
- Service areas listed; services with descriptions; photos weekly; Q&A seeded with real FAQs; posts.
- **Review velocity** matters more than total count: Airmaxx (2,100+ Yelp) and the PE brands (4,800–7,800) cannot be matched on volume quickly. Out-run them on recency and on review content that mentions the service and the city.
- **Verify the actual map-pack composition per city manually**, or with a grid rank tracker such as Local Falcon or BrightLocal, before setting targets.

---

## 10. Table stakes (must-have to compete at all)

| # | Item | Evidence |
|---|---|---|
| 1 | Title `{Service} in {City}, CA \| {Differentiator} \| {Brand}` | Precision, Cool Guys, Kuya's, Mauzy |
| 2 | H1 = `{Service} in {City}, CA`, one per page | Precision, Cool Guys |
| 3 | 900–2,000 words of genuinely local, non-duplicated copy per service × city page (similarity < 0.20) | Precision 0.22, Cool Guys 0.10; ASI's AC page at 2,126 words |
| 4 | FAQ block (5–8 Qs) + `FAQPage` JSON-LD | Precision, ASI, Cool Guys, Kuya's, Same Day |
| 5 | `HVACBusiness` JSON-LD with `areaServed`, `hasCredential` (CSLB), `Service`, `BreadcrumbList`; no self-serving ratings | Precision, Kuya's |
| 6 | CSLB licence number visible on every page and linked to the CSLB lookup (legal requirement) | Precision, Same Day, Kuya's |
| 7 | Click-to-call in header + sticky mobile bar, 3+ tel links per page | everyone except the client preview (0) |
| 8 | Online booking or short request form above the fold | ServiceTitan users, Kuya's |
| 9 | Same-day / emergency availability statement, *if true* | Same Day, ASI, West Coast, Cool Guys |
| 10 | Diagnostic-fee policy (waived or credited), *client's real policy* | Cool Guys, One Hour, West Coast, Kuya's |
| 11 | Review proof (Google + Yelp counts) as text and badges, linked to the source profiles | everyone |
| 12 | Brands-serviced section (Carrier, Trane, Lennox, Goodman, Rheem, Bryant, Mitsubishi, Daikin…) | Precision brand pages; most others list brands |
| 13 | llms.txt + AI-crawler-friendly robots.txt | 10 of 14 competitors |
| 14 | Mobile LCP < 2.5 s, CLS < 0.1, INP < 200 ms in the field | only Precision's Encinitas page (LCP 2.4 s) passes LCP in the lab; every other competitor page tested is 3.0 s or slower (the client preview is 1.7 s) |

---

## 11. Exploitable weaknesses → prioritised plays

| Priority | Play | Why it works (evidence) | Effort |
|---|---|---|---|
| **P0** | **Repair-only positioning** on home, every service page and GBP: "We fix it. We don't sell systems." Plus a "second opinion on your replacement quote" CTA. | All 15 competitors sell installs; Reddit distrust; the Cool Guys "Upload your quote" CTA shows the demand | Low (copy) |
| **P0** | **Service × city pages for the 10 areas**: AC repair, furnace / heater repair, heat pump repair, mini-split repair, plus appliance equivalents. Unique local copy (< 0.20 similarity), FAQ, local job story, CSLB. Start with RB, RP, Solana Beach, Del Mar and Carmel Valley. | Thin SERPs: RP has 8 of 10 directory slots; RB includes Spotify and Tumblr; Solana Beach and Del Mar have EMDs in the top 10; the RSF #1 is a 563-word multi-trade page | Medium–high (content) |
| **P0** | **Fix the client preview's duplication + tel links** before indexing (see 01): 201 noindex pages, 0 tel links | 01-current-site-audit | Medium |
| **P0** | **Correct schema**: HVACBusiness + credential + areaServed + Service + FAQPage; no fake stars | Precision is the only full implementation; four big brands use the Product trick | Low |
| **P1** | **Transparent pricing page** ("What does AC / furnace / appliance repair cost in San Diego?") with the client's real diagnostic fee and typical ranges, plus a symptom → cause → range explorer island | "ac repair cost san diego" is owned by Reddit + small-firm guides; only Kuya's and Straight Shooter publish numbers; AI answers cite cost pages | Medium |
| **P1** | **Hours advantage**: if the client covers evenings or weekends, state it in titles and meta for coastal pages ("Evening & Weekend AC Repair in Encinitas") | Precision (the coastal leader) is Mon–Fri 8–5; Kuya's residential is Mon–Fri 7–4 | Low (if true) |
| **P1** | **Appliance + HVAC bundle** pages and copy ("one visit for the AC and the fridge") | Only Sears overlaps; an appliance company already ranks for "ac repair rancho bernardo" | Low–medium |
| **P1** | **Directory / barnacle program**: Yelp, Angi, Thumbtack, Nextdoor, BBB, Apple, Bing; consistent NAP; review-request flow after each job | Directories = 42% of G-proxy slots; Yelp #1 in 13 of 20 | Ongoing |
| **P1** | **Symptom / problem articles localised to San Diego** (AC blowing warm, frozen coil, salt-air corrosion on coastal units, furnace short-cycling in Santa Ana conditions, heat pump not heating) | Free Air's problem pages; Precision's salt-air angle; low competition | Medium |
| **P2** | **Real job stories / case studies** per city (photos, readings, part replaced, time on site), only from real jobs | Kuya's `/projects/` is unique in the set | Ongoing |
| **P2** | **Honest comparison content** ("How to choose an HVAC repair company in North County", using verifiable criteria such as licence lookup, diagnostic fee and repair-vs-replace incentives) | Coastal Comfort's self-comparison ranks for "best" queries | Medium |
| **P2** | **Brand × service pages** (Carrier / Trane / Lennox / Goodman / Mitsubishi repair) once city pages exist | Precision's 86 brand pages and 35 × 4 brand-city pages | Medium |
| **P2** | **llms.txt + AI-crawler allow + an entity "facts" page** (licence, areas, hours, pricing policy) | 10 of 14 competitors have llms.txt; Precision's is the model | Low |

---

## 12. Blueprint: "{Service} in {City}, CA" page (structure only)

1. **Title:** `AC Repair in {City}, CA | {Differentiator} | {BRAND}` (≤ 60 chars). **Meta:** a service promise + diagnostic policy + CTA (≤ 155 chars).
2. **H1:** `AC repair in {City}, CA`. Sub-line with the differentiator ("Repair-only. We don't sell systems.") and the area's ZIPs and neighbourhoods.
3. **Above the fold:** call button `{PHONE}`, "Book a repair" (lightweight form), hours `{HOURS}`, `CSLB #{CSLB_LICENSE}` linked to the CSLB lookup, review badge `{GOOGLE_RATING} / {REVIEW_COUNT}` (only real numbers).
4. **Local problem section:** what fails here and why. Examples: coastal salt air and condenser coil corrosion (Del Mar, Solana Beach, Encinitas, La Jolla); inland heat load and attic air handlers (Rancho Bernardo, Rancho Peñasquitos, Carmel Valley); the housing-stock era of each area. Use verified facts only.
5. **Common repairs + typical cost ranges:** `{CLIENT_PRICE_TABLE}`. Leave it out until the client supplies prices.
6. **How a visit works:** diagnostic → written quote → repair → warranty `{WARRANTY_TERMS}`.
7. **Repair vs replace, honestly:** when the client will say a unit isn't worth fixing, and that they don't sell replacements.
8. **Appliance cross-sell:** "While we're there…"
9. **Local job story:** `{REAL_JOB_FROM_THIS_CITY}`, with photos.
10. **Neighbourhoods and ZIPs served**, plus nearby-city internal links (hub-and-spoke).
11. **FAQ** (5–8, city-specific) with FAQPage JSON-LD.
12. **JSON-LD:** HVACBusiness `@id` reference, Service (serviceType, areaServed City), BreadcrumbList, FAQPage.

Budget: under 150 KB HTML+CSS+JS before images, one hero image under 100 KB in AVIF/WebP, zero third-party requests before interaction.

---

## 13. Facts the client must supply (never invent)

Business name and legal entity · phone(s) · physical address or service-area-only status · CSLB licence number and classification (C-20?) · BHGS appliance repair registration (if any) · EPA 608 / NATE certifications · years in business · owner names and bios · hours (incl. evenings / weekends?) · same-day availability policy · diagnostic / trip fee and whether it is credited · typical repair price ranges · warranty on parts / labour · brands serviced · review counts and ratings (Google, Yelp) · real job photos and stories per city · insurance details · financing (if any) · Spanish-language service (Sears offers it; check whether the client does).

---

## Appendix A — Scratch data (session scratchpad, not committed)

Base: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/hvac/`

| Path | Contents |
|---|---|
| `serps.json` | All result sets (`F\|`, `T\|`, `W\|` prefixed query keys → ordered domain lists) |
| `frag_serp.md`, `frag_freq.md`, `frag_net.md` | Table sources for §2 and §6.7 |
| `pages/*.json` | Per-URL extraction (42 URLs) |
| `shots/*.jpg`, `montage.jpg` | Desktop screenshots, contact sheet |
| `lh/*.json` | Lighthouse JSON reports (`test.json` = first EZ Breezy run) |
| `sitemaps.json` | Sitemap URL inventories (16 domains) |
| `llms_*.txt` | Competitor llms.txt files |
| `summary.txt` | Human-readable dump of all page extractions |
| `scripts/` | `extract.js` (Playwright), `sitemaps.py`, `dupe.py`, `summ.py`, `montage.py`, `lh.sh`, `lhparse.py` |

## Appendix B — Query set

- **G-proxy (20):**
  - Head terms: ac repair / air conditioning repair / hvac repair / furnace repair / heating repair / heater repair / heat pump repair / mini split repair / emergency ac repair — all "san diego".
  - City terms: ac repair carlsbad ca, furnace repair carlsbad, ac repair encinitas, ac repair rancho bernardo, hvac repair la jolla, ac repair la jolla, ac repair del mar ca, hvac repair rancho santa fe, ac repair carmel valley san diego, heater repair solana beach, ac repair rancho penasquitos.
- **TinyFish (12):** the 8 main head terms + ac repair carlsbad, ac repair encinitas, ac repair rancho bernardo, hvac repair la jolla.
- **Supplemental:** ac repair cost san diego, best hvac company san diego, best ac repair north county.
