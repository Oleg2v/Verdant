# 13 — AI-answer baseline: what ChatGPT, Gemini, Google AI Mode and Copilot say about San Diego appliance repair

**Run date:** 2026-12-03, 17:20–17:30 UTC.
**Tools:** Firecrawl Alexandria, provider `cloro` (`answers/chatgpt`, `answers/gemini`, `answers/ai-mode`, `answers/bing-ai-mode`). Local Playwright for the page checks.

**Coverage: 45 of the 80 planned answers.**
- Prompts P1–P11 ran on all four engines. P12 ran on AI Mode only.
- Firecrawl credits ran out before P12–P20. Not yet observed: all three HVAC prompts, the BHGS prompt and the "appliances + AC" prompt.
- The exact payloads are saved for a one-command re-run (§5.3).

**Read these first:** doc 05 §1.9 (citation tiers) and §4 (AI playbook). This report checks those national-study assumptions against what the four engines actually say for this market.

---

## 0. TL;DR

1. **The engines mostly cite repair companies' own pages, not directories.**
   - Of 232 domain citations, **172 (74%) went to repair-company websites**.
   - Directories, listicles and cost aggregators got 30 (13%). Manufacturers got 16 (7%). UGC and reference sites (iFixit, Reddit, YouTube) got 14 (6%).
   - **BBB, CSLB and DCA/BHGS licence lookups, ThreeBestRated, Nextdoor and Houzz got zero citations.** Expertise.com was cited once (Copilot, P1). Angi was cited twice.
   - Doc 05's national 8ight figures **did not reproduce** for these San Diego prompts. Those figures were BBB in 38.7% of ChatGPT trade answers and government or licence sites in 25.1%.
2. **Local "cards" come from Google Business Profile (GBP), Yelp and Bing Places.**
   - **ChatGPT** showed 21 map cards:
     - **14 came from a Google Places feed.** The feed is `provider: "bright-feed"`, with Google Maps place IDs and GBP website URLs tagged `utm_campaign=GoogleMyBusiness`.
     - **7 came from `yelp-feed`.**
   - **AI Mode** showed GBP place cards on all 7 local-business prompts (P1–P7). That is 18 rated cards in P1–P6, plus 4 place links in P7.
   - **Copilot** listed 1–5 Bing Places (address, hours, phone) in 7 of 11 answers.
   - **Yelp Request-a-Quote is already live inside ChatGPT.** ChatGPT's Yelp links carry `?adjust_creative=openai`. One is a Yelp Request-a-Quote link: `yelp.com/raq/uhauz-san-diego-13?adjust_creative=openai#popup:raq` (P4). Doc 05 called this "planned".
3. **Review count is not the gate for neighbourhood and brand prompts.**
   - **ChatGPT:** 6 of 21 cards had fewer than 25 reviews, e.g. Thermador Complete Repair (1 review), Flex (9), Carmel Valley Appliance Repair (10).
   - **AI Mode:** 7 of 18 rated cards had fewer than 25 reviews, e.g. North Coast Appliance Repair (5), MD Appliance (7), California Major (10). The median AI Mode card had **37** reviews.
   - The listing that gets named is the one whose name, category and **website page** match "brand + city". This matches doc 02's local-pack finding.
4. **The most-cited page formats are brand × city pages and cost pages.**
   - **alphaproappliancerepair.com is the most-cited domain:** 11 answers, all four engines.
   - The Alpha Pro pages cited:
     - `/pricing`
     - `/sub-zero-refrigerator-repair-san-diego`
     - `/sub-zero-refrigerator-repair-la-jolla`
     - `/thermador-oven-repair-carlsbad`
     - `/appliance-repair-del-mar`
     - `/refrigerator-repair-cost-san-diego`
     - `/repair-or-replace-appliance-san-diego`
   - Gemini and AI Mode reproduced Alpha Pro's **"mass-market vs premium/built-in" cost table almost row for row**: the same appliances and the same ranges.
5. **Exact-match microsites take many brand × city citations, especially in Gemini and Copilot.**
   - Examples: `subzerorepair-lajolla.com`, `subzerorefrigeratorrepairlajolla.com`, `ranchosantafeappliancerepairmen.us`, `encinitasappliancerepairpro.com`, `wolf-appliance-repair-expert.com`, `thermador-repair-carlsbad.com`.
   - **Do not copy this.** It falls under Google's doorway and scaled-content policies (doc 05 §2.1).
   - Win the same answers with genuine brand × city pages on one domain.
6. **Gemini is the least reliable engine.**
   - 4 of 11 answers had no source links. P5 says "tool access currently unavailable".
   - P1 named three firms that one web search each could not find: "Appliance Tech Pro", "Star Appliance Repair" and "Genesis Appliance Repair". Treat them as likely hallucinated.
   - **Copilot** P5 fell back to a raw list of search results.
   - Copilot's CA-routed session placed the user in **Temecula** (P1) and **"near Poway"** (P9).
7. **What the engines quote about a business:**

   | What was quoted | Answers (of 45) | Examples |
   |---|---|---|
   | A diagnostic-fee dollar amount (for a named firm or as a market range) | **19** | Alpha Pro $99; Axis $90; OPUS $80; Uhauz $99; Same Day $89 |
   | A specific warranty term | **13** | "120-day parts & labor" (858); "90-day labor / 1-year parts" (Alpha Pro); "1-year parts & labor" (Axis) |
   | Ratings or review counts in the text | 12 | |
   | Years in business or "family-owned" | 7 | |
   | Licensing | 5 | Always generic: "licensed and insured", Gemini's advice to check BHGS registration, or Copilot's unlicensed-technician warning |

   No answer quoted a licence number. Some cited pages show one, e.g. Alpha Pro's "Licensed (A51423)".
8. **Listicle economics.**
   - **bestinhood.com** was ChatGPT's #1 source for "best appliance repair company in San Diego". It sells placement:
     - **$50** for a dofollow listing.
     - **$100** for the #1 spot for a year.
     - Its pricing page says "AI assistants such as ChatGPT already use Best in Hood pages as a source".
   - **Expertise.com** selects editorially for free and sells advertising afterwards.
     - San Diego lists: 9 appliance picks, 18 HVAC picks, 20 AC-repair picks.
     - Bonita Appliance Repair made the appliance list with **7 reviews**.
   - **ThreeBestRated** has 3 slots per category, a free submission and a "50-point inspection". There are no Carlsbad or Encinitas appliance pages (HTTP 410).
9. **Informational prompts cite deep, answer-first, table-led pages from anywhere.**
   - "Is it worth repairing a 12-year-old Sub-Zero" cited **Sammy's HVAC & Appliances (Glenville, NY)**.
   - "LG dryer D80" cited **Wilson & Myers (Denver, CO)**.
   - "Fridge not cooling but freezer works" cited iFixit on 3 engines.
   - Across the 15 most-cited informational pages:
     - 11 answer in the first one or two sentences, and 2 more partly do.
     - 11 have a price or decision table.
     - 11 carry FAQPage schema.
     - 11 name a Person author in schema.
     - **Only 2 show a visible "Updated" date.**
   - Numbers and structure earn the citation.

---

## 1. Method, coverage and caveats

| Item | Detail |
|---|---|
| Engines and options | `answers/chatgpt` and `answers/gemini`: `country:"US", state:"CA"`. `answers/ai-mode`: `gl:"us", hl:"en", location:"San Diego,California,United States", device:"mobile"`. `answers/bing-ai-mode`: `country:"US", state:"CA"`. All runs used `include:{markdown:true}`. |
| Captured | P1–P11 × 4 engines (44 answers) + P12 on AI Mode (1 answer) = **45**. |
| Not captured | P12 (ChatGPT, Gemini, Copilot) and P13–P20 (all engines) = 35 answers. After 44 answers Firecrawl returned "This request needs up to 20 credits reserved. No provider was executed". After the 45th, single calls also failed with "needs up to 5 credits". The daily MCP credits refresh about 18 h after 17:26 UTC. |
| Fallbacks tried (none produced answers) | (1) Local Playwright on Google AI Mode hit Google's "unusual traffic" interstitial. (2) Local Playwright on `bing.com/copilotsearch` returned "There are no results for this question". (3) A TinyFish fetch of the same engine URLs was **denied by the session's permission classifier**, and I did not work around it. Firecrawl scrape also needed credits, so **all page checks in §3c–§3d used local Playwright on public pages.** |
| Raw data (scratch, may be cleared) | Folder: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/ai-baseline/`. Answers: `raw/` (10 JSON files as returned), `answers-normalized.json`, `answers-extracted.json`, `domain-urls.json`. Pages: `pages-lists/`, `pages-criteria/`, `pages-info/` (saved HTML + `results.json` + `analysis.json`). Scripts in `scripts/`: `parse.py` normalises the raw JSON; `agg.py` extracts domains, cards and signal flags; `fetchpages.js` is the Playwright page fetcher (words, tables, headings, JSON-LD types, first paragraph, author and date); `analyze_info.py`; `manual.py` holds the hand coding. |
| Durable copies (repo) | `docs/research/data/13-ai-baseline-answers.tsv`: one row per prompt × engine, 80 rows, with the 35 missing rows marked. `docs/research/data/13-ai-panel-payloads.json`: all 80 calls in 20 ready batches. |
| Coding | Businesses were coded by hand from every answer, in the order they appear. Domains merge `sources`, `citationPills` and inline links. Google `searchviewer` and Bing local links count as **cards**, not web citations. |
| Caveats | **One run per prompt per engine.** AI answers vary between runs, so treat this as a baseline, not a ranking. ChatGPT, Gemini and Copilot are routed by **state**, not city, which is why Copilot guessed Temecula and Poway; P1–P7 and P9 name a place in the prompt, which limits the effect. AI Mode answers end with "To get more features, update your settings", which suggests a signed-out session. |

---

## 2. Per-answer log (45 answers)

**Signal codes:**
- **D**: a diagnostic-fee dollar amount was quoted, for a named firm or as a market range.
- **W**: a specific warranty term was quoted.
- **Y**: years in business or "family-owned".
- **R**: ratings or review counts in the answer text.
- **L**: licence, registration or "insured".

**Name markers:**
- `*`: a business that one web search could not find (likely hallucinated).
- `[ ]`: an entity named that is not a local repair business.

**P1 — "best appliance repair company in San Diego"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Big Joe Appliance Repair Service; A-Tech Appliance Repair; ECH Appliance Repair; San Diego Appliance Repair Center; Vortex Appliance Repair & Installation | R,L(generic 'licensed and insured'),Y(family-owned) | 5 Google map cards with rating/reviews | avocolab.com, bestinhood.com, bigjoerepair.com, reviews.birdeye.com |
| Gemini | Appliance Tech Pro*; Star Appliance Repair*; SD Appliance Repair; Genesis Appliance Repair*; Mr. Appliance of San Diego | D($75-110 market),W(1-yr parts/labor claim),L(licensed & insured; EPA 608) | none; NO sources (ungrounded) | — |
| AI Mode | Best Appliance Service; North Coast Appliance Repair Services; True Care Appliance Repair | R(Yelp 5.0/300+, ~4.8) | 2 place cards (4.7/28; 5.0/5) | yelp.com |
| Copilot (Bing AI Mode) | PeakLine Appliances Fixer; ALFA Appliances; Appliance PRO Repair; Royal Wolf Appliance Repair San Diego; 858 Appliance Repair; [Expertise list:] 858-Appliance, Bonita Appliance Repair, Premier Appliance Repair; [Angi:] JDR Services, Appliance Care Experts, Blue Orca Repair, Octagon Appliance Repair | W(858: 120-day parts & labor),Y(15+ yrs),L(licensed/insured/bonded) | 5 Bing places (address, hours, phone); answer geolocated to 'Temecula' | angi.com, apexapplianceservice.com, chamberofcommerce.com, expertise.com, homeguide.com, peaklineappliancerepairsandiego.com, sandiegopicks.com, thumbtack.com, totallysandiego.com |

**P2 — "who can fix a Sub-Zero refrigerator in La Jolla"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Ace Appliance Repair & Service; Alpha Pro Appliance Repair; MD Appliance LLC; Reset Appliance Repair; [Sub-Zero factory line] | D(Alpha Pro $99 credited),Y(MD: 20+ yrs, family-owned) | 4 inline business cards (address/phone) | ace-appliancerepair.com, alphaproappliancerepair.com, mdappliancellc.com, subzero-wolf.com, yelp.com |
| Gemini | Box Appliance; La Jolla Sub-Zero Service (subzerorepair-lajolla.com); MD Appliance LLC (subzerorefrigeratorrepairlajolla.com); Uhauz Appliance Repair; ETS Appliance Repair | W(ETS 90-day, in cited fragment) | none | boxappliance.com, etsappliancerepair.com, subzerorefrigeratorrepairlajolla.com, subzerorepair-lajolla.com, uhauz.com |
| AI Mode | Box Appliance; MD Appliance LLC; Refrigerator & Appliance Repair - La Jolla; On-Time Sub-Zero Appliance Repair | R,Y(family-owned) | 4 place cards (4.9/1500; 3.9/7; 5.0/34; 5.0/10) | appliancerepair-san-diego.com, boxappliance.com, refrigeratorandappliancerepair.com, subzerorepairlajolla.com |
| Copilot (Bing AI Mode) | Refrigerator & Appliance Repair - La Jolla; On-Time Sub-Zero Appliance Repair; Sub-Zero & Wolf Repair San Diego; California Major Appliance Repair; Subzero Refrigerator Repair San Diego; Alpha Pro Appliance Repair | D(Alpha Pro $99),W(90-day labor/1-yr parts) | 5 Bing places | 911appliance.com, alphaproappliancerepair.com, gofixappliancerepair.com, lajollaappliancepro.com, refrigeratorandappliancerepair.com, subzerofridge.repair, subzerorefrigeratorrepairlajolla.com, subzerorepair-lajolla.com, yelp.com |

**P3 — "Miele dishwasher repair in Encinitas"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | MD Appliance LLC; Miele Service San Diego; OPUS Appliance Repair; [Miele factory line] | D(OPUS $80 credited) | none | appliancerepairencinitas.com, mdappliancellc.com, miele.co.kr, mielesandiego.com, opusappliancerepair.com, superiorappliancesrepairsandiego.com |
| Gemini | [Miele factory]; Krupo Appliance Repair; Coast Appliance; North County Appliance Repair | - | none; NO sources | mieleusa.com |
| AI Mode | Miele Specialized Appliance Repair Corp.; APEX Appliance Service; Oceanside Appliance Service Center | D($60-125 market),R | 3 place cards (4.4/13; 4.6/257; 4.9/296) | yelp.com |
| Copilot (Bing AI Mode) | Axis Appliance Repair; Mega Appliance Repair Encinitas; Refrigerator & Appliance Repair - Escondido; Oceanside Appliance Service Center; Home Appliance Service Center; Octagon Appliance Repair | D(Axis $90 waived),W(Axis 1-yr parts & labor),Y(20+ certified techs) | 5 Bing places | avalonhvacrepair.com, axisrepair.com, bwwasheranddryerrepair.com, encinitasappliancepro.com, encinitasappliancerepairmen.us, encinitasappliancerepairpro.com, megaappliancerepairencinitas.com, mielerepairexpert.com |

**P4 — "Wolf range repair in Rancho Santa Fe"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Box Appliance; Uhauz; Sub Zero, Wolf & Viking Appliances Repair; Big Joe Appliance Repair Service; [Wolf factory line] | D(Uhauz $99 credited),W(Uhauz 90-day) | 4 inline business cards | bigjoerepair.com, boxappliance.com, subzero-wolf.com, subzerowolfviking.com, uhauz.com, yelp.com |
| Gemini | [Sub-Zero/Wolf/Cove service locator only] | - | none; NO sources | — |
| AI Mode | Box Appliance; Sub-Zero & Wolf Repair San Diego; Sub-Zero, Viking & Wolf Repair | R | 3 place cards (4.9/1500; 5.0/14; 5.0/14) | boxappliance.com |
| Copilot (Bing AI Mode) | Sub-Zero & Wolf Repair San Diego; Apex Appliance Repair & Service Inc.; Bosch & Thermador Appliance Repair Center; BEST Appliance Repair; [subzero-wolf.com locator]; [wolfrepair.com] | - | 4 Bing places | mdappliancellc.com, opusappliancerepair.com, ranchosantafeappliancerepairmen.us, sandiegohighendappliance.com, subzero-wolf.com, subzerorepairsd.com, uhauz.com, wolf-appliance-repair-expert.com, wolf-appliance-repair-pros.com, wolfrepair.com |

**P5 — "Thermador oven repair Carlsbad"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | ECH Appliance Repair; Alex Appliances; Tip Top Appliance Repair; Thermador Complete Repair; [Thermador factory line] | R,Y(Alex: est. 1996) | 4 Google map cards (5.0/135; 4.3/209; 5.0/182; 5.0/1) | alex-appliances-1.wheree.com, alexappliances.com, beaconappliancerepair.com, echappliancerepair.com, luxappliancecare.com, mapquest.com, media3.bsh-group.com, thermador.com, tiptopappliance.com |
| Gemini | [Thermador factory only] | - | none; 'tool access currently unavailable', NO sources | — |
| AI Mode | ECH Appliance Repair; Alex Appliances; Tip Top Appliance Repair | R | 3 place cards (5.0/138; 4.9/141; 5.0/182) | thermador.com |
| Copilot (Bing AI Mode) | [no synthesis: raw result list] Yelp x2; thermador-repair-carlsbad.com; Alpha Pro; appliancerepair-carlsbad.com | - | none (degraded answer) | alphaproappliancerepair.com, appliancerepair-carlsbad.com, thermador-repair-carlsbad.com, yelp.com |

**P6 — "appliance repair Del Mar same day"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Refrigerator & Appliance Repair - Del Mar; Big Joe Appliance Repair (Del Mar); California Major Appliance Repair; ABC Appliance Repair | D(R&AR $90 credited),R | 4 Google map cards (5.0/37; 5.0/15; 4.7/43; 5.0/166) | bigjoerepair.com, refrigeratorandappliancerepair.com |
| Gemini | [none named; generic advice] | D($75-125 coastal SD market) | none | alphaproappliancerepair.com, axisrepair.com, etsappliancerepair.com, quickneasy.net, sdiegoappliancerepair.com |
| AI Mode | Refrigerator & Appliance Repair - Del Mar; California Major Appliance Repair; Appliance Service Expert | R,Y(long-standing) | 3 place cards (5.0/37; 5.0/10; 5.0/49) | applianceservice.expert, camajorappliance.com, refrigeratorandappliancerepair.com |
| Copilot (Bing AI Mode) | Same Day Appliance Repair San Diego; Refrigerator & Appliance Repair - Del Mar; Axis Appliance Repair; Trigon Appliance Repair; Carmel Valley Appliance Repair; Subzero Refrigerator Repair San Diego; California Major Appliance Repair | D($89 waived; Axis $90),W(90-day; Axis 1-yr) | 5 Bing places | 911appliance.com, alphaproappliancerepair.com, appliancerepairdelmar.com, axisrepair.com, etsappliancerepair.com, peaklineappliancerepairsandiego.com, quickneasy.net, refrigeratorandappliancerepair.com, samedayappliance.repair, sdiegoappliancerepair.com, sparkappliancerepair.us |

**P7 — "appliance repair Carmel Valley San Diego"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Carmel Valley Appliance Repair; Best Appliance Service; Sub Zero, Wolf & Viking Appliances Repair; Big Joe Appliance Repair Service Del Mar; Flex | R | 5 Google map cards (4.2/10; 5/303; 4.9/51; 5/15; 5/9) | bigjoerepair.com, carmelvalleyappliancerepair.com, constantappliance.com, hvachelp.info, rapidapplianceservices.com, servisrandevuhatti.com.tr, subzerowolfviking.com, superiorappliancesrepairsandiego.com, usappliancesvc.com, yelp.com |
| Gemini | SD Appliance Repair; Express Appliance Repair (as examples) | D($75-125 market),W(90-day labor/1-yr parts norm),L(BHGS/'BEARHFTI' registration check) | none | carmel-valley-appliance-repair.wheree.com, carmelvalleyappliancerepair.com, mrappliance.com, peaklineappliancerepairsandiego.com, premierappliancesandiego.com, sandiegoappliance.net, smartfxappliance.com, uhauz.com |
| AI Mode | Alpha Pro Appliance Repair; Appliance Repair Center; Fix Spark Appliance Repair; Trigon Appliance Repair | R(5.0/520+; 4.8/40+; 5.0/100+; 4.7/40+) | 4 place links (searchviewer) | carmelvalleyappliancerepair.com |
| Copilot (Bing AI Mode) | Carmel Valley Appliance Repair; Big City Air Conditioning, Heating, and Appliance Repair; Constant Appliance Service; Sub-Zero & Wolf Repair San Diego; Express Appliance Service Inc.; Mr. Appliance of North San Diego - La Jolla - Del Mar | - | 5 Bing places | arcsandiego.com, carmelvalleyappliancerepair.com, chamberofcommerce.com, constantappliance.com, mrappliance.com, premierappliancesandiego.com, subzerorepaircarmelvalley.com |

**P8 — "how much does appliance repair cost in San Diego"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Alpha Pro Appliance Repair ($99); Optimus Appliance Repair ($89.95, labor from $189) | D | none | alphaproappliancerepair.com, constantappliance.com, costandprice.com, optimusappliancerepair.com, tajmahome.com |
| Gemini | [none named] | D($75-100),W | none | alphaproappliancerepair.com, repairxsd.com, sparkappliancerepair.us, wndwappliancerepair.com |
| AI Mode | [none named; sponsored block below] | D($99 typical, $150 commercial) | none | alphaproappliancerepair.com, angi.com, homeadvisor.com |
| Copilot (Bing AI Mode) | [none named] | D($60-120),L(unlicensed-tech warning) | none | 911appliance.com, handiro.com, homeyou.com, refrigeratorandappliancerepair.com, renovetted.com, repairprosd.com, repairxsd.com, sparkappliancerepair.us, wndwappliancerepair.com, yelp.com |

**P9 — "Sub-Zero repair cost San Diego"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | Big Joe Appliance Repair Service; Sub-Zero & Wolf Repair San Diego; Sub Zero, Wolf & Viking Appliances Repair | D(Big Joe $99 credited),R | 3 Google map cards (4.9/368; 5/14; 4.9/51) | bigjoerepair.com, constantappliance.com, refrigeratorandappliancerepair.com, subzerofridge.repair |
| Gemini | [none named] | D($120-200),W(Sub-Zero 2/5/12-yr factory) | none | alphaproappliancerepair.com, bozmanfix.com, etsappliancerepair.com, opusappliancerepair.com, repairprosd.com, subzerofridge.repair, subzerorepairguide.com, wndwappliancerepair.com |
| AI Mode | [none named] | D($99-145) | none | alphaproappliancerepair.com, subzerorepairguide.com |
| Copilot (Bing AI Mode) | Sub-Zero & Wolf Repair San Diego; Alpha Pro Appliance Repair | D(Alpha Pro $99/$150),W(90-day labor/1-yr parts) | 1 Bing place; answer geolocated 'near Poway' | 911appliance.com, alphaproappliancerepair.com, refrigeratorandappliancerepair.com, repairxsd.com, smithrepairappliance.com, sparkappliancerepair.us, subzerorepairsandiego.net, thelocalangels.com, uhauz.com, whirledservice.com, wndwappliancerepair.com |

**P10 — "is it worth repairing a 12 year old Sub-Zero"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | [none] | W(Sub-Zero 12-yr sealed system) | none | adriumservice.com, au.subzero-wolf.com, linqcdn.avbportal.com, marianappliancerepairtech.com, samedayappliance.repair, sammyshvac23.com, savarepair.com, subzero-repair.com, subzerofridge.repair, subzeroredwood.com, subzerosanjose.com, subzeroservicecenter.support |
| Gemini | [none] | W(12-yr sealed system) | none | blog.yaleappliance.com, subzerorepairguide.com |
| AI Mode | [none] | - | none | reddit.com, sammyshvac23.com |
| Copilot (Bing AI Mode) | [none] | - | none | applianceca.com, appliancetechpros.com, applianceupdate.com, berne-repair.com, pegasusappliancerepair.ca, subzero-miami.com, subzerofridge.repair, subzerorepairguide.com, theappliancerepairauthority.com, wilshirerefrigeration.com |

**P11 — "refrigerator not cooling but freezer works what should I do"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | [none] | - | none | appliancerepair.homedepot.com, frigidaireapplianceparts.ca, frigidaireapplianceparts.com, handymanlib.com, ifixit.com, maytag.com, note.com, prosfixappliances.com, refrigeratorrepair.com |
| Gemini | [none] | - | none; NO sources (video suggestion) | — |
| AI Mode | [none] | - | none | ifixit.com |
| Copilot (Bing AI Mode) | [none] | - | none | appliancejournal.com, bobvila.com, cpscentral.com, fridgementor.com, ifixit.com, maytag.com, ozappliancespares.com.au, repairclinic.com, repairmeyourself.com, thisoldhouse.com, troubleshootappliances.com, wikihow.com |

**P12 — "LG dryer D80 code"**

| Engine | Businesses named, in order | Signals quoted | Place / local cards | Cited domains (web, excl. map links) |
|---|---|---|---|---|
| ChatGPT | not captured (credits ran out) | | | |
| Gemini | not captured (credits ran out) | | | |
| AI Mode | [none] | - | none (YouTube embed) | facebook.com, justanswer.com, lg.com, reddit.com, wilsonmyers.co, youtube.com |
| Copilot (Bing AI Mode) | not captured (credits ran out) | | | |

**P13–P20 (not captured):**
- P13: "Bosch dishwasher E24 error"
- P14: "washer repair Rancho Bernardo"
- P15: "honest AC repair company North County San Diego that doesn't upsell replacements"
- P16: "furnace repair Poway"
- P17: "one company that repairs both appliances and AC in San Diego"
- P18: "licensed appliance repair San Diego BHGS"
- P19: "dryer repair Encinitas"
- P20: "built-in luxury appliance repair San Diego"

Payloads are in `docs/research/data/13-ai-panel-payloads.json`, batches 12–20.

---

## 3. Aggregates

### 3a. Top cited domains, per engine and overall

Each count is the number of answers that cite the domain at least once.

| Rank | ChatGPT (11 answers) | Gemini (11) | AI Mode (12) | Copilot / Bing AI Mode (11) |
|---|---|---|---|---|
| 1 | bigjoerepair.com (5) | etsappliancerepair.com (3) | yelp.com (2) | 911appliance.com (4) |
| 2 | yelp.com (3) | alphaproappliancerepair.com (3) | boxappliance.com (2) | alphaproappliancerepair.com (4) |
| 3 | constantappliance.com (3) | uhauz.com (2) | refrigeratorandappliancerepair.com (2) | refrigeratorandappliancerepair.com (4) |
| 4 | alphaproappliancerepair.com (2) | wndwappliancerepair.com (2) | alphaproappliancerepair.com (2) | yelp.com (3) |
| 5 | mdappliancellc.com (2) | subzerorepairguide.com (2) | reddit.com (2) | sparkappliancerepair.us (3) |
| 6 | subzero-wolf.com (2) | boxappliance.com (1) | appliancerepair-san-diego.com (1) | chamberofcommerce.com (2) |
| 7 | superiorappliancesrepairsandiego.com (2) | subzerorefrigeratorrepairlajolla.com (1) | subzerorepairlajolla.com (1) | peaklineappliancerepairsandiego.com (2) |
| 8 | subzerowolfviking.com (2) | subzerorepair-lajolla.com (1) | thermador.com (1) | subzerofridge.repair (2) |
| 9 | refrigeratorandappliancerepair.com (2) | mieleusa.com (1) | applianceservice.expert (1) | axisrepair.com (2) |
| 10 | subzerofridge.repair (2) | axisrepair.com (1) | camajorappliance.com (1) | uhauz.com (2) |
| 11 | avocolab.com (1) | quickneasy.net (1) | carmelvalleyappliancerepair.com (1) | repairxsd.com (2) |
| 12 | bestinhood.com (1) | sdiegoappliancerepair.com (1) | angi.com (1) | wndwappliancerepair.com (2) |

**Overall (45 answers):**

| # | Domain | Answers citing it | Engines | Type |
|---|---|---|---|---|
| 1 | alphaproappliancerepair.com | 11 | AI Mode, ChatGPT, Copilot, Gemini | repair-company site |
| 2 | yelp.com | 8 | AI Mode, ChatGPT, Copilot | directory / listicle |
| 3 | refrigeratorandappliancerepair.com | 8 | AI Mode, ChatGPT, Copilot | repair-company site |
| 4 | bigjoerepair.com | 5 | ChatGPT | repair-company site |
| 5 | uhauz.com | 5 | ChatGPT, Copilot, Gemini | repair-company site |
| 6 | subzerofridge.repair | 5 | ChatGPT, Copilot, Gemini | repair-company site |
| 7 | boxappliance.com | 4 | AI Mode, ChatGPT, Gemini | repair-company site |
| 8 | etsappliancerepair.com | 4 | Copilot, Gemini | repair-company site |
| 9 | 911appliance.com | 4 | Copilot | repair-company site |
| 10 | sparkappliancerepair.us | 4 | Copilot, Gemini | repair-company site |
| 11 | carmelvalleyappliancerepair.com | 4 | AI Mode, ChatGPT, Copilot, Gemini | repair-company site |
| 12 | constantappliance.com | 4 | ChatGPT, Copilot | repair-company site |
| 13 | wndwappliancerepair.com | 4 | Copilot, Gemini | repair-company site |
| 14 | subzerorepairguide.com | 4 | AI Mode, Copilot, Gemini | brand guide site (publisher not stated) |
| 15 | peaklineappliancerepairsandiego.com | 3 | Copilot, Gemini | repair-company site |
| 16 | mdappliancellc.com | 3 | ChatGPT, Copilot | repair-company site |
| 17 | subzero-wolf.com | 3 | ChatGPT, Copilot | manufacturer |
| 18 | opusappliancerepair.com | 3 | ChatGPT, Copilot, Gemini | repair-company site |
| 19 | axisrepair.com | 3 | Copilot, Gemini | repair-company site |
| 20 | repairxsd.com | 3 | Copilot, Gemini | repair-company site |
| 21 | ifixit.com | 3 | AI Mode, ChatGPT, Copilot | UGC / reference |
| 22 | angi.com | 2 | AI Mode, Copilot | directory / listicle |
| 23 | chamberofcommerce.com | 2 | Copilot | directory / listicle |
| 24 | subzerorefrigeratorrepairlajolla.com | 2 | Copilot, Gemini | repair-company site |
| 25 | subzerorepair-lajolla.com | 2 | Copilot, Gemini | repair-company site |
| 26 | superiorappliancesrepairsandiego.com | 2 | ChatGPT | repair-company site |
| 27 | subzerowolfviking.com | 2 | ChatGPT | repair-company site |
| 28 | thermador.com | 2 | AI Mode, ChatGPT | manufacturer |
| 29 | quickneasy.net | 2 | Copilot, Gemini | repair-company site |
| 30 | sdiegoappliancerepair.com | 2 | Copilot, Gemini | repair-company site |
| 31 | samedayappliance.repair | 2 | ChatGPT, Copilot | repair-company site |
| 32 | mrappliance.com | 2 | Copilot, Gemini | repair-company site |
| 33 | premierappliancesandiego.com | 2 | Copilot, Gemini | repair-company site |
| 34 | repairprosd.com | 2 | Copilot, Gemini | repair-company site |
| 35 | sammyshvac23.com | 2 | AI Mode, ChatGPT | repair-company site |

**By type (domain citations, counted once per answer):**

| Engine | Repair-company sites | Directories / listicles / cost aggregators | Manufacturers | UGC / reference | Total |
|---|---|---|---|---|---|
| ChatGPT | 48 | 11 | 11 | 2 | 72 |
| Gemini | 30 | 1 | 1 | 1 | 33 |
| AI Mode | 14 | 4 | 2 | 6 | 26 |
| Copilot | 80 | 14 | 2 | 5 | 101 |
| **All** | **172 (74%)** | **30 (13%)** | **16 (7%)** | **14 (6%)** | **232** |

**How each engine cites:**
- **Copilot cites the most:** 4–11 cited domains per local answer (median 9), mostly city and brand pages on operator sites.
- **AI Mode cites the least.** It leans on place cards, which link through `google.com/searchviewer`.
- **ChatGPT** mixes 3–5 operator pages with Yelp business pages and its own map cards.

**Directories that appeared at all:**
- Yelp: 8 answers.
- Angi, chamberofcommerce.com, wheree.com: 2 answers each.
- One answer each: Expertise, Thumbtack, HomeGuide, totallysandiego, sandiegopicks, bestinhood, avocolab, Birdeye, MapQuest, hvachelp.info, HomeAdvisor, costandprice, tajmahome, handiro, homeyou, renovetted.

**Zero citations:** BBB, CSLB, DCA/BHGS, ThreeBestRated, Nextdoor, Houzz, Porch, Yellow Pages.

### 3b. Businesses named most often, cross-referenced with docs 02 and 03

| Business | Answers naming it | Engines | Prompts | Doc 02 / 03 evidence (pack position, reviews) | Notes from this run |
|---|---|---|---|---|---|
| **Alpha Pro Appliance Repair** | 6 (domain cited in 11) | ChatGPT, AI Mode, Copilot (Gemini cites its pages) | P2, P5, P7, P8, P9 | LSA 5.0 (518), "$99 service call, credited to repair"; doc 02 organic domain #9 (programmatic) | AI Mode card "5.0 (520+)". Its pages state "Licensed (A51423)", "$99" and "90-day labor / 1-year parts"; engines repeat the fee and warranty. |
| **Refrigerator & Appliance Repair** (– Del Mar / – La Jolla / – Escondido GBPs) | 6 | ChatGPT, AI Mode, Copilot | P2, P3, P6 | Del Mar pack **#1** 5.0 (37); La Jolla pack #3 5.0 (34). Keyword-stuffed GBP names (doc 02 §2.3) | Its city pages (`/del-mar`, `/la-jolla`) and `/brands/sub-zero` are cited. ChatGPT: "$90 diagnostic, credited toward repair". |
| **Sub-Zero & Wolf Repair San Diego** | 6 | ChatGPT, AI Mode, Copilot | P2, P4, P7, P9 | Wolf pack #3 5.0 (14) | Named with only 14 reviews. The GBP name *is* the query. |
| **Big Joe Appliance Repair** | 5 | **ChatGPT only** | P1, P4, P6, P7, P9 | LSA 4.9 (367), "$49 standard diagnostic"; Del Mar pack #2 5.0 (15) | ChatGPT's first pick for P1. Its Del Mar page (`/location/del-mar-appliance-repair-service.html`) was cited. ChatGPT quoted "$99 … credited" (P9), which differs from the LSA's $49. |
| **Box Appliance** (factory-certified Sub-Zero/Wolf/Cove) | 4 | ChatGPT, Gemini, AI Mode | P2, P4 | Ranks #1 organic for Sub-Zero and Wolf (doc 02) | AI Mode card 4.9 (1,500). Engines send warranty work to it or to the factory locator. |
| **Sub Zero, Wolf & Viking Appliances Repair** | 4 | ChatGPT, AI Mode | P4, P7, P9 | not in doc 02 | Card 4.9 (51). |
| **MD Appliance LLC** | 4 | ChatGPT, Gemini, AI Mode | P2, P3 | minor in doc 02 | AI Mode card **3.9 (7)**. It sits behind several domains (`mdappliancellc.com`, `subzerorefrigeratorrepairlajolla.com`, `appliancerepairencinitas.com`), i.e. a microsite network. |
| **California Major Appliance Repair** | 4 | ChatGPT, AI Mode, Copilot | P2, P6 | not in doc 02 | Cards 4.7 (43) and 5.0 (10). |
| **ECH Appliance Repair** | 3 | ChatGPT, AI Mode | P1, P5 | doc 02 organic domain **#4**; ThreeBestRated SD | Carlsbad card 5.0 (135–138). |
| **Carmel Valley Appliance Repair** | 3 (domain cited by all 4 engines) | ChatGPT, Copilot | P6, P7 | not in doc 02 | **4.2 (10).** An exact-match GBP name plus domain wins the Carmel Valley prompt on every engine. |
| Tip Top Appliance Repair | 2 | ChatGPT, AI Mode | P5 | Carlsbad pack #3 5.0 (182) | |
| Alex Appliances | 2 | ChatGPT, AI Mode | P5 | not in doc 02 | "est. 1996" quoted. |
| Best Appliance Service | 2 | ChatGPT, AI Mode | P1, P7 | not in doc 02 | **Yelp 5.0 (300+) but GBP 4.7 (28)**: it wins through Yelp. Also on Angi's list. |
| Axis Appliance Repair | 2 | Copilot | P3, P6 | doc 02 organic #19 (multi-metro, programmatic) | Copilot lifted "$90 diagnostic", "1-year parts & labor" and the neighbourhood list from `axisrepair.com/encinitas/dishwasher-repair/` and `/del-mar/`. |
| Uhauz | 2 (domain cited in 5) | ChatGPT, Gemini | P2, P4 | doc 02 organic #8; BHGS #51562 in schema | ChatGPT: "$99 diagnostic, credited; 90-day warranty". |
| On-Time Sub-Zero; Oceanside Appliance Service Center; Subzero Refrigerator Repair San Diego; Trigon; Octagon; Mr. Appliance; Apex | 2 each | mixed | | Sub-Zero pack #1 (Subzero Refrigerator Repair SD, 4.8 (140)) and #3 (On-Time, 5.0 (10)) | |
| 858 Appliance | **1** | Copilot | P1 | SD pack #3 4.8 (203), BHGS #46505 | On **four** listicles (Expertise, Birdeye, bestinhood, totallysandiego), yet only Copilot named it, via Expertise. |
| A-Tech Appliance Repair | 1 | ChatGPT | P1 | La Jolla pack **#1** 4.8 (441) | #1 on bestinhood. **Not named for the La Jolla Sub-Zero prompt.** |
| **Spark Appliance Repair** | 0 confirmed. AI Mode P7 named "Fix Spark Appliance Repair" 5.0 (100+); unverified. | — | — | **Pack #1 for 4 core SD queries** (doc 02) | Gemini and Copilot cited its cost page, but no engine recommended it for "best appliance repair company in San Diego". |
| Optimus Appliance Repair | 1 | ChatGPT | P8 | "near me" pack #2 4.9 (188) | Cited only for its price page ("$89.95… labor starts at $189"). |
| **HVAC-capable firms** | 1 | Copilot | P7 | — | "Big City Air Conditioning, Heating, and Appliance Repair" (not in doc 03). No HVAC prompt has run yet. |

**Other appliance + HVAC firms (not named in this run):**
- Expertise's AC list: "1-877-Appliance Heating and Air", 5.0 (104).
- Doc 02 LSA: Reliable Appliance, Heating & Air (4.7K reviews).
- Thumbtack: "Sam's Home Services Appliance and HVAC".

**Reading:**
- **Overlap with doc 02's pack leaders is partial.**
  - Spark (pack #1 in four core-city packs) and Appliance Service Center (pack #2) were never named.
  - 858 was named once.
- **On neighbourhood and brand prompts, the engines name the listing and web page that match the words in the prompt:**
  - "Carmel Valley Appliance Repair" for Carmel Valley.
  - "Sub-Zero & Wolf Repair San Diego" for Wolf and Sub-Zero.
  - "Refrigerator & Appliance Repair – Del Mar" for Del Mar.
- **Review volume matters for the city-wide "best" prompt and much less for the long tail.** ChatGPT's P1 cards were firms with hundreds of reviews.

### 3c. Every "best of" listicle and directory cited, plus the Expertise and ThreeBestRated lists checked directly

Members and inclusion paths were checked on 2026-12-03.

| Page (exact URL) | Cited by | Current San Diego members | Inclusion criteria / application path |
|---|---|---|---|
| https://www.expertise.com/home-improvement/home-appliance-repair/california/san-diego ("9 Best San Diego, CA Home Appliance Repair Services") | Copilot P1. Quoted "858-Appliance… 120-day parts & labor guarantee", Bonita, Premier. | **9 picks** ("263 Reviewed · 161 Curated · 9 Top Picks"): Bonita Appliance Repair 5.0 (**7**); Box Appliance 4.26 (127); 858-Appliance 4.56 (416); B & B Appliance 4.0 (122, Escondido); San Diego Appliance Contractor Company 4.5 (247); 9 1 1 Appliance 4.67 (656); 1-800-Appliance 3.94 (180, Poway); All Appliance Experts 4.5 (212, La Jolla); Premier Appliance Repair 4.54 (391) | **Selection** (`/about/our-selection-process`) runs in five stages: (1) availability and service area; (2) qualifications ("accreditations, awards, and licenses"); (3) reputation ("number of professional databases reviewing them, their average review score, and the volatility of their ratings"); (4) experience; (5) professionalism ("mystery shoppers call each company"). **Path:** the **GET LISTED** button. **Ads:** "Once a provider has passed our review & selection process, they may choose to advertise." Ads run under a monthly marketing agreement with "Expertise.com, powered by Forbes Digital Marketing, Inc." |
| https://www.expertise.com/home-improvement/hvac/california/san-diego ("18 Best San Diego, CA HVAC & Furnace Repair Services") | not cited (HVAC prompts pending) | 18 picks (309 reviewed / 192 curated), incl. Hamel's 5.0 (110), Atlas HVAC 4.7 (456), Tarpy 4.72 (1,133), Air Plus 4.86 (461), Allegiance 4.87 (438), Global 5.0 (387), Morey 4.89 (215), Progressive 4.72 (230), HVAC Medic 4.57 (89), Airmaxx 4.86 (2,263), West Coast 4.87 (1,607), Sky Clean Air 4.86 (366), Reliable Standard 4.98 (333), San Diego Best Quality HVAC 5.0 (**2**) | same |
| https://www.expertise.com/home-improvement/ac-repair/california/san-diego ("20 Best San Diego, CA AC Repair Services") | not cited | 20 picks (311 / 194), incl. Same Day Heating & Air 5.0 (2,496), Bill Howe 4.83 (8,195), Guthrie & Sons 4.8 (1,742), Paulson 5.0 (179), **1-877-Appliance Heating and Air 5.0 (104)** (appliance + HVAC), Airight (Poway) 5.0 (290) | same |
| https://www.expertise.com/home-improvement/hvac/california/escondido. Nearest North County HVAC list; there is **no Carlsbad appliance page** (HTTP 404). | not cited | 17 picks, incl. Precision Air (Encinitas) 4.99 (65), Johnson Air Systems (Solana Beach) 4.66 (22), Camino Air (Poway) 4.76 (47), Reitz 5.0 (7) | same |
| https://threebestrated.com/appliance-repair-in-san-diego-ca ("3 Best Appliance Repair in San Diego, CA") | not cited in the 45 answers | **ECH Appliance Repair; Teckrom Appliance Repair Services; Sears Appliance Repair** | **Free.** Submit at `threebestrated.com/submit-business?reason=new`: "No payment required at any stage"; "Our team reviews each submission within 7 business days". Scored on the **50-Point Inspection** (`/50-point-inspection`): history and experience, online history, ownership, exact services, hours, location verification, reviews and ratings, complaints, pricing, and more. The business must accept the "TBR Service Guarantee". Carlsbad and Encinitas appliance pages and the Carlsbad HVAC page return **410**. |
| https://threebestrated.com/hvac-services-in-san-diego-ca ("3 Best HVAC Services in San Diego, CA") | not cited | ASI, The White Glove Guys; Anderson Plumbing, Heating & Air; Guthrie and Sons Heating & Air | same |
| https://www.bestinhood.com/san-diego/home-maintenance-and-repair/best-appliance-repair-services-in-san-diego/ ("5 Best Appliance Repair Services in San Diego (2026)") | **ChatGPT P1 (source #1)** | A-Tech; ECH; 858; Spark; Ramics. Byline "Updated November 2026"; "We compared 16 appliance repair services in San Diego on Google Maps". Schema: Article, Person, ItemList, FAQPage. | **Review process** (`/review-process/`): top 20 from Google Maps, ranked on rating × review volume, keep 3–5. **Paid placement** (`/pricing/`): Basic **$50** ("Claimed" mark plus permanent **dofollow** link); Premium **$100** ("Top spot on the page, guaranteed for one year"); #2 spot $75; "Premium + New City Page" $150. Free listings get nofollow links. |
| https://reviews.birdeye.com/d/appliances-repair/san-diego-ca/ | ChatGPT P1 | San Diego Pro Appliance Repair 4.9 (412); Vortex 4.9 (48); Express Appliance Service; Appliance PRO Repair; 858Appliance; Tech-24; San Diego Appliance Repair Center; Appliance Service Expert®; Appliance Repair San Diego; 1877 Appliance | Free profile via `reviews.birdeye.com/add-your-business/`. Ratings come from Birdeye profiles. |
| https://www.avocolab.com/local/san-diego-ca/appliance-repair ("Best Appliance Repair Companies in San Diego, CA (2026)") | ChatGPT P1 | unreadable: a JS app (Playwright got 5 words) | unknown |
| https://www.totallysandiego.com/best-appliance-repair-san-diego/ ("Best Appliance Repair in San Diego: Top 5 Local Experts [2026]") | **Copilot P1 (source #1)** | Superior Appliances Repair; Appliance Repair Local; Premier Appliance Repair San Diego; 858 Appliance Repair; San Diego Appliance Repair Center | No submission path found. The `/how-we-rate-products-and-services/` page is a template that mentions "**Edmonton**", so it is low-trust. |
| https://sandiegopicks.com/appliance-repair-companies/ | Copilot P1 | HTTP 403 to our fetch | unknown |
| https://www.angi.com/companylist/us/ca/san-diego/appliance-repair.htm ("10 Best Appliance repair pros in San Diego, CA - Dec 2026") | Copilot P1 (named JDR Services, Appliance Care Experts, Blue Orca, Octagon); AI Mode P8 | Appliance Care Experts; Blue Orca Repair; Constant Appliance Service; JDR Services; Best Appliance Service; North Coast Appliance Repair Services; Vlad Local Appliance Technician; Alfredo Juarez Installations; Axis; Teckrom; Octagon; FOLA; Browne's; ABA | Free Angi pro profile; ranking is review-driven. |
| https://www.thumbtack.com/ca/san-diego/appliance-repair | Copilot P1 | Appliance Repair VF; Vlad VG Appliance Repair; Sky Appliance; Sam's Home Services Appliance and HVAC | "Join as a pro" (`/pro`) |
| https://homeguide.com/ca/san-diego/appliance-repair/ | Copilot P1 | A+ Appliances; SDE International; Appliance RX; Uhauz; Appliance Medic; 9 1 1 Appliance; and others | "Join as a pro" (`/pro`) |
| https://www.chamberofcommerce.com/business-directory/california/san-diego/home-garden/appliances/appliance-repair-service/ and the profile `/2025639606-carmel-valley-appliance-repair` | Copilot P1, P7 | HTTP 403 to our fetch | Free business listing; the Carmel Valley firm's profile was cited. |
| Yelp search pages (San Diego appliance repair; Miele Encinitas; Sub-Zero La Jolla; Thermador Carlsbad), Yelp business pages (Best Appliance Service, MD Appliance, Box, Uhauz, Sub Zero Wolf & Viking) and `yelp.com/costs/range_repair/san-diego` | AI Mode P1, P3; Copilot P2, P5, P8; ChatGPT P2, P4, P7 | dynamic | Claim the free Yelp page. Yelp forbids asking for reviews. |
| **Cost aggregators:** `costandprice.com/appliance-repair/us/california/san-diego/` (7,475 words, 80 tables), `tajmahome.com/ca/san-diego/appliance-repair/`, `handiro.com/cost/appliance-repair/san-diego-ca`, `homeyou.com/ca/appliance-repair-san-diego-costs`, `renovetted.com/learn/local/appliance-repair/california/san-diego`, `homeadvisor.com/cost/kitchens/repair-an-appliance/` | ChatGPT P8, Copilot P8, AI Mode P8 | n/a | No listing path. These compete on **format** (see §5.2), not as listing targets. |
| **Scraped profile aggregators:** `mapquest.com/us/california/ech-appliance-repair-492815467`, `alex-appliances-1.wheree.com`, `carmel-valley-appliance-repair.wheree.com`, `hvachelp.info/california/sandiego` | ChatGPT P5, P7; Gemini P7 | n/a | Claim or correct any auto-created profile once the business's name, address and phone exist. |

### 3d. Cited pages for informational prompts (P8–P12): the 15 most-cited, fetched and parsed

**Method:**
- Playwright fetched each page and saved the HTML.
- Word count is body text minus nav, header and footer.
- "Answer-first" means the first one or two sentences under the H1 answer the query.
- Schema types come from JSON-LD.

| Page | Cited by | Words | Answer-first (opening words) | Tables | Q-style H2s / FAQ | Schema (main types) | Author / date | Publisher location |
|---|---|---|---|---|---|---|---|---|
| alphaproappliancerepair.com/pricing ("Appliance Repair Cost in San Diego (2026 Price Guide)") | P8: ChatGPT, Gemini, AI Mode | 1,071 | **Yes:** "$99 diagnostic — credited toward your repair. Final flat quote in writing before work begins." | 1 (7 rows: Repair / Mass-market / **Premium-built-in**) | 3 Q-H2s, 8 `<details>` | FAQPage, HomeAndConstructionBusiness, OfferCatalog, **WarrantyPromise**, **EducationalOccupationalCredential** (BHGS A51423, EPA 608), AggregateRating, Person | no visible byline or date | San Diego |
| wndwappliancerepair.com/blog/how-much-does-appliance-repair-cost-in-san-diego/ | P8: Gemini, Copilot | 1,333 | **Yes:** "Most appliance repairs in San Diego cost $250–$350… The $85 diagnostic fee… waived" | 1 (12 rows) | 6 Q-H2s | Article + Person (owner-technician), FAQPage, LocalBusiness | published 2026-03-01 | San Diego |
| repairxsd.com/pricing | P8: Gemini, Copilot | 947 | **Yes:** "A $95 diagnostic credited toward your repair, most repairs between $145 and $295" | 0 | 9 Q headings | HomeAndConstructionBusiness, FAQPage, credential (BHGS, EPA 608) | none | San Diego |
| sparkappliancerepair.us/appliance-repair-cost-san-diego/ | P8: Gemini, Copilot | 1,824 | No (narrative opening, names the founder) | 1 (8 rows) | 2 | BlogPosting + Person (founder), credential (BHGS, EPA 608), WarrantyPromise | published 2026-03-19, modified 2026-10-12 | San Diego |
| constantappliance.com/blog/appliance-repair-cost-san-diego/ | P8: ChatGPT | 1,450 | Partly: a table directly under the H1 "Appliance Repair Cost San Diego (2026) — Prices by Appliance" | 1 (4 columns: range / **high-end scenarios** / **what drives it**) | 2 + 5 details | BlogPosting + Person ("Founder"), HomeAndGardenBusiness | **modified 2026-12-01** | San Diego |
| refrigeratorandappliancerepair.com/blog/appliance-repair-cost-san-diego | P8: Copilot | 1,658 | Yes, via the H2 "The Short Version: $250 to $550 for Most Jobs" | 0 | 0 | Article + Person ("Owner & Lead Appliance Technician"), FAQPage | published 2026-07-01 | San Diego |
| subzerofridge.repair/sub-zero-repair-cost/ ("Sub-Zero Repair Cost in Southern California (2026)") | P9: ChatGPT, Gemini | 1,004 | **Yes:** "Most Sub-Zero repairs… A diagnostic visit runs $95–$145 and is credited" | 1 (11 job rows) | 5 details | Article + Person, FAQPage, LocalBusiness, credential (BHGS A49573, EPA 608) | published 2026-07-20 | LA area (213) |
| subzerorepairguide.com/guides/cost-expectations/sub-zero-refrigerator-repair-cost/ | P9: Gemini, AI Mode | 893 | **Yes:** a "Key Takeaways" block first | **3** (Repair / Cost / **Error codes** / Notes) | 2 | TechArticle + Person | **visible "Updated 2026-10-23"** | not stated |
| alphaproappliancerepair.com/sub-zero-refrigerator-repair-san-diego | P9: AI Mode, Copilot | **5,617** | **Yes**, a fact block: "$99 service call, credited… 90-day labor / 1-year parts warranty. Licensed (A51423) and insured… Family-owned… Rated 5.0★ from 490 Google reviews." | 0 | 5 Q-H2s + **19 details**; "Real Repair:" case studies | FAQPage, Brand, WarrantyPromise, credential, AggregateRating, Person | **visible "Updated November 6, 2026"** | San Diego |
| wndwappliancerepair.com/brands/sub-zero-appliance-repair-san-diego/ | P9: Gemini, Copilot | 1,389 | **Yes:** "$85 diagnostic fee waived if we repair it. 90-day warranty on every repair." | 0 | 8 Q-H2s | LocalBusiness, Service, FAQPage | none | San Diego |
| refrigeratorandappliancerepair.com/brands/sub-zero | P9: ChatGPT, Copilot | 2,009 | No (brand narrative) | 1 (7 rows: **What goes wrong / Likely cause & the fix**) | 2 | Service, FAQPage | none | San Diego |
| sammyshvac23.com/resources/is-it-worth-repairing-a-sub-zero-refrigerator.html | P10: ChatGPT, AI Mode | 3,104 | **Yes:** "The answer… is yes — and by a significant margin… $5,000–$15,000 replacement cost" | 1 (9 rows: Situation / Recommendation) | 1 | Article + Person ("Owner & Lead Specialist"), FAQPage | none visible | **Glenville, NY** |
| subzerofridge.repair/guides/is-your-sub-zero-worth-repairing/ | P10: ChatGPT, Copilot | 1,087 | **Yes:** first H2 "The decision, in one table" (cabinet age × failure type) | 1 | 1 | BlogPosting + Person, FAQPage, credential | 2026-07-20 | LA area |
| ifixit.com/Troubleshooting/Refrigerator/Fridge+Not+Cooling+But+Freezer+Works/506845 | P11: AI Mode, Copilot (ChatGPT cited a sibling ifixit page) | 2,625 | Partly ("The Basics", then one H2 per cause) | 1 | 18 cause H2s | BreadcrumbList only | community | — |
| wilsonmyers.co/expert-insights/lg-dryer-d80-code/ ("LG Dryer D80 Error: Causes, Fixes, and When to Call a Pro") | P12: AI Mode | 3,489 | **Yes:** "D80 is Flow Sense doing its job… the duct is approximately 80% blocked" | 1 (Code / Restriction level / Dryer behavior: D80→D90→D95) | 8 Q-H2s | Article + Person, **HowTo/HowToStep**, FAQPage | published 2026-08-14, modified 2026-10-09 | **Denver, CO** |

**Other P11/P12 co-citations:**
- Manufacturer manuals and help pages: LG help library, Maytag, Frigidaire parts guides.
- Reddit (AI Mode P10, P12), YouTube (AI Mode P12), a Facebook group and JustAnswer (P12).
- Mass how-to sites for P11 (Copilot): wikiHow, Bob Vila, This Old House, RepairClinic.

**Patterns that matter:**

| Feature | Pages (of 15) | Notes |
|---|---|---|
| Answer-first in the first one or two sentences | **11** (2 more partly) | The opening line usually gives a number: the diagnostic fee, the typical range, or a yes/no verdict. |
| A price or decision table | **11** | Two table shapes get lifted; see below. |
| FAQPage schema | **11** | Question-style H2s are the norm. |
| Person author in schema | 11 | |
| Visible "Updated" date | **2** | Alpha Pro and subzerorepairguide. |
| Licence credentials in schema (BHGS number, EPA 608) | 6 | |

The two table shapes engines lift:
1. Appliance × "mass-market vs premium/built-in".
2. The Sub-Zero job list: gasket, condenser fan, evaporator fan, thermistor, defrost heater, ice-maker module, control board, sealed system, compressor. ChatGPT, Gemini and AI Mode all answered P9 with that list.

Other patterns:
- **Length:** 900–5,600 words; median about 1,450.
- **Local cost pages put "San Diego" and "2026" in the title.** Alpha Pro, Constant, Spark, R&AR and WNDW all do.
- **Non-local informational prompts ignore geography.** Publishers in NY, Denver and LA won P10–P12, so those guides compete nationally.

---

## 4. What this changes in the doc 05 playbook

| Doc 05 assumption | Local evidence (45 answers) | Verdict |
|---|---|---|
| GBP is tier 0 (45% of AI citations for service businesses, BrightLocal) | Google Places data feeds 14/21 ChatGPT map cards and all AI Mode place cards | **Confirmed.** GBP is how a business gets *named*. |
| Yelp is tier 0 (12.3% of citations; "Request a Quote" planned) | Yelp feeds 7/21 ChatGPT cards and was cited in 8 of 45 answers. ChatGPT already links Yelp RAQ. | **Confirmed and stronger.** RAQ is live. |
| Bing Places feeds Copilot | Copilot listed Bing Places in 7 of 11 answers | **Confirmed** |
| BBB (38.7% of ChatGPT trade answers) and licence lookups (25.1%), 8ight | **0 and 0** | **Not reproduced.** Keep both for entity trust, and for Claude and Perplexity (not measured here). Do not expect citations from these four engines. |
| Expertise and ThreeBestRated: "best-of list presence" is the #1 AI-visibility factor | Expertise cited once (Copilot P1); ThreeBestRated never | **Weak locally.** Still apply (both are free), but ChatGPT, AI Mode and Gemini do not take their names from these lists in this market. |
| A dedicated page per service is factor #2 | Brand × city and service × city pages are the most-cited page type | **Strongly confirmed** |
| Answer-first pages with verifiable specifics and cost tables | Engines lift the diagnostic fee, warranty, neighbourhoods and cost tables almost word for word | **Strongly confirmed** |

---

## 5. Deliverables

### 5.1 Prioritised citation targets for a new business with no reviews

**Rule:** every listing uses identical brand, NAP (name, address, phone), hours, categories and licence numbers (doc 05 §4.3).

**Client facts stay placeholders until supplied:** [brand], [BHGS #], [CSLB C-20 #], [diagnostic fee], [warranty], [hours], [phone].

| # | Target | Why (evidence from this run) | When | Effort |
|---|---|---|---|---|
| 1 | **Google Business Profile.** Real brand name (no keyword stuffing), correct primary category, real service area, complete attributes. | 14/21 ChatGPT cards and every AI Mode card come from GBP data. AI Mode named listings with 5–14 reviews. | Day 0, after the doc 05 §6.0 prerequisites | M |
| 2 | **Yelp business page.** Claim it; complete categories, services, photos and hours; turn on **Request a Quote**. | 7/21 ChatGPT cards come from Yelp; Yelp cited in 8 answers; RAQ deep link live. Yelp-strong firms get named despite weak GBPs (Best Appliance Service: Yelp 300+, GBP 28). Do not solicit reviews (Yelp policy). | Day 0 | S |
| 3 | **Bing Places** (import from GBP) | Copilot listed Bing places in 7 of 11 answers | Day 0 | S |
| 4 | **Own-site brand × city and service × city pages.** Start with the four tested pairs (Sub-Zero/La Jolla, Miele/Encinitas, Wolf/Rancho Santa Fe, Thermador/Carlsbad), then the area pages. | 74% of citations go to operator pages like these. Copilot and Gemini quote fee, warranty and neighbourhood lines from them. | Launch | L |
| 5 | **San Diego cost hub, Sub-Zero and other luxury-brand cost pages, and a repair-or-replace guide** | P8 and P9 answers are built from 3–10 such pages; two engines copied Alpha Pro's table. | Launch; needs real invoice ranges from the client | M |
| 6 | **BHGS registration and C-20 number, on the site and in schema** (`hasCredential` / `EducationalOccupationalCredential`) | Never cited directly, but Gemini told users to verify BHGS, and the cited operator pages carry the number in schema. | Launch | S |
| 7 | **Angi, Thumbtack and HomeGuide free pro profiles** | The three directory lists Copilot cited for "best appliance repair" | Month 1 | S each |
| 8 | **Birdeye free profile** (`reviews.birdeye.com/add-your-business/`) and the **ChamberofCommerce.com** free listing | Birdeye's SD list was a ChatGPT P1 source; chamberofcommerce.com was cited twice by Copilot. | Month 1 | S |
| 9 | **MapQuest, wheree and data aggregators:** claim or correct auto-generated profiles | ChatGPT and Gemini cited MapQuest and wheree.com profiles (P5, P7) | Months 1–2 | S |
| 10 | **ThreeBestRated** free submission (SD appliance repair; SD HVAC) | Never cited here, but free, and it covers the "best-of" factor. Only 3 slots (now ECH, Teckrom, Sears), so selection is unlikely before reviews and history exist. | Months 2–3 | S |
| 11 | **Expertise.com** "Get listed" (SD appliance; SD HVAC; SD AC repair) | Copilot quoted it for P1. Selection weighs licence, cross-site reputation, experience and a mystery-shopper call. Bonita is listed with 7 reviews. Advertising is optional and comes after selection. | Once licences are verifiable and there are roughly 10+ reviews | S |
| 12 | **Manufacturer service locators** (Sub-Zero/Wolf, Thermador, Miele) | Cited in 2–3 answers each; engines route warranty work there. | Only if the client becomes a genuinely authorised servicer. Never claim it otherwise (doc 05 §5.7). | — |
| — | **Do not buy** bestinhood.com $50/$100/$150 placements | A paid dofollow link breaks Google's link-spam policy (it would need `rel="sponsored"`). A paid "#1" shown as a ranking is an FTC deceptive-endorsement risk. Organic inclusion follows once Google rating × volume reaches the top 3–5. | — | — |
| — | **Skip:** totallysandiego.com (no submission path; template credibility), sandiegopicks (403), avocolab (opaque), **exact-match microsite networks** | Doorway and scaled-content risk (doc 05 §2.1) | — | — |

### 5.2 Content-format requirements that match what the engines cite

**A. Cost pages** (`/appliance-repair-cost-san-diego`, `/sub-zero-repair-cost`, then one per appliance and per luxury brand)
1. **Title and H1:** "Appliance Repair Cost in San Diego ([YYYY] Price Guide)". Every cited local cost page has "San Diego" and the year in the title.
2. **The first two sentences answer the query completely:**
   - the typical range for most jobs;
   - the [diagnostic fee] and whether it is credited;
   - "written quote before work".
   - Models: Alpha Pro, RepairX, WNDW.
3. **Table 1:** Appliance | Mass-market range | Premium / built-in range (Sub-Zero, Wolf, Thermador, Miele) | Common fixes. 6–8 rows. This is the shape Gemini and AI Mode reproduced.
4. **Table 2 (brand pages):** the job list (gasket, condenser fan, evaporator fan, thermistor, defrost heater, ice-maker module, control board, sealed system, compressor) with ranges. An error-code column is optional; subzerorepairguide has one.
5. **Sections:**
   - how the diagnostic fee works;
   - what drives the price (brand tier, built-in access, sealed-system/EPA 608 work, gas vs electric);
   - repair vs replace (the 50% rule, plus an age table for luxury units);
   - warranty terms;
   - how to get an exact quote.
6. **FAQs:** 6–10 visible FAQs in `<details>`, with FAQPage schema (11 of 15 cited pages have it).
7. **Author and date:**
   - The owner or lead technician as `author` (Person + jobTitle), with a **visible** byline and [credential].
   - A visible "Updated [Month YYYY]" plus `dateModified`, refreshed at least yearly.
8. **Schema:** Service, Offer/PriceSpecification (diagnostic fee), WarrantyPromise, and credential (BHGS #, EPA 608). No self-serving AggregateRating (doc 05 §2.4).
9. **Numbers must come from the client's own invoices.** The page cannot ship until then; never borrow competitors' ranges.

**B. Symptom and error-code guides** (`/guides/lg-dryer-d80`, `/guides/bosch-dishwasher-e24`, `/guides/fridge-not-cooling-freezer-works`, …)
1. **H1:** the exact code or symptom phrase plus "Causes, Fixes, and When to Call a Pro" (the Wilson & Myers pattern).
2. **Sentence 1 gives the meaning**, e.g. "D80 = exhaust about 80% restricted (Flow Sense)". Sentence 2 says what to do now.
3. **A code-ladder or cause table:** Code / Restriction / Behaviour (D80→D90→D95), or Symptom → Likely cause → DIY? → Typical cost.
4. **Structure:**
   - numbered DIY steps with safety notes;
   - one H2 per cause (iFixit uses 18);
   - then "When it's not DIY".
5. **Link the manufacturer source** (LG help library, Bosch manual). Engines co-cite manufacturers on these prompts.
6. **Original evidence from the client's own jobs only:** real photos and "what we found" notes, like Alpha Pro's "Real Repair" case studies.
7. **Length and geography:**
   - 1,500–3,500 words for flagship codes.
   - These guides compete nationally: Denver and NY pages won.
   - Add a San Diego angle only where it is true, e.g. coastal humidity and salt air, which Copilot quoted from Axis's Encinitas page.

**C. City pages and brand × city pages** (`/areas/del-mar`, `/sub-zero-repair/la-jolla`, …)
1. **Every neighbourhood prompt cited operator city pages.** Examples:
   - `bigjoerepair.com/location/del-mar-appliance-repair-service.html`
   - `refrigeratorandappliancerepair.com/del-mar`
   - `axisrepair.com/del-mar/`
   - `etsappliancerepair.com/locations/del-mar`
   - `constantappliance.com/areas/carmel-valley/`
   - `uhauz.com/service-areas/rancho-santa-fe/`
   - `opusappliancerepair.com/areas/rancho-santa-fe`
   - `alphaproappliancerepair.com/sub-zero-refrigerator-repair-la-jolla`
2. **The top block holds the facts engines quote:**
   - same-day policy and arrival window;
   - [diagnostic fee] and whether it is credited;
   - [warranty] and [hours];
   - phone;
   - **the neighbourhoods and ZIPs served.** Engines quoted ETS's ZIP 92037 line and Axis's Encinitas neighbourhood list.
3. **Title, H1 and brands:** the city in the title and H1; the brands serviced on the page.
4. **Unique local proof on every page:** real jobs in that area, local conditions, travel time. The doorway policy requires this. Build a brand × city page only where the client has real jobs and real capability.
5. **Honest status lines.** ChatGPT added caveats such as "Independent provider, not Miele-authorized", so engines separate independent from authorised servicers. State "independent (not factory-authorized)" plainly.
6. **One GBP only.** No per-city GBPs and no exact-match microsites.

### 5.3 The monthly re-run (prompt set and method)

**Prompt set:**
- The 20 fixed prompts listed in §2 and in `docs/research/data/13-ai-panel-payloads.json`.
- Optionally up to 5 rotating prompts a month: new error codes, seasonal HVAC (e.g. "AC not cooling Encinitas heat wave"), and "[brand] near me" once the brand exists.

**How to run:**
1. **Check the Firecrawl credit balance first.** Each answer reserved about 5 credits (a 4-call batch reserved 20), so the full panel costs about **400 credits**. Today's credits ran out at 45 answers.
2. **Send each of the 20 batches** with `mcp__Firecrawl__alexandria_library_read`, using its 4 `calls` and `requestId: "verdant-aipanel-YYYYMM-pNN"`. **Keep it to 4 or fewer calls per request:** an 8-call request hit the MCP 60-second timeout. Up to 5 requests in parallel worked.
3. **Save the raw results.** Each response is auto-saved as JSON in the session's `tool-results/` folder; copy it to `research/ai-baseline/YYYY-MM/raw/`.
4. **Process the results:**
   - Run `scripts/parse.py`, then `scripts/agg.py` (domains, cards, signal flags).
   - Code businesses by hand (about 1 minute per answer).
   - Append rows to `docs/research/data/13-ai-baseline-answers.tsv` with the `run_date`.
5. **Optional:** run each prompt **twice** in the same week (about 800 credits) to dampen run-to-run variance, and report "named in at least 1 of 2 runs".
6. **Log Perplexity and Claude by hand.** Cloro does not cover them, and doc 05 shows Claude relies heavily on Yelp, Angi and Expertise.

**Metrics to track per month, per engine:**

| Metric | Definition | Baseline (2026-12-03) |
|---|---|---|
| Brand mention rate | answers naming [brand] ÷ answers naming any business | 0 (the brand does not exist yet) |
| Card presence | [brand] appears in ChatGPT `map`, AI Mode `places` or Copilot `places` | 0 |
| Own-domain citation rate | answers citing [domain] ÷ all answers | 0 |
| Fact accuracy | engine-quoted fee, warranty, licence and hours match the canonical fact sheet | n/a |
| Competitor share | top 10 named businesses and cited domains | §3a, §3b |
| Directory set | new listicles or directories appearing in sources | §3c |
| Ungrounded answers | answers with no sources (exclude them from citation stats) | Gemini 4/11 |

**Alert rules:**
- An engine quotes a wrong fee, warranty or licence for [brand]: fix the source page or listing within the week.
- A new listicle appears twice in one month: assess it against §5.1.
- [brand] is named on a brand × city prompt but no page of its own is cited: give that page the §5.2-C fact block.

---

## 6. Corrections to earlier research docs

1. **Doc 05 §1.9** says Expertise and ThreeBestRated "both have San Diego appliance-repair lists today (ECH and Bonita Appliance listed)".
   - **Bonita is on Expertise** (5.0, 7 reviews). **ECH is on ThreeBestRated.**
   - Neither list contains both firms.
2. **Doc 05 §1.9 / §4.1**, Yelp "Request a Quote" planned: **ChatGPT already links Yelp RAQ** (`yelp.com/raq/uhauz-san-diego-13?adjust_creative=openai#popup:raq`, P4, 2026-12-03).
3. **Doc 05 §1.9 tier 1** (BBB, CSLB and DCA lookups): **0 citations in 45 local answers** across ChatGPT, Gemini, AI Mode and Copilot. Keep them for entity trust, but lower their expected AI-citation value for these engines.
4. **Doc 04 §1 limit 7 and doc 03 §0 item 10**, AI surfaces not observable:
   - AI Mode (a separate surface from AI Overviews) **is** observable via `cloro answers/ai-mode`: text, sources and place cards in 12 of 12 runs.
   - AI Overviews themselves were not tested here.
5. **Doc 12 row 20** ("Three Best Rated: Spark, ECH (Chula Vista page)"): today's San Diego page lists **ECH, Teckrom and Sears**.
6. **Doc 02 §2.3**: the local-pack leaders are not the AI "best" picks.
   - Spark, pack #1, was never confirmed as named.
   - AI "best" lists draw on listicles (bestinhood, Birdeye, Expertise) and on Yelp/Google review volume.

---

## 7. Open items

- **35 answers not yet captured:**
  - P12 on ChatGPT, Gemini and Copilot.
  - P13–P20 on all engines, including **every HVAC prompt** (P15, P16), the combo prompt (P17), the BHGS prompt (P18) and the luxury prompt (P20).
  - When credits refresh, run batches 12–20 from `13-ai-panel-payloads.json`, then add the results to §2 and §3.
  - Until then, HVAC citation targets rest on the directly checked Expertise and ThreeBestRated HVAC lists (§3c) and on doc 03.
- **Three cited pages could not be read:** avocolab.com (JS app), sandiegopicks.com and chamberofcommerce.com (HTTP 403). Their members and inclusion paths are unknown.
- **Run-to-run variance is untested** (one run each). The first monthly re-run should double-run 5 prompts to measure it.

---

## 8. Sources

- **Cloro via Firecrawl Alexandria:** 45 raw responses in the scratch `raw/` folder (§1). Their cited URLs are listed per answer in §2 and in `docs/research/data/13-ai-baseline-answers.tsv`.
- **Expertise.com:**
  - https://www.expertise.com/home-improvement/home-appliance-repair/california/san-diego
  - https://www.expertise.com/home-improvement/hvac/california/san-diego
  - https://www.expertise.com/home-improvement/ac-repair/california/san-diego
  - https://www.expertise.com/home-improvement/hvac/california/escondido
  - https://www.expertise.com/about/our-selection-process
- **ThreeBestRated:**
  - https://threebestrated.com/appliance-repair-in-san-diego-ca
  - https://threebestrated.com/hvac-services-in-san-diego-ca
  - https://threebestrated.com/50-point-inspection
  - https://threebestrated.com/submit-business?reason=new
- **Best in Hood:**
  - https://www.bestinhood.com/san-diego/home-maintenance-and-repair/best-appliance-repair-services-in-san-diego/
  - https://www.bestinhood.com/review-process/
  - https://www.bestinhood.com/pricing/
- **Other lists:**
  - https://reviews.birdeye.com/d/appliances-repair/san-diego-ca/
  - https://www.totallysandiego.com/best-appliance-repair-san-diego/
  - https://www.totallysandiego.com/how-we-rate-products-and-services/
  - https://www.angi.com/companylist/us/ca/san-diego/appliance-repair.htm
  - https://www.thumbtack.com/ca/san-diego/appliance-repair
  - https://homeguide.com/ca/san-diego/appliance-repair/
  - https://costandprice.com/appliance-repair/us/california/san-diego/
  - https://tajmahome.com/ca/san-diego/appliance-repair/
- **Informational pages (§3d):**
  - https://www.alphaproappliancerepair.com/pricing
  - https://wndwappliancerepair.com/blog/how-much-does-appliance-repair-cost-in-san-diego/
  - https://repairxsd.com/pricing
  - https://sparkappliancerepair.us/appliance-repair-cost-san-diego/
  - https://constantappliance.com/blog/appliance-repair-cost-san-diego/
  - https://www.refrigeratorandappliancerepair.com/blog/appliance-repair-cost-san-diego
  - https://subzerofridge.repair/sub-zero-repair-cost/
  - https://subzerorepairguide.com/guides/cost-expectations/sub-zero-refrigerator-repair-cost/
  - https://www.alphaproappliancerepair.com/sub-zero-refrigerator-repair-san-diego
  - https://wndwappliancerepair.com/brands/sub-zero-appliance-repair-san-diego/
  - https://www.refrigeratorandappliancerepair.com/brands/sub-zero
  - https://sammyshvac23.com/resources/is-it-worth-repairing-a-sub-zero-refrigerator.html
  - https://subzerofridge.repair/guides/is-your-sub-zero-worth-repairing/
  - https://www.ifixit.com/Troubleshooting/Refrigerator/Fridge+Not+Cooling+But+Freezer+Works/506845
  - https://wilsonmyers.co/expert-insights/lg-dryer-d80-code/
- **Hallucination checks** (one web search each, 2026-12-03): "Star Appliance Repair" San Diego, "Genesis Appliance Repair" San Diego and "Appliance Tech Pro" San Diego. None returned a matching business.
- **Internal:** doc 02 §2.3; doc 03 §0; doc 04 §1; doc 05 §1.9 and §4; doc 12 rows 19–20.
