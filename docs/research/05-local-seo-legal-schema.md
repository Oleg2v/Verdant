# 05 — Local SEO, Google Business Profile, AI search, structured data and California compliance

- Researched: 2026-12-03. Every claim has a source in §9. Quotes are verbatim from primary sources where marked.
- Scope: what makes a San Diego appliance + HVAC **repair** company win the local pack, organic results and AI answers in 2026, and which rules (Google, FTC, California) limit what the site, the GBP and the marketing may say.
- Client facts (name, phone, address, licence numbers, prices, warranty, reviews) are still unknown. Placeholders look like `[BHGS_REG_NO]`. Nothing here invents a client fact.
- **Not legal advice.** Statute and regulation text was pulled from leginfo.legislature.ca.gov, 16 CCR (via Cornell LII), eCFR (via Cornell LII), CSLB and BHGS publications. Counsel should sign off the compliance copy in §5.9 before launch.
- Scratch data (Whitespark dump, statute text, PDFs): `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/` (`whitespark.txt`, `law/`, `pdf/`, `ai-features.txt`, `gbpcats.html`).

---

## 0. TL;DR — the decisions that matter

1. **The local pack is decided mostly off-site.** In the 2026 Whitespark expert survey (47 experts, 187 factors, published 2025-11-06), local-pack weight is GBP 32%, reviews 20%, on-page 15%, behavioural 9%, links 8%, citations 6%, personalisation 6% and social 4%. The top individual factors are **primary GBP category (227)**, proximity (225), keywords in the business name (223), physical address in the searched city (213) and **"business is open at time of search" (189, new and already #5)**.
2. **The primary GBP category should be `Appliance repair service`.** All of these exist in today's GBP category list: `Refrigerator repair service`, `Washer & dryer repair service`, `Air conditioning repair service`, `Furnace repair service`, `HVAC contractor`, `Heating contractor`. There is **no** dishwasher, oven or range category. Google allows **one** service-area profile per business. Docs 02 and 03 disagree on the primary category; resolve it as above. Add HVAC categories only once a CSLB C-20 licence is confirmed (§5.2).
3. **Choose the brand name before anything else.** "Keywords in GBP business title" is factor #3 (223), but keyword stuffing is a suspension risk (#8, 125). The legitimate route is a real DBA that naturally contains "Appliance Repair". It must be filed and used the same way on the BHGS registration, CSLB licence, vans, invoices, website and A2P SMS registration. Quo rejects caller-ID names that differ from the registration. §1.4.
4. **A service-area business hides its address on GBP, but California may require it on the website.** Google says: "If you're a service-area business, you should hide your business address from customers." BHGS ad rule 16 CCR §2751(a) requires every appliance-repair ad to carry "the firm name and address … as shown on its service dealer's state registration certificate" plus the phone. Do both: hidden on GBP, shown on the site (footer and contact page) and in schema. Decide the registered address with the owner and counsel, because it becomes public.
5. **Never set GBP hours or copy to 24/7 unless techs really dispatch around the clock.** Being open at search time ranks (#5), and Whitespark notes businesses using answering services to look "open 24/7". For appliance repair, §2751(f) bans "24 Hour" claims and says "An answering service that relays messages for scheduling service calls for a later time shall not be sufficient." Set real hours and extend them only if staffed.
6. **The 180 programmatic city × service pages in the preview should not ship.** Google's doorway example: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page". Its scaled-content and keyword-stuffing examples also apply ("Blocks of text that list cities and regions"). Launch about 10 real city hubs that pass the evidence test in §2.1. Add city × service pages only once real local job evidence exists.
7. **Reviews are the largest controllable lever, and the most regulated one.** FTC Consumer Review Rule (16 CFR 465): no buying sentiment-conditioned reviews, no undisclosed insider reviews and no review suppression. Penalties run up to **$53,088 per violation** (2025 adjustment). Google bans *any* incentive and bans "selectively solicit[ing] positive reviews" (review gating), and it restricts profiles that get fake reviews. Yelp says "Don't ask anyone to review your business." So ask every Google customer the same way, never offer incentives, and never ask on Yelp.
8. **Schema: one entity graph, honest and complete, and never self-serving stars.** Use `HomeAndConstructionBusiness` (plus `HVACBusiness` only once licensed), `Service` per service page, `OfferCatalog`, `areaServed` as `City` and `Place` nodes, `hasCredential` (BHGS, CSLB, EPA 608), `BreadcrumbList`, `WebSite` and `Organization` fields. Do **not** mark up `AggregateRating` or `Review` on our own business: Google treats "self-serving" reviews as "ineligible for star review feature". FAQ rich results go only to gov and health sites (since 2023-08), HowTo is dead (2023-09), mobile breadcrumbs are gone (2025-01) and the sitelinks search box is gone (2024-11). JSON-LD is in §3.
9. **AI search: Google now says outright that llms.txt and "AEO hacks" do nothing for Google.** Its AI guide (updated 2026-12-02) says: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search … as Google Search itself doesn't use them". Ahrefs found 97% of llms.txt files got zero requests (137K domains, May 2026). What moves AI answers for trades:
   - GBP, which is 45% of AI citations for service businesses (BrightLocal, 2026-08).
   - Yelp, licensed to OpenAI since 2026-07. Claude cites Yelp in 92.7% of trade answers.
   - BBB (38.7% of ChatGPT trade answers) and **government and licensing sites (25.1%)**.
   - Curated "best of" lists, which are Whitespark's #1 AI-visibility factor.
   - Review volume: ChatGPT named 3.4% of firms with fewer than 25 reviews, against 22.2% of firms with 1,000+.
10. **The California items that change the build:**
    - BHGS name, address and phone in every ad.
    - BHGS rules on "guarantee", "free", "24 hour", "factory/authorized/certified" and discounts.
    - CSLB licence number in **all** HVAC advertising, including the website and GBP. Never write "bonded".
    - The CLRA all-in price rule (Civ. Code §1770(a)(29)): any advertised diagnostic fee must include all mandatory fees.
    - CalOPPA privacy policy (applies). CCPA probably does not (revenue threshold $26,625,000).
    - CIPA wiretap exposure for chat and session replay. SB 690 only removes private *pen-register* suits, from 2027-01-01.
    - A2P 10DLC consent checkbox: unchecked, optional, with exact disclosures.
    - WCAG 2.2 AA. Unruh damages are $4,000 per violation, 5,114 digital-accessibility suits were filed in 2025, and 64% targeted companies under $25M revenue. No overlays.
11. **Corrections to earlier docs:**
    - GBP **Q&A no longer exists.** The API was shut down 2025-11-03 and the public feature was replaced by Gemini "Ask" in 2025-12. Drop "seed Q&A" from 02 §9.4 and 03 §9.6.
    - **Apple Business Connect** appears not to list service-area businesses with hidden addresses (Apple's own docs don't say; forum reports do).
    - `speakable` is a news-only beta, so drop it from 02 §9.3.
    - "Google Guaranteed" became **Google Verified** on 2025-10-20.

---

## 1. What drives local pack / Maps rankings for home services in 2026

### 1.1 What Google itself says

From "How to improve your local ranking on Google" (support.google.com/business/answer/7091):

- "Local results are mainly based on relevance, distance, and popularity."
- "Prominence … is also based on info like how many websites link to your business and how many reviews you have. More reviews and positive ratings can help your business's local ranking."
- "There's no way to request or pay for a better local ranking on Google."
- "Businesses with complete and accurate info are more likely to show up in local search results."

### 1.2 Expert consensus (Whitespark Local Search Ranking Factors 2026)

Method: 47 experts scored 187 factors (47 of them new) from 0 to 5 on four axes. Local pack, local organic and conversion are long-standing axes; AI-search visibility is new for 2026. Published 2025-11-06. Group weights below are as summarised by BrightLocal (page updated 2026-09).

| Group | Local pack / Maps | AI search visibility |
|---|---|---|
| Google Business Profile | **32%** | 12% |
| Reviews | **20%** | 16% |
| On-page | 15% | **24%** |
| Behavioural | 9% | n/a |
| Links | 8% | 13% |
| Citations | 6% | 13% |
| Personalisation | 6% | 9% |
| Social | 4% | 9% |

**Top 30 local pack / Maps factors (score)**, with what each means for us:

| # | Factor | Score | Our lever |
|---|---|---|---|
| 1 | Primary GBP category | 227 | `Appliance repair service` (§1.5) |
| 2 | Proximity to searcher | 225 | Fixed by the base location. This is why North-County organic city pages matter. |
| 3 | Keywords in GBP business title | 223 | Only via a real DBA (§1.4) |
| 4 | Physical address in city of search | 213 | Fixed |
| 5 | Business open at time of search | 189 | Real, extended staffed hours (§1.3) |
| 6 | High Google rating (4–5) | 181 | Review programme (§1.7) |
| 7 | Address showing on GBP (not SAB) | 176 | Contested (§1.3) |
| 8 | Additional GBP categories | 173 | §1.5 |
| 9 | Quantity of native Google reviews with text | 170 | §1.7 |
| 10 | Proper map-pin placement | 165 | Verify at setup |
| 11 | Recency of reviews | 164 | Steady weekly asks |
| 12 | Proximity of address to centroid | 157 | Fixed |
| 13 | CTR from local pack | 156 | Photos, rating, name |
| 14 | Sustained influx of reviews (not bursts) | 154 | Ask after every job |
| 15 | HTML NAP matches GBP NAP | 153 | Footer + contact + schema |
| 16 | Completeness of GBP | 147 | Checklist in §6 |
| 17 | Keywords in GBP landing-page title | 146 | Home page `<title>` |
| 18 | Geographic relevance of content | 142 | City hubs with real local proof |
| 19 | Removal of spam listings | 137 | Report fake competitors (02 found EMD networks) |
| 20 | Keywords in GBP landing-page headings | 135 | Home H1/H2 |
| 21 | Proper hours set on GBP | 134 | §6 |
| 22 | **Presence of GBP predefined services** | 134 | Add every relevant predefined service |
| 23 | Volume of branded searches | 133 | Offline brand (vans, Nextdoor, PR) |
| 24 | Dedicated page per service | 132 | One URL per service |
| 25 | Links to GBP landing page (quality) | 127 | Local PR, chambers, suppliers |
| 26 | Local-domain links to GBP landing page | 126 | Same |
| 27 | Local-domain links to domain | 125 | Same |
| 28 | Citation consistency on Google, Bing and Apple Maps | 124 | §1.9 |
| 29 | Verified GBP | 123 | — |
| 30 | Keywords in GBP custom service titles | 122 | Plain names ("Sub-Zero refrigerator repair"), not stuffed |

**Local organic top 5:**
- Dedicated page for each service (210).
- Geographic keyword relevance (190).
- Link authority to the domain (187).
- Keywords in the GBP landing-page title (179).
- Links from industry-relevant domains (175).

**Negative factors:**
- Permanently closed (217).
- Incorrect primary category (214).
- Another profile in the same category at the same address ("the filter", 188).
- Low ratings (168).
- Hacked site (164).
- **No hours (141).**
- **No crawlable NAP on the website (121).**
- Mismatched NAP or tracking numbers across the ecosystem (90).

**Suspension risks:**
- PO box, UPS store or virtual office (202).
- A suspended Google account (194).
- Reported violations (167).
- **Review gating (134).**
- **Fake reviews (132).**
- **Keyword-stuffed name (125).**
- Multiple profiles sharing a phone number (118).
- URL forwarding to another domain (115).
- **Showing the address while being an SAB (105).**
- **Too many reviews too fast (104).**
- Service area larger than a 2-hour drive (82).

**Myths, at the bottom of the list:**
- Geo-tagged photos (23).
- Title-tag length (26).
- Keywords in owner review replies (28).
- Meta-description keywords (33).
- Keywords in the GBP description (41).
- **Quantity of Google Posts (43).**
- Number of Q&A questions (44).

Whitespark: "TITLE TAG LENGTH IS AN SEO MYTH."

**LSA ranking factors (Whitespark):**
- Budget and bidding (32).
- Reviews (31).
- Service selection (23).
- Response times (22).
- Verified badge (20).
- Proximity (15).
- Job-acceptance rate (15).
- Ad hours (11).

**Conversion factors:**
- Google rating (213).
- Review sentiment (174, tied with proximity and mobile-friendly site).
- **Business open at search time (171).**
- Dedicated service pages (159).
- Photo and video quality, not stock (149).
- GBP booking enabled (143).
- Owner responses to most reviews (136).
- Landing-page load time (135).

### 1.3 Service-area business (SAB) rules and the address question

Google's rules, verbatim (support.google.com/business/answer/3038177 and /9157481):

- "If you're a service-area business, you should hide your business address from customers. For example, if you're a plumber and run your business from your residential address, clear the address from your Business Profile."
- "Service-area businesses can only have one profile for the whole area that they serve."
- "Service-area businesses can't list a 'virtual' office unless that office is staffed during business hours."
- "You can set up to 20 service areas based on the cities, postal codes, or other areas you serve." You can't set the service area as a radius.
- "The boundaries of your overall area shouldn't be more than about 2 hours of driving time from where your business is based."
- A hybrid business, which serves customers at its address, may show the address, but only with "permanent on-site signage", staffed during stated hours.

How this plays out for us:

- **Hiding the address costs rankings, according to the survey** (#7 positive, #12 negative). But Darren Shaw, the survey's author, writes: "I remain unconvinced that showing your address vs hiding your address is a ranking factor. I think it's a bug". In his cases, rankings moved to an old address or a mis-geocoded pin. Practical rule: verify at the real base address, hide it, and run a ranking grid on day 1 to make sure the pin didn't move.
- **The service-area list doesn't make you rank in those cities.** It is a display and eligibility setting. Ranking still comes from proximity to the base plus prominence. Outside a radius of a few miles, the North-County cities are won through organic city hubs (§2.1) and reviews that mention the city. 02 §2.3 found North-County packs won with 3–50 reviews.
- **Pick the 10 core areas exactly as served:** San Diego, Del Mar, Solana Beach, Rancho Santa Fe, Encinitas, Carlsbad, Carmel Valley, La Jolla, Rancho Bernardo, Rancho Peñasquitos. That leaves 10 more slots under the 20 limit. All are well inside a 2-hour drive, so there is no suspension risk.
- **Hours.** "Business open at time of search" ranks #5 and converts at #6. The GBP guideline is to "Provide your regular customer-facing hours". For appliance repair, 16 CCR §2751(f) makes "24 Hour"/"Day and Night" claims misleading unless service "is actually available to the public at any time during the 24 hours of the day and night". Answering services don't count. **Recommendation:** list the hours phones are answered by a person who can book and dispatch, for example 7:00–20:00, 7 days, if staffed `[CLIENT FACT]`. Never set "Open 24 hours" unless technicians really dispatch around the clock.
- **The website still shows the address** (BHGS §2751(a), §5.1). That is not a GBP violation. GBP guidelines govern the profile, not the website. Label it "Registered business address. Service is provided at your home; no walk-in service". Then nobody turns up at a residence, and the NAP still matches.

### 1.4 Business name

- Google: "Your name should reflect your business's real-world name, as used consistently on your storefront, website, stationery, and as known to customers."
- Google forbids adding "Service or product information" (e.g. "Midas *Auto Service Experts*") and "Location information" to the GBP name. "Including unnecessary information … could result in the suspension of your Business Profile."
- A **real** name that contains a service word is allowed. Google's own acceptable example is "1-800-Got-Junk".
- The name must also equal "the firm name … as shown on its service dealer's state registration certificate" (BHGS §2751(a)). For HVAC work it must match the CSLB licence record.
- For SMS, Quo says "The business name in your website's Privacy Policy, Terms of Service, and footer should match the name you submit for your A2P Registration" and "The name you use for Caller ID must match the business name on your carrier registration".
- **Recommendation:** pick one brand, for example "`[Brand]` Appliance Repair" or "`[Brand]` Appliance & HVAC Repair" if HVAC is licensed. File the DBA, and use it identically everywhere: registrations, vans, invoices, domain, GBP, Yelp, BBB and A2P.
- The preview's placeholders ("Repair Experts", "Appliance & HVAC Repair Experts", sitemap host `appliancehvacexperts.com`) are not a decision. A generic exact-match name also looks like the EMD lead-gen networks found in 03 §3.

### 1.5 Categories (verified against the current GBP category list)

Google's rules:
- "Use as few categories as possible to describe your overall core business."
- Choose categories that complete "This business IS a".
- "Do not use categories solely as keywords."
- One primary category plus up to 9 additional.

Categories confirmed to exist (scraped list, 2026): `Appliance repair service`, `Refrigerator repair service`, `Washer & dryer repair service`, `Microwave oven repair service`, `Small appliance repair service`, `Air conditioning repair service`, `Air conditioning contractor`, `HVAC contractor`, `Heating contractor`, `Furnace repair service`, `Dryer vent cleaning service`, `Air duct cleaning service`. **There is no dishwasher, oven, range or cooktop category.** Those services go in GBP *Services*.

| Slot | Category | Condition |
|---|---|---|
| Primary | **Appliance repair service** | Always. It is the core, BHGS-registered business and the luxury-appliance positioning. |
| Additional | Refrigerator repair service | Always (built-ins and luxury) |
| Additional | Washer & dryer repair service | Always |
| Additional | Air conditioning repair service | **Only after a CSLB C-20 licence is verified** (§5.2) |
| Additional | Furnace repair service | Same |
| Additional | Heating contractor | Same |
| Additional | HVAC contractor | Same. Repair only; installs are out of scope, so avoid `Air conditioning contractor`. |
| Avoid | Microwave/small appliance, duct cleaning, dryer vent | "Category confusion" is a negative factor (125). Add only if actually offered. |

Why not split into two GBPs (appliance and HVAC)? A service-area business gets one profile. A second brand needs to be a genuinely separate business with its own licence, phone, website and staff. Otherwise both profiles sit under "Presence of Other Profiles in the Same Category at the Same Address" (negative #3) and "Multiple Profiles with Same Phone Number" (suspension #9). Re-evaluate only if HVAC becomes a separately licensed company.

### 1.6 Website signals that feed the local pack

These are the factors in Whitespark's top 30 that live on the website:

- **GBP landing page = home page.** Its `<title>` and H1/H2 should carry "Appliance Repair" plus "San Diego" (factors 17 and 20). It needs the most internal and external links (25–27).
- **Crawlable HTML NAP matching GBP** in the footer of every page, on the contact page and in JSON-LD (factor 15; negative 121 and 114). The phone in HTML and schema must be the GBP primary number. Use dynamic number insertion (DNI) only client-side, with the static number in the HTML; 02 shows OPUS does this correctly.
- **One page per service** (24; organic #1, AI #2, conversion #8).
- **Geographic relevance** through real city hubs (18), not city lists in the footer (keyword-stuffing policy, §2.1).
- **Speed and mobile** are conversion factors: landing-page load time 135, mobile-friendly 174. Doc 10 covers performance.

### 1.7 Reviews (ranking #6, #9, #11, #14; conversion #1)

- **Targets** (from 02 §2.3): central San Diego packs are held at roughly 100–250 reviews at 4.8+. North-County packs are won with 3–50.
- **Velocity beats bursts.** "Sustained influx" ranks 154; "Receiving too many Google reviews too fast" is a suspension risk (104).
- **Process:**
  - Send one SMS or email after **every** completed job, with the same wording, linking straight to the Google review form. A2P consent covers this as customer-care messaging; §5.5.
  - Never filter by satisfaction first (gating).
  - Never offer anything of value.
  - Reply to every review within 48 hours (conversion #17).
  - Ask customers to mention the appliance or brand and city only if they wish. Never script wording. Writing reviews for customers is fake engagement, and suggesting sentiment is risky under 16 CFR 465.4.
- **Yelp is different:** "Don't ask anyone to review your business, be it customers, mailing list subscribers, friends, family, etc." Requested reviews get filtered. Claim and complete the profile, then let reviews happen. Yelp now matters for AI answers (§4.1).

### 1.8 NAP consistency and call tracking

- One canonical NAP string, stored in one config file in the Astro repo, feeds the footer, contact page, JSON-LD and every citation.
- GBP primary phone = main number. A tracking number may be GBP's "additional phone". Google: "The phone number must be under the direct control of the business" and "Premium phone numbers are not acceptable".
- Don't use a URL that "redirect[s]" or "refer[s]" users. Use the canonical domain with UTM parameters, not a redirecting tracking domain. "Website URL forwards to a different domain" is a negative and suspension factor (115).
- `*.netlify.app` must 301 to the custom domain. All deploy previews need `X-Robots-Tag: noindex` so they never compete.

### 1.9 Citations: the sources that matter for US home services in 2026

Citations dropped to 6% of local-pack weight. But for AI search "3 of the top 5 AI Search visibility factors are citation factors" (Whitespark): "In AI SEO, mentions (citations) are the new link." Priorities:

| Tier | Platform | Why (evidence) | Note |
|---|---|---|---|
| 0 | **Google Business Profile** | 45% of AI citations for service businesses; 54% for plumbers (BrightLocal, 1.97M citations, 2026-08) | §6 |
| 0 | **Yelp** | 12.3% of service-business AI citations. Licensed to OpenAI 2026-07 (reviews, photos, details; "Request a Quote" planned). Claude cites Yelp in 92.7% of trade answers (8ight, 2026-10). | Claim; don't solicit |
| 0 | **Bing Places** | Feeds Bing and Copilot. Microsoft confirmed schema helps its LLMs (SMX Munich, 2025-03). | Can import from GBP |
| 0 | **Apple Business Connect** | Apple Maps and Siri | **Caveat:** forum reports say Apple lists only storefront or commercial addresses and removes hidden-address SABs. Apple docs describe the address as where "customers can get goods or services". Try it; if rejected, don't fake an address. |
| 1 | **BBB** | 38.7% of ChatGPT trade answers cite BBB (8ight). 1.6% of service-business citations (BrightLocal). | Accreditation optional; the profile is free |
| 1 | **CSLB licence lookup + DCA/BHGS licence search** | **25.1% of ChatGPT trade answers cite government or licensing sites**, mostly licence look-ups (8ight) | Make sure the registered name, DBA and address on both match the brand |
| 1 | Angi (incl. former HomeAdvisor) | 11.8% of ChatGPT answers; 25.2% of Claude answers (8ight); 1.4% (BrightLocal) | Free profile; leads optional |
| 1 | Thumbtack | 3.7% ChatGPT; 19.3% Claude (8ight) | |
| 1 | **Expertise.com, ThreeBestRated** (curated "best of") | Expertise in 16.3% of ChatGPT and 22.0% of Claude trade answers (8ight). "Presence on expert-curated best-of lists" is the **#1 AI-visibility factor (179)**. Both have San Diego appliance-repair lists today (ECH and Bonita Appliance listed). | Apply once reviews exist |
| 1 | Facebook page | 4.4% of service-business citations (BrightLocal) | |
| 1 | Nextdoor business page | Neighbourhood word of mouth in coastal North County | |
| 2 | Data aggregators: Data Axle, Neustar Localeze, Foursquare | Feed long-tail directories, in-car and map apps. Foursquare says its places data "powers ChatGPT search", but measured visible Foursquare citations are ~0%. | One submission each |
| 2 | Houzz, Porch, MapQuest, Yellow Pages / Superpages, Manta, Chamber of Commerce | Small citation shares (Houzz 0.7%, MapQuest 1.2%) | Houzz fits the luxury built-in angle |
| 2 | Local chambers and associations (Encinitas, Carlsbad, Del Mar Village, San Diego Regional), suppliers, local press | "Quality of unstructured citations" ranks #4 for AI visibility (160); local links are pack factors 25–27 | Real memberships, sponsorships, op-eds |

Every listing uses the identical brand, NAP, hours, categories and licence numbers, and the website URL without a redirect. Description first sentence: a clean "semantic triple", in Whitespark's phrase, e.g. "[Brand] is a BHGS-registered appliance repair company serving coastal North County San Diego."

### 1.10 Local Services Ads (LSA) and Google Verified

- **Badge change.** From 2025-10-20, "Google Verified" replaced Google Guaranteed, Google Screened and License Verified. The money-back guarantee was discontinued; only bookings made before 2025-12-07 qualified. Google says the change does not affect LSA ranking.
- **US screening for both categories** (support.google.com/localservices/answer/12174778):
  - Business and owner background checks.
  - Business and owner licence at state level "where applicable by local law".
  - General liability insurance.
  - Business registration.
  - A verified GBP.
  - "HVAC professionals undergo an additional level of screening, which includes service professional background checks."
  - Average time: 3–4 weeks after submitting documents.
- **Competition.** In 02, the LSA slots for "appliance repair san diego" were held by profiles with 367–4.7K reviews. Treat LSA as a phase-2 paid channel (pay per lead) once BHGS registration, a C-20 licence (for HVAC), insurance and about 20+ reviews exist. Ranking levers: budget, reviews (recency counts), service selection, response time.

### 1.11 GBP feature changes 2024–2026 that alter the playbook

| Change | Date | Impact |
|---|---|---|
| GBP chat / Business Messages shut down | 2024-07-31 | No chat on GBP. Calls, website and booking link only. |
| Sitelinks search box removed | 2024-11-21 | No `SearchAction` needed |
| Breadcrumbs removed from mobile SERPs | 2025-01-23 | `BreadcrumbList` still shows on desktop |
| Q&A API discontinued | 2025-11-03 | — |
| Public Q&A removed and replaced by an AI "Ask" button (Ask Maps / Gemini) | Reported 2025-12-15 | Answers are generated from GBP data, reviews **and the website**. Website FAQs and service detail now feed Maps answers. |
| LSA Google Verified badge | 2025-10-20 | §1.10 |
| Search Console "Search generative AI" control | live 2026 | Sites are included by default; excluding removes AI Overviews, AI Mode and Discover AI. **Keep it on Include.** §4.4 |

---

## 2. Google and FTC policies that constrain the site

### 2.1 Doorway, scaled content, site reputation, keyword stuffing (developers.google.com/search/docs/essentials/spam-policies)

- **Doorway abuse:** "Doorway abuse is when sites or pages are created to rank for specific, similar search queries." Example: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page".
- **Scaled content abuse:** "when many pages are generated for the primary purpose of manipulating search rankings and not helping users … no matter how it's created." Examples include "Using generative AI tools or other similar tools to generate many pages without adding value for users" and "Creating many pages where the content makes little or no sense to a reader but contains search keywords". The policy was introduced in March 2024 together with expired-domain abuse and site-reputation abuse.
- **Keyword stuffing:** "Blocks of text that list cities and regions that a web page is trying to rank for".
- **Site reputation:** "applies where third-party content is published on a host site mainly because of that host's already-established ranking signals". Not our problem, unless we ever host paid "partner" pages.
- **Google's 2026 AI guide adds:** "While it might be tempting to create separate content for every possible variation of how people might search … doing so primarily to manipulate rankings or generative AI responses in Google Search violates Google's scaled content abuse spam policy."

**Applied to the preview:** 01 found 156 generated city × service pages sharing about 70% of their content, each linked once. That is the doorway pattern. A city or area page earns publication only if it has **at least four** of these, verified by the owner:

1. Real jobs done there (counts by appliance or brand from the job log, with no customer PII).
2. Original photos from that area's jobs, with consent.
3. Reviews from customers in that city (quoted with permission, linked to source, not marked up).
4. A technician's verified local specifics: housing stock, typical built-in brands, access constraints (gated communities, HOA rules), coastal exposure. These must be stated as observations, not boilerplate.
5. Scheduling facts for that area (days served, arrival windows) `[CLIENT FACT]`.
6. A unique FAQ answered from real calls from that area.

A city without four of these goes into the single `/service-areas` page as one line, without its own URL. City × service pages, for example "Sub-Zero repair in Rancho Santa Fe", only once there are enough jobs to show (e.g. 5 or more) and unique photos.

### 2.2 Helpful content and AI-written copy

- The helpful-content system was folded into core ranking in March 2024.
- Google's 2026 guide asks for "non-commodity content" with "a unique point of view", e.g. first-hand experience rather than "7 Tips for…" style summaries, and asks owners to "Keep important information accurate and up to date".
- AI drafting is allowed if it "meets the standards of the Search Essentials and our spam policies".
- For a repair company, the non-commodity asset is the technicians' real diagnostic knowledge: error codes, model-specific failure points, cost ranges from real invoices, photos. Build every service page around that.

### 2.3 Fake reviews

**The FTC Rule on the Use of Consumer Reviews and Testimonials** (16 CFR Part 465; 89 FR 68077, 2024-08-22; in force since 2024-10-21) covers:

- **§465.2** Fake or false reviews and testimonials. This includes AI-generated reviews and reviews from people who are not real customers.
- **§465.4** "provide compensation or other incentives in exchange for, or conditioned expressly or by implication on, the writing or creation of consumer reviews expressing a particular sentiment".
- **§465.5** Officers or managers writing reviews without disclosure. It is also a violation to solicit reviews from relatives or employees without telling them to disclose the relationship. "Generalized solicitations to purchasers" are exempt.
- **§465.6** Company-controlled "independent" review sites.
- **§465.7** Review suppression. This includes unfounded legal threats, and misrepresenting that the reviews shown on your site "represent most or all the reviews submitted" when negative ones are hidden. Removal is allowed only for content-neutral reasons (defamatory, PII, clearly fake, unrelated).
- **§465.8** Fake social-media indicators (bought followers or views).
- **Penalty:** up to **$53,088 per violation** (2025 inflation adjustment). The FTC sent warning letters to 10 companies on 2025-12-22.

**Google's policy and enforcement:**
- Prohibited: "Reviews or ratings that have been paid for, directly or in kind" and "Offer incentives – such as payment, discounts, free goods and/or services – in exchange for posting any review".
- Prohibited: "Discourage or prohibit negative reviews, or selectively solicit positive reviews from customers".
- Conflict-of-interest reviews from current or former employees are banned.
- Enforcement (support.google.com/business/answer/14114287): profiles can be restricted. Existing reviews can be unpublished, new ones blocked, and a public warning shown ("Suspected fake reviews were recently removed from this profile"). Restrictions stack for repeat violations.

**Site implication.** The `/reviews` page may embed or quote real Google and Yelp reviews with a link to the source. It must not cherry-pick while implying completeness. Use "Selected reviews. See all [N] on Google →".

### 2.4 Review rich results: why we don't mark up our own stars

Google's review snippet guidelines say:

- `LocalBusiness` and `Organization` are supported "only for sites that capture reviews about other local businesses / organizations".
- "If the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature", "either directly in their structured data or through an embedded third-party widget".
- "Don't aggregate reviews or ratings from other websites."

So competitors' self-serving `AggregateRating` (Alpha Pro: 490; Spark: 336/117/121; SD High-End's fake `Product` wrapper) earns nothing and invites a manual action for spammy structured data. **We omit `AggregateRating` and `Review` entirely.**

### 2.5 Rich-result features that are gone or restricted

| Feature | Status | Our use |
|---|---|---|
| FAQ rich result | Since 2023-08-08 "only … for well-known, authoritative government and health websites". Unused markup "does not cause problems". | Keep **visible** FAQs (PAA, Ask Maps, AI answers). `FAQPage` markup is optional: harmless, cheap, and parsed by Bing. |
| HowTo rich result | Deprecated on desktop 2023-09-13 (mobile earlier) | No HowTo markup. Troubleshooting guides are plain content. |
| Breadcrumbs on mobile | Removed 2025-01-23. Desktop still shows them. | Keep `BreadcrumbList` |
| Sitelinks search box | Removed 2024-11-21 | No `SearchAction` |
| Course info, claim review, estimated salary, learning video, special announcement, vehicle listing | Phased out 2025-06; more lesser-used features from 2026-01 | n/a |
| Speakable | Beta, news content only | Don't add (corrects 02 §9.3) |
| Site names | Supported via `WebSite` `name` / `alternateName` | Yes |
| Organization / logo | Supported | Yes |
| Local business knowledge panel | Mostly GBP-driven; LocalBusiness markup supports it | Yes |

---

## 3. Structured data plan

### 3.1 Principles

1. **One entity, one `@id`.** `https://[DOMAIN]/#business` is referenced from every page. Don't create a `LocalBusiness` per city: there is one real business, and fake per-city locations are exactly what Spark-style multi-GBP setups risk.
2. **Mark up only what is visible.** Every price, warranty, hour, licence number and service in JSON-LD must appear in the page text, word for word where possible.
3. **Pick the most specific type.** Google: "Use the most specific LocalBusiness sub-type possible … If you have multiple types, specify them as an array (additionalType isn't supported)."
   - schema.org has **no appliance-repair type**.
   - `HomeAndConstructionBusiness` ("a LocalBusiness that provides services around homes and buildings") is the closest. Its subtypes are Electrician, GeneralContractor, **HVACBusiness**, HousePainter, Locksmith, MovingCompany, Plumber, RoofingContractor.
   - Use `["HomeAndConstructionBusiness"]` at launch. Use `["HomeAndConstructionBusiness","HVACBusiness"]` **only after the C-20 licence is confirmed**. Marking ourselves an HVAC business while unlicensed would be a misleading representation; see §5.2.
4. **Google requires `name` and `address` for LocalBusiness.** The address is published on the site anyway (BHGS), so it goes in. `geo` is recommended, with at least 5 decimals. For a hidden-address SAB, pin it to the registered address or omit it; never use a fake centroid.
5. **Credentials as `hasCredential`.** In schema.org v30.1 (2026-09) this expects `Credential`; the subtype `EducationalOccupationalCredential` is the most widely used. Link each to a `GovernmentOrganization` through `recognizedBy`. Competitors Spark and Uhauz already do this; 03 notes it is rare in HVAC.
6. **Generate it from one data file in Astro** (`src/data/business.ts`) so NAP, hours and services cannot drift between the footer, schema and copy. Validate in CI (§3.8).

### 3.2 Page type to schema matrix

| Page | Nodes |
|---|---|
| Every page | `WebSite` (#website), the business node by `@id` reference, `WebPage` (+ `BreadcrumbList` below the home page) |
| Home (GBP landing page) | Full business node + `OfferCatalog` + `GovernmentOrganization` nodes + `WebSite` |
| Service page (×7) | `WebPage` → `about` `Service` (with `provider` → #business, `areaServed`, `offers` only if a real price exists), `BreadcrumbList`, optional `FAQPage` |
| Brand page (e.g. Sub-Zero) | `Service` with `name` "Sub-Zero refrigerator repair". Mention the brand in text, **not** as `brand` (it would imply affiliation; §5.7). Add a disclaimer. |
| City hub (×≈10) | `WebPage` → `about` `City`/`Place` (`sameAs` Wikipedia), `Service` with `areaServed` = that place, `provider` → #business. **No new LocalBusiness.** |
| About / team | `AboutPage`, `Person` per technician (consent required) with `hasCredential` (EPA 608) and `worksFor` → #business |
| Contact | `ContactPage` |
| Reviews | `WebPage` only. **No** `Review`/`AggregateRating`. |
| Cost guides, troubleshooting articles | `Article` (author `Person`, `dateModified`), `BreadcrumbList` |
| Privacy / terms / accessibility | `WebPage` only |

### 3.3 Site-wide graph (home page)

Replace every `[…]` placeholder. Remove a property entirely rather than ship a placeholder or a guess. Remove the `HVACBusiness` type and the CSLB credential until the C-20 licence is verified.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "HVACBusiness"],
      "@id": "https://example.com/#business",
      "name": "[BRAND NAME exactly as on BHGS certificate / DBA]",
      "legalName": "[LEGAL ENTITY NAME]",
      "url": "https://example.com/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://example.com/#logo",
        "url": "https://example.com/brand/logo-512.png",
        "width": 512,
        "height": 512
      },
      "image": [
        "https://example.com/img/team/technician-van-16x9.jpg",
        "https://example.com/img/team/technician-van-4x3.jpg",
        "https://example.com/img/team/technician-van-1x1.jpg"
      ],
      "description": "[Same first sentence as GBP description: BRAND is a BHGS-registered appliance repair company serving coastal North County San Diego …]",
      "telephone": "+1-[AREA]-[NNN]-[NNNN]",
      "email": "[service@example.com]",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "[STREET AS ON BHGS CERTIFICATE]",
        "addressLocality": "[CITY]",
        "addressRegion": "CA",
        "postalCode": "[ZIP]",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "City", "name": "San Diego", "sameAs": "https://en.wikipedia.org/wiki/San_Diego" },
        { "@type": "City", "name": "Del Mar", "sameAs": "https://en.wikipedia.org/wiki/Del_Mar,_California" },
        { "@type": "City", "name": "Solana Beach", "sameAs": "https://en.wikipedia.org/wiki/Solana_Beach,_California" },
        { "@type": "Place", "name": "Rancho Santa Fe", "sameAs": "https://en.wikipedia.org/wiki/Rancho_Santa_Fe,_California" },
        { "@type": "City", "name": "Encinitas", "sameAs": "https://en.wikipedia.org/wiki/Encinitas,_California" },
        { "@type": "City", "name": "Carlsbad", "sameAs": "https://en.wikipedia.org/wiki/Carlsbad,_California" },
        { "@type": "Place", "name": "Carmel Valley", "sameAs": "https://en.wikipedia.org/wiki/Carmel_Valley,_San_Diego" },
        { "@type": "Place", "name": "La Jolla", "sameAs": "https://en.wikipedia.org/wiki/La_Jolla" },
        { "@type": "Place", "name": "Rancho Bernardo", "sameAs": "https://en.wikipedia.org/wiki/Rancho_Bernardo,_San_Diego" },
        { "@type": "Place", "name": "Rancho Peñasquitos", "sameAs": "https://en.wikipedia.org/wiki/Rancho_Pe%C3%B1asquitos,_San_Diego" }
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "[HH:MM]",
          "closes": "[HH:MM]"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday"],
          "opens": "[HH:MM]",
          "closes": "[HH:MM]"
        }
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "name": "California Electronic and Appliance Repair Dealer Registration",
          "credentialCategory": "State registration",
          "identifier": "[BHGS_REG_NO]",
          "recognizedBy": { "@id": "https://example.com/#bhgs" }
        },
        {
          "@type": "EducationalOccupationalCredential",
          "name": "California Contractor License, Class C-20 Warm-Air Heating, Ventilating and Air-Conditioning",
          "credentialCategory": "State contractor license",
          "identifier": "[CSLB_LIC_NO]",
          "recognizedBy": { "@id": "https://example.com/#cslb" }
        }
      ],
      "knowsAbout": [
        "Refrigerator repair",
        "Built-in refrigerator repair",
        "Washer repair",
        "Dryer repair",
        "Dishwasher repair",
        "Oven, range and cooktop repair",
        "Air conditioner repair",
        "Furnace repair",
        "[ONLY BRANDS THE TECHS ACTUALLY SERVICE, e.g. Sub-Zero, Wolf, Viking, Thermador, Miele]"
      ],
      "hasOfferCatalog": { "@id": "https://example.com/#services" },
      "currenciesAccepted": "USD",
      "paymentAccepted": "[e.g. Credit card, Debit card, Check]",
      "sameAs": [
        "[https://www.google.com/maps?cid=GBP_CID]",
        "[https://www.yelp.com/biz/...]",
        "[https://www.bbb.org/us/ca/.../profile/...]",
        "[https://www.facebook.com/...]",
        "[https://nextdoor.com/pages/...]",
        "[https://www.angi.com/companylist/us/ca/...]"
      ]
    },
    {
      "@type": "GovernmentOrganization",
      "@id": "https://example.com/#bhgs",
      "name": "California Bureau of Household Goods and Services",
      "url": "https://bhgs.dca.ca.gov/"
    },
    {
      "@type": "GovernmentOrganization",
      "@id": "https://example.com/#cslb",
      "name": "Contractors State License Board",
      "url": "https://www.cslb.ca.gov/"
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://example.com/#services",
      "name": "Home appliance and HVAC repair services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/refrigerator-repair/#service" } },
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/washer-dryer-repair/#service" } },
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/dishwasher-repair/#service" } },
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/oven-range-cooktop-repair/#service" } },
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/luxury-appliance-repair/#service" } },
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/ac-repair/#service" } },
        { "@type": "Offer", "itemOffered": { "@id": "https://example.com/furnace-repair/#service" } }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com/",
      "name": "[BRAND NAME]",
      "alternateName": "[SHORT BRAND NAME]",
      "publisher": { "@id": "https://example.com/#business" },
      "inLanguage": "en-US"
    },
    {
      "@type": "WebPage",
      "@id": "https://example.com/#webpage",
      "url": "https://example.com/",
      "name": "[HOME TITLE]",
      "isPartOf": { "@id": "https://example.com/#website" },
      "about": { "@id": "https://example.com/#business" },
      "inLanguage": "en-US"
    }
  ]
}
```

Notes:
- **`sameAs`:** include only profiles that exist and match NAP. The GBP link is the Maps `?cid=` URL. Licence-lookup URLs from search.dca.ca.gov or cslb.ca.gov can be added to `sameAs` once stable; they are pages *about* this entity.
- **`priceRange`:** optional, and it must be under 100 characters. Omit it until real prices exist. Don't use "$$" as a placeholder.
- **Hours:** must equal the GBP hours (§1.3).

### 3.4 Service page (example: refrigerator repair)

`offers` is included **only if** a real diagnostic fee and warranty are published on the page. The visible text must satisfy BHGS §2751(b), (e), (h), (i) and CLRA §1770(a)(29) (§5.3).

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://example.com/refrigerator-repair/#webpage",
      "url": "https://example.com/refrigerator-repair/",
      "name": "Refrigerator Repair in San Diego | [BRAND NAME]",
      "isPartOf": { "@id": "https://example.com/#website" },
      "about": { "@id": "https://example.com/refrigerator-repair/#service" },
      "breadcrumb": { "@id": "https://example.com/refrigerator-repair/#breadcrumb" },
      "dateModified": "[YYYY-MM-DD]",
      "inLanguage": "en-US"
    },
    {
      "@type": "Service",
      "@id": "https://example.com/refrigerator-repair/#service",
      "name": "Refrigerator repair",
      "serviceType": "Refrigerator repair",
      "category": "Appliance repair",
      "description": "[Same text as the page's first paragraph]",
      "provider": { "@id": "https://example.com/#business" },
      "areaServed": [
        { "@type": "City", "name": "San Diego", "sameAs": "https://en.wikipedia.org/wiki/San_Diego" },
        { "@type": "City", "name": "Del Mar", "sameAs": "https://en.wikipedia.org/wiki/Del_Mar,_California" }
      ],
      "offers": {
        "@type": "Offer",
        "name": "In-home diagnostic visit",
        "description": "[VISIBLE WORDING, e.g. 'Diagnostic visit $[X], disclosed in writing before we start and credited toward an approved repair. Written estimate before any repair.']",
        "price": "[DIAGNOSTIC_FEE as number, e.g. 99.00]",
        "priceCurrency": "USD",
        "warranty": {
          "@type": "WarrantyPromise",
          "durationOfWarranty": {
            "@type": "QuantitativeValue",
            "value": "[WARRANTY_DAYS as number]",
            "unitCode": "DAY"
          }
        }
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://example.com/refrigerator-repair/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
        { "@type": "ListItem", "position": 2, "name": "Refrigerator repair", "item": "https://example.com/refrigerator-repair/" }
      ]
    }
  ]
}
```

In the shipped version, `price` and `value` must be numbers, not strings.

### 3.5 City hub (example: Del Mar)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://example.com/areas/del-mar/#webpage",
      "url": "https://example.com/areas/del-mar/",
      "name": "Appliance Repair in Del Mar, CA | [BRAND NAME]",
      "isPartOf": { "@id": "https://example.com/#website" },
      "about": { "@id": "https://example.com/areas/del-mar/#place" },
      "mentions": [
        { "@id": "https://example.com/refrigerator-repair/#service" },
        { "@id": "https://example.com/luxury-appliance-repair/#service" }
      ],
      "breadcrumb": { "@id": "https://example.com/areas/del-mar/#breadcrumb" }
    },
    {
      "@type": "City",
      "@id": "https://example.com/areas/del-mar/#place",
      "name": "Del Mar",
      "containedInPlace": { "@type": "AdministrativeArea", "name": "San Diego County, California" },
      "sameAs": "https://en.wikipedia.org/wiki/Del_Mar,_California"
    },
    {
      "@type": "Service",
      "@id": "https://example.com/areas/del-mar/#service",
      "name": "Appliance repair in Del Mar",
      "serviceType": "Appliance repair",
      "provider": { "@id": "https://example.com/#business" },
      "areaServed": { "@id": "https://example.com/areas/del-mar/#place" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://example.com/areas/del-mar/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
        { "@type": "ListItem", "position": 2, "name": "Service areas", "item": "https://example.com/service-areas/" },
        { "@type": "ListItem", "position": 3, "name": "Del Mar", "item": "https://example.com/areas/del-mar/" }
      ]
    }
  ]
}
```

### 3.6 FAQ (visible Q&A only) and technician `Person`

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://example.com/refrigerator-repair/#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[Question exactly as shown on the page]",
      "acceptedAnswer": { "@type": "Answer", "text": "[Answer exactly as shown on the page]" }
    }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://example.com/about/#tech-[slug]",
  "name": "[TECHNICIAN NAME, with written consent]",
  "jobTitle": "[Appliance technician]",
  "worksFor": { "@id": "https://example.com/#business" },
  "image": "https://example.com/img/team/[slug].jpg",
  "hasCredential": {
    "@type": "EducationalOccupationalCredential",
    "name": "EPA Section 608 Technician Certification, [Type I / Type II / Universal]",
    "credentialCategory": "Federal certification",
    "recognizedBy": {
      "@type": "GovernmentOrganization",
      "name": "U.S. Environmental Protection Agency",
      "url": "https://www.epa.gov/section608"
    }
  },
  "knowsAbout": ["[Only real specialisms, e.g. Sub-Zero sealed-system diagnosis]"]
}
```

### 3.7 What not to mark up

- `AggregateRating` / `Review` on our own business, on a `Product` wrapper, or via a widget (§2.4).
- `HowTo`, `speakable`, `SearchAction`.
- Any `LocalBusiness` node per city, or `geo` coordinates that aren't the real base.
- `brand` on a `Service` for manufacturer names, or manufacturer logos as `image`. Both imply authorisation (§5.7).
- `priceRange`, `offers`, `warranty` or `foundingDate` before the client supplies them.

### 3.8 Validation workflow

- Build-time unit test: parse every `<script type="application/ld+json">` in `dist/` and fail on invalid JSON, on any `[` placeholder, or on an `@id` reference that doesn't resolve within the site's graph.
- Before launch: Rich Results Test (Breadcrumb, Organization/Logo, LocalBusiness) and the schema.org validator for the full graph.
- After launch: Search Console enhancements (Breadcrumbs) and the URL Inspection rendered HTML.

---

## 4. AI search optimisation (Google AI Overviews / AI Mode, ChatGPT, Perplexity, Claude, Copilot)

### 4.1 Where AI answers about local trades come from (2026 data)

**Google AIO / AI Mode.** Google's AI guide (last updated 2026-12-02) says:
- "Using products like Merchant Center … and Google Business Profiles can help your products and services to be visible in both AI responses and other Google Search results."
- "To be eligible to be shown in generative AI features on Google Search, a page must be indexed and eligible to be shown in Google Search with a snippet … a site must be included in Search generative AI features in Search Console".

Ranking still matters, though less than it did. Ahrefs found 76% of AIO citations came from top-10 pages in 2025-07; an updated 2026 study puts it at about 37–38%, with Google pulling from deeper in the index through query fan-out.

**ChatGPT search:**
- Eligibility is through **OAI-SearchBot**: "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers".
- Yelp licensed reviews, photos and business details to OpenAI on 2026-07-23 (Axios). "Request a Quote" is planned.
- In 1,412 trade answers (8ight, 2026-09), ChatGPT cited:
  - BBB in 38.7% of answers.
  - **Government or licensing sites in 25.1%.**
  - Expertise.com in 16.3% and Angi in 11.8%.
  - Yelp in 0% of visible citations, in that sample.
- It named 3.4% of firms with fewer than 25 Google reviews, against 22.2% of firms with 1,000+.

**Claude:** cited Yelp in 92.7% of trade answers, Angi in 25.2%, Expertise in 22.0% and Thumbtack in 19.3% (8ight).

**AIO, AI Mode and ChatGPT combined** (BrightLocal, 1.97M citations, 2026-08): for service businesses, Google 45%, Yelp 12.3%, Facebook 4.4%, BBB 1.6%, Angi 1.4%, MapQuest 1.2%, Houzz 0.7%. The remaining share is mostly businesses' own websites and other domains.

**Copilot / Bing:** Microsoft says schema helps its LLMs understand content (Fabrice Canel, SMX Munich, 2025-03).

**Whitespark 2026 top AI-visibility factors:**
1. "best of" list presence (179)
2. **dedicated page per service** (170)
3. prominence on industry domains (167)
4. unstructured citations such as news, blogs, gov, associations (160)
5. authority of third-party review sites (156)
6. geographic content relevance (153)
7. Google rating (146)
8. niche focus (138)
9. scannable structure (137)

Takeaway: for trades, AI answers are mostly **off-site entity evidence**, meaning GBP, reviews, licence records, BBB, Yelp and curated lists, plus clean service pages. The website's job is to be the consistent, quotable source of truth behind those.

### 4.2 Content structure that gets cited (and what Google says to ignore)

Google's 2026 "things you can ignore" list:
- llms.txt.
- "Chunking" content: "There's no requirement to break your content into tiny pieces".
- "Rewriting content just for AI systems".
- "Seeking inauthentic 'mentions'".
- "Overfocusing on structured data": "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add. However, it's a good idea to continue using it".

What to build instead, all of which also serves humans:

1. **Answer first.** Each service page opens with a 2–3-sentence direct answer: who, what, where, the price basis and the next step. Whitespark: "Give them the recipe right at the start."
2. **Verifiable specifics, which are hard to commodify:**
   - Diagnostic-fee policy.
   - Warranty terms (who is the guarantor, per BHGS).
   - Typical repair-cost ranges from real invoices, as a table.
   - Brands and models serviced.
   - Error codes with meanings.
   - Arrival windows.
   - Licence numbers with lookup links.
3. **First-hand evidence:** real job photos, technician bylines with credentials, "what we found" mini case studies. These meet Google's "non-commodity" and "unique point of view" test.
4. **Scannable structure:** H2 per question, bullets and tables. Whitespark AI #10 (137).
5. **Visible FAQs answering real People-Also-Ask questions** (02 §2.4 lists them). They also feed Maps "Ask" answers now that Q&A is gone.
6. **Freshness:** visible "Updated [date]" on cost and guide pages, with `dateModified` in schema. Update the cost tables at least yearly.
7. **One canonical fact sheet**, e.g. `/about`, stating name, legal entity, licences with lookup links, service area, hours, founding year and owner. AI systems resolve entities from consistent repeated facts.

### 4.3 Entity consistency spec (the same everywhere)

Fields to keep identical: brand name, legal name, phone (E.164), registered address, hours, service list, service-area list, BHGS number, CSLB number, founding year, owner name, logo, one-sentence description.

Surfaces:
- Website footer, contact and about pages, and JSON-LD.
- GBP, Bing Places, Apple (if eligible), Yelp, BBB, Angi, Thumbtack, Nextdoor, Facebook, Expertise/ThreeBestRated.
- The three data aggregators.
- **BHGS and CSLB records.**
- **The A2P 10DLC brand registration and caller-ID name (CNAM).**

Audit quarterly, for example with Whitespark or BrightLocal citation tracking.

### 4.4 Crawler access and engine-side settings

- **robots.txt.** The preview currently has `Disallow: /` and `noindex,nofollow` on all 201 pages (01); both must go at launch.
  - Allow `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User` and `Applebot`. The simplest correct file is `User-agent: *` / `Allow: /` plus `Sitemap:`.
  - Training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`) are a business choice. For a local service business, allowing them has negligible downside and may improve how models describe the brand. Recommend allow.
  - Google-Extended controls Gemini training, not inclusion in AI Overviews. Search Console's AI control explicitly "doesn't affect AI training".
- **Search Console:** verify the domain property. Under **Settings → Search generative AI**, keep "Include my site's links and content", which is the default. Use the Insights report's "query groups" for AIO / AI Mode impression share.
- **Bing Webmaster Tools:** verify and submit the sitemap. Enable **IndexNow** pings on deploy, through a Netlify build plugin or a small post-build script; Bing feeds Copilot.
- **No interstitials or JS-only content.** Astro's static HTML already satisfies Google's "crawlable … semantic HTML" advice.

### 4.5 llms.txt status (2026)

- **Google:** "It's completely fine if you decide to create and maintain LLMS.txt files … Doing so will neither harm nor help your site's visibility or rankings in Google Search, as Google Search ignores them."
- **Usage:** Ahrefs found **97% of llms.txt files received zero requests** (137K domains, server logs, 2026-05). No major AI lab has said it reads llms.txt for search; OpenAI's crawler docs don't mention it.
- **Recommendation:** optional, and only if generated automatically at build from the same business data file, at about 30 minutes of work. Never maintain it by hand and never claim SEO value for it. (Competitor Precision has one: 03.)

### 4.6 Measurement

- **GA4 referral channel group "AI assistants":** `chatgpt.com` (ChatGPT adds `utm_source=chatgpt.com`), `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`.
- **Monthly prompt panel:** about 20 prompts, for example "best Sub-Zero repair in Del Mar", "who fixes a Wolf range in Rancho Santa Fe", "AC repair near Carmel Valley". Run them in ChatGPT, Perplexity, Gemini, AI Mode, Claude and Copilot, and log mentions and cited sources. Answers vary: in 8ight's data, repeat ChatGPT runs shared under a third of their names. So track trends, not single runs.
- **Local:** geogrid rank tracking (Whitespark Local Ranking Grids or Local Falcon) across the 10 areas. Set this up before launch to catch the pin-move bug from §1.3.

---

## 5. California compliance (what the site, the GBP and the ads must say or not say)

### 5.1 BHGS: Electronic and Appliance Repair Dealer Registration (B&P §9800 et seq.; 16 CCR §2700 et seq.)

**Who must register.**
- "It shall be unlawful to act as a service dealer without first having registered" (B&P §9840).
- A service dealer is anyone who, for compensation, "engages in, or holds themselves out to the public as offering services in the business of … Repairing, servicing, or maintaining major appliances" (§9801(f)(4)).
- "Appliance" means "any refrigerator, freezer, range, microwave oven, washer, dryer, dishwasher, trash compactor, ice maker, dehumidifier, **residential portable furnace, or room air-conditioner**" for household use (§9801(i)).
- Advertising alone makes you a dealer: 16 CCR §2711(a) covers anyone who "Solicits or advertises the repair or installation of equipment".
- So the **website itself must not go live until the BHGS registration exists.** Central AC and furnaces fall under the CSLB (§5.2).

**Advertising content: 16 CCR §2751** (verbatim key parts; non-conforming ads "shall be deemed untrue or misleading"):

| Rule | Text | Site / GBP / ad implementation |
|---|---|---|
| (a) | "Advertisement for repair of sets or appliances shall contain … (1) The firm name and address of the business enterprise as shown on its service dealer's state registration certificate. (2) The business telephone number" | Footer on every page, contact page, Google Ads extensions, van wraps. The GBP address is hidden per Google SAB rules, but GBP links to the site where it is shown. |
| (b) | "guarantee," "guaranteed," "no fix-no pay" … prohibited "unless the terms … are clearly and completely stated including … (1) The nature and extent of the guarantee as to time, parts, and/or labor. (2) The identity of the guarantor" | One warranty sentence used everywhere: "[N]-day parts / [N]-day labor warranty, provided by [Legal name]". Never write "100% guaranteed" alone. |
| (c) | If "repaired in the home" is advertised, state that "there will be a charge if repairs cannot be completed in the home if such is the case" | Add to the service-area / how-it-works copy if applicable |
| (e) | "free" only "if the article or service is actually free, or if the offer is conditioned … such conditions are clearly set forth in the advertisement" | Prefer "credited toward the repair". Never "FREE diagnostic" without the condition in the same line. |
| (f) | No "24 Hour"/"Day and Night" unless truly available; "An answering service that relays messages for scheduling service calls for a later time shall not be sufficient." | Also governs GBP hours (§1.3) |
| (g) | No "Factory Trained," "Factory Specialist," "Factory Authorized," "Authorized," "Licensed," "Certified" … "unless such words are true and not misleading" | Use "BHGS-registered" (true). Use "factory-certified" only with documentation `[CLIENT FACT]`. Don't use "licensed" for appliance work, which is a registration, not a licence. |
| (h) | "Discount" offers must show "the normal or customary price … prominently … i.e., '$5.00 off regular service call price … regular service call $17.50.'" | Any "$20 off" must sit next to the regular price |
| (i) | If a service-call price is advertised, "no charges shall be made in addition to the service call charge advertised except as provided in Section 9844" | Define exactly what the diagnostic covers |

**Estimates, invoices and operations.** These make good "how we work" trust copy, and they are the law:

- **B&P §9844:** "An initial written estimate for the cost of repair shall be given to the customer before performing any repairs … shall include all costs for parts and labor, and the service dealer may not charge for work done or parts supplied in excess of the estimate without the previous consent of the customer." A diagnostic fee is allowed, but "The service dealer shall advise the customer in writing of the amount of the fee prior to a repair made in the residence". Electronic estimates are OK.
- **16 CCR §2722:**
  - The estimate "shall include all costs for parts and labor and the initial service call if provided" and "shall not be described with a minimum estimate amount".
  - Oral consent to go over the estimate must be logged: date, time, name, phone, and the parts, labour and total.
  - In-home estimates include travel in labour.
- **16 CCR §2725:** invoices must show the business name, address and phone, "Service dealer's state registration number(s), and indicated as such", and the make, model and serial number.
- **16 CCR §2721:** claim receipts for appliances taken from the home must show the name and registration number.
- **B&P §9843:** "The service dealer shall return replaced parts to the customer" except warranty returns.
- **B&P §9845:** employee pay may not depend "upon the value of parts replaced". Copy idea: "California law prohibits commission on parts — our technicians are paid the same whether a part is replaced or not." Phrase it as compliance with the law, not as a unique perk.

**Registration number on the website.** §2715 refers to the registration number being used on "invoices, claim receipts, estimate forms, advertising and other documents … which require" it. §2751(a) mandates name, address and phone in ads but doesn't list the number. 02 found only 7 of 20 competitors show it. Show "BHGS Reg. #[BHGS_REG_NO]" in the footer with a link to the DCA licence search. It costs nothing, and gov and licensing pages are cited in 25% of ChatGPT trade answers (§4.1).

**Service contracts.** Selling appliance maintenance plans or extended warranties is "service contract" activity (B&P §9855 et seq., currently operative until 2028-01-01, and 16 CCR §2711(c)). It needs separate BHGS service-contractor registration. Don't launch a plan without it.

### 5.2 CSLB: HVAC (C-20) licensing and advertising

- **Scope.** A C-20 contractor "fabricates, installs, maintains, services and repairs warm-air heating systems … ventilating systems … air-conditioning systems … and the ducts, registers, flues, humidity and thermostatic controls and air filters" (16 CCR §832.20).
- **Minor-work exemption** (B&P §7048, amended by AB 2622 in 2024 and AB 1170, effective 2026-01-01). It covers only work under $1,000 in total that "does not require a building permit". It "does not apply to a person who … (1) Advertises or puts out a sign or card … that might indicate to the public that the person is a contractor … (2) **Employs another person to perform, or assist in performing, the work**."
  - So a company that advertises AC and furnace repair and sends employed technicians needs a C-20 licence regardless of ticket size.
  - B&P §7027.2 allows an unlicensed person to advertise only sub-$1,000 work, and only with a statement that they are not licensed. That doesn't fit a company with employees.
  - **The AC and heating pages, the HVAC GBP categories and HVAC ads launch only after the C-20 licence (or a properly licensed partner arrangement) is verified on cslb.ca.gov.** The preview already marks HVAC as "pending scope and licensing approval" (01).
- **Licence number in all advertising.**
  - B&P §7030.5: every licensee "shall include his license number in … (c) all forms of advertising".
  - 16 CCR §861 defines advertising to include "any … airwave or any electronic transmission, and any form of directory".
  - CSLB's 2020 bulletin #20-21 says this "includes online sales postings and websites".
  - Civil penalties: $100–$1,000 for a first offence (CSLB Advertising Guidelines); $100–$5,000 overall (bulletin, citing 16 CCR §884).
  - → Put "CSLB Lic. #[CSLB_LIC_NO] (C-20)" in the site footer, on every HVAC page, in the GBP description, in social bios, on Google Ads (as an asset) and on vans.
- **Vehicles.** B&P §7029.6, per the CSLB bulletin: business name and licence number on commercially registered vehicles, at least 72-point or ¾ inch. This applies to HVAC vans; BHGS §2751(a) logic covers appliance vans as ads.
- **"Bonded" is banned.** "Contractors, by law, are not allowed to advertise that they are bonded" (CSLB). See B&P §7027.4(b) and §7071.13. **Never use "Licensed, bonded & insured."** "Insured" is fine if true `[CLIENT FACT]`.
- **Advertise within your classification.** C-20 covers HVAC only. No plumbing or electrical claims.
- **Repair paperwork** (B&P §7159.10, "Service and repair contract"):
  - When the customer initiated contact, the price is $750 or less, nothing extra is sold, and no payment is taken until done, the simplified contract applies. It needs the name, address and licence number; CGL and workers'-comp notices; "Service and Repair" in 10-pt bold; the buyer notices; "You may be charged only one service charge, including any trip charge or inspection fee"; an offer of the replaced parts; and the right-to-cancel text (3 business days, 5 for seniors).
  - Above $750, or if any condition fails, full home-improvement-contract rules apply (§7159, Civil Code §§1689.6–1689.7).
  - Field-service software templates must implement this. It is not a website item, but the website's process copy must not contradict it.
- **Refrigerants.** Techs who open sealed systems need **EPA Section 608** certification. In general, Type I covers small appliances like refrigerators, Type II covers high-pressure systems like residential AC, and Universal covers all (epa.gov/section608). Show it on technician profiles (§3.6).

### 5.3 Pricing claims (applies to both trades)

- **CLRA §1770(a)(29)** (SB 478 "honest pricing", operative 2024-07-01) makes it unlawful to advertise "a price for a good or service that does not include all mandatory fees or charges" other than government taxes and fees. A "$X diagnostic" with a mandatory trip, fuel or "convenience" fee on top is illegal. Since 2025-07-01 required disclosures must be "clear and conspicuous" (§1770(c)).
- Combined with BHGS §2751(e), (h), (i) and §9844, the only safe pattern is one all-in diagnostic price, its exact scope, whether and how it is credited, and the written-estimate promise, in the same sentence wherever a price appears (site, GBP services, ads, schema `offers.description`).
- **CLRA §1770(a)(15):** "Representing that a part, replacement, or repair service is needed when it is not". Avoid scare copy such as "your fridge will fail" in cost guides.

### 5.4 Privacy (CalOPPA, CCPA/CPRA, CIPA)

**CalOPPA (B&P §22575) applies to us.** Any commercial site that collects PII from California residents (the lead form) must "conspicuously post its privacy policy". The policy must:
1. Identify the categories of PII collected and the categories of third parties it is shared with (e.g. Quo, CRM, email provider, analytics, Google Ads).
2. Describe any process for reviewing or correcting data.
3. Describe how material changes are notified.
4. State an effective date.
5. Disclose how the site "responds to Web browser 'do not track' signals".
6. Disclose "whether other parties may collect personally identifiable information … over time and across different Web sites".

Link it in the footer and next to the form. The current `/privacy` is a 41-word placeholder (01).

**CCPA/CPRA probably does not apply** (Civil Code §1798.140(d)). It covers for-profit businesses that do business in California and meet one of these:
- More than **$26,625,000** gross annual revenue (CPI-adjusted 2025-01-01; next adjustment expected 2027).
- Buy, sell or share the personal information of 100,000+ consumers or households a year.
- Make 50% or more of revenue from selling or sharing personal information.

A small repair company is almost certainly under all three `[CLIENT FACT: confirm revenue]`. Still: honour **Global Privacy Control** for ad pixels (cheap, future-proof), and write the policy so it can grow into CCPA format.

**CIPA wiretap and pen-register suits are the live California risk** for small sites with trackers, chat and session replay.
- **SB 690** was signed 2026-09-30 and is operative 2027-01-01, with retroactivity to suits filed since about 2025-01-01. It ends private suits under Penal Code §638.51 (pen register / trap-and-trace) for website and app tracking; only the Attorney General may sue.
- **§631 (wiretapping) and §632 claims remain**, at up to $5,000 per violation, and plaintiffs are expected to re-plead under them.
- Pen-register suits grew from about 600 to nearly 4,000 between early 2025 and the bill's passage.
- **Build decisions:**
  - No session-replay tools (Hotjar or Clarity recordings).
  - No third-party chat widget that intercepts messages without prior consent.
  - Use cookieless or first-party analytics by default.
  - Load Meta or Google Ads pixels only after consent if used at all.
  - Document vendors in the privacy policy.
  - This also keeps INP and LCP clean (doc 10).

### 5.5 SMS / TCPA / A2P 10DLC (the lead form and Quo)

**Carrier rules (A2P 10DLC through Quo and Twilio).**
- Quo: "Major US carriers consider all messages sent using virtual phone numbers with local area codes, like the ones provided by Quo … to be A2P." Registration is required, and the website must be live, "not a 'Coming soon' page", with names matching (§1.4).
- **Twilio rejection codes to design against:**

| Code | Rule |
|---|---|
| 30923 | Consent can't be "a condition of using the service or completing a transaction" |
| 30925 | "Opt-in must be unchecked by default; active consent required". A combined "I agree to the Terms and Privacy Policy" box is rejected. |
| 30924 | Consent language must include brand name, message type, frequency, "Message and data rates may apply", "Reply STOP to unsubscribe", "Reply HELP for help". The language must appear "at or immediately adjacent to the consent control". |
| 30932 | The privacy policy must say mobile information isn't shared with third parties or affiliates for marketing |

- **Twilio API:** from 2026-06-30, `PrivacyPolicyUrl` and `TermsAndConditionsUrl` are required fields for new campaigns.

**TCPA.**
- **One-to-one consent rule:** vacated by the 11th Circuit (*Insurance Marketing Coalition v. FCC*, 2025-01-24).
- **Consent revocation:** consumers may revoke "in any reasonable manner", and it must be honoured within 10 business days. The FCC narrowed the "revoke-all" rule in a 2026-09 order; confirm the final effective date with counsel.
- **Quiet hours:** telephone solicitations only 8 a.m.–9 p.m. local time (47 CFR §64.1200(c)(1)).
- **Marketing texts** need prior express *written* consent. Keep the website campaign **customer-care only** (appointments, ETAs, estimates, review requests). Quo's guidance says it doesn't support promotional web-form opt-ins.

**Form pattern (template; replace the placeholders; counsel to approve):**

> ☐ *(unchecked, optional)* Text me about this service request. By checking this box I agree to receive text messages from **[BRAND NAME]** about my request, scheduling, technician arrival, estimates and follow-up (including a review request) at the number above. Message frequency varies (typically up to [N] messages per request). Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of service. [Privacy Policy] · [SMS Terms]

The privacy policy needs this clause: "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text-messaging opt-in data and consent are not shared with any third parties." The audit also flagged that the checkbox is 13×13 px; it must be at least 24×24 under WCAG 2.5.8.

**Bots.** If an AI receptionist or chatbot is ever used (Quo offers AI agents), B&P §17941 requires a "clear, conspicuous" disclosure that it is a bot when it interacts to "incentivize a purchase". Disclose it at the start of every AI-handled call or chat.

### 5.6 Accessibility: ADA Title III and California's Unruh Act

**Exposure.**
- Unruh (Civil Code §52(a)): "in no case less than four thousand dollars ($4,000)" per offence, plus attorney's fees.
- UsableNet 2025: **5,114** digital-accessibility suits. 3,195 were federal (62%) and 1,919 were in New York and California state courts (38%). **64% targeted companies with under $25M revenue**, and 1,427 hit previously sued companies.
- Seyfarth: 3,117 federal website suits in 2025, up 27%, with plaintiffs in California favouring state court.

**Legal nuance.** *Martinez v. Cot'n Wash* (Cal. Ct. App. 2022) held that an online-only retailer's website is not a "place of public accommodation" under Title III. It also held that inaccessibility alone doesn't show intentional discrimination under Unruh. A service-area business with no storefront has a weaker "nexus" than a store, but suits are filed regardless and defence costs exceed remediation costs. Treat compliance as cheap insurance and a quality signal.

**Standard: WCAG 2.2 AA, built in, no overlays.**
- The FTC's final order of 2025-04 (proposed 2025-01) made accessiBe pay **$1M** for claiming its AI widget makes sites WCAG-compliant.
- Overlay sites keep getting sued. UsableNet's monthly counts of suits against sites with widgets sum to about 1,400 in 2025 (my total of its monthly figures).

**Specific to the planned GSAP / Lenis / WebGL build:**

| WCAG 2.2 criterion | Risk in an Awwwards-style build | Rule |
|---|---|---|
| 2.2.2 Pause, Stop, Hide (A) | Auto-playing loops and marquees longer than 5 s | Pause control, or stop after 5 s |
| 2.3.3 Animation from Interactions (AAA; good practice) and `prefers-reduced-motion` | Scroll-jacking, parallax, WebGL hero | Honour reduced motion: disable Lenis smoothing and replace scroll-driven timelines with static states |
| 2.1.1 Keyboard, 2.4.3 Focus Order, 2.4.7 Focus Visible | Custom cursors, smooth scroll breaking anchor and focus jumps | Native elements, visible focus rings, test Tab order with Lenis on |
| **2.4.11 Focus Not Obscured (AA, new in 2.2)** | Sticky header and sticky mobile CTA covering focused fields | `scroll-padding-top` and checks |
| **2.5.8 Target Size Minimum 24×24 (AA, new)** | 01 found 12–13 targets under 24 px, including the 13×13 SMS checkbox | Minimum 24×24; 44×44 for primary CTAs |
| 2.5.7 Dragging Movements (AA, new) | Before/after sliders, carousels | Button alternatives |
| 3.3.7 Redundant Entry (A, new), 3.3.1 / 3.3.3 errors | Multi-step booking | Persist data and give clear inline errors |
| 1.4.3 Contrast 4.5:1, 1.4.11 non-text 3:1 | Editorial light-grey type on photos | Check with tokens |
| 1.1.1 Text alternatives | WebGL / canvas content | `aria-hidden` decorative canvas; equivalent text in DOM |

Also publish an **Accessibility Statement** page: the standard targeted, a date, a contact phone and email, and a response time. Run axe in CI on every page template. Do a manual screen-reader pass (VoiceOver and NVDA) before launch.

### 5.7 Brand names, "authorized" claims and trademarks

- Listing Sub-Zero, Wolf, Viking, Thermador, Miele, Dacor, Bosch, Samsung, LG, Whirlpool and GE as brands **serviced** is descriptive use.
- Implying affiliation is not allowed: BHGS §2751(g) ("Authorized", "Factory Authorized") and CLRA §1770(a)(2), (3), (5) ("Misrepresenting the affiliation, connection, or association with, or certification by, another").
- **Rules:**
  - Brand names in plain text, no manufacturer logos.
  - No "authorized" or "certified" unless documented.
  - No `brand` property in schema.
  - A footer line: "Independent service company. Not affiliated with or authorized by the manufacturers named unless stated." Uhauz and others imply more than they can show (02 §6).

### 5.8 Other California items to check with counsel

- **Automatic Renewal Law** (B&P §17600 et seq.): applies if a recurring maintenance membership is ever sold. It requires clear terms, affirmative consent and online cancellation; amendments took effect 2025-07-01.
- **City of San Diego Business Tax Certificate and local business licences** in other cities served. This is operational, not advertising.
- **Fictitious Business Name statement** (San Diego County) for the DBA in §1.4.

### 5.9 Compliance copy blocks (templates, to be approved by counsel)

**Footer (every page):**
> **[BRAND NAME]** · [Registered address as on BHGS certificate] · [Phone]
> California BHGS Electronic & Appliance Repair Dealer Reg. #[BHGS_REG_NO] · CSLB Lic. #[CSLB_LIC_NO] (C-20) *(only once issued)*
> Registered business address; service is provided at your home. Independent service company; brand names identify the equipment we service and do not imply manufacturer authorization.

**Pricing line** (wherever a price appears): "Diagnostic visit: $[X], the full price, with no trip or other mandatory fees. We tell you this fee in writing before we start, and we credit it toward any repair you approve. You get a written estimate for parts and labor before any repair, and we never go over it without your OK."

**Warranty line:** "[N]-day parts and [N]-day labor warranty on repairs we perform, provided by [LEGAL NAME]. [Exclusions, e.g. customer-supplied parts.]"

**Hours line:** "Phones answered [days] [HH–HH]. [Only if true: emergency dispatch available 24 hours.]"

---

## 6. Google Business Profile: setup and optimisation checklist (for later)

### 6.0 Prerequisites (block GBP until these exist)

1. Final brand name / DBA (§1.4) and legal entity.
2. BHGS registration, plus the CSLB C-20 if HVAC is offered.
3. Phone: a local number under business control (Quo). The same number goes on the website, BHGS and CSLB records and A2P.
4. A website live on the final domain, with footer NAP, privacy policy and terms. Verification and A2P both look at it.
5. Real staffed hours.
6. 10–20 real photos: technicians, branded vehicle with licence number, tools, real jobs with consent.
7. The owner's personal Google account. **The client owns the profile**; the agency is added as Manager.

### 6.1 Create and verify

1. business.google.com → Add business → enter the exact brand name with no keywords.
2. Primary category: **Appliance repair service**.
3. "Do you want to add a location customers can visit?" Answer **No** unless there's a staffed, signed location.
4. Enter the base address for verification only. It stays hidden for a service-area business.
5. Service areas: the 10 core areas, then up to 10 more real ones (20 maximum; no radius).
6. Phone (primary) and website: the home page with `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
7. Verification, typically a video for service-area businesses. In one continuous take, show the street sign or exterior, the branded vehicle, tools and equipment, and proof of management (opening the business dashboard or showing business documents). Don't edit the name, address or categories during verification.
8. Day 1: set up a geogrid (Local Falcon or Whitespark) and check pin placement (§1.3).

### 6.2 Complete every field

| Field | What to enter | Rule / evidence |
|---|---|---|
| Additional categories | Refrigerator repair service; Washer & dryer repair service; then, after C-20: Air conditioning repair service, Furnace repair service, Heating contractor, HVAC contractor | §1.5 |
| Services (predefined) | Tick **every** relevant predefined service Google suggests per category | Factor #22 (134); Sterling Sky and Whitespark tests |
| Services (custom) | Dishwasher repair; Oven & range repair; Cooktop repair; Built-in refrigerator repair; Sub-Zero / Wolf / Viking / Thermador / Miele repair (only real ones); Ice maker repair. Each gets a 1–2-sentence description that matches the site page. | Factor #30 (122). Plain names, no city stuffing. |
| Service prices | Only the all-in diagnostic price, if published, worded as on the site | CLRA §1770(a)(29), BHGS §2751 |
| Hours | Real staffed hours; special hours for holidays | Factors #5 and #21; BHGS §2751(f) |
| Description (750 chars) | First sentence = the semantic triple used everywhere. Then services, brands, areas, how it works (written estimate), and licence numbers ("BHGS Reg. #…; CSLB Lic. #… (C-20)"). No prices or promos, no links. | Google description rules; CSLB §7030.5 |
| Opening date | Real founding date `[CLIENT FACT]` | |
| Attributes | Online estimates, onsite services, payments accepted, and identity attributes only if true (e.g. veteran-owned) | |
| Appointment / booking URL | `/book?utm_source=google&utm_medium=organic&utm_campaign=gbp-booking` | Conversion #14 and #15 |
| Logo + cover | Square logo; cover = a real technician at work | |
| Photos | 10+ at launch, then 2–4 real job photos a week | Conversion #11; geotagging is a myth (#1) |
| Videos | Short real clips (diagnosis, before and after) | Engagement factor (#33) |
| Social links | Facebook, Instagram, YouTube, Nextdoor if they exist | |

### 6.3 Reviews (ongoing)

1. After every completed job, send an automated SMS (A2P-consented) or email with the Google review short link. Same message for everyone, no pre-screening, no incentives (§2.3).
2. Reply to every review within 48 hours. Thank specifically; for negatives, state facts calmly and take it offline. Never threaten (§465.7).
3. Never ask employees, relatives or friends without disclosure, and preferably never at all (§465.5; Google conflict-of-interest rule).
4. Don't import or post reviews for customers. Don't use review "gating" software.
5. Track monthly: count, velocity, average rating and the share mentioning city or appliance. Aim for steady weekly growth, not bursts.

### 6.4 Ongoing hygiene

- **Google Posts:** optional. Ranking value is low (myth #20), but they help conversion on branded views. Use 1–2 a month: real projects, seasonal maintenance tips. No prices in the business description; offers in Posts must link terms ("Any promotion … should clearly link to the terms").
- **Edits:** check monthly for Google or user edits to name, category, hours and pin. Respond to "Google updates" notifications.
- **Spam fighting:** report competitors' fake listings, keyword-stuffed names and virtual offices through the Business Redressal Complaint Form. Spam removal is factor #19. 02 and 03 found EMD lead-gen networks.
- **Mirror to other platforms:** Bing Places (import from GBP), then Yelp, BBB, Angi, Thumbtack, Nextdoor and Facebook, then Apple Business Connect (§1.9 caveat), then the data aggregators.
- **Never:**
  - Change the name to add keywords.
  - Add a virtual office.
  - Create a second profile.
  - Set 24-hour hours unless real.
  - Use a redirecting tracking URL.
  - Bulk-request reviews from old customers in one day.

### 6.5 After 60–90 days

- Apply to Expertise.com and ThreeBestRated (San Diego appliance-repair lists exist) and to local "best of" polls.
- Consider LSA once licence, insurance and reviews qualify (§1.10).
- Re-run the geogrid and the AI prompt panel (§4.6).

---

## 7. Facts and decisions needed from the client (blocking)

| # | Item | Blocks |
|---|---|---|
| 1 | Brand name / DBA and legal entity | GBP, A2P, schema, all copy |
| 2 | BHGS registration number and registered address (it will be public) | Launch of any appliance advertising, including the website |
| 3 | CSLB licence number and classification (C-20?), or a decision to drop HVAC for now | HVAC pages, HVAC categories, `HVACBusiness` type |
| 4 | EPA 608 certification types per technician | Credential copy and schema |
| 5 | Staffed phone hours; whether there is real 24-hour dispatch | GBP hours, "24/7" wording |
| 6 | Diagnostic fee (all-in), what it covers, credit policy; warranty terms and guarantor | Pricing and warranty copy, schema `offers` |
| 7 | Whether there's a staffed, signed location (hybrid) or a pure service-area business | GBP address display |
| 8 | Insurance (general liability) | "Insured" claim, LSA |
| 9 | Factory-certification documents per brand, if any | "Certified/authorized" wording |
| 10 | Approx. annual revenue band | CCPA applicability |
| 11 | SMS vendor setup (Quo), message types, typical frequency | Consent text, A2P |
| 12 | Technician names and photos, with written consent | About page, `Person` schema |

---

## 8. Corrections and refinements to earlier research docs

| Doc | Says | Correction |
|---|---|---|
| 02 §9.4, 03 §9.6 | "Q&A answered / seeded" | GBP Q&A no longer exists (API off 2025-11-03; feature replaced by AI "Ask" 2025-12). Put that effort into website FAQs, which feed Ask Maps. |
| 02 §9.4 / table stakes | Apple Business Connect as a must | Likely unavailable to hidden-address service-area businesses. Try it, don't fake an address. |
| 02 §9.3 | Optional `speakable` | Google's Speakable is a beta for news content. Skip it. |
| 02 §9.3 | `["HomeAndConstructionBusiness","HVACBusiness"]` from day 1 | Add `HVACBusiness` only after a C-20 licence is verified (§3.1, §5.2) |
| 02 §9.4 vs 03 §9.6 | Primary category: appliance vs HVAC | One service-area profile: primary **Appliance repair service**, HVAC as additional categories once licensed (§1.5) |
| 02 §9.4 | "Licensed" wording implied | Appliance repair is a BHGS *registration*. Use "BHGS-registered". "Licensed" applies only to the CSLB licence. Never "bonded". |
| 01 | Preview robots `Disallow: /`, noindex | Must be removed at launch. Keep Search Console's AI setting on "Include". |

---

## 9. Sources

**Google (primary)**
- Local ranking: https://support.google.com/business/answer/7091
- GBP guidelines (full text captured 2026-12-03): https://support.google.com/business/answer/3038177
- Service areas: https://support.google.com/business/answer/9157481
- Profile restrictions for fake engagement: https://support.google.com/business/answer/14114287
- Maps user-contributed content policy (fake engagement, rating manipulation): https://support.google.com/contributionpolicy/answer/7400114
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- March 2024 spam policies (scaled content, site reputation, expired domains): https://developers.google.com/search/blog/2024/03/core-update-spam-policies
- Site reputation abuse update: https://developers.google.com/search/blog/2024/11/site-reputation-abuse
- Guide to generative AI features (updated 2026-12-02): https://developers.google.com/search/docs/appearance/ai-features
- Search Console generative AI control: https://support.google.com/webmasters/answer/16908024
- LocalBusiness structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Review snippet (self-serving rule): https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- FAQ and HowTo changes: https://developers.google.com/search/blog/2023/08/howto-faq-changes
- Sitelinks search box removal: https://developers.google.com/search/blog/2024/10/sitelinks-search-box
- Mobile breadcrumbs removal: https://developers.google.com/search/blog/2025/01/simplifying-breadcrumbs
- 2025 SERP simplification: https://developers.google.com/search/blog/2025/06/simplifying-search-results and https://developers.google.com/search/blog/2025/11/update-on-our-efforts
- Site names: https://developers.google.com/search/docs/appearance/site-names
- LSA Google Verified: https://blog.google/products/ads-commerce/google-verified-august-2025/ and https://support.google.com/localservices/answer/16498018
- LSA screening requirements: https://support.google.com/localservices/answer/12174778

**Industry research**
- Whitespark Local Search Ranking Factors 2026 (factor scores copied from the page; full dump in scratch `whitespark.txt`): https://whitespark.ca/local-search-ranking-factors/
- Group weights (BrightLocal summary, updated 2026-09): https://www.brightlocal.com/learn/google-local-algorithm/
- BrightLocal, Top sources and directories for local AI search (2026-08-26; 1,967,762 citations): https://www.brightlocal.com/resources/ai-directory-sources/
- 8ight.AI study via PPC Land (2026-10-06; 1,412 ChatGPT and 218 Claude trade answers): https://ppc.land/chatgpt-names-3-4-of-tested-local-firms-with-under-25-reviews-8ight-finds/
- Yelp–OpenAI licensing (Axios 2026-07-23, via MarTech 2026-07-28): https://martech.org/yelp-brings-reviews-and-local-leads-to-chatgpt/
- Ahrefs, AI Overview citations and top-10 overlap: https://ahrefs.com/blog/search-rankings-ai-citations/ and https://ahrefs.com/blog/ai-overview-citations-top-10/
- Ahrefs, llms.txt log study (97% never requested): https://ahrefs.com/blog/llmstxt-study/
- OpenAI crawlers: https://developers.openai.com/api/docs/bots
- Microsoft schema for LLMs (SMX Munich 2025): https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html
- GBP Q&A removal: https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html
- Sterling Sky, GBP services and ranking: https://www.sterlingsky.ca/services-in-google-business-profile-impact-ranking/
- GBP category list (2026 scrape): https://daltonluka.com/blog/google-my-business-categories
- Curated lists: https://threebestrated.com/appliance-repair-in-san-diego-ca and https://expertise.com/home-improvement/home-appliance-repair/california/san-diego
- Apple Business Connect service-area thread (anecdotal): https://localsearchforum.com/threads/can-i-regain-my-presence-on-apple-maps-as-an-electrical-contractor-without-a-physical-storefront.60286/
- Yelp, Don't Ask for Reviews: https://www.yelp-support.com/article/Don-t-Ask-for-Reviews?l=en_US
- schema.org v30.1: https://schema.org/HVACBusiness, https://schema.org/HomeAndConstructionBusiness, https://schema.org/hasCredential, https://schema.org/WarrantyPromise, https://schema.org/Service

**Federal law and regulation**
- FTC Consumer Review Rule, 16 CFR 465: https://www.law.cornell.edu/cfr/text/16/part-465 (§465.4, §465.5, §465.7 quoted)
- FTC penalty $53,088 (2025): https://advertisinglaw.fkks.com/post/102jzsv/what-can-you-buy-for-53-088
- FTC warning letters (2025-12): https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/ftc-warns-companies-of-potential-violations-of-the-consumer-review-rule
- FTC v. accessiBe, $1M final order 2025-04: https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million
- TCPA one-to-one consent vacated (11th Cir. 2025-01-24): https://www.mofo.com/resources/insights/250130-eleventh-circuit-vacates-fcc-s-tcpa-one-to-one-consent-rule
- FCC revoke-all rule narrowed (2026-09): https://www.troutman.com/insights/fcc-revises-tcpa-revocation-of-consent-rules-that-were-set-to-go-into-effect-in-january/ and https://www.burr.com/telephone-consumer-protection-act/the-fcc-delays-effective-date-of-tcpa-revoke-all-rule-until-january-31-2027
- EPA Section 608 technician certification: https://www.epa.gov/section608/section-608-technician-certification-0

**California law (primary text)**
- B&P §9801, §9840, §9843, §9844, §9845, §7027.2, §7029.5, §7030.5, §7048, §7159.10, §17941, §22575; Civil Code §1770 (CLRA, incl. (a)(29)) and §52 (Unruh damages): https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=[N] (CIV for the Civil Code)
- 16 CCR §2751 (BHGS advertising): https://www.law.cornell.edu/regulations/california/16-CCR-2751
- 16 CCR §2722 (written estimate): https://www.law.cornell.edu/regulations/california/16-CCR-2722
- 16 CCR §2715: https://www.law.cornell.edu/regulations/california/16-CCR-2715
- 16 CCR §861 (CSLB advertising definition): https://www.law.cornell.edu/regulations/california/16-CCR-861
- 16 CCR §832.20 (C-20 scope): https://www.law.cornell.edu/regulations/california/16-CCR-832.20
- BHGS EAR regulations PDF (§2711, §2713, §2714, §2721, §2725): https://www.bhgs.dca.ca.gov/laws/ear_regs.pdf
- BHGS law book (Service contracts, §9855 et seq.): https://bhgs.dca.ca.gov/laws/ear_law_book-effective_1-1-24_with_links.pdf
- CSLB Advertising Guidelines: https://www.cslb.ca.gov/Resources/GuidesAndPublications/AdvertisingGuidelines.pdf
- CSLB bulletin #20-21 (websites, vehicles, "bonded", $100–$5,000): https://cslb.ca.gov/Resources/IndustryBulletins/2020/20-21_Advertising_on_Vehicles.pdf
- CSLB AB 2622 implementation: https://www.cslb.ca.gov/Resources/IndustryBulletins/2024/AB%202622%20Implementation.FINAL.pdf
- "Bonded" advertising (B&P §7027.4(b)): https://law.justia.com/codes/california/code-bpc/division-3/chapter-9/article-2/section-7027-4
- CPPA CCPA thresholds ($26,625,000): https://www.cppa.ca.gov/regulations/cpi_adjustment.html
- SB 690 (CIPA §638.51 private actions ended, operative 2027-01-01): https://www.pillsburylaw.com/en/news-and-insights/governor-newsom-sb690-private-cipa-pen-register-trap-trace-website-tracking-suits.html and https://www.goodwinlaw.com/en/insights/publications/2026/09/alerts-technology-cldr-california-curbs-cipa-pen-register-suits
- *Martinez v. Cot'n Wash* (2022): https://law.justia.com/cases/california/court-of-appeal/2022/b314476.html
- UsableNet 2025 year-end accessibility lawsuit report: https://info.usablenet.com/2025-year-end-digital-accessibility-lawsuit-report-plain-text
- Seyfarth 2025 federal website-suit count: https://www.adatitleiii.com/2026/03/federal-court-website-accessibility-lawsuit-filings-bounce-back-in-2025/

**SMS / A2P**
- Quo business carrier registration: https://support.quo.com/getting-started/carrier-registration/business.md
- Twilio rejection codes: https://www.twilio.com/docs/api/errors/30923, https://www.twilio.com/docs/api/errors/30924, https://www.twilio.com/docs/api/errors/30925, https://www.twilio.com/docs/api/errors/30932
- Twilio changelog (privacy and terms URLs required from 2026-06-30): https://www.twilio.com/en-us/changelog/a2p-10dlc-campaign-registration-will-require-privacy-policy-and-

