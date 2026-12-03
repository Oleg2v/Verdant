# 08 · Gap fill 2: Authority, links and the competitor footprint

Date: 2026-12-03. San Diego residential appliance repair, with HVAC repair to follow. Client domain: `appliancehvacexperts.com`, registered 2026-02-02.

This doc fills four gaps left by docs 02–04:
- Backlinks and authority (doc 02 §1 and doc 03 §1 both say "not measured").
- Where competitor links come from, and which of those sources a new company can get.
- What competitors actually rank for, broken down by URL pattern.
- Keyword clusters that doc 04 missed.

It also checks one positioning claim: is "appliance + HVAC repair under one roof" really unclaimed in San Diego?

No client facts are invented here. Where a step needs the owner's facts (licence numbers, service area, years in business), it says so.

---

## 0. TL;DR

1. **Competitors have little real authority.** DataForSEO domain rank (0–100):
   - Main SD operators: 13–35 (Box 35, Cool Guys 35, Spark 34, A-Tech 30, Premier 28, 858 25, Axis 24, Precision 23).
   - Five sites score 0: OPUS, SD High-End, Smith, subzerorepairsd and ranchobernardoappliancerepair.
   - Raw referring main domains run 36–295, but **50–90% of them are ambient spam**: casino sites, `.online`/`.shop` scraper domains, "seonix"-type networks.

2. **Once spam is removed, the gap is small.**
   - Domains with spam score below 30: 33–176 per operator.
   - Legitimate local, directory, editorial and sponsorship domains: about **20–50** for the operators that rank: Premier 33, Precision 39, Box 40, Spark 48 (excluding its paid posts), Reliable 22, A-Tech 29.
   - The client domain has **58 referring main domains, all spam** (first seen 2026-06-11). Doc 01 §1.3 says "zero links"; that is now wrong. The spam is harmless background noise; monitor it, but no disavow is needed unless Google issues a manual action.
   - **Target:** 40 clean local domains in 6–9 months reaches parity with the median operator that ranks.

3. **No operator has earned local press, HOA, school or .gov links.**
   - The only "news" links are syndicated press releases (858: 16 copies of a single 24-7PressRelease) and one charity release (Precision).
   - Sponsorship links: one, a Little League page (Box).
   - First-mover options are open: WasteFreeSD, I Love A Clean San Diego FIX-IT events, coastal chambers, The Coast News. **§4 lists 45 obtainable link and citation opportunities.**

4. **Axis's error-code and guide pages do rank, and they earn most of its traffic, but almost none of it is San Diego.**
   - Of 1,668 US keywords, `/error-codes/` and `/guides/` hold 1,397 (84%) and an estimated 2,219 of 3,040 monthly visits (ETV) (73%).
   - Examples: "fixing ice maker" (40,500/mo) #4; "washer belt replacement" (4,400) #2; "e22 bosch dishwasher" (1,900) #3; "samsung washer 4c code" (8,100) #7.
   - None of its ranked keywords contains "san diego". The traffic is national and DIY.
   - Premier earns its traffic (ETV 2,363) from **brand pages** (`/bosch-repair-san-diego` and similar, ETV 1,274), not from guides.

5. **Doc 04 misses about 65 keyword clusters.** The ones that matter:
   - **Part-replacement DIY guides**, none of which appear in doc 04: washer belt, dishwasher door gasket, drain-pump filter, gas igniter, dryer thermal fuse, oven temperature sensor, soap dispenser, door latch, condenser-coil cleaning.
   - **Oven/range error codes**: Whirlpool F9-E0 and F2, LG F9. Also Whirlpool/Maytag dishwasher F8-E4 and Samsung refrigerator 22E.
   - **Model-line brand terms**: Whirlpool Cabrio 14,800; Kenmore Elite 5,400; Maytag Centennial 4,400; front-load/top-load variants.
   - **Four more symptom guides**: dryer not spinning, dryer noise, dishwasher won't start, washer smell.
   - **Cities and language not measured**: South Bay and East County cities (Chula Vista, El Cajon, La Mesa, Santee, Spring Valley, National City) and Spanish-language queries.

6. **"Appliance + HVAC under one roof" is not unclaimed.** At least eight SD businesses market both:
   - Reliable Appliance, Heating & Air: CSLB 962632, C-20, LSA 4.7K reviews.
   - Sears Home Services.
   - The Repair Tech: Escondido, CSLB 1109595, C-20, 336 Google reviews.
   - Aerify: Lakeside, CSLB 975547.
   - Prime Air Solutions: CSLB 1090002, C-20; 4.9 from 327 Google reviews.
   - Big City HVAC & Appliances Repair: CSLB 1081758, C-20.
   - Two appliance shops that sell AC repair with no CSLB licence found under their names: A-Tech and Rancho Bernardo Appliance Repair.

   What is still open is narrower: **a verifiably licensed (C-20 plus BHGS), repair-only, coastal and North County premium operator with a strong site.** Docs 02 (§2.5.5, finding 12) and 03 (§4) should be corrected. See §7.3.

---

## 1. Method, sources and caveats

| Data | Source | Scope |
|---|---|---|
| Authority summary | DataForSEO `backlinks/summary` via Firecrawl Alexandria, `rank_scale: one_hundred` | 15 requested targets plus 5 extras (client, Reliable, A-Tech, Box, ranchobernardoappliancerepair) |
| Referring domains | `backlinks/referring-domains` (top 100) for 11 targets, plus `backlinks/list` (`mode: one_per_domain`, filter `backlink_spam_score < 30`, ordered by `domain_from_rank`) for 8 targets → 730 clean rows | Each domain classified by hand and by rules (§3) |
| Ranked keywords | DataForSEO Labs `domains/ranked-keywords`: location 2840 (US), English, limit 700 ordered by ETV, plus two extra pulls for Axis `/error-codes/` and `/guides/` | 6 domains, 3,393 rows |
| Keyword diff | Every competitor keyword with US volume ≥100, or any San Diego-area modifier (1,853 keywords), checked against all 4 doc 04 data files and the §6 URL map | §6 |
| Licences | CSLB licence detail and name search (Alexandria `cslb-ca-gov`), 2026-12-03 | §7 |
| Page teardowns | `curl` (mobile user agent) and Firecrawl for Sears (it returns 403 to curl); sitemap crawl | §7 |
| Performance | Lighthouse 13.7.0, mobile preset, local headless Chromium through the egress proxy | 8 pages |

**Caveats**
- **ETV is a national US estimate.** It is DataForSEO's estimated monthly organic visits from US Google. It does not measure San Diego lead flow. For national guide pages, most of that traffic is outside San Diego.
- **Ranked-keyword pulls are capped at 700 rows**, ordered by ETV. Spark (779 total) and Premier (1,309 total) are therefore covered by their top 700, which hold nearly all of their ETV. Axis is covered at 1,532 of 1,668 rows.
- **The domain `rank` field in `referring-domains` is close to 0 even for bbb.org.** Authority of a *linking* domain therefore uses `domain_from_rank` from `backlinks/list`: bbb 91, yellowpages 88, mapquest 82, expertise 79.
- **"Spam" means DataForSEO's `backlinks_spam_score`**, the share of the target's backlinks judged spammy (summary), or the per-domain score (list). It is a heuristic, not a Google signal.
- **Search volumes are grouped.** "fix a washing machine" (165,000) is Google's merged volume for the whole "washing machine repair" family; it is not 165,000 extra searches.
- **BHGS registration numbers** (for example `A43613`) could not be verified: no Alexandria provider covers BHGS. They are reported as displayed on the sites.

---

## 2. Authority benchmark

### 2.1 Backlink summary (DataForSEO, 2026-12-03)

| Site | Role | Rank /100 | Backlinks | Spam score | Ref. domains | Ref. main domains | First seen |
|---|---|---|---|---|---|---|---|
| boxappliance.com *(extra)* | Luxury operator, Poway | **35** | 939 | 18 | 307 | **295** | 2021-10-23 |
| coolguyssd.com | HVAC | **35** | 262 | 23 | 96 | 86 | 2025-02-08 |
| sparkappliancerepair.us | Operator, Spring Valley | **34** | 373 | 21 | 177 | 167 | 2024-02-03 |
| a-techrepair.com *(extra)* | Operator, La Jolla pack | 30 | 1,187 | 13 | 190 | 166 | 2021-04-17 |
| premierappliancesandiego.com | Operator | 28 | 700 | 23 | 287 | 198 | 2019-03-24 |
| 858appliance.com | Operator, RB | 25 | 636 | 24 | 335 | 247 | 2021-09-14 |
| axisrepair.com | Multi-metro operator | 24 | 264 | 28 | 145 | 136 | 2021-09-12 |
| precision-ac.com | HVAC, Encinitas/Poway | 23 | 341 | 19 | 154 | 144 | 2021-09-15 |
| uhauz.com | Operator | 20 | 84 | 51 | 76 | 60 | 2025-05-18 |
| echappliancerepair.com | Operator | 18 | 242 | 28 | 116 | 105 | 2023-10-14 |
| appliancerepairsservices.com *(extra: Reliable)* | Appliance + HVAC, El Cajon | 18 | 383 (127 broken) | 22 | 156 | 146 | 2020-05-27 |
| alphaproappliancerepair.com | Operator | 13 | 125 | 44 | 102 | 94 | 2025-02-07 |
| tiptopappliance.com | Operator, Carlsbad | 0 | 153 | 34 | 94 | 86 | 2022-07-27 |
| opusappliancerepair.com | Operator | 0 | 42 | 60 | 38 | 36 | 2026-07-03 |
| sandiegohighendappliance.com | Luxury operator | 0 | 63 | 61 | 61 | 59 | 2026-08-06 |
| smithrepairappliance.com | Operator | 0 | 87 | 64 | 82 | 75 | 2026-06-11 |
| subzerorepairsd.com | Sub-Zero specialist | 0 | 96 | 62 | 86 | 80 | 2026-01-02 |
| ranchobernardoappliancerepair.com *(extra)* | Appliance + AC, RB | 0 | 62 | 57 | 56 | 50 | 2023-10-14 |
| mrappliance.com/north-san-diego/ *(page)* | Franchise page | 0 | 2 | 35 | 1 | 1 | 2026-04-30 |
| **appliancehvacexperts.com (client)** | — | **0** | 67 | **64** | 65 | 58 | 2026-06-11 |

**Reading the table**
- **The ceiling is low.** The strongest local operator domains sit at rank 35. For comparison, the linking directories score much higher: bbb.org 91, yellowpages 88, mapquest 82, expertise.com 79. Local appliance repair is not an authority arms race.
- **Spam score tracks age and effort.**
  - Sites that have done some real link building sit at 13–24: A-Tech, Box, Precision, Spark, Premier, 858, Cool Guys.
  - Sites first seen in 2025–2026 that did none sit at 44–64: Alpha Pro, Uhauz, OPUS, SD High-End, Smith, subzerorepairsd and the client. The background spam crawlers reach every new domain.
- **The same ~40 spam domains link to all 11 targets that were checked, including the client.** Examples: casino and `.online`/`.shop` scrapers, and `seonix.agency`-style link farms. This is ambient spam, not a penalty signal. Google ignores most of it. **Do not disavow** unless Search Console shows a manual action.
- **Reliable has 127 broken backlinks.** It once had a larger site that now returns 404 (see §7.2). Those links are wasted equity: a sign that the 4.7K-review leader does not manage its site at all.

### 2.2 Size of the real gap

| Target | Ref. main domains | Domains with spam < 30 | Legitimate local/citation/editorial domains* | Notes |
|---|---|---|---|---|
| Box | 295 | 176 | 40 | 28 directories, 5 news, 4 manufacturer/distributor, 1 sponsorship |
| 858 | 247 | 147 | 70 (54 without PR syndication) | 41 directories; 16 copies of one press release |
| Premier | 198 | 100 | 33 | 22 directories; 6 own exact-match-domain (EMD) sites (subzerorepairsandiego etc.) |
| Spark | 167 | 90 | 48 | 36 directories; **plus ~25 paid guest posts** (excluded) |
| A-Tech | 166 | 75 | 29 | 19 directories; ~30 comment/forum/article-spam links (excluded) |
| Precision | 144 | 71 | 39 | 27 directories; 5 HVAC listicles; 1 charity press release |
| Reliable | 146 | 54 | 22 | 18 directories; WasteFreeSD; BBB |
| ECH | 105 | 33 | 24 | 18 directories |
| Tip Top | 86 | n/m | 7 | — |
| Cool Guys | 86 | n/m | 6 | San Marcos chamber, BBB |
| **Client** | 58 | **0** | **0** | All spam |

\* Legitimate = directories and citations, chambers, community sites, local "best of" lists, real news, manufacturer or distributor pages, sponsorships, design showcases and .gov. It excludes spam, own-network domains, auto-generated "data" pages (crustapi, dealmate, enigma…), paid guest posts and comment spam. n/m = not measured with `backlinks/list`.

**Implication:** 40 clean domains is the working target. It is mostly citations and SD "best of" lists, plus 5–10 genuinely earned local links (§4). That puts the client level with Premier, Precision and Box, which all rank on page 1 for core terms (doc 02). Beyond that, rankings come from relevance, reviews and proximity, not from links.

---

## 3. Where the links come from

### 3.1 Category counts per target (union of referring-domains top 100 and the clean list)

| Category | PRE | 858 | SPK | ATC | BOX | PRC | COOL | REL | ECH | TIP | Client |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PBN / spam | 124 | 122 | 51 | 75 | 170 | 84 | 77 | 102 | 72 | 75 | 58 |
| Directory / citation | 22 | 41 | 36 | 19 | 28 | 27 | 2 | 18 | 18 | 4 | 0 |
| Blog / guest post / UGC | 3 | 11+2 | 32+3 | 30+5 | 16 | 9 | — | 3 | — | 2 | 0 |
| Data / scraper pages | 4 | 8 | 4 | 5 | 11 | 5 | — | 5 | 7 | 2 | 0 |
| Local "best of" / listicle | 3 | 5 | 4 | 1 | 1 | 5 | — | — | 2 | — | 0 |
| Community / local media | 4 | 5 | 5 | 2 | — | 1 | 2 | — | 4 | 3 | 0 |
| News / PR | 2 | 16 | 1 | 6 | 5 | 2 | — | 1 | — | — | 0 |
| Chamber / BBB | 1 | — | 2 | — | 1 | 1 | 2 | 1 | — | — | 0 |
| Manufacturer / distributor / supplier | 1 | — | — | — | 4 | — | — | 2 | — | — | 0 |
| School / charity / sponsorship | — | — | — | 1 | 1 | — | — | — | — | — | 0 |
| Design showcase | — | 3 | — | — | — | 2 | — | — | — | — | 0 |
| Government / licensing | — | — | — | — | — | 1 (govcb SAM vendor profile) | — | — | — | — | 0 |
| HOA / neighbourhood association | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

PRE = Premier, 858 = 858 Appliance, SPK = Spark, ATC = A-Tech, BOX = Box, PRC = Precision, COOL = Cool Guys, REL = Reliable, ECH = ECH, TIP = Tip Top. Client = appliancehvacexperts.com.

### 3.2 What the categories show

- **Directories carry every operator.** The same set recurs across 4–9 operators:
  - Thryv network: yellowpages, superpages, dexknows (7 targets each).
  - findlocalexperts (9), localitybiz (7), repaircost.net (6), theappliancedirectory (4, DF), tuplaza (4, DF), handyhubb (4, DF), repairhit (4, DF), serviceatlas (3, DF), united-local (3, DF), n49 (3, DF), mapquest (DF, rank 82), bunity (DF), storeboard (DF), provenexpert (DF, rank 89).
- **SD "best of" sites are the only local-intent links anyone has.**
  - sandiegobest.com: 8 of 11 operators.
  - sandiegolineup.com: 4, dofollow (DF).
  - totallysandiego.com: 3, DF.
  - sayheysandiego.com: 2, DF.
  - expertise.com SD list: 3, DF, rank 79.
  - handymanreviewed.com "The 5 Best Options for Appliance Repair in San Diego [2026]": 2, DF.
- **No real local press for any of the 11 operators.**
  - 858's 16 "news" domains are one 24-7PressRelease ("858 Appliance Repair Expands Same-Day…", 2026-02-28) syndicated to small-town business feeds (bentoncourier, mammothtimes…).
  - Precision has one charity release: "Precision Air Inc. Provides First Heating and Air Units to Community Church" (news.marketersmedia.com).
  - Box's only big-media mention is a warning: abc7news.com, "Bay Area residents scammed by site impersonating Box Appliance Repair company". Brand protection matters once the client has a name.
- **Spark bought its links.** Spark's 32 "blog" domains are paid placements with exact-match anchors on expired or generic sites. Examples:
  - breaking-stories.net, worldwidenewsroom.com, internationalnewsdesk.net, thelittleredjournal.com.
  - techautomates.com "Maximizing Your Budget Through Appliance Repair in San Diego".
  - wisemuv.net "Refrigerator Repair San Diego: A Cost-Effective Solution…".
- **A-Tech's 30 "blog" links are comment, forum and article spam**: thisisant.com forum, intua.net, resinobsession.com forums, articleted.com, steemit, ecency.
- **Earned, replicable links (rare):**
  - Box: distributor page (wcpdistributing.com, DF); expert citation in a Sub-Zero review (therationalkitchen.com, DF); Little League sponsor page (concordamericanlittleleague.org, DF).
  - Reliable: WasteFreeSD repair-centre listing (DF, rank 44).
  - Spark: East County Chamber directory (DF).
  - Cool Guys: San Marcos Chamber.
  - 858: three "best appliance repair websites" design roundups (freshysites, cyberoptik, anytimedigitalmarketing).
  - Precision: coastalcarolinahvac.com cites precision-ac.com as "industry guidance".

---

## 4. Link and citation opportunities for a new BHGS-registered SD repair company

How to read the table:
- **Evidence** = which competitor already has that link (from §3), or "new" when no operator has it yet.
- **DF** = the observed link was dofollow.
- **Priority:** P0 = before or at launch; P1 = months 1–3; P2 = months 3–9; Gated = only after the stated condition is true.

All of these are free, or are ordinary memberships and sponsorships. No paid-link schemes appear here (see §4.2).

### 4.1 The list (45)

| # | Opportunity | URL | Type | Evidence | How to get it | Priority |
|---|---|---|---|---|---|---|
| 1 | Google Business Profile | business.google.com | Citation (pack) | All operators | Service-area business; categories per doc 05; same NAP everywhere (NAP = name, address, phone) | P0 |
| 2 | Bing Places | bingplaces.com | Citation | — | Import from GBP | P0 |
| 3 | Apple Business Connect | businessconnect.apple.com | Citation (Apple Maps/Siri) | — | Claim, verify by phone or document | P0 |
| 4 | Yelp | biz.yelp.com | Citation, reviews | All; Aerify 77, Repair Tech 22 reviews | Free claim; never buy Yelp ads as a "link" | P0 |
| 5 | BBB profile | bbb.org (BBB Pacific Southwest) | Citation, nofollow (rank 91) | Spark (Spring Valley), Box (Poway), Precision (Encinitas), Reliable (El Cajon), Cool Guys | Free profile; accreditation is optional and paid. Treat it as a trust badge, not a link purchase | P0 |
| 6 | Nextdoor Business page | nextdoor.com/pages/… | Citation, neighbourhood reach | The Repair Tech | Free page; ask neighbours for recommendations | P0 |
| 7 | Thryv: Yellowpages + Superpages + DexKnows | yellowpages.com | Citation (YP rank 88) | 7 of 11 operators | One free Thryv listing populates all three | P0 |
| 8 | MapQuest | mapquest.com | Citation, DF (rank 82) | 858, Precision | Fed by data aggregators (row 9). Check after 4–6 weeks | P0 |
| 9 | Data aggregators: Data Axle, Foursquare, Neustar Localeze | data-axle.com · foursquare.com · neustarlocaleze.biz | Citation feed | (source of MapQuest and many long-tail listings) | Submit identical NAP once; it propagates to dozens of minor directories | P0 |
| 10 | Angi | angi.com/companylist/us/ca/san-diego/appliance-repair.htm | Citation, reviews | Aerify (Angi page) | Free profile; lead purchase is optional and unrelated to links | P1 |
| 11 | Thumbtack | thumbtack.com/ca/san-diego/appliance-repair/ | Citation | Prime, "Reliable HVAC & Appliance" | Free profile | P1 |
| 12 | ChamberofCommerce.com | chamberofcommerce.com/business-directory/california/san-diego/… | Citation | Premier | Free listing | P1 |
| 13 | N49 | n49.com | Citation, DF | 858, Precision, Spark | Free listing | P1 |
| 14 | Bunity | bunity.com | Citation, DF | Spark, Precision | Free profile | P1 |
| 15 | ProvenExpert | provenexpert.com | Profile, DF (rank 89) | Spark | Free profile; can also collect reviews | P1 |
| 16 | Storeboard | storeboard.com | Profile, DF | Spark, A-Tech | Free profile | P1 |
| 17 | Porch / BuilderMarket | pro.porch.com · thebuildermarket.com | Citation | Premier, 858, Box, Precision | Free pro profile | P1 |
| 18 | Appliance-specific directories | theappliancedirectory.com · repairhit.com · serviceatlas.org · united-local.com · handyhubb.com · tuplaza.com | Citations, DF | 3–4 operators each | Free submission forms; same NAP; the description must not claim "authorized" or "certified" unless true (16 CCR §2751) | P1 |
| 19 | expertise.com SD list | expertise.com/home-improvement/home-appliance-repair/california/san-diego | Editorial list, DF (rank 79) | Premier, 858, Box | Editorial evaluation of reviews, licence and experience. Apply once there are ~20 or more reviews and a verifiable BHGS number | P2 |
| 20 | Three Best Rated | threebestrated.com/appliance-repair-in-san-diego-ca | Editorial list | Spark, ECH (Chula Vista page) | Free nomination; a 50-point check of reviews, history and complaints | P2 |
| 21 | HandymanReviewed | handymanreviewed.com/best-appliance-repair-san-diego/ | Editorial list, DF (rank 50) | 858, Premier | Email the editor with licence, review stats and service area. Decline if they ask for payment | P2 |
| 22 | Say Hey San Diego | sayheysandiego.com/best-appliance-repair-in-san-diego | Local list, DF | 858, Premier | Contact form; supply a short factual profile | P1 |
| 23 | Totally San Diego | totallysandiego.com/best-fridge-repair-san-diego/ (also oven and washing-machine lists) | Local lists, DF | 858, ECH, Premier | Suggest-a-business or editor email, per appliance list | P1 |
| 24 | San Diego Best | sandiegobest.com/directory/home-services/ | Local directory | 8 of 11 | Free submission | P1 |
| 25 | San Diego Lineup | sandiegolineup.com/{neighbourhood}/general-contractor/{business} | Neighbourhood directory, DF | A-Tech, ECH, Spark, Tip Top | Free listing; choose the neighbourhood of the business address | P1 |
| 26 | SD City Market | sdcitymarket.com/listing/home-appliance-services/ | Local directory, DF | 858, ECH | Free listing | P1 |
| 27 | Right Round Here SoCal | socal.rightroundhere.com/appliance-repair/san-diego-ca/ | Local directory, DF | Spark | Free listing | P1 |
| 28 | Best in San Diego | bestin-sandiego.com/best-appliance-repair-services-in-san-diego/ | Local list | Spark | Submit; usually needs reviews | P2 |
| 29 | Elite5Pro | elite5pro.com/appliance-repair/san-diego-ca/ | List, DF | 858, Premier, Spark | Submit. Decline paid "featured" slots | P2 |
| 30 | Local Media San Diego, North County Coastal | localmediasandiego.com/services/north_county_coastal/ | Local directory, DF | A-Tech | Free listing; fits the coastal service area | P1 |
| 31 | **WasteFreeSD repair-centre database** (I Love A Clean San Diego) | wastefreesd.org/centers/… (example: /centers/reliable-service-company/) | Nonprofit directory, DF (rank 44) | Reliable only | Ask to be added as an appliance repair centre: hotline@cleansd.org, 1-800-237-2583. **Perfect fit for a repair-only brand** | P0 |
| 32 | I Love A Clean San Diego FIX-IT! Repair & Reuse workshops / SD Fix-It Clinic | cleansd.org (workshops) · facebook.com/sdfixitclinic | Volunteer partner mention, PR angle | New | Volunteer a technician for a repair clinic. Ask to be credited on the event or recap page. Earned, and it gives the press story for #40 | P2 |
| 33 | San Diego Coastal Chamber of Commerce | sandiegocoastalchamber.com | Chamber member directory | New | Membership (an ordinary dues-paying membership, not a link purchase); attend one mixer | P1 |
| 34 | Solana Beach Chamber | solanabeachchamber.com (GrowthZone directory: business.solanabeachchamber.com) | Chamber directory | New | Membership; joint Encinitas and Solana Beach young-professional events | P1 |
| 35 | San Marcos Chamber | sanmarcoschamber.com | Chamber directory | Cool Guys | Membership, if San Marcos is served (doc 04 "North draft") | P2 |
| 36 | Encinitas, Carlsbad, Rancho Bernardo, Poway chambers | URLs not verified in this research | Chamber directories | New | Membership in the 1–2 chambers matching the confirmed service area | P2 |
| 37 | East County Chamber / Fallbrook Chamber | business.eastcountychamber.org/list/ql/home-garden-12.htm (DF) · business.fallbrookchamberofcommerce.org | Chamber directories | Spark; The Repair Tech | Only if those areas are served. Currently outside doc 04 scope | Gated |
| 38 | Youth sports sponsorship (Little League, AYSO, school foundations in the service area) | League sites' sponsor pages | Sponsorship mention | Box (concordamericanlittleleague.org, DF) | Sponsor because it is real local marketing. Accept whatever link attribute the league uses. Never ask for dofollow or for anchor text | P2 |
| 39 | Charity repair or donation story | — | Earned PR | Precision ("First Heating and Air Units to Community Church") | Repair or replace a nonprofit's or a family's appliance at no charge. Publish a case study, then pitch row 40 | P2 |
| 40 | Local press: The Coast News; SD Union-Tribune community titles (Del Mar Times, Encinitas Advocate, RSF Review, La Jolla Light) | thecoastnews.com · sandiegouniontribune.com (URLs for the community titles not verified) | Earned editorial | **None of the 11 operators** | Pitch data stories that only a technician can tell: San Diego hard-water scale in dishwashers and washers; salt-air corrosion on coastal condensers (both are doc 04 §6.7 guides). Offer quotes for seasonal pieces | P2 |
| 41 | Expert-source quotes (Qwoted, Featured) | qwoted.com · featured.com | Earned editorial, often DF | Box (therationalkitchen.com Sub-Zero review, DF) | Answer journalist queries on appliance reliability, repair vs replace, luxury refrigeration | P2 |
| 42 | Parts-distributor dealer or servicer pages | e.g. wcpdistributing.com (pattern) | Supplier page, DF | Box (wcpdistributing.com) | Ask the distributors the business buys from whether they publish servicer or partner pages | P2 |
| 43 | Manufacturer servicer locators (Sub-Zero/Wolf, Miele, BSH, Speed Queen…) | manufacturer sites | Authority link plus leads | Not observed for SD operators | **Only with real authorization.** Never imply it (16 CCR §2751; doc 02 §6) | Gated |
| 44 | "Best appliance repair websites" roundups; design galleries | freshysites.com/web-design-development/best-appliance-repair-websites/ · cyberoptik.net/blog/best-appliance-repair-websites/ · anytimedigitalmarketing.com (DF) | Showcase links | 858 (all three) | Submit once the site launches. The planned WebGL signature homepage is a credible design-gallery entry | P2 |
| 45 | HVAC lists and licence-derived profiles | iaq.works · hvacpilot.com (SD County top 10, DF) · bestcalifornia.business/hvac/{city}/ (DF) · thehvacprolist.com · besthvaccompanies.com · buildzoom.com (CSLB profiles; not checked) | HVAC citations | Precision | Only after the CSLB C-20 is confirmed (doc 04 §6.8) | Gated |

**Suggested sequence**
- **P0, weeks 0–2:** rows 1–9 and 31. That gives about 15 citations, with identical NAP everywhere.
- **P1, months 1–3:** rows 10–18, 22–27, 30, 33–34. That adds about 25 domains, many of them dofollow.
- **P2, months 3–9:** rows 19–21, 28–29, 32, 35–36, 38–44. These are the editorial and earned links, which need reviews and a track record first.

**Tracking:** re-run `backlinks/summary` and the clean `backlinks/list` quarterly. The KPI is clean referring main domains: 40 by month 9.

### 4.2 Do not do

| Tactic | Seen at | Why not |
|---|---|---|
| Paid guest posts on "news" networks with exact-match anchors | Spark (~25 domains: breaking-stories.net, worldwidenewsroom.com, techautomates.com…) | Link scheme under Google's spam policies; zero local relevance. Spark ranks *despite* these links, not because of them |
| Press-release syndication for links | 858 (16 copies of one release) | Syndicated releases are nofollow or ignored; no lasting value. A release is fine for real news, never as a link tactic |
| Comment, forum and article-directory spam | A-Tech (~30 domains) | Pure spam; drags the spam score up |
| PBN / expired-domain networks, "dark-side links" vendors | Common in the spam category | Manual-action risk on a young domain |
| Paying for "best of" placement or "featured" badges that link out | Offered by some list sites | Paid links that pass PageRank; disclose or avoid |
| Exact-match-domain microsites | Premier (6 EMDs such as subzerorepairsandiego.com, dacorrepairsandiego.com) | Doorway or duplicate risk; splits reviews and NAP |

---

## 5. What competitors rank for, by URL pattern (US, DataForSEO Labs)

### 5.1 Totals

| Domain | Ranked keywords (total) | Top 10 | ETV (US, est. visits/mo) | Notes |
|---|---|---|---|---|
| axisrepair.com | 1,668 | 745 | 3,040 | Sacramento/LA/Ventura/Temecula plus a few SD pages |
| premierappliancesandiego.com | 1,309 | 232 | 2,363 | SD-only |
| sparkappliancerepair.us | 779 | 137 | 872 | SD |
| precision-ac.com | 336 | 38 | 227 | HVAC, North County |
| alphaproappliancerepair.com | 107 | 12 | 51 | **1,336 URLs, only 59 rank** |
| uhauz.com | 18 | 4 | 8 | — |

### 5.2 By URL pattern (keywords / top-10 / ETV / ranking URLs)

| Pattern | Axis | Premier | Spark | Precision | Alpha Pro | Uhauz |
|---|---|---|---|---|---|---|
| Guides / blog | **1,145 / 507 / 1,429 / 51** | 141 / 63 / 90 / 11 | 48 / 0 / 21 / 6 | 230 / 19 / 34 / 17 | 23 / 0 / 5 / 6 | 4 / 1 / 5 / 2 |
| Error codes | **252 / 127 / 790 / 42** | 4 / 4 / 3 / 1 | 22 / 3 / 75 / 3 | — | 3 / 0 / 0 / 1 | — |
| Brands | 73 / 40 / 303 / 29 | **301 / 41 / 1,274 / 11** | **249 / 41 / 515 / 17** | 26 / 1 / 101 / 15 | 22 / 2 / 5 / 16 | 2 / 0 / 0 / 2 |
| Service pages | 8 / 7 / 9 / 3 | 76 / 17 / 649 / 6 | 188 / 36 / 71 / 17 | 13 / 1 / 13 / 7 | 13 / 1 / 13 / 6 | 1 / 0 / 0 / 1 |
| Home | 18 / 11 / 349 / 2 | 118 / 55 / 281 / 1 | 54 / 30 / 128 / 1 | 21 / 14 / 63 / 1 | 7 / 0 / 5 / 1 | — |
| Cities | 36 / 23 / 147 / 16 | 55 / 31 / 47 / 19 | 71 / 21 / 39 / 15 | 14 / 1 / 4 / 5 | 14 / 1 / 4 / 7 | 11 / 3 / 3 / 7 |
| Cost | — | — | 64 / 5 / 20 / 5 | — | 4 / 0 / 11 / 2 | — |
| Brand × city | — | — | — | 7 / 0 / 1 / 4 | 21 / 8 / 7 / 20 | — |

Classification rules are in `scripts/aggregate.py` (Appendix A). Axis's "cities" are mostly non-SD: `/sacramento/` 7 keywords and ETV 50, `/los-angeles/` 7, `/ventura/` 4, `/temecula/` 2, `/chula-vista/` 2, `/la-jolla/` 1, `/escondido/` 1.

### 5.3 Axis's error-code and guide pages: they rank and earn traffic, but not in San Diego

**Answer: yes, they rank, and they carry the domain.**
- Share of the site: 1,397 of 1,668 keywords (84%) and about 2,219 of 3,040 ETV (73%).
- `/error-codes/`: 42 URLs, 252 keywords, 127 top 10, 25 top 3, ETV 790. 163 of those keywords have volume ≥100.
- `/guides/`: 51–52 URLs, 1,145 keywords, 507 top 10, 105 top 3, ETV 1,430. 582 of those keywords have volume ≥100.

Example rankings:

| Keyword | US vol | Pos | URL |
|---|---|---|---|
| fixing ice maker | 40,500 | 4 | /guides/refrigerator-repair/ice-maker-not-working/ |
| ice on wall | 18,100 | 4 | /guides/freezer-repair/ice-buildup-walls/ |
| samsung washer 4c code | 8,100 | 7 | /error-codes/samsung-washer-4c/ |
| replace igniter gas stove | 8,100 | 5 | /guides/stove-repair/replace-igniter/ |
| samsung washer ur code | 5,400 | 5 | /error-codes/samsung-washer-ur/ |
| oven temperature sensor | 5,400 | 6 | /guides/oven-repair/replace-temperature-sensor/ |
| washer belt replacement | 4,400 | 2–4 | /guides/washer-repair/replace-drive-belt/ |
| bosch dishwasher code e24 | 3,600 | 6 | /error-codes/bosch-dishwasher-e24/ |
| repair dishwasher door latch | 3,600 | 3 | /guides/dishwasher-repair/door-latch-problems/ |
| code d90 on lg dryer | 2,900 | 4 | /error-codes/lg-dryer-d90/ |
| fix dishwasher soap dispenser | 2,900 | 6 | /guides/dishwasher-repair/soap-dispenser-not-opening/ |
| how to clean coils of refrigerator | 2,400 | 3 | /guides/refrigerator-repair/clean-condenser-coils/ |
| e22 bosch dishwasher | 1,900 | 3 | /error-codes/bosch-dishwasher-e22/ |
| bosch dishwasher e25 | 1,300 | 4 | /error-codes/bosch-dishwasher-e25/ |
| 22 e (Samsung fridge) | 880 | 3 | /error-codes/samsung-refrigerator-22e/ |

**But none of Axis's 1,532 analysed keywords contains "san diego".** The traffic is national, DIY-intent and on a multi-metro site. What this means for the client:

1. **Error-code and guide pages do earn rankings on a domain of rank about 24.** That validates doc 04's guide and error-code waves as achievable content, not just as theory.
2. **They do not prove lead value in SD.** Plan them as:
   - a topical-authority and AI Overviews (AIO) play (doc 04 §5);
   - an internal-link source into service and brand pages;
   - a review and phone-call trigger ("when to call a technician").

   Do not plan them as the primary lead channel.
3. **Premier shows the local lead model.**
   - Its brand pages earn 54% of its ETV: `/bosch-repair-san-diego` alone has 61 keywords, 27 in the top 10, ETV 426; Maytag 370; Samsung 287.
   - Its service pages add 27%: "dryer fixed" (74,000) #12.
   - Its home page ranks #2 for "appliance repair san diego" (1,600).

   This supports doc 04's brand-page priority (§6.3).
4. **Alpha Pro is the cautionary case.** It has 1,336 URLs (doc 02), mostly brand×city pages, but only 59 of them rank. Its ETV is 51. Programmatic scale without authority does not rank, which is consistent with doc 04 §7's doorway-page gate.

---

## 6. Keyword clusters that doc 04 misses

### 6.1 Diff numbers

- **Competitor keywords checked: 1,853.** That is every keyword with US volume ≥100 plus every keyword with a San Diego-area modifier (143).
- **Exact or word-set match in doc 04's data files: 334 (18%).** The 1,519 unmatched keywords are mostly synonyms of covered head terms. For example, "fix a washing machine" and "repairs for dryers" belong to doc 04's `/washer-repair/` and `/dryer-repair/` families, so they are not gaps.
- **Clustering** by topic (part / symptom / error-code family / brand × model / city / intent) gives 279 clusters. **65 clusters have no keyword at all in any doc 04 data file.** They are listed below, together with clusters that do appear in the data but have **no URL in §6**.

### 6.2 Missed clusters

Volumes are US Google Ads monthly volumes for the top keyword in each cluster. "Variants" = the number of competitor-ranked variants with volume ≥100.

**A. Part-replacement and DIY guides.** No keyword from these clusters is in doc 04, and §6.5 has symptom guides only.

| Cluster | Top keyword (US/mo) | Variants | Competitor URL (best position) |
|---|---|---|---|
| Washer drive belt | washer belt replacement 4,400; belt for a washing machine 4,400 | 32 | axisrepair.com/guides/washer-repair/replace-drive-belt/ (#2) |
| Dishwasher door gasket / seal | dishwasher seal replacement 8,100; replace dishwasher gasket 8,100 | 27 | axisrepair.com/guides/dishwasher-repair/replace-door-gasket/ (#8) |
| Washer drain-pump filter | drain pump filter washing machine 8,100; washer drain filter 6,600; washing machine drain cleaning 2,400 | 19 + 10 | axisrepair.com/guides/washer-repair/clean-drain-pump-filter/ (#6) |
| Gas stove igniter | replace gas stove igniter 8,100 | 21 | axisrepair.com/guides/stove-repair/replace-igniter/ (#5) |
| Dryer thermal fuse | dryer thermal fuse 14,800; …replacement 8,100; where is thermal fuse 720 | 11 + 3 | axisrepair.com/guides/dryer-repair/replace-thermal-fuse/ (#6) |
| Oven temperature sensor / calibration | oven temperature sensor 5,400; thermostat calibration 5,400 | 11 + 1 | axisrepair.com/guides/oven-repair/replace-temperature-sensor/ (#3) |
| Dishwasher soap dispenser | fix dishwasher soap dispenser 2,900 | 8 | axisrepair.com/guides/dishwasher-repair/soap-dispenser-not-opening/ (#6) |
| Dishwasher door latch | repair dishwasher door latch 3,600 | 3 | axisrepair.com/guides/dishwasher-repair/door-latch-problems/ (#3) |
| Refrigerator condenser-coil cleaning | how to clean coils of refrigerator 2,400 | 15 | axisrepair.com/guides/refrigerator-repair/clean-condenser-coils/ (#3) |
| Electric burner / bake element | fix oven heating element 1,600; electric cooktop coil replacement 880 | 5 + 12 | axisrepair.com/guides/oven-repair/replace-bake-element/ (#7); …/stove-repair/replace-electric-burner-element/ (#6) |
| Dishwasher spray arms | clean dishwasher spray arms 2,400 | 11 | axisrepair.com/guides/dishwasher-repair/clean-spray-arms/ (#13) |
| Levelling | how to level a washer 1,300; how to level a fridge 720 | 6 + 12 | axisrepair.com/guides/washer-repair/level-the-washer/ (#12); …/level-the-fridge/ (#5) |
| Manual defrost | defrost a fridge 1,900 | 13 | axisrepair.com/guides/refrigerator-repair/manual-defrost/ (#35) |

*Recommendation:* do not create 13 DIY pages in wave 2. Instead:
- Fold the 6 highest-value parts into the matching symptom guides as "the usual failed part" sections, using the exact part names as H3s:
  - belt → `/guides/washer-not-spinning/`;
  - thermal fuse → `/guides/dryer-not-heating/`;
  - igniter → `/guides/gas-stove-not-lighting/`;
  - gasket → `/guides/dishwasher-leaking/`;
  - drain filter → `/guides/washer-not-draining/`;
  - temperature sensor → `/guides/oven-not-heating/`.
- Add standalone part guides in wave 3 only if Search Console shows impressions for those terms.

**B. Symptom guides missing from §6.5.** The keywords appear in doc 04 data, but no URL is assigned.

| Cluster | Top keyword (US/mo) | Competitor URL (best position) |
|---|---|---|
| Dryer not spinning / drum not turning | dryer not spinning 3,600 | axisrepair.com/guides/dryer-repair/drum-not-turning/ (#14) |
| Dryer noise | dryer making loud noise 1,900; why is my dryer making a loud noise 720 | axisrepair.com/guides/dryer-repair/loud-noises/ (#7) |
| Dishwasher won't start | dishwasher won't turn on 1,900 | axisrepair.com/guides/dishwasher-repair/wont-start/ (#4) |
| Washer won't turn on | washing machine won't turn on 1,300 | axisrepair.com/guides/washer-repair/wont-start/ (#11) |
| Washer smell | why does my washer smell 3,600 | axisrepair.com/guides/washer-repair/strange-odors/ (#60) |
| Freezer ice build-up | ice on wall 18,100 (ambiguous intent) | axisrepair.com/guides/freezer-repair/ice-buildup-walls/ (#4) |
| Glass cooktop cracked | glass cooktop broken 720 | axisrepair.com/guides/stove-repair/smooth-top-cracked/ (#6) |
| Microwave sparking *(microwave is held for an owner decision)* | why does microwave spark metal 880 | axisrepair.com/guides/microwave-repair/sparking-inside/ (#7) |
| Brand × symptom | samsung dryer not heating 12,100 | sparkappliancerepair.us/samsung-dryer-not-heating/ (#32) |
| Ice maker "fix" variants *(doc 04's `/guides/ice-maker-not-working/` exists but lacks these)* | fixing ice maker 40,500; repair an ice maker 40,500 | axisrepair.com/guides/refrigerator-repair/ice-maker-not-working/ (#4) |

**C. Error-code families with no §6.6 URL**

| Family | Top keywords (US/mo) | Competitor URL (best position) |
|---|---|---|
| **Whirlpool oven / range** (no oven or range code library exists in doc 04) | whirlpool range/oven/stove f9 code 590 each; oven code f2 390; whirlpool range f2 code 320 (≈20 variants, ≈5,700 summed) | axisrepair.com/error-codes/whirlpool-oven-f9-e0/ (#10); /error-codes/whirlpool-oven-f2/ (#3) |
| LG oven | lg oven f9 code 880 | sparkappliancerepair.us/lg-oven-f9-error/ (#16) |
| Whirlpool / Maytag dishwasher | f8 e4 whirlpool dishwasher 720; e4 f8 maytag dishwasher 480 | axisrepair.com/error-codes/whirlpool-dishwasher-f8-e4/ (#13) |
| Samsung refrigerator *(listed in doc 04 §3.8 at ≈2,100, but no §6.6 URL)* | 22 e 880 | axisrepair.com/error-codes/samsung-refrigerator-22e/ (#3) |
| Bosch washer | bosch washing machine e18 210 (×9 variants) | axisrepair.com/error-codes/bosch-washer-e18/ (#5) |
| GE dryer / washer | what does e 10 mean 590; e2 meaning 170 | axisrepair.com/error-codes/ge-dryer-e10/ (#18) |
| LG / Frigidaire refrigerator | if e 260; sy ef frigidaire 140 | axisrepair.com/error-codes/lg-refrigerator-er-if/ (#19); /frigidaire-refrigerator-sy-ef/ (#3) |
| Additions to existing §6.6 pages | whirlpool cabrio lf code 480 (→ whirlpool-washer); lg washing machine code fe 880 (→ lg-washer); samsung sc code 480 (→ samsung-washer) | Axis #9–#24; Spark #15 |

*Recommendation:* add `/guides/error-codes/whirlpool-oven/` (F9-E0, F2, F3, F6-E4) and `/guides/error-codes/samsung-refrigerator/` (22E, 33E, 39E, 5E, OF OF) to wave 3. Add Whirlpool/Maytag dishwasher codes as a shared page.

**D. Brand × model-line terms.** No doc 04 keyword covers them. They belong as sections or FAQs on the existing brand pages (§6.3), not as new URLs.

| Cluster | Top keyword (US/mo) | Competitor URL (best position) |
|---|---|---|
| Whirlpool Cabrio | whirlpool cabrio washing machine repair 14,800 | sparkappliancerepair.us/whirlpool-appliance-repair-san-diego/ (#11) |
| Kenmore Elite / Kenmore front-load / stackable | kenmore elite washing machine repair 5,400; kenmore front load… 1,600; kenmore stackable… 210 | sparkappliancerepair.us/kenmore-appliance-repair-san-diego/ (#7–#14) |
| Maytag Centennial / Bravos | maytag centennial washing machine repair 4,400; maytag bravos xl… 720 | premierappliancesandiego.com/maytag-repair-san-diego (#17); Spark (#13) |
| Front-load / top-load washer by brand | lg / samsung front load washer repair 6,600 / 5,400; samsung / lg top load 5,400 | Spark /lg-washer-repair-san-diego/ (#12); Axis /brands/samsung/washer-repair/ (#20) |
| French-door / side-by-side refrigerator by brand | ge side by side refrigerator repair 1,300; ge / lg french door 720 / 880 | axisrepair.com/brands/ge/refrigerator-repair/ (#5, #8) |
| Frigidaire dryer / microwave / double oven | frigidaire dryer repair 4,400; repair frigidaire microwave 5,400; frigidaire double oven repair 320 | axisrepair.com/brands/frigidaire/dryer-repair/ (#6), /microwave-repair/ (#7) |
| LG ice maker | lg ice maker repair 4,400 | axisrepair.com/brands/lg/refrigerator-repair/ (#10) |
| Brands outside doc 04's list | hisense fridge repair 720; insignia dryer 320; haier dishwasher 210; galanz microwave 210; beko washing machine 170 | Axis #7–#13; Premier #22; Alpha Pro #32 |

**E. HVAC clusters missing from §6.8.** These are gated on the C-20 licence.

| Cluster | Top keyword (US/mo) | Competitor URL (best position) |
|---|---|---|
| AC coil cleaning (vinegar, cleaners) | a c vinegar 40,500; cleaner for ac coils 27,100 | precision-ac.com/can-you-use-vinegar-to-clean-ac-coils/ (#12–#50) |
| AC smell | a c smells like mildew 4,400 | precision-ac.com/why-does-your-home-ac-smell-like-mildew/ (#50) |
| AC noise | ac making buzzing noise 1,000 | precision-ac.com/8-reasons-why-your-air-conditioner-is-making-a-loud-buzzing-noise/ (#24) |
| HVAC brand repair | ge air conditioner repair 3,600; samsung mini split repair 1,600 | precision-ac.com/brands/ge/ (#23); /brands/samsung/ (#7) |

**F. Content outside repair intent.** Doc 04 has none of these. Low lead value; optional.

| Cluster | Top keyword (US/mo) | Competitor URL (best position) |
|---|---|---|
| Oven self-clean | oven self clean 9,900; self clean 1,900 (19 variants) | premierappliancesandiego.com/blog/…/133-what-is-the-oven-self-clean-feature (#16–#41) |
| Induction vs electric cooktop | electric vs induction cooktop 6,600 | premierappliancesandiego.com/blog/139-induction-vs-electric-cooktops (#59) |
| Stove / oven lifespan *(doc 04's lifespan guide lists fridge, dishwasher, washer and dryer, not stove)* | how long do stoves last 880 | alphaproappliancerepair.com/how-long-do-ovens-and-ranges-last (#36) |
| Oven door cleaning | how to clean an oven door 1,600 | premierappliancesandiego.com/blog/127-oven-door-cleaning (#43) |

**G. Geography and language that doc 04 never measured.** These are owner decisions.

| Cluster | Keywords (US/mo) | Competitor URL (best position) |
|---|---|---|
| Chula Vista | appliance repair chula vista 320; chula vista washer repair 320; refrigerator repair chula vista 70 | sparkappliancerepair.us/appliance-repair-in-chula-vista/ (#4–#5) |
| El Cajon / Lakeside / Spring Valley / Santee / La Mesa / National City / Imperial Beach | lakeside 260; el cajon 140; spring valley 140; santee 70; la mesa 70; national city 70; imperial beach 20 | premierappliancesandiego.com/appliance-repair-in-{city}-ca (#1–#7); Spark /appliance-repair-in-santee/ (#4) |
| Spanish-language | reparación de refrigeradores cerca de mi 720; reparador de refrigeradores cerca de mi 480 | premierappliancesandiego.com/refrigerators-repair-san-diego (#21). Sears has a full Spanish section |
| Commercial | commercial appliance repair near me 1,300; fridge repair commercial 2,400; speed queen commercial washer repair 1,300 | alphaproappliancerepair.com/commercial-appliance-repair-san-diego (#6) |

Doc 04 §3.6 queried only coastal and North County cities. South Bay and East County demand is real: Chula Vista alone is San Marcos-sized. It is held by Spark, Premier and the El Cajon-based Reliable. Keep it out of scope unless the owner serves those cities, but record it as a known gap. Commercial stays excluded, per doc 04 §3.13 and the audit.

---

## 7. San Diego businesses that market both appliance and HVAC repair

### 7.1 Teardown matrix

| | Reliable Appliance, Heating & Air | Sears Home Services (SD) | The Repair Tech | Aerify Heating & Air | A-Tech Appliance Repair | Rancho Bernardo Appliance Repair |
|---|---|---|---|---|---|---|
| URL | appliancerepairsservices.com | searshomeservices.com/locations/ca/san-diego/sears-appliance-repair/4575-la-jolla-village-dr | therepairtech.com | aerifysandiego.com | a-techrepair.com | ranchobernardoappliancerepair.com |
| Base | 324 Coogan Way, El Cajon | University City (national brand, Transform SR Brands LLC) | 641 Superior St, Escondido | 12626 Willow Rd, Lakeside | La Jolla area | Rancho Bernardo |
| Services | Appliances (standard plus "premium / white-glove") **and** HVAC | Appliances; central AC, heat pumps, furnaces (Carrier, Trane, Lennox, Goodman); maintenance; Sears Protect warranty | HVAC install, maintenance, duct cleaning; appliance services = dryer vents plus gas/propane equipment (reviews mention fridge and washer repair) | AC, heating, plumbing, air purification, ductwork, inspections, **appliance repair and installation** | 10 appliance types; "AC & Heating Repair" in the hero copy and the quote form only | 18 appliance services plus **Heating Repair** and **Air Conditioning Repair "from $249"**, plus commercial "from $399" |
| Repair vs install | Repair, plus "energy-efficient system installations" (HVAC) | Repair and maintenance (installation not sold on this page) | **Install-led HVAC**; "Repair-First Recommendations" copy; free install estimates; financing | Install and repair | Repair only | Repair only |
| URLs | **1** (one-page site; /about-us/, /services/, /contact/, robots.txt and sitemaps all 404) | National Next.js site | 76 | 106 (26 of them tag pages) | 75 (32 /services/; a "hello-world" post) | 136 (65 blog; 10 location pages; a "…-copy" duplicate) |
| Title | "Reliable Appliance Heating & Air" (32) | "Appliance Repair Near You in University City, CA \| Sears Home Services" (70) | "Home - The Repair Tech \| Escondido, CA" (38) | "Home - Aerify Heating & Air Conditioning" (44) | "Appliance Repair Services San Diego" (35) | "Rancho Bernardo Appliance Repair \| Same-Day Service" (51) |
| H1 | "Keep Your Home Perfectly Comfortable All Year Round" | "Appliance Repair in University City, San Diego, CA" | "Reliable HVAC & Appliance Services for San Diego Homes & Businesses" | "Comfort You Can Count On, All Year Long" | Two H1s: "Welcome to A-Tech Appliance Repair Service Provider in San Diego", "Our Brands" | "RANCHO BERNARDO APPLIANCE REPAIR" plus "$30 OFF" |
| Meta description | none | yes (University City / Golden Triangle) | yes | yes | yes | yes |
| JSON-LD | **none** | LocalBusiness, Service, OfferCatalog, Offer, FAQPage, Review, Rating, GeoShape, BreadcrumbList | Organization, WebPage, Article (no LocalBusiness) | WebPage, WebSite, FAQ (Question/Answer), NewsArticle | Yoast defaults only (WebPage, WebSite, BreadcrumbList) | HomeAndConstructionBusiness, FAQPage, GeoCoordinates, OpeningHours; the AC page adds Service, Offer, OfferCatalog |
| Licences shown | "License: A43613 & 962632" | "License Info" footer link only | "Licensed, Insured & Bonded" (no number) | "Lic #: 975547 \| #47660" | none | "licensed and insured" (no number) |
| **CSLB check** (2026-12-03) | **962632: RELIABLE APPLIANCE SERVICE INC, El Cajon. Active; issued 2011-06-28, expires 2027-06-30. C-20 + C-61/D-28. Workers' comp current; no complaint disclosure** | Name search "Sears Home…": 8 rows, none an active Sears HVAC licence (1055034 cancelled, 721379 expired, 480858 expired; "Sears Home Services" survives only as the previous name on 957300, now Willgrow Inc, D-24/D-28). **Not verified** | **1109595: THE REPAIR TECH INC dba THE HVAC TECH. Active; issued 2023-09-05, expires 2027-09-30. C-20** | **975547: AERIFY HEATING AND AIR. Active; C-20 + C-36 (plumbing); expires 2028-03-31** | Name searches "A-Tech Appliance" and "A Tech Appliance": **0 rows** | "Rancho Bernardo Appliance": **0 rows** |
| BHGS-style number | A43613 (shown, not verified) | — | — | #47660 (shown, not verified) | — | — |
| Price / offer | "$25 OFF repair only (new customers & seniors)", "Free service call with repair"; LSA "$89 diagnostic, waived on repair" (doc 02) | Diagnostic $90–$150, waived if you proceed; 180-day guarantee (Sears Protect) | Financing; membership plans | Financing | "Free quote" | Appliances "from $129–$159"; AC "from $249"; "$30 off first repair" |
| Reviews | **LSA 4.9 (4.7K), 34+ yrs** (doc 02 §2.3); none on the site | "524 Customer Reviews" on the page | **336 Google** (Trustindex widget); Yelp 22 | Yelp 77 | La Jolla pack 4.8 (441) (doc 02) | Claims "2295+ Positive Online Reviews", "8057+ Satisfied Clients" (not verified) |
| Lighthouse mobile (Perf · LCP · weight · JS) | **97** · 2.0 s · 421 KB · 0 KB | 62 · 1.6 s · 4.4 MB · **3.9 MB JS (TBT 4.5 s)** | 63 · **10.2 s** · 2.9 MB · 262 KB | 54 · 2.9 s · **29.9 MB** · 1.0 MB (TBT 1.8 s) | 48 · 8.9 s · 2.7 MB · 946 KB (doc 02: 38 · 11.8 s) | 71 · 5.1 s · 2.7 MB · 323 KB (AC page 77 · 3.3 s) |
| Backlinks (§2.1) | Rank 18 · 146 ref. main domains · 54 clean | national | not measured | not measured | Rank 30 · 166 ref. main domains · 75 clean | Rank 0 · 50 ref. main domains (mostly spam) |

**Also marketing both (not torn down):**
- **Prime Air Solutions**, yourprimeservice.com. "HVAC Contractor & Appliance Repair in San Diego, CA". SD and Sacramento. 4.9 Google (327), 4.8 Yelp (214). CSLB 1090002 (11040 Bryce Way, San Diego 92129): active, C-20, issued 2022-04-13. HVACBusiness and AggregateRating schema. Installs.
- **Big City HVAC & Appliances Repair**, bigcityhomeservice.com. H1 "HVAC & Appliance Repair Services". Addresses at 13879 Via Lactea, San Diego 92129 and Issaquah, WA. CSLB 1081758 (Affordable Services and Appliances Repair dba Big City): active, C-20. The board notes "may be suspended … if the qualifying person is not replaced by 01/24/2027". Installs.
- **Fuse HVAC & Appliance Repair.** Has a Yelp SD listing. CSLB rows only for its Monterey and Placentia entities.

### 7.2 Notes per rival

- **Reliable** is the review leader for the combined offer (LSA 4.7K), but its web presence is a single page.
  - The page has only `tel:` links, no forms, no meta description, no schema and no service pages.
  - It holds 127 broken backlinks from an older, larger site.
  - Lighthouse scores 97 only because nothing is on the page.
  - It wins through LSA and GBP in East County (El Cajon). Its CSLB licence pairs C-20 with D-28 (doors, gates and activating devices), so the company also works on garage-door openers.
  - It cannot rank organically for service, brand or symptom terms with this site.
- **Sears** is the closest *repair-only* appliance + HVAC analog.
  - The page is about 4,000 words with a Spanish section and full LocalBusiness/Service/FAQ schema.
  - It localises its copy: hard water drives dishwasher and washer calls; salt air corrodes La Jolla and Pacific Beach condensers. That is the same angle as doc 04's local guides, so the client's guides must go deeper (real job data, photos).
  - It is a national call centre with a heavy Next.js page (3.9 MB JS).
- **The Repair Tech** is the most direct North County threat to the positioning.
  - Women-owned and family-run, with a C-20 licence, 336 Google reviews, Fallbrook Chamber membership, "Repair-First Recommendations" copy, and an Escondido base.
  - Its appliance menu is thin (dryer vents, gas equipment) and its HVAC side sells installation.
  - Its LCP is 10.2 s.
- **Aerify** is a full-service HVAC and plumbing contractor that also lists "Appliance Repair & Installation". Its homepage is 29.9 MB.
- **A-Tech and Rancho Bernardo Appliance Repair** are appliance shops that sell AC and heating repair.
  - A CSLB name search returns no licence for either name. Either they hold a licence under a different legal name, or they offer HVAC work without one.
  - This is a factual note, not a legal conclusion, but it shows that "licensed for HVAC, with the number on the page" is a real differentiator.
  - RB Appliance Repair's AC page ranks #3 for "ac repair rancho bernardo" in TinyFish (doc 03), which proves thin combined pages can rank on small city queries.

### 7.3 Verdict: is "repair-only appliance + HVAC under one roof" unclaimed?

**No, it is not unclaimed.**
- At least 8 SD businesses market appliance and HVAC together.
- At least five of them hold an active, verified C-20: Reliable (962632), The Repair Tech (1109595), Aerify (975547), Prime Air Solutions (1090002) and Big City (1081758).
- Reliable already owns the review lead in the combined category: 4.7K LSA reviews, 34+ years.
- Doc 02 finding 12 ("unclaimed in the premium segment") and doc 03 §4 ("Sears is the only overlap") should be corrected to this.

**What is still open (narrower and defensible):**
1. **Verifiable licensing on the page.**
   - Only Reliable and Aerify print a CSLB number; no one links it to the CSLB lookup.
   - A-Tech and RB Appliance Repair sell HVAC with no licence found.
   - A site that shows the BHGS registration and the C-20 number, each linked to the official lookup, is differentiated. This depends on the owner's actual licences.
2. **Repair-only.**
   - Every C-20 rival sells installation: Reliable ("system installations"), Repair Tech, Aerify, Prime and Big City.
   - Only Sears is repair and maintenance only, and Sears is a national call centre.
   - "We repair; we don't sell you a new system" is unclaimed among local C-20 holders. Doc 03 already notes the trade-off: HVAC margin sits in replacements, so repair-only limits HVAC revenue per lead.
3. **Coastal and North County premium focus.**
   - The combined players are based in El Cajon, Lakeside, Escondido and Sacramento, or are national.
   - None targets La Jolla, Del Mar, RSF or Carmel Valley luxury kitchens together with HVAC.
4. **Site quality.** Every combined rival has a weak site:
   - Reliable: one page, no schema.
   - Repair Tech: LCP 10.2 s.
   - Aerify: 29.9 MB.
   - A-Tech: LCP 8.9–11.8 s.
   - RB: LCP 5.1 s.

**Positioning to use:** "The licensed repair team for your kitchen, laundry and comfort systems: we fix what you have."
- Licence numbers go in the header and footer, linked to the CSLB and BHGS lookups.
- Use this only once the C-20 is real. Until then, use appliance-only messaging (doc 04 §6.8 gate).

---

## 8. Corrections to earlier docs

| Doc | Statement | Correction |
|---|---|---|
| 01 §1.3 | Client domain has "zero links or history" | It has 65 referring domains (58 main domains), **all spam**, first seen 2026-06-11. This is ambient crawler spam. Monitor it in Search Console; no disavow unless there is a manual action |
| 02 §1, 03 §1 | "Not measured: backlinks and domain authority" | Measured here (§2) |
| 02 §2.5.5 and finding 12 | "Only Reliable … and A-Tech sell both"; "unclaimed in the premium segment" | At least 8 businesses sell both (§7.1). Only the *repair-only + verified licence + coastal premium* combination is open (§7.3) |
| 03 §4 | "None does appliance repair; Sears is the only overlap" | That holds only for doc 03's HVAC sample. Reliable, The Repair Tech, Aerify, Prime and Big City are verified C-20 HVAC companies that also do appliances |
| 04 §3.6 | City demand measured for coastal and North County only | South Bay and East County demand exists (§6.2 G). Record it as out of scope by decision, not as having no demand |
| 04 §6.5–6.6 | Symptom and error-code URL set | Add the clusters in §6.2 B and C, or fold them into existing pages as recommended |

---

## 9. Owner inputs that change these recommendations

1. **BHGS registration number and CSLB C-20 status.** These decide whether the "verified licence" positioning (§7.3) and HVAC citations (§4 row 45) are available.
2. **Exact service area.** Chamber choice (rows 33–37), WasteFreeSD region, and whether South Bay and East County (§6.2 G) stay excluded.
3. **Spanish-speaking staff.** Gates the Spanish cluster.
4. **Real manufacturer authorizations, if any.** Gates row 43 and any "authorized" wording.
5. **Willingness to do one community repair or charity project per quarter.** Feeds rows 32, 39 and 40, which are the only earned local press nobody in the market has.

---

## Appendix A. Data and scripts

Durable copies are in `docs/research/data/`:
- `08-gap-2-referring-domains-categorized.tsv`: 1,507 rows. Columns: target, referring domain, category, dofollow, spam score, example URL, title.
- `08-gap-2-competitor-ranked-keywords-us.tsv`: 3,393 rows. Columns: domain, keyword, US volume, CPC, KD, intent, position, URL, ETV, URL pattern.

Raw API responses and scripts are in the scratchpad `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/authority/`. The scratchpad can be cleared; the two TSVs above are the durable record.
- `raw/backlinks_summary_batch1.json`, `raw/backlinks_summary_batch2.json`: §2.1
- `raw/refdomains_batch1_raw.json`, `raw/refdomains_batch2_raw.json`, `raw/refdomains_all.tsv`, `raw/backlinks_list_clean_raw.json` (730 clean rows), `raw/categorized_domains.json`, `raw/nonspam_by_cat.txt`: §3
- `raw/rk_axis.json`, `raw/rk_axis_ecg1.json`, `raw/rk_axis_ecg2.json`, `raw/rk_spark.json`, `raw/rk_alphapro.json`, `raw/rk_premier.json`, `raw/rk_precision.json`, `raw/rk_uhauz.json`, `raw/rk_all_classified.json`, `raw/agg_by_pattern.json`: §5
- `raw/diff_rows.json`, `raw/clusters_vs_doc04.json`, `raw/clusters_missing.txt`: §6
- `raw/cslb_lookups.json`, `pages/*.html`, `lh/*.json`: §7
- `scripts/categorize.py`, `scripts/aggregate.py`, `scripts/diff04.py`, `scripts/cluster04.py`, `scripts/parsepage.py`, `scripts/lhsum.py`
