# 06 — Design direction: Awwwards-level, conversion-first

> **Track:** 06 of the Verdant research set. Researched 2026-12-03.
> **Scope:** the visual and interaction direction for the Astro/Netlify rebuild of a small residential appliance + HVAC repair company in San Diego and coastal North County. The site has two jobs:
> 1. Out-convert and out-rank the local field.
> 2. Be credible as an Awwwards Site of the Day and as a portfolio piece.
>
> **Rule followed throughout:** no business fact is invented. Name, phone, licence numbers, prices, warranty, reviews and hours appear as `[CLIENT FACT]` or `[PLACEHOLDER]` slots.
>
> **Companion docs:**
> - `01-current-site-audit.md`
> - `02-competitors-appliance.md`
> - `03-competitors-hvac.md`
> - `04-keywords.md`
> - `05-local-seo-legal-schema.md`
> - `09-admin-panel.md`
> - `10-pagespeed-100.md`
>
> **Raw evidence:** screenshots, `capture.json`, Lighthouse JSON and flow captures are under
> `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/`.
> Section 2 gives the per-site paths.

---

## 0. TL;DR

1. **What wins right now.** We captured 12 Awwwards/CSSDA winners from 2025–26 in our adjacent categories (climate/energy, engineering, architecture/interiors, residential) plus 5 luxury and home-service references. They share one recipe:
   - **Type:** a giant neo-grotesk or didone, with H1/hero type at 70–173 px and negative tracking.
   - **Colour:** warm off-white paper, one ink, one accent.
   - **Media:** full-bleed video or CGI.
   - **Motion:** a JS stack. **GSAP is on 10 of 12** sites and **Lenis smooth-scroll on 10 of 12**. 5 of 12 add a Barba/Swup router, and 4 of 12 add a preloader or blank first view.
2. **Those winners are heavy and slow.**
   - Median desktop session: **13.6 MB** transferred and **789 KB of JS**. The local competitor median in doc 02 is 795 KB of JS.
   - Lighthouse mobile performance median across the award sites: **68** (range 2–83, n=11).
   - The lightest award site is Casa Momo at 4.45 MB; the heaviest is Acron at 129.6 MB.
   - Breakthrough's desktop LCP was 11.9 s; Simonetti's first viewport was blank white.
   - So **"award-grade at Lighthouse 100"** is a real differentiator, and the Awwwards Developer Award scores WPO and accessibility explicitly.
3. **The native platform now covers most of that motion vocabulary with zero JS.**
   - CSS scroll-driven animations reach **89.12%** of global usage.
   - Cross-document View Transitions reach **89.6%**.
   - Yet **0 of the 10 fully captured award sites use `animation-timeline`**, and only 2 of 10 reference `prefers-reduced-motion`. That gap is our technical edge.
4. **The cost of the usual libraries** (measured, gzip):

   | Library | Gzip |
   |---|---|
   | GSAP + ScrollTrigger | 44.2 KB |
   | Lenis | 6.1 KB, plus a permanent rAF loop |
   | three.js, even for one fullscreen shader | 129 KB |
   | OGL | 12.5 KB |
   | Raw WebGL2 | **0.5 KB** |

   Our home page budget is **≤ 15 KB of JS on load and ≤ 250 KB total** (section 9.1).
5. **What converts for home services:**
   - The phone **and** online booking, both visible: header, hero, sticky mobile bar.
   - A **single-input first step**, as Jetson, Quilt and Caeli do.
   - A verifiable trust rail.
   - The local benchmark is SD High-End: rating bar → H1 → Book + Call → stats, with 6 `tel:` links, 737 KB, and Lighthouse **100 mobile**.
   - The current preview has **0 `tel:` links** and 21 CTAs (doc 01).
6. **Three directions:**
   - **A "Exploded View"** (engineered editorial, line-diagram system, cold/heat colour logic). **4.80 / 5.**
   - **B "Marine Layer"** (atmospheric temperature field, WebGL). 3.40.
   - **C "Coastal Modern"** (architectural quiet luxury, photo-led). 3.20.
7. **Recommendation: A.**
   - **The palette:**

     | Token | Hex |
     |---|---|
     | Paper | `#F4F2ED` |
     | Ink | `#121518` (16.38:1 on paper) |
     | Signal CTA | `#FF6A2B` with ink text (6.41:1) |
     | Cold | `#1F5F8B` |
     | Heat | `#B93C15` |

   - **The fonts:** **Mona Sans** variable (58 KB subset) plus **Geist Mono** (22 KB), both OFL.
   - **The signature:** a **"Diagnose" troubleshooter** (machine → symptom → exploded diagram → pre-filled booking). Every state is also a crawlable guide URL, which feeds doc 04's symptom-guide wave.
   - **Why A wins:**
     - It needs almost no photography, and we only have stock/AI.
     - It is visually unlike every San Diego competitor (serif + gold, or red/blue coupons).
     - It turns expertise into something visible, which is what affluent North County owners of Sub-Zero/Wolf/Miele kitchens are buying.
8. **Optional "wow" for the jury:** a deferred raw-WebGL2 "thermal plate" behind the hero diagram, showing frost in COLD mode and ember in HEAT mode.
   - It starts only on interaction or after about 5 s idle, runs in an OffscreenCanvas worker, and is off under reduced motion.
   - Doc 10 measured that deferral keeps 100/100.
9. **Client decisions block the final design** (section 11). They include phone/SMS, the BHGS number and CSLB timing, the diagnostic fee, warranty wording, review sources, a half-day technician photo shoot, the booking system, and the illustrator budget for about 12 diagrams.

---

## 1. Method and caveats

**Sources of winners.**
- Awwwards SOTD/SOTM pages and the evaluation page. Awwwards returns 502 to headless Playwright, so its pages were read through a scraping proxy.
- CSSDA winner pages.
- FWA. Coverage there was thin: the listing is script-rendered, and via its RSS feed we found, for example, Kononenko Architectural Bureau as an FWA of the Day.

**Selection.** Sites from 2025-01 to 2026-11 in categories adjacent to ours:
- climate/energy/HVAC: Caeli, Breakthrough, Acron, Montfort;
- engineering/industrial: Terminal;
- architecture/interiors/residential: OH, Andrea Diego, LPAS, ERA, Simonetti, Casa Momo, Son Daven.

Also noted but not captured: Why Zero (SOTD 2026-09-07, 7.73; education), Brainbox AI (HVAC AI, SOTD 2022-04-14, 7.68), Elite Interior Design (SOTD 2022-01-18), Water by Falmec (SOTD 2023-02-05), Lando Norris (Site of the Year 2025).

**Benchmarks.** Sub-Zero/Wolf, Gaggenau, bulthaup and Dyson (luxury home). Quilt and Jetson (HVAC/electrification D2C). SD High-End (local premium competitor). Puls (404) and Miele USA (403 to headless) were excluded.

**Capture** (Playwright + Chromium, `deviceScaleFactor: 1`, cache disabled):
- **Desktop:** 1440×900, Chrome UA.
  - Screenshots: raw hero, then hero after cookie dismissal, then 4 scroll positions.
  - Computed styles for H1, H2 and body.
  - Loaded `document.fonts`, CTAs in the first viewport, fixed/sticky elements, `tel:` links, forms, iframes, canvases, videos and GL contexts.
  - Network bytes by type, using CDP `encodedDataLength`, i.e. transferred bytes.
  - CSS and JS text scanned for features and libraries.
  - rAF frame times during scripted wheel scrolling.
  - LCP, CLS and long tasks through PerformanceObserver.
- **Mobile:** 390×844, iPhone UA. Hero and scroll screenshots, H1 position and size, CTAs in the fold, `tel:` count.
- **Conversion flows:** separate captures of Jetson `/intake`, Quilt `/find-installer`, Caeli's simulator, the SD High-End booking click and the ECH Workiz hero (desktop + mobile, `flows/`).

**Lighthouse.** Lighthouse 12.8.2, mobile preset (simulated throttling, 4× CPU), performance + accessibility, **one run per site**. PSI currently runs Lighthouse 13.6 with a 1.2× CPU multiplier (doc 10 §0.2). Treat our scores as **relative** across sites, not as PSI predictions.

**Caveats:**
- **Byte totals cover the whole scripted session** (load plus scrolling), so lazy media is included. They exceed "initial load" weight on purpose: that is what a visitor who scrolls actually downloads.
- **CLS and LCP were read after the scripted scroll.** Wheel scrolling does not count as "recent input" for CLS, so scroll-triggered layout shifts are included. Several award sites show CLS of 0.7–1.5 for that reason.
- **The container has no GPU** (SwiftShader). Absolute frame times are pessimistic; compare sites with each other.
- **Library detection is a regex over JS text plus `window` globals.** The regex over-reports frameworks (jQuery/React/Vue strings inside other bundles). Counts in section 4.4 use only GSAP/Lenis/Barba/Swup and globals where available.
- **Montfort and Son Daven timed out** the 180 s full capture. Hero-only retries (12 s wait) recorded their screenshots, GL contexts, fonts and content-length bytes.
- **Jetson's home page rendered its own error screen** in our headless session. The `/intake` flow capture was fine.
- **Cookie banners:** dismissed where a known button matched. Andrea Diego's and Son Daven's banners remain in the screenshots, and Dyson's stacked modals are kept as evidence.
- **Award metadata** (dates, scores, agencies, palettes, developer scores) was copied from each Awwwards/CSSDA page on 2026-12-03.

---

## 2. Reference set (measured 2026-12-03)

Desktop columns come from the scripted Playwright session (all bytes transferred, including lazy media loaded while scrolling). Lighthouse is a single mobile run (LH 12.8.2, simulated throttling). Screenshot folders are relative to `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/`.

| # | Site | Award / role | Category | Stack (observed) | Desktop session: total / JS | Desktop LCP / CLS (session) | LH mobile: **Perf** / LCP / TBT / CLS / A11y | Screenshots |
|---|---|---|---|---|---|---|---|---|
| 1 | [Caeli Energie](https://www.caeli-energie.com/) | Awwwards SOTD 2025-09-21 · 7.21 · Beaucoup. | Climate / AC | WordPress, GSAP+ScrollTrigger+SplitText, Lenis | 7.1 MB / 752 KB | 2.1 s / 0.01 | **68** / 3.5 s / 366 ms / 0.00 / 96 | `01_caeli/` |
| 2 | [Terminal Industries](https://terminal-industries.com/) | Awwwards SOTD 2025-09-03 · 7.68 · SOTM Sep 2025 · REJOUICE / PROPAGANDE | Industrial SaaS | Nuxt (Vue), GSAP, Lenis, Storyblok video | 13.2 MB / 935 KB | 4.7 s / 1.00 | **12** / 9.4 s / 2266 ms / 1.06 / 86 | `02_terminal/` |
| 3 | [Breakthrough Energy](https://www.breakthroughenergy.org/) | Awwwards SOTD 2026-01-15 · 7.38 · Resn | Climate | Vue, GSAP, Lenis/Locomotive, Rive (WASM), WebGL2 | 58.1 MB / 1358 KB | 11.9 s / 0.69 | **2** / 23.9 s / 3354 ms / 0.87 / 98 | `03_breakthrough/` |
| 4 | [OH Architecture](https://www.oharchitecture.com.au/) | Awwwards SOTD 2025-04-28 · 7.42 | Residential architecture | Webflow, GSAP, Lenis, Barba (globals) | 6.8 MB / 352 KB | 0.6 s / 0.01 | **80** / 1.3 s / 547 ms / 0.00 / 96 | `04_oharch/` |
| 5 | [Andrea Diego](https://www.andreadiego.es/) | Awwwards SOTD 2025-04-26 · 7.36 · Cuchillo | Luxury interiors | WordPress, GSAP, Vimeo video | 14.1 MB / 88 KB | 4.5 s / 0.01 | **74** / 4.7 s / 213 ms / 0.00 / 91 | `05_andreadiego/` |
| 6 | [LPAS](https://lpas.com/) | Awwwards SOTD 2026-10-10 · 7.24 · Studio Naam | Architecture + interiors (CA) | WordPress, GSAP, Lenis, Swup (global) | 6.0 MB / 219 KB | 8.7 s / 0.28 | **70** / 5.9 s / 14 ms / 0.00 / 96 | `06_lpas/` |
| 7 | [Montfort](https://mont-fort.com/) | Awwwards SOTD 2025-06-23 · 7.62 · SOTM Jun 2025 · Immersive Garden | Energy / commodities | Custom WebGL2 | ≈10.0 MB / ≈417 KB (hero-only) | timed out (180 s) | timed out (150 s) | `07_montfort/` |
| 8 | [ERA Residence](https://www.era-residence.com/) | Awwwards SOTD 2026-08-31 · 7.61 · SOTM Aug 2026 · The First The Last | Residential development | Webflow, GSAP, Lenis, Barba, Lottie, Theatre.js | 27.6 MB / 826 KB | 2.6 s / 0.90 | **68** / 2.5 s / 1139 ms / 0.00 / 90 | `08_era/` |
| 9 | [Fratelli Simonetti](https://www.fratellisimonetti.com/) | CSSDA WOTD 2026-11-21 · 8.25 · AWD Agency | Furniture / interiors | WordPress, GSAP, Lenis, Barba, Theatre.js | 15.1 MB / 834 KB | 11.0 s / 0.00 | **27** / 47.8 s / 17007 ms / 0.00 / 72 | `09_simonetti/` |
| 10 | [Casa Momo](https://www.casamomo.at/) | CSSDA WOTD 2026-11-17 · 8.33 | Boutique apartments | Framer | 4.4 MB / 405 KB | 0.8 s / 0.02 | **83** / 1.7 s / 592 ms / 0.00 / 96 | `10_casamomo/` |
| 11 | [Acron Energy Upgrades](https://acron.no/energyupgrades) | Awwwards Honorable Mention 2025-11-13 · DAYTWO | Building energy retrofit | Tailwind, GSAP, Lenis, Swiper, image sequences | 129.6 MB / 1456 KB | 2.6 s / 1.52 | **37** / 20.2 s / 1272 ms / 0.00 / 89 | `11_acron/` |
| 12 | [Son Daven](https://sondaven.com/en) | Awwwards SOTD 2026-06-05 · 7.62 · SOTM Jun 2026 | Resort development | Webflow, GSAP, Lenis, WebGL (16 canvases) | ≈32.2 MB / ≈890 KB (hero-only) | timed out (180 s) | **65** / 2.0 s / 2885 ms / 0.00 / 90 | `12_sondaven/` |
| 13 | [Sub-Zero / Wolf / Cove](https://www.subzero-wolf.com/) | Luxury benchmark | Luxury appliances | Adobe AEM, Lottie, Swiper, 33 third-party hosts | 20.5 MB / 1435 KB | 4.6 s / 0.17 | **59** / 2.5 s / 3296 ms / 0.08 / 96 | `13_subzero/` |
| 14 | [Gaggenau (US)](https://www.gaggenau.com/us/) | Luxury benchmark | Luxury appliances | Next.js, chat SDK, accessibility overlay | 7.5 MB / 2707 KB | 2.3 s / 0.01 | **44** / 4.8 s / 4317 ms / 0.00 / 100 | `14_gaggenau/` |
| 15 | [bulthaup](https://www.bulthaup.com/en/) | Luxury benchmark | Luxury kitchens | WordPress, GSAP, Swup, CSS animation-timeline | 4.1 MB / 2188 KB | 6.4 s / 0.23 | **39** / 8.1 s / 723 ms / 0.01 / 92 | `15_bulthaup/` |
| 16 | [Dyson (US)](https://www.dyson.com/en) | Luxury/tech benchmark | Home tech | Adobe EDS, OneTrust, 4.6 MB JS | 7.7 MB / 4613 KB | 6.4 s / 0.02 | **24** / 10.5 s / 8104 ms / 0.08 / 100 | `16_dyson/` |
| 17 | [Quilt](https://www.quilt.com/) | HVAC D2C benchmark | Heat pumps | Craft CMS, reCAPTCHA | 9.7 MB / 1804 KB | 2.1 s / 0.00 | **52** / 4.5 s / 1569 ms / 0.03 / 90 | `17_quilt/` |
| 18 | [Jetson Home](https://www.jetsonhome.com/) | HVAC D2C benchmark | Electrification | Next.js, CSS scroll-driven animations | 5.8 MB / 3565 KB | 2.3 s / 0.00 | **30** / 23.6 s / 3504 ms / 0.00 / 100 | `18_jetson/` |
| 19 | [San Diego High-End Appliance](https://sandiegohighendappliance.com/) | Local competitor (doc 02) | Luxury appliance repair, SD | Astro, Google Maps on scroll | 737 KB / 466 KB | 1.2 s / 0.00 | **100** / 1.2 s / 26 ms / 0.00 / 100 | `20_sdhighend/` |

Excluded: Puls /appliance-repair (https://www.puls.com/appliance-repair): page returned "We're sorry!" / 404 to our session; Miele USA (https://www.mieleusa.com/): HTTP 403 "The requested URL was rejected" to headless Chromium.

**Award-site Lighthouse mobile performance:** median **68**, range 2–83 (n=11; Montfort timed out). Accessibility on the same sites: 72–98. For comparison, doc 02 measured a local competitor median of 65.

**Benchmarks:** Sub-Zero 59, Gaggenau 44, bulthaup 39, Dyson 24, Quilt 52, Jetson 30. Jetson rendered an error screen in our headless session, so its number may not reflect the real page.

**The only 100 in the whole set is the local competitor SD High-End.** It is built with Astro: LCP 1.2 s, TBT 26 ms, CLS 0, 273 KB total, accessibility 100. That is the floor we must match while looking award-grade.

Lab CLS is about 0 on most award sites, while the session CLS (desktop column) is high. The difference is layout shift triggered by scroll animations, which Lighthouse never scrolls far enough to see.

### 2.1 Screenshot index (absolute paths)

- **Caeli Energie**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/01_caeli/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Terminal Industries**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/02_terminal/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Breakthrough Energy**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/03_breakthrough/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **OH Architecture**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/04_oharch/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Andrea Diego**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/05_andreadiego/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **LPAS**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/06_lpas/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Montfort**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/07_montfort/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **ERA Residence**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/08_era/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Fratelli Simonetti**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/09_simonetti/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Casa Momo**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/10_casamomo/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Acron Energy Upgrades**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/11_acron/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Son Daven**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/12_sondaven/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png, ho/desktop-1-hero.png, ho/desktop-2-scroll1.png)
- **Sub-Zero / Wolf / Cove**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/13_subzero/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Gaggenau (US)**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/14_gaggenau/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **bulthaup**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/15_bulthaup/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Dyson (US)**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/16_dyson/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Quilt**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/17_quilt/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Jetson Home**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/18_jetson/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **San Diego High-End Appliance**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/20_sdhighend/` (desktop-0-hero-raw.png, desktop-1-hero.png, desktop-2-scroll1.png, desktop-3-scroll2.png, desktop-5-scroll4.png, desktop-6-mid.png, mobile-1-hero.png, mobile-2-scroll.png)
- **Conversion flows**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/flows/` (caeli-simulator-desktop-1.png, caeli-simulator-mobile-1.png, ech-workiz-desktop-1.png, ech-workiz-mobile-1.png, jetson-intake-desktop-1.png, jetson-intake-mobile-1.png, puls-appliance-desktop-1.png, puls-appliance-desktop-2-after-click.png, puls-appliance-mobile-1.png, quilt-find-installer-desktop-1.png, quilt-find-installer-mobile-1.png, sdhighend-book-desktop-1.png, sdhighend-book-desktop-2-after-click.png, sdhighend-book-mobile-1.png)
- **Data**: `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/capture.json`, `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/lh/*.json`, `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/flows/flows.json`, `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/07_montfort/heroonly.json`, `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/12_sondaven/heroonly.json`; scripts in `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/tools/`.

---

## 3. Site-by-site teardown: what to take, what to avoid

For each site the notes cover:

- **Type**: the computed styles of the H1, H2 and body.
- **Look**: palette, grid, motion and imagery.
- **CTA**: how calls to action are handled.
- **Take / Avoid**: the lesson for us.

All numbers come from the desktop session capture, except the "LH" numbers, which come from Lighthouse mobile (section 2).

### 3.1 Climate, energy and engineering

**01 Caeli Energie: low-carbon AC, France.** Awwwards SOTD 2025-09-21, score 7.21, by Beaucoup. Screenshots in `01_caeli/`. Lighthouse mobile: **68** (LCP 3.5 s, TBT 366 ms, a11y 96).

- **Type:**
  - H1 "LA RÉVOLUTION FRAÎCHE" in Altform 900, 140 px, uppercase, −2 px tracking, colour `rgb(0,93,59)`.
  - Body is Altform 18/27.9 on `rgb(250,247,240)`.
  - Three static weights at 38–40 KB each: 117 KB of fonts.
- **Look:**
  - Two colours plus paper: `#053725` / `#F9F7E7`.
  - On scroll, the product is presented on a room wall.
  - The copy carries one hard number: "coefficient de performance (COP) de 16".
- **CTA:**
  - "Simuler mon projet" in the nav. It leads to a one-number first step ("Saisir un nombre"); see `flows/caeli-simulator-*`.
  - The header button "Nous contacter" is `#053725` with a 5 px radius.
- **Weight:**
  - 7.06 MB transferred. One pre-footer PNG is 2.46 MB and the product WebP is 1.26 MB.
  - reCAPTCHA (353 KB) loads on the home page.
  - A full-screen `.loader` sits in front of everything.
- **Take:**
  - A one-colour brand on warm paper.
  - One technical number used as a hero fact.
  - A "simulate my project" entry point that starts with a single input.
- **Avoid:** the preloader, PNG photography, and site-wide reCAPTCHA.

**02 Terminal Industries: yard-automation SaaS.** Awwwards SOTD 2025-09-03 (7.68) and SOTM Sep 2025, by REJOUICE / PROPAGANDE. Screenshots in `02_terminal/`. Lighthouse mobile: **12** (LCP 9.4 s, TBT 2266 ms, a11y 86).

- **Type:**
  - Suisse Int'l, plus **Geist Mono 400/600 for labels**.
  - The H1 "The yard of the future starts today." is 70 px with −3.6 px tracking. H2s run to 82.5 px.
- **Look:**
  - A cinematic dusk truck video.
  - A floating pill nav with a lime "EXPLORE PRODUCT", plus "REQUEST DEMO" and "CONTACT US" in mono caps.
  - A hairline grid in a dark section.
  - CSS uses `@container`, `text-wrap: balance/pretty` and `svh/dvh`.
- **Weight:**
  - 13.2 MB and 565 requests. Four pre-rendered MP4s of about 2.5 MB each.
  - 12 third-party hosts.
  - 24 long tasks totalling 1,796 ms.
  - Desktop CLS reached 1.0 during the scripted scroll.
  - On mobile the H1 sits at y = 16,110 px.
- **Take:** the **mono spec-label voice** (this is what Direction A borrows), hairline grids and a disciplined accent colour.
- **Avoid:** an H1 buried far down the mobile page, and a video stack in place of content.

**03 Breakthrough Energy: climate investment.** Awwwards SOTD 2026-01-15 (7.38), by Resn. Screenshots in `03_breakthrough/`. Lighthouse mobile: **2** (LCP 23.9 s, TBT 3354 ms, a11y 98).

- **Type:**
  - Saans 400/500.
  - The visual headline is an H2 at 169.8 px with −6.8 px tracking. The real H1 is 32 px.
  - The nav is an `InversionNav` built from blend-mode layers.
- **Weight:**
  - **58.1 MB.** Of that, 50.7 MB is video, including an 11.2 MB hero reel.
  - The Rive WASM runtime (513 KB) loads from unpkg.
  - 1.36 MB of JS.
  - Desktop LCP is 11.9 s, and the LCP element is an image, not the headline.
- **Take:** documentary-style full-bleed video, and staggered giant type over it.
- **Avoid:** almost everything about the payload.

**11 Acron "Energy Upgrades": building energy retrofits, Norway.** Awwwards Honorable Mention 2025-11-13, by DAYTWO. Screenshots in `11_acron/`. Lighthouse mobile: **37** (LCP 20.2 s, TBT 1272 ms, a11y 89).

- **Type:**
  - The H1 "Energy Upgrades" is set in polymath 500 at 150 px, in lime `rgb(240,255,142)` on a sky.
  - The H2 "Fresh air with returns." is 88 px.
- **Look:**
  - A numbered chapter rail (01–06) in a lime pill on the right edge.
  - Giant chapter numerals.
  - A CGI town with a scrubbed product image sequence (`/product-sequences/lampe/lampe00.webp …`).
- **Weight:**
  - **129.6 MB**, of which 127.9 MB is images. Single cloud WebPs weigh 1.7–2.0 MB.
  - CLS 1.52.
  - 28 long tasks.
- **Take:** the chapter rail with big numerals. It maps neatly onto a 3-step "how a repair visit works".
- **Avoid:** image-sequence scrubbing. It is the most expensive effect in the whole set.

**07 Montfort: commodities group.** Awwwards SOTD 2025-06-23 (7.62) and SOTM Jun 2025, by Immersive Garden. Screenshots in `07_montfort/` (hero-only retry).

- **Look:**
  - A WebGL2 fly-through of snow peaks in cloud.
  - Century Gothic in widely tracked caps.
  - Blue `#29648e` on `#f4f6f8`.
- **Weight:**
  - The full capture **timed out at 180 s**.
  - The hero-only retry pulled about 10 MB (content-length) and 417 KB of JS in 48 s, with a `webgl2` context.
- **Take:** atmosphere as brand. This is the reference for Direction B.
- **Avoid:** a WebGL hero on the critical path.

### 3.2 Architecture, interiors and residential

**04 OH Architecture: high-end residential, Brisbane.** Awwwards SOTD 2025-04-28 (7.42); studio site by Monolog. Screenshots in `04_oharch/`. Lighthouse mobile: **80** (LCP 1.3 s, TBT 547 ms, a11y 96).

- **Type:**
  - A single **PP Neue Montreal variable** file (200–800, 147 KB) does everything.
  - H2 "EXPERIENCE FOCUSED DESIGN" is 120 px uppercase. The H1 is a 32.7 px sentence.
- **Look:**
  - A photo hero with a "FEATURED PROJECT / VIEW PROJECT" row.
  - A sticky "TELL US ABOUT YOUR PROJECT" pill.
  - The footer trust stack: a **live local clock ("2:15 AM QLD, WE ARE CLOSED")**, address, phone, hours and an AIA badge.
- **Stack:** GSAP, Lenis and Barba (all confirmed as globals), on Webflow. A full-screen `preloader_wrap`.
- **Weight:** 6.78 MB; desktop LCP 584 ms. It is the best-behaved award site in the set.
- **Take:**
  - One variable family.
  - The open/closed clock, which section 8.5 turns into the "Open now" line.
  - The project-enquiry form that opens as an overlay.
- **Avoid:** the preloader.

**05 Andrea Diego: luxury interiors, Bilbao.** Awwwards SOTD 2025-04-26 (7.36), by Cuchillo. Screenshots in `05_andreadiego/`. Lighthouse mobile: **74** (LCP 4.7 s, TBT 213 ms, a11y 91).

- **Type:**
  - OT Neglige (a high-contrast display serif) for the wordmark and H2s.
  - FK Grotesk for text.
  - The H1 is a 12 px sentence (10 px on mobile, at y = 895).
  - `#1A1A1E` / `#D8D9E3`.
- **CTA:** a single WhatsApp pill, "Cuéntanos" (`wa.me` link). It is the clearest single-action CTA among the award sites.
- **Weight:** 14.1 MB, nearly all Vimeo video. Only 88 KB of JS. Uses `cursor: none`.
- **Take:** a single messaging CTA, and a display serif paired with a grotesk.
- **Avoid:** a tiny H1, a custom cursor, and a multi-video hero.

**06 LPAS: architecture and interiors, California.** Awwwards SOTD 2026-10-10 (7.24), by Studio Naam. Screenshots in `06_lpas/`. Lighthouse mobile: **70** (LCP 5.9 s, TBT 14 ms, a11y 96).

- **Type:**
  - Aeonik 400/600.
  - The H1 "We're a process driven architecture and interior design studio" is 75 px (46 px on mobile).
- **Look:**
  - A video hero.
  - Expanding colour-block service panels in rust, taupe and grey-blue, with "+" buttons and a "2/5" counter.
- **Stack:** GSAP, Lenis, Swup (`swup` global).
- **Weight and jank:**
  - 6.03 MB; desktop LCP 8.7 s, held back by the preloader.
  - The **worst scroll smoothness among the award sites:** p50 frame 50 ms, p95 117 ms, 79 frames over 50 ms.
- **Take:** colour-block accordions for services.
- **Avoid:** smooth scroll and page-transition libraries layered on video.

**08 ERA Residence: Mediterranean residences, Estepona.** Awwwards SOTD 2026-08-31 (7.61) and SOTM Aug 2026, by The First The Last. Screenshots in `08_era/`. Lighthouse mobile: **68** (LCP 2.5 s, TBT 1139 ms, a11y 90).

- **Type:**
  - The H1 "ERA RESIDENCE" is ambroise-francois (a didone) at 172.8 px.
  - The H2 "Estepona" is sloop-script at 108 px.
  - Labels are Maison Neue Extended Bold at 9.9 px, uppercase.
- **Look:**
  - CGI renders.
  - A **"BY DAY / BY NIGHT" toggle** that relights the scene.
  - Circle hotspots on renders.
  - Bougainvillea WebM overlays.
  - CTAs "SELECT AN APARTMENT" and "BOOK A CALL".
- **Stack:** GSAP, Lenis, Barba, Lottie and Theatre.js on Webflow.
- **Weight:** 27.6 MB; CLS 0.90.
- **Take:** the **state toggle** (it becomes our COLD/HEAT switch) and hotspots on imagery.
- **Avoid:** the 5-library animation stack.

**09 Fratelli Simonetti: furniture and interiors, Italy.** CSSDA WOTD 2026-11-21 (8.25), by AWD Agency. Screenshots in `09_simonetti/`. Lighthouse mobile: **27** (LCP 47.8 s, TBT 17007 ms, a11y 72).

- **First impression:** after load the desktop hero screenshot is **pure white**. The preloader and intro had not finished.
- **Copy:** one section still shows **"Lorem ipsum dolor sit amet…"** body copy.
- **SEO hygiene:**
  - The H1 "Fratelli Simonetti" renders in fallback Times New Roman.
  - The LCP element is "h6 Menu Navigation".
- **Page size:** the document is 168,921 px tall, with 15.1 MB of images.
- **Take:** big editorial interior photography and a strong brand index ("Vedi tutti i brand").
- **Avoid:** shipping placeholders. Judges forgave it here; Google and customers will not.

**10 Casa Momo: boutique apartments, Graz.** CSSDA WOTD 2026-11-17 (8.33). Built on Framer. Screenshots in `10_casamomo/`. Lighthouse mobile: **83** (LCP 1.7 s, TBT 592 ms, a11y 96).

- **Type:**
  - "EL PACRE" display serif split across the corners ("CASA" top-left, "MOMO" bottom-right) over video.
  - Lay Grotesk for text, in cream `rgb(255,240,202)`.
  - The H1 is a hidden 16 px Inter line: "Casa Momo – Designer Apartments in Graz".
- **CTA:** "Book Now ↗" sits in the nav as a cream button with a 2 px radius, and "Book Your Stay" sits in the hero. A booking site that keeps the CTA in both places.
- **Look:** in-image dot hotspots with label chips ("Boutique N°3 / Living Room").
- **Weight:** 4.45 MB, the **lightest award site measured**. Desktop LCP 776 ms.
- **Take:**
  - Corner-anchored display type.
  - Booking CTAs in two places.
  - Hotspot chips.
- **Avoid:** a hidden H1.

**12 Son Daven: resort hotel investment, Ukraine.** Awwwards SOTD 2026-06-05 (7.62) and SOTM Jun 2026. Screenshots in `12_sondaven/` (hero-only retry in `12_sondaven/ho/`). Lighthouse mobile: **65** (LCP 2.0 s, TBT 2885 ms, a11y 90).

- **Type:**
  - KTF Metro in a glitched, scan-line wordmark.
  - Didone numerals for "UP TO 10% / UP TO 30%".
  - The H1 "INVESTMENT PROJECT".
- **Imagery:** rendered imagery throughout (the hotel does not exist yet).
- **Look:**
  - The hero photo **shrinks into a framed card** on scroll.
  - A circular "Invest in Son Daven" CTA.
  - A "CONSULTATION" pill.
- **Weight:** the full capture timed out at 180 s. The retry showed 32 MB, 890 KB of JS, **16 canvases** (WebGL), and GSAP + Lenis.
- **Take:**
  - The **shrink-to-frame** scroll transition. It can be done in pure CSS with `animation-timeline: view()` on `clip-path: inset()`.
  - Hero stats with units.
- **Lesson:** rendered imagery wins when the product is a *future* building. A repair company sells *past* proof, so the same trick would undercut trust.

### 3.3 Luxury home brands (not award entries; the taste benchmark our customers live with)

**13 Sub-Zero / Wolf / Cove.** Screenshots in `13_subzero/`. Lighthouse mobile: **59** (LCP 2.5 s, TBT 3296 ms, a11y 96).

- **Type:**
  - The H1 "Welcome" is Chronicle Display at 200 weight, 40 px. The H2 "A Higher Standard®" is 60 px, with an italic accent.
  - Body is museo-sans.
  - `rgb(251,249,245)` paper.
- **CTA:** black pill buttons ("Get started"), and "Visit a showroom" in the header.
- **Weight:**
  - 20.5 MB, of which 16.4 MB is video.
  - **33 third-party hosts** in one session.
  - Scroll **p95 1,250 ms, with 57 frames over 50 ms**: the worst in the set.
- **Take:** warm paper, a light-weight serif with an italic accent, and black pills.
- **Avoid:** the tag soup. Brand sites can afford slowness; a local repair shop cannot.

**14 Gaggenau (US).** Screenshots in `14_gaggenau/`. Lighthouse mobile: **44** (LCP 4.8 s, TBT 4317 ms, a11y 100).

- **Type:** GaggenauDisplay bold caps, "FOR THOSE WHO KNOW" at 48 px. Square black CTA "Experience it".
- **Look:** a marble-and-concrete hero.
- **Distractions:** a **chat bubble** ("Hello / How can I help you?") and an **eye-able accessibility overlay**.
- **Weight:** 2.7 MB of JS. Long tasks of 1,634 ms.
- **Take:** confident caps and square CTAs.
- **Avoid:** overlays and chat bubbles that cover the CTA area.

**15 bulthaup.** Screenshots in `15_bulthaup/`. Lighthouse mobile: **39** (LCP 8.1 s, TBT 723 ms, a11y 92).

- **Type:** RotisSemiSans Light. H1 "bulthaup is not a kitchen." at 36 px.
- **Look:** a framed 5:48 film, and a near-monochrome grid.
- **CSS:** one of only two sites in the set using CSS `animation-timeline`.
- **Third parties:** Google Maps JS (394 KB) and hCaptcha (697 KB `hsw.js`) load on the home page.
- **Take:** restraint and a sentence-style H1.
- **Avoid:** heavy third parties on the home page.

**16 Dyson (US).** Screenshots in `16_dyson/`. Lighthouse mobile: **24** (LCP 10.5 s, TBT 8104 ms, a11y 100).

- **First visit:** two stacked modals (OneTrust and a promo signup) cover the hero.
- **Weight:** 4.6 MB of JS. 14 long tasks totalling 4,949 ms.
- **Take:** nothing visual.
- **Lesson:** never stack interstitials on a first visit.

**21 Miele USA:** returned **HTTP 403** to our headless browser ("The requested URL was rejected"). Excluded.

### 3.4 HVAC direct-to-consumer and home-service conversion references

**17 Quilt: ductless heat pumps.** Screenshots in `17_quilt/` and `flows/quilt-find-installer-*`. Lighthouse mobile: **52** (LCP 4.5 s, TBT 1569 ms, a11y 90).

- **Proof first:** a teal top bar carries a **Wirecutter quote** ("Finally, an energy-saving mini-split you won't want to hide.").
- **Headline:** "The smartest way to heat and cool your home" is set in Quilt Serif over a lifestyle photo, **but the page has no `<h1>` at all**.
- **CTA:**
  - A black pill "Find an installer" in the header.
  - A white pill "Find an installer" plus an outline "Become a partner" in the hero.
  - "Find an installer" appears three times in the mobile fold. It leads to the H1 "Find an installer in your area" with **one input**.
- **Weight:** 9.66 MB; reCAPTCHA loaded twice (353 KB each).
- **Take:** press proof as the first trust element, a serif headline with a grotesk UI, and the one-input funnel.
- **Avoid:** a headline that is not marked up as the H1.

**18 Jetson: home electrification.** Screenshots in `18_jetson/` and `flows/jetson-intake-*`. Lighthouse mobile: **30** (LCP 23.6 s, TBT 3504 ms, a11y 100).

- **Capture issue:** the home page rendered Jetson's own **error page** ("Something went wrong.") in our headless session. It still showed the brand type: a condensed 900-weight grotesk at 124 px. We used the separately captured `/intake` flow for the analysis.
- **Funnel:** the header drops to "Have questions?" only. A 5-dot progress rail. The H1 "Let's build your custom price.". **One first field** ("Your address").
- **Home page proof:** "Trusted by 2,500+ homes · 4.9 Google reviews". Reviews carry first name, city and technician name.
- **CSS:** one of the two sites using CSS scroll-driven animations (`animation-timeline`, `view-timeline`).
- **Take:** the funnel pattern (section 8.3) and the shape of the proof line.

**20 San Diego High-End Appliance: local premium competitor.** Screenshots in `20_sdhighend/` and `flows/sdhighend-*`. Lighthouse mobile: **100** (LCP 1.2 s, TBT 26 ms, a11y 100).

- **Title:** "Luxury Appliance Repair — San Diego & Orange County | Sub-Zero, Wolf, Thermador".
- **Type:**
  - The H1 "Luxury appliance repair, *beautifully* handled." is Cormorant Garamond 600 at 72 px (39 px mobile), with a gold italic accent.
  - Manrope for text.
  - Fonts total 75 KB.
- **CTA:**
  - "Book online" (black, 6 px radius) links out to a `nexfield.pro` CRM booking page.
  - Plus "Call (760) 477-0575" in outline.
  - **6 `tel:` links.**
- **Trust:**
  - A top rating bar: "4.9 on Google & Yelp · 600+ reviews".
  - A stats row: "24/7 Calls answered · Same-week Appointments · 1-Year Workmanship guarantee".
- **Weight:**
  - The whole desktop session is 737 KB. Most of the 466 KB of JS is Google Maps, loaded on scroll.
  - Desktop LCP 1.16 s.
  - Scroll p95 16.7 ms with zero janky frames.
- **Our bar:** this is the site to beat on **speed and trust density**. Its look is the generic local "luxury" (serif + gold), which leaves the precision lane open.

---

## 4. Cross-winner patterns (12 award sites; counts are from the capture)

### 4.1 Typography

- **Neo-grotesks dominate (8 of 12):**
  - Suisse Int'l (Terminal), Saans (Breakthrough), PP Neue Montreal (OH), Aeonik (LPAS), Altform (Caeli), polymath (Acron), FK Grotesk (Andrea Diego), Lay Grotesk (Casa Momo).
  - The serif or display exceptions are the hospitality and interiors brands: ERA's didone and script, Casa Momo's EL PACRE, Andrea Diego's Neglige, Son Daven's didone numerals.
- **Display sizes are huge.** H1 or hero type measured:
  - ERA 172.8 px, Breakthrough 169.8 px (H2), Acron 150, Caeli 140, OH 120 (H2), Terminal 70–82.5, LPAS 75.
  - Tracking is negative: −2 px (Caeli) to −6.8 px (Breakthrough).
- **One variable family is enough:** OH runs the whole site on one PP Neue Montreal variable file. Caeli uses 3 static weights.
- **Mono labels for a technical voice:** Terminal (Geist Mono).
- **Paid foundry fonts are everywhere** (Suisse, Saans, Aeonik, Neue Montreal, Altform). Our OFL picks (Mona Sans, Instrument Sans, Bricolage, Fraunces) reach the same register for free and can be subset.

### 4.2 Colour

- **Warm off-white instead of white:** Caeli `rgb(250,247,240)`, Sub-Zero `rgb(251,249,245)`, OH `#FCFCFC`, Acron `rgb(242,245,246)`. Gaggenau's chrome is also warm.
- **One ink, one accent.** A **lime or chartreuse accent recurs in climate and energy**: Acron `#F0FF8E`, Breakthrough `#DFFF5C`, Terminal's lime CTA. We deliberately avoid lime: it now reads "climate-tech startup", not "trusted local technician".
- **Interiors run earthy:** LPAS `#E3C1AA` / `#262626`, Son Daven `#A89474` / `#2C2824`.

### 4.3 Layout and grid

- **12-column grids with generous outer margins.** At 1440 px: Gaggenau hero text at x≈68 px, Quilt at 176 px, bulthaup at 150 px.
- **Asymmetric hero.** The text block is bottom-left or left-aligned, with image or video full-bleed behind or to the right.
- **Recurring micro-structures:**
  - chapter or step counters (Acron 01–06, LPAS "2/5");
  - floating pill navs (Terminal, Jetson);
  - expanding colour-block accordions (LPAS);
  - hotspots on images (ERA, Casa Momo);
  - state toggles (ERA's day/night).

### 4.4 Motion and stack

| Technique | Award sites using it (of 12) | Notes |
|---|---|---|
| GSAP (+ScrollTrigger) | **10** | Caeli, Terminal, Breakthrough, OH, Andrea Diego, LPAS, ERA, Simonetti, Acron, Son Daven. Not detected on Casa Momo (Framer) or Montfort. |
| Lenis smooth scroll | **10** | Not detected on Andrea Diego or Montfort |
| Barba / Swup page transitions | **5** | OH (barba global), ERA (barba global), LPAS (swup global), Terminal and Simonetti by script match |
| Lottie / Rive / Theatre.js | 4 | ERA (Lottie + Theatre), Simonetti (Theatre), Breakthrough (Rive) |
| WebGL context created | 3 confirmed | Breakthrough (`webgl2`), Montfort (`webgl2`), Son Daven (`webgl`, 16 canvases) |
| CSS `clip-path` | 8 of 10 captured | The workhorse reveal technique |
| CSS `animation-timeline` (scroll-driven) | **0 of 10 captured** | Only bulthaup and Jetson use it, both outside the award set |
| CSS `@view-transition` | 0 | `startViewTransition` appears only inside framework bundles (Terminal, Breakthrough, LPAS, Casa Momo, …) |
| `prefers-reduced-motion` in CSS | **2 of 10 captured** | Terminal, Simonetti |
| Full-screen preloader / blank first view | 4 | Caeli, OH, LPAS, Simonetti |

**Reading.**
- The 2025–26 award aesthetic is still built on a **JS motion stack** (GSAP + Lenis + a router).
- Almost nobody in it uses the **native** CSS equivalents (scroll-driven animations, View Transitions), which now reach about 89–90% of global users.
- That is the opening: the same visual vocabulary with **zero motion JS** is both a performance win and a credible "developer award" story.
- Only 2 of 10 award sites respect reduced-motion in CSS. That is an easy usability point for us.

### 4.5 Imagery and media

- **Video heroes on 5 of 12 award sites:** Breakthrough (50.7 MB of media), Andrea Diego (12.0 MB), Terminal (10.0 MB), LPAS and Casa Momo. ERA adds 9.7 MB of looping WebM flower overlays, and among the brands Sub-Zero carries 16.4 MB of video.
- **CGI or rendered imagery** on ERA, Acron and Son Daven: architecture that does not exist yet.
- **Real photography** on OH, LPAS, Simonetti and Casa Momo. Every architecture and interiors winner in the set uses commissioned photos. That is why Direction C is risky for us with stock only.

### 4.6 CTA handling

- **Award sites:**
  - Usually one primary CTA in the header (Caeli "Nous contacter", OH "GET IN TOUCH", ERA "BOOK A CALL", Casa Momo "Book Now").
  - Often a pill, sometimes circular (Son Daven), sometimes WhatsApp (Andrea Diego).
  - Phone numbers are rare: 0–4 `tel:` links.
- **Local and D2C conversion sites:**
  - Phone **plus** book, everywhere.
  - SD High-End has 6 `tel:` links; ECH has 8 plus a sticky bottom bar.
  - Jetson and Quilt use a single-input first step.
- **Our system (section 8) takes the award sites' restraint (one primary CTA style) and the local sites' redundancy** (phone and book in the header, hero, sticky bar and footer).

### 4.7 SEO hygiene of winners (why we must not copy blindly)

| Site | H1 as rendered | Problem |
|---|---|---|
| Casa Momo | "Casa Momo – Designer Apartments in Graz" (16 px, hidden) | Visually hidden H1 |
| Andrea Diego | 12 px sentence (10 px mobile, at y = 895) | De-emphasised |
| Breakthrough | 32 px; the real headline is an H2 | Headline not the H1 |
| Son Daven | "INVESTMENT PROJECT" | Non-descriptive |
| Simonetti | "Fratelli Simonetti" in fallback Times New Roman | LCP element is "h6 Menu Navigation" |
| Terminal (mobile) | At y = 16,110 px | H1 far down the page |
| Quilt (D2C) | none | Missing H1 |
| Sub-Zero | "Welcome" | Non-descriptive |

Juries score Content at only 10%, so award sites can afford this. Our H1 is keyword-led ("Appliance repair in San Diego…"), it is visible, and it is the LCP element.

---

## 5. How the best home-service sites convert

**What the local market does today** (docs 02/03 plus our captures):

- **ECH Appliance Repair** (`flows/ech-workiz-*`):
  - Title "ECH Appliance Repair San Diego | Same-Day Home Service".
  - H1 "ECH Appliance Repair San Diego. Same-Day Home Appliance Repair."
  - "4.9 on Google from 286 reviews" sits in the header.
  - Mobile: a yellow "Call (619) 642-2444" in the fold, a sticky Call + Book Online bar, and 8 `tel:` links.
  - A Workiz booking iframe loads in the hero (about 1.1 MB of JS per doc 02).
  - A long city list in the hero dilutes the message.
- **SD High-End:** rating bar, then H1, then Book + Call, then stats (section 3.4). Clean and fast. Its look is conventional.
- **The current Verdant preview:** 21 CTAs, **0 `tel:` links**, Arial, red pills, a washed-out hero (doc 01).

**What the best D2C climate brands add:**

1. **A single-input first step.** Jetson ("Your address"), Quilt ("Find an installer in your area"), Caeli ("Saisir un nombre"). Commitment starts with the cheapest possible action.
2. **A progress rail and a distraction-free header** during the funnel (Jetson: 5 dots, header reduced to "Have questions?").
3. **Proof beside the form:** a Google review quote, a Wirecutter quote, "Trusted by 2,500+ homes · 4.9".
4. **Price framing up front.** Jetson's "Get your price" is the header CTA. For us that means the diagnostic-fee card and the cost page (doc 04 §0.7).

**Data points (vendor-reported; directional only):**

| Source | Finding |
|---|---|
| Invoca 2025 home-services benchmark | 46% of calls convert |
| Invoca 2026 benchmark | 48% from paid search |
| Invoca Vivint case study | Callers convert 30% higher than form leads |
| ServiceTitan Scheduling Pro | 40% of online bookings come from new customers; 51% are made after hours |

These justify keeping **both** the phone and online booking prominent. The phone wins conversion rate; the form wins after-hours volume.

---

## 6. Performance: which effects are cheap, which are expensive

### 6.1 Measured on the references

These are desktop sessions, unthrottled, in a container with no GPU (SwiftShader). Absolute frame times are pessimistic; compare sites against each other.

| Site | Long tasks (count / total) | Scroll frames p50 / p95 (frames > 50 ms) | What causes it |
|---|---|---|---|
| Sub-Zero | 20 / 1,564 ms | 100 / 1,250 ms (57) | 10 videos + Lottie + 33 third-party hosts |
| LPAS | 0 / 0 ms | 50 / 116.7 ms (79) | Lenis + Swup + video + large JPEGs |
| Gaggenau | 20 / 1,634 ms | 16.7 / 116.7 ms (15) | Next.js marketing app + chat SDK (359 KB) |
| Acron | 28 / 1,793 ms | 16.7 / 50 ms (18) | Image-sequence scrubbing, 127.9 MB of images |
| Terminal | 24 / 1,796 ms | 16.7 / 50 ms (15) | Pre-rendered video sequence + 12 third parties |
| Dyson | 14 / 4,949 ms | 16.7 / 16.7 ms (0) | 4.6 MB JS, interstitials |
| **SD High-End** | **1 / 60 ms** | **16.7 / 16.7 ms (0)** | Astro, about 6 KB first-party JS |
| Casa Momo | 0 / 0 ms | 16.7 / 16.8 ms (1) | Framer, 405 KB JS but light runtime work |

Lighthouse mobile results (simulated throttling) are in section 2.

### 6.2 Library cost (measured: esbuild minified, then `gzip -9`)

| Bundle | Min | Gzip | Use? |
|---|---|---|---|
| Raw WebGL2 fullscreen shader | 0.8 KB | **0.5 KB** | Yes: deferred "thermal plate" |
| OGL 1.0.11 (Renderer/Program/Mesh/Triangle) | 43.4 KB | 12.5 KB | Only if raw WebGL gets unwieldy |
| three 0.187.0 (minimal fullscreen shader) | 519.7 KB | **129.0 KB** | No |
| gsap core 3.15.1 | 69.5 KB | 27.0 KB | Only via dynamic `import()` |
| gsap + ScrollTrigger | 113.1 KB | 44.2 KB | No (CSS scroll-driven instead) |
| gsap + ScrollTrigger + SplitText | 120.6 KB | 47.3 KB | No |
| lenis 1.3.30 | 21.7 KB | 6.1 KB | No: perpetual rAF, scroll hijack |
| motion 14.14.0 (animate/scroll/inView) | 77.8 KB | 28.6 KB | No |
| @barba/core 2.10.3 | 31.5 KB | 10.2 KB | No (native View Transitions) |
| swup 4.10.0 | 21.3 KB | 7.4 KB | No (native View Transitions) |

GSAP became 100% free, plugins included (SplitText, MorphSVG and the rest), for commercial use in 2025 ([gsap.com/standard-license](https://gsap.com/community/standard-license/), [Webflow](https://webflow.com/blog/gsap-becomes-free)). Licensing is therefore no longer a reason to avoid it. Bytes and main-thread time are.

### 6.3 Font cost (latin woff2, measured; all SIL OFL)

| Family | Axes | Google latin file | ASCII subset (fonttools) |
|---|---|---|---|
| Mona Sans | wdth 75–125, wght 200–900 | 95 KB | 64 KB; **58 KB** with axes limited (wdth 87.5–112.5, wght 300–800) |
| Instrument Sans | wdth 75–100, wght 400–700 | 55 KB | 41 KB |
| Geist / Geist Mono | wght | 28 / 22 KB | — |
| Bricolage Grotesque | opsz, wdth, wght | 128 KB | 82 KB |
| Fraunces | opsz, wght (+SOFT, WONK) | 65 KB (118 KB with SOFT/WONK) | 44 KB |
| Hanken Grotesk | wght | 33 KB | — |
| Newsreader | opsz, wght | 128 KB | 81 KB |
| Inter | opsz, wght | 71 KB | — |
| Reference: Instrument Serif, JetBrains Mono, Space Grotesk, Familjen Grotesk, Host Grotesk, Funnel Display | — | 20 / 39 / 21 / 18 / 19 / 17 KB | — |

Licensing notes:
- **Fontshare** (Satoshi, General Sans, Switzer, Gambetta…) uses the ITF Free Font Licence. Commercial use and self-hosting are allowed, but the FAQ requires using the files "exactly as they are provided", so **no subsetting**.
- **OFL fonts can be subset**, but a Reserved Font Name (Mona Sans has one) means a modified file needs a new internal name.

### 6.4 Effect verdicts for this project

| Effect | Cost | Support | Verdict |
|---|---|---|---|
| CSS scroll-driven animations on `transform`/`opacity`/`clip-path`/`stroke-dashoffset` | 0 KB JS, mostly off the main thread. Tokopedia: about 50% → 2% CPU. | 89.12% global (Chrome 115+, Safari 26+, Firefox 159+) | **Use** behind `@supports` |
| Cross-document View Transitions | 0 KB JS | 89.6% global (Chrome 126+, Safari 18.2+, Firefox partial 144+) | **Use** |
| Same-document View Transitions (toggles, sheets) | 0 KB, a few lines of JS | Baseline since 2025-10-14 | **Use** |
| SVG line drawing (`stroke-dashoffset`) | Tiny | Universal | **Use**: the signature |
| `text-wrap: balance/pretty`, `clamp()`, container queries | Free | Wide | **Use** |
| Variable-axis animation (`wdth`/`wght`) | Re-layout each frame | Wide | **Sparingly**: short H2s only |
| `backdrop-filter` | Expensive on large areas | Wide | Header bar only |
| `clip-path` image reveals | Cheap on medium layers | Wide | **Use**, never on the H1 |
| WebGL shader, raw WebGL2 or OGL, in an OffscreenCanvas worker, started late | 0.5–12.5 KB gz + GPU | Wide | **Optional**: deferred, decorative only |
| three.js scene | 129 KB gz + GPU | Wide | **No** |
| Video hero | MBs; Breakthrough's alone is 11.2 MB | — | **No.** At most a click-to-play facade. |
| Scrubbed image sequences | Acron: 127.9 MB images, CLS 1.52 | — | **No** |
| Smooth-scroll libraries (Lenis, Locomotive) | 6.1 KB + a permanent rAF loop; hurts INP | — | **No** |
| Barba / Swup / SPA routers | 7–10 KB + hijacked navigation | — | **No**: native VT |
| Lottie, Rive, Theatre.js | Tens of KB / 513 KB WASM (Breakthrough) / large | — | **No** |
| Preloaders, opacity-0 heroes | Delays FCP/LCP; `opacity:0` above the fold → `NO_FCP` (doc 10) | — | **Never** |
| Custom cursor (`cursor:none`) | A11y and usability cost | — | **No** |
| Third-party chat, accessibility overlays, booking iframes on load | 300 KB–1.1 MB JS each | — | **No**, or a facade |

---

## 7. Three design directions

All three directions share the conversion system in section 8 and the performance rules in section 6. They differ in four things: the concept, the type, the colour, the motion, and how each copes with having only stock or AI imagery.

**Copy rule for all three.** Every fact that appears in a hero is a `[CLIENT FACT]` slot fed from one content file until the owner confirms it. This covers phone, BHGS/CSLB numbers, rating, review count, diagnostic fee, warranty, years in business and "same-day". The headline copy below sets direction only; it is not final copy.

**Launch scope rule.** Doc 04 §0.2 and §0.10 say to launch appliance-only and ship HVAC as a wave once the CSLB C-20 licence exists. Every direction therefore has to look finished with appliances alone, and absorb AC and furnace pages later without a redesign.

---

### 7.1 Direction A: "Exploded View" (engineered editorial). Recommended.

**Concept.** The site reads like a beautifully typeset service manual, written by the people who will be standing in your kitchen.
- Every appliance (and later every HVAC system) is drawn as a precise line diagram: exploded view, cut-away, airflow or water path.
- The visitor sees what is probably wrong, sees that we know the machine down to the part, and books.
- "We are experts" stops being a claim and becomes something you can see.

**Mood.** Precise, calm, honest, crafted, coastal-light. The references:
- Braun/Rams-era manuals and Teenage Engineering spec sheets.
- The hairline grid and mono labelling of Terminal Industries (SOTM Sep 2025). We measured that Terminal loads **Geist Mono 400/600** next to Suisse Int'l for exactly this "spec" voice.
- All of it set on warm paper, as Caeli Energie does (`rgb(250,247,240)` body background, measured).

**Why it wins here.**
- **No local competitor uses this visual language.** San Diego's premium tier (SD High-End, Uhauz, Smith) all go "serif + gold/dark luxury" (doc 02 §5.7). The HVAC genre is condensed caps, red/blue, mascots and coupons (doc 03 §7).
- **Precision is the honest promise of a repair-only company.** It sells no product, only diagnosis and workmanship.
- **The diagrams double as content.** They feed the symptom guides that doc 04 §0.6 sizes at 9,900–18,100 US searches a month per symptom ("dishwasher not draining" 18,100; "refrigerator not cooling" 9,900; "dryer not heating" 9,900).

**Palette.** WCAG 2.x contrast is computed for every pair actually used.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `paper` | `#F4F2ED` | Page background. Warm, never pure white. | — |
| `paper-2` | `#EAE7DF` | Cards, inputs, diagram plates | ink 14.83:1 |
| `ink` | `#121518` | Text, primary linework, dark sections | 16.38:1 on paper (AAA) |
| `graphite` | `#4E555B` | Secondary text, captions | 6.77:1 on paper, 6.13:1 on paper-2 (AA) |
| `rule` | `#CFCAC0` | Hairlines, grid, dimension lines | 1.46:1. Decorative only, never text. |
| `signal` | `#FF6A2B` | **Primary CTA fill only**, always with `ink` text | 6.41:1 (AA) |
| `cold` | `#1F5F8B` | Refrigeration, freezer, wine (later AC) | 6.12:1 on paper, 5.54:1 on paper-2 |
| `heat` | `#B93C15` | Cooking, drying, dishwasher heating (later furnace) | 5.05:1 on paper. White on heat 5.65:1. |
| `cold-on-ink` / `heat-on-ink` | `#7FB3E0` / `#FF8A5C` | The same semantics on dark sections | 8.22:1 / 7.89:1 on ink |

- **The colour logic carries the brand idea.** Refrigeration and AC move heat out; ovens, dryers and furnaces make heat. Each service, diagram and page carries a `data-temp="cold|heat|neutral"` attribute; washers are `neutral` (ink). That one rule makes "appliances + HVAC" read as one business instead of two.
- **Why the CTA is orange** (`signal`): it is the only saturated warm surface on the page. Ink text on it passes AA, and it never collides with the `heat` red because red is never a fill.

**Type.** Both faces are SIL OFL 1.1, self-hosted through the Astro Fonts API (doc 10 §4.3).

- **Mona Sans** (GitHub; variable `wdth` 75–125 and `wght` 200–900) covers display, UI and body.
  - It works like a typographic toolbox in one file: condensed caps for labels, a wide 800 weight for the H1, width 100 for text.
  - The Google Fonts latin file is 95 KB. We cut it to **58 KB** (fonttools: ASCII plus about 15 symbols, `wdth` 87.5–112.5, `wght` 300–800).
  - **Licence catch:** the OFL Reserved Font Name "Mona Sans" means a self-made subset must be renamed internally (for example "Field Sans"). The alternative is to serve Google's latin file unmodified.
- **Geist Mono** (Vercel; variable, 22 KB latin) carries measurements, part names, error codes, temperatures, licence numbers and timestamps: the spec-sheet layer. It is not preloaded and uses `font-display: optional`. Precedent: Terminal Industries.
- **Fallback pairing** if Mona feels too "tech": **Instrument Sans** (OFL; `wdth` 75–100; 41 KB subset) with Geist Mono.
- **Type scale** (`clamp()`, fluid between 390 and 1440 px):

  | Role | Size | Weight / width / leading / tracking |
  |---|---|---|
  | H1 | 44 → 96 px | `wght` 780, `wdth` 104, leading 0.95, tracking −0.02em |
  | H2 | 32 → 56 px | — |
  | Eyebrow / label | 12–13 px Geist Mono | caps, +0.08em |
  | Body | 17–18 px / 1.55 | — |

  The award sites ran H1s at 70–172 px (section 4.1). Ours stays smaller because it has to carry a keyword phrase, not a one-word brand.

**Hero (desktop 1440×900).**

```
+--------------------------------------------------------------------------------+
| [logo]  Services  Brands  Areas  Guides  Pricing      (858) [PHONE]  [Book ->] |  64px, sticky
|--------------------------------------------------------------------------------|
| SAN DIEGO · COASTAL NORTH COUNTY · REPAIR ONLY              [ COLD | HEAT ]    |  mono eyebrow + toggle
|                                                       .-----------------.      |
| Appliance repair                                      |  line drawing:  |      |
| in San Diego,                                         |  built-in column|      |
| diagnosed properly.            (H1 = LCP, no fade)    |  fridge, parts  |      |
|                                                       |  drift apart,   |      |
| Sub-Zero to Samsung. One technician, one visit,       |  callouts draw  |      |
| a written diagnosis before any repair. [CLIENT FACT]  |  in: EVAPORATOR |      |
|                                                       |  FAN, DEFROST   |      |
| [ Book a diagnostic -> ]  [ Call (xxx) xxx-xxxx ]     |  HEATER, GASKET |      |
|                                                       '-----------------'      |
| BHGS [#] · ★ [RATING] ([N]) · [WARRANTY] · Mon–Sat [HOURS]   (Geist Mono rail) |
+--------------------------------------------------------------------------------+
```

- **H1.** It is keyword-bearing; doc 04 makes the home page the San Diego page. It is painted at first paint, and it is the LCP element because it is the largest text block. When HVAC ships it becomes "Appliance & HVAC repair in San Diego, diagnosed properly."
- **Drawing.** Inline SVG of about 12–20 KB. It starts assembled and "settles" apart over 900 ms. No JS is needed: CSS `@keyframes` on the `transform` of grouped parts, plus `stroke-dashoffset` on the callout leaders.
- **COLD | HEAT toggle.** The pattern comes from ERA Residence's BY DAY / BY NIGHT switch.
  - It swaps the drawing (column fridge ↔ pro range), the accent token, and the service list directly below.
  - It is a real `<button aria-pressed>` and uses a same-document View Transition where supported. Otherwise it swaps instantly.
  - When HVAC ships, the toggle gains AC and furnace drawings. No layout change.
- **Mobile (390×844).**
  - The H1 sits at about y 110–260 at 44 px. The CTA pair is full-width and inside the fold, Book on top.
  - The trust rail becomes a 2-line mono block. The drawing becomes a 4:3 plate below the fold.
  - The sticky action bar (section 8) appears once the hero CTAs scroll out.

**Signature interaction: "Diagnose".** A symptom-first troubleshooter. It is an Astro island of vanilla TS plus inline SVG, about 8–12 KB gz, loaded `client:visible`.

1. **Pick the machine.** 8 line icons at launch: fridge, freezer/wine, dishwasher, washer, dryer, oven, range/cooktop, built-in/luxury. Arranged in a cold row and a heat row. AC and furnace are added in the HVAC wave.
2. **Pick a symptom.** Chips such as "Not cooling", "Leaking", "Won't start", "Error code…", "Noisy", "Not draining", "Not heating".
3. **See the likely cause.** The exploded diagram highlights the 2–3 most likely parts with leader lines. A three-part card follows:
   - **What we'll check.**
   - **Safe things to try first,** such as the breaker, the filter or the door seal.
   - **Stop and call if…,** a safety triage: gas smell, burning smell, water near electrics.
4. **"Book this diagnosis."** This opens the booking sheet **pre-filled** with machine, symptom and brand. It removes the two or three hardest fields from the form.

How it stays honest and indexable:
- **Every machine × symptom state is also a real static URL**, such as `/guides/refrigerator-not-cooling/`. The island only makes switching instant.
  - These are exactly the symptom guides doc 04 plans for wave 2: 10 symptom guides plus 7 error-code libraries.
  - The pages must be **few and technician-reviewed**, not templated × city. That keeps them clear of the scaled-content and doorway policies (doc 05 §2.1).
  - The island never creates URLs the static site does not have.
- **Error-code lookup** comes later. The input "LG OE" or "Sub-Zero E3" maps to a code page. Doc 04 sizes the demand at "lg washer oe code" 9,900 and "lg dryer d80 code" 12,100 US searches a month.
- **Facts inside it.** Only public, citable facts go in, for example FDA: refrigerator at or below 40 °F, freezer at 0 °F ([FDA](https://www.fda.gov/food/buy-store-serve-safe-food/refrigerator-thermometers-cold-facts-about-food-safety)). Fees, timeframes and typical costs stay `[CLIENT FACT]`.

**Optional tier-2 WebGL: the "thermal plate".** This is for the Awwwards jury and the portfolio, not for conversion.
- Behind the hero drawing sits a small WebGL2 canvas, about 560×560 CSS px with DPR capped at 1.5.
  - In COLD mode it renders slow frost crystallisation.
  - In HEAT mode it renders a soft ember convection field.
- **Cost.** Raw WebGL2 plus one fragment shader is about **0.5 KB gz** of JS plus about 2 KB of GLSL (measured: section 6.2).
- **Rules.** It starts only on first interaction or after about 5 s idle (doc 10 §4.6: started at load it costs mobile 97; deferred it scores 100). It runs in an OffscreenCanvas worker, pauses off-screen, and is off under `prefers-reduced-motion`.
- **It must be invisible to the score.** The first frame is a CSS gradient poster identical in colour, so nothing shifts when the context starts.

**Motion language: "mechanical, never floaty".**

| Token | Value | Use |
|---|---|---|
| `--ease-mech` | `cubic-bezier(.65,0,.35,1)` | Drawings, parts separating |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | UI: sheets, chips, menus |
| `--dur-micro` | 120 ms | Hover, press, focus ring |
| `--dur-ui` | 240 ms | Chip select, sheet open |
| `--dur-reveal` | 480–700 ms | Section reveals (transform/clip-path only) |
| `--dur-hero` | 900 ms | The one hero "settle", once per session |

- **Line drawings draw in** through `stroke-dashoffset` bound to a **CSS scroll-driven** `view()` timeline: off the main thread, no JS. Browsers without `animation-timeline` get the drawing fully drawn (`@supports` gate).
- **Kinetic type.**
  - Section titles animate the `wdth` axis from 112 to 100 as they enter, like a clamp tightening. It is a scroll-driven animation on `font-variation-settings`.
  - It is used only on short H2s (≤ 6 words), because animating `wdth` re-lays out text each frame. Never on body text, never on the H1.
- **Numbers tick on entry,** but only real ones: temperatures from FDA, and counts once the client confirms them.
- **Page changes** use cross-document **View Transitions** (`@view-transition { navigation: auto; }`). The machine icon you tapped morphs into the next page's diagram through a shared `view-transition-name`. This replaces Barba/Swup (10.2 / 7.4 KB gz, and both hijack navigation).
- **Banned:** scroll hijacking (no Lenis or Locomotive), custom cursors, preloaders, horizontal-scroll sections and autoplaying sound.
- **Desktop-only extras:**
  - A magnetic pull of at most 6 px on the primary CTA.
  - Callout labels that follow the pointer with about 60 ms lag, via `pointermove` plus `transform` only.
- **`prefers-reduced-motion: reduce`:** drawings appear complete, View Transitions fall back to a 120 ms cross-fade, no scroll-linked motion, and the WebGL plate does not start.

**Imagery strategy with stock/AI only.** This direction needs the fewest photographs, which is the main reason it is recommended.

1. **Line art is the hero imagery.**
   - About **12 master SVG diagrams**: 8 appliance types at launch, plus 3–4 HVAC cut-aways (condenser, furnace, air handler, mini-split head) for the HVAC wave.
   - AI renders or manufacturer-agnostic reference photos can be **traced** as a start, then corrected by hand.
   - Diagrams must be **generic machines**, never a copy of a branded product's design or logo (doc 05 §5.7, trademarks).
   - Each is 6–25 KB, sharp at any DPR, and it becomes an asset the client owns.
2. **Stock/AI photos are used only for atmosphere:** coastal light on a counter, a hand on a dial, a technician's toolbag shot from behind.
   - They are all treated in a single **duotone** (`ink` → `paper`) with 3% grain.
   - That hides the mix of sources and the "stock gloss", and makes them read as one shoot.
3. **A hard rule.** No stock or AI image may pose as "our technician", "our van", "our job" or "our customer".
   - That would be a deceptive endorsement under the FTC Endorsement Guides, and it would collide with the BHGS false-advertising rule (doc 05 §5.1, 16 CCR §2751).
   - The layout already has portrait and job-photo slots in the same duotone. Real photos replace placeholders the day they exist.

**Home page sequence (A).** Each band is a static Astro section; only the items marked with an asterisk ship JS.
1. **Header**: phone as text and Book (section 8.1).
2. **Hero**: H1, CTA pair, trust rail, diagram, COLD/HEAT toggle*.
3. **"What's wrong?" strip**: the Diagnose machine picker* (above the fold on desktop at 1440×900 if it fits, otherwise first below).
4. **Services**: cold row and heat row. Each card has a line icon, a one-line promise and the brands; it links to its service page.
5. **Brand index**: luxury first (Sub-Zero, Wolf, Thermador, Viking, Miele, Dacor), then the rest. Typographic list; on hover, the brand's diagram plate (doc 04 §0.3: one hub per brand).
6. **"How a visit works"**: a 01 / 02 / 03 chapter rail (Book → Diagnose → Repair), with big mono numerals. This is Acron's chapter pattern without the image sequence.
7. **Pricing card**: diagnostic fee `[CLIENT FACT]`, plus a link to the San Diego cost guide (doc 04 §0.7).
8. **Reviews**: static. First name, neighbourhood, machine.
9. **Service area as a technical drawing**: a line-art map of the coast from San Diego to Carlsbad and inland to Rancho Bernardo. City dots link to the 10 city pages. Inline SVG of about 15 KB, replacing the Google Maps iframe (doc 10 §4.7 measured the iframe at 22 requests / 489 KB).
10. **Guides teaser**: 3 symptom guides with their diagrams.
11. **FAQ**: visible Q&A only (doc 05 §3.6).
12. **Footer**: NAP, hours plus the open-now line*, BHGS/CSLB numbers, legal links.

**Awwwards angle.**
- **Creativity (20%):** a diagnostic diagram system that is also a navigation system.
- **Design (40%):** typographic rigour, plus a temperature-coded colour logic.
- **Usability (30%):** the troubleshooter shortens booking, and nothing hijacks scroll.
- **Developer Award** (granted only to SOTD winners scoring above 7): Lighthouse 100 and zero hijacking. The jury scores semantics/SEO, animations, accessibility, WPO, responsive design and markup separately.
- **The submission write-up angle.** The lightest award site we measured transferred 4.45 MB (Casa Momo); the median was 13.6 MB (section 2). Being award-grade at 250 KB or less is the story by itself.

**Risks and mitigations.**
- **It can feel cold to some homeowners.** Mitigations: warm paper, human copy, rounded 12 px radii on interactive elements only, and real portraits as soon as possible.
- **Diagram production is the real cost.** Budget 12 masters, about 2 days each for an illustrator, or one week of tracing plus cleanup. Reuse them across brand and city pages.
- **The concept fails if the diagrams look clip-art.** One illustrator should draw them all, with one stroke weight (1.25 px at 1×), one corner logic and one callout style.

---

### 7.2 Direction B: "Marine Layer" (atmospheric climate)

**Concept.** San Diego weather becomes the brand: May Gray, June Gloom, Santa Ana heat.
- The site is about **temperature**, which is the one thing fridges, ovens, ACs and furnaces all manage.
- A live "thermal field" sits behind the hero: a soft, slowly advecting heat-map gradient. It cools when you hover the cold services and warms on the hot ones.
- **References:** Montfort (SOTM Jun 2025, Immersive Garden: WebGL mountains in cloud, captured here); Caeli Energie (SOTD 2025-09-21, climate); Acron Energy Upgrades (HM 2025-11-13, clouds plus a lime accent).

**Mood.** Airy, sensory, coastal, quietly technical.

**Palette:**

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `fog` | `#E8ECEC` | Background | — |
| `marine` | `#0E2A36` | Text, dark sections | 12.57:1 on fog (AAA) |
| `slate` | `#4A5D66` | Secondary text | 5.79:1 on fog (AA) |
| `seaglass` | `#8FC1BC` | Cool accent on dark | 7.50:1 on marine |
| `haze` | `#B5C7CF` | Muted text on dark | 8.58:1 on marine |
| `apricot` | `#F2B48C` | Warm mid-tone | marine on apricot 8.33:1 |
| `sunset` | `#FF6B3D` | Primary CTA, `marine` text | 5.29:1 (AA) |

Thermal field gradient stops: `#9CC3D9 → #E8ECEC → #F2B48C → #FF6B3D`.

**Type:**
- **Bricolage Grotesque** (OFL; variable `opsz` 12–96, `wdth` 75–100, `wght` 200–800; 82 KB ASCII subset) for display and big temperature numerals. Its ink traps make "37°" and "425°" feel crafted.
- **Geist** (OFL, variable, 28 KB) for text and UI, with tabular numerals.
- **Fontshare alternative:** Satoshi or General Sans under the ITF Free Font Licence. It is free commercially and can be self-hosted, but the Fontshare FAQ requires files be used "exactly as they are provided". That means **no subsetting**, so it costs bytes.

**Hero:**
- The H1 sits low-left over the field: "Cold where it should be. Warm where it should be."
- A keyword sub-line follows: "Appliance repair across San Diego & coastal North County".
- A thermostat-style **"Comfort dial"** sits bottom-right. It is SVG and accepts pointer and keyboard input. Turning it scrubs services from 0 °F (freezer) to 425 °F (oven) and recolours the field.
- The field's first frame is a CSS gradient poster. The WebGL starts after interaction or about 5 s idle, in an OffscreenCanvas worker, DPR ≤ 1.5, paused off-screen.

**Signature: "Check your temperature".**
- The visitor enters what their thermometer reads: fridge or freezer at launch, plus the AC supply/return split in the HVAC wave. The page says what it means and whether to book.
- FDA's 40 °F / 0 °F figures are citable public facts.
- Any HVAC split guidance must come from the client's technicians, not from us.
- The result pre-fills the booking sheet, as A's diagnostic does.

**Motion: "breathing".**
- 1.2–2 s colour drifts.
- Blur-to-sharp reveals, kept to small elements because `filter: blur()` is expensive on large layers.
- Fog-layer parallax via scroll-driven CSS.
- Number morphs on the dial.

**Imagery:**
- Coastal atmosphere fits stock and AI well: marine layer over bluffs, Torrey pines, sunset.
- Interiors are graded with a fog tint.
- Appliances are the weak spot. Generic stock fridges look cheap, so appliances appear as small line icons.

**Awwwards angle.** The strongest first-3-seconds "wow", and a local emotional story.

**Risks:**
- The WebGL field is the single biggest CWV and battery risk.
  - PSI renders WebGL on the CPU through SwiftShader (doc 10 §4.6).
  - Montfort's WebGL page is the reference here. It **timed out our 180 s full capture**, and it loads about 10 MB plus 417 KB of JS for the hero alone.
- The concept depends on one effect. With reduced motion or an old device, it collapses into a generic fog-coloured site.
- "Temperature" is less obviously about **repair** than A's diagrams.

---

### 7.3 Direction C: "Coastal Modern" (architectural quiet luxury)

**Concept.** Speak to the people who commissioned the kitchen.
- Editorial, material and architectural, with the restraint of Bulthaup and Gaggenau.
- It takes the spatial calm of OH Architecture (SOTD 2025-04-28), LPAS (SOTD 2026-10-10), Andrea Diego (SOTD 2025-04-26) and Casa Momo (CSSDA WOTD 2026-11-17).
- The appliance is treated as architecture; the technician as a craftsperson.

**Mood.** Quiet luxury, material, warm minimal, unhurried.

**Palette:**

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `limestone` | `#EEEAE2` | Background | — |
| `travertine` | `#DCD3C5` | Panels | charcoal 11.49:1 |
| `charcoal` | `#1D1C1A` | Text | 14.19:1 (AAA) |
| `taupe` | `#5E5A54` | Secondary text | 5.71:1 (AA) |
| `pine` | `#23412F` | Primary CTA (Torrey Pine green), limestone text | 9.37:1 (AAA) |
| `copper` | `#9A4E2A` | Links, small accents | 5.00:1 (AA) |
| `steel` | `#7D8285` | Hairlines and large labels only | 3.24:1, large text only |

**Type:**
- **Fraunces** (OFL; variable `opsz` 9–144 and `wght`; **44 KB** ASCII subset without the SOFT/WONK axes, 118 KB with them) at `opsz` 144, weights 300–400. It gives a warm Californian serif, clearly **not** SD High-End's Cormorant-and-gold.
- **Hanken Grotesk** (OFL, variable, 33 KB) for text and UI.
- **Fontshare alternative** (no subsetting allowed): Gambetta + Switzer.

**Hero:**
- An almost full-bleed, art-directed kitchen image: late-afternoon light, a pro range, integrated refrigeration.
- A serif H1 sits in the image's negative space: "Care for the kitchen you designed." A keyword sub-line follows.
- CTA pair: a pine pill plus the phone number. A thin trust rail.
- A 700 ms `clip-path: inset()` reveal on the image only, never on the H1.

**Signature: "Kitchen walk-through".**
- 5–7 **hotspots** on the hero image: column fridge, range, wall oven, dishwasher, wine storage, hood, later a ceiling HVAC register.
- This is the dot-marker pattern used by Casa Momo (in-image dot plus "Boutique N°3 / Living Room" chips, captured) and ERA Residence.
- Each hotspot opens a side sheet: brands serviced, the 3 most common faults, "Book this".
- Below sits a typographic **brand index**: a large serif list of Sub-Zero, Wolf, Viking, Thermador, Miele and the rest. Hovering a name reveals a small image; clicking it morphs the name into the brand page H1 via a View Transition.

**Motion: "slow and expensive".**
- 700–1000 ms clip-path reveals.
- Slow image scale, 1.06 → 1.0.
- Line-split rises on section titles.
- Cross-document View Transitions with a shared image.

**Imagery:** this direction fits our constraint worst. It **depends** on high-end kitchen photography.
- With stock or AI images, the risks are:
  - uncanny details;
  - warped knobs and logos;
  - (with AI) a Pinterest-board feel rather than *our* work.
- Son Daven (SOTM Jun 2026) shows that rendered hero imagery can win when the site sells a **future building**. A repair company is selling **proof of past work**, and generic rendered kitchens undercut that.
- It needs one art-directed image set (one light temperature, one lens, one grade) and visible "illustrative image" labels.

**Awwwards angle.** This is the most common SOTD language (architecture and real-estate winners dominate). That makes it easy to make beautiful and hard to make **memorable**.

**Risks:**
- It is the least differentiated from the local premium tier.
- It is the heaviest on images: the LCP risks being a photo. That needs a mobile AVIF of 50–80 KB at 828w with `fetchpriority=high` (doc 10 §4.2), or a text-LCP layout that weakens the concept.

---

### 7.4 Scorecard

Scores run 1–5. "Perf risk" is inverted: 5 means low risk.

| Criterion | Weight | A. Exploded View | B. Marine Layer | C. Coastal Modern |
|---|---|---|---|---|
| Conversion clarity (CTA, booking, phone) | 20% | 5 | 4 | 4 |
| Trust / perceived expertise | 15% | 5 | 3 | 4 |
| Differentiation vs the San Diego market | 15% | 5 | 4 | 2 |
| Works with stock/AI imagery only | 15% | 5 | 3 | 2 |
| Perf / CWV risk (5 = low risk) | 10% | 5 | 2 | 4 |
| SEO / AI-Overview synergy (guides, diagrams, answers) | 10% | 5 | 3 | 3 |
| Awwwards creativity potential | 10% | 4 | 5 | 3 |
| Build cost / maintainability | 5% | 3 | 2 | 4 |
| **Weighted total** | 100% | **4.80** | **3.40** | **3.20** |

**Recommendation: A, "Exploded View".** Take two ideas from the others:
- B's temperature colour field, reduced to the optional deferred "thermal plate".
- C's hotspot pattern, applied to the line diagrams instead of photos.

**Why it fits affluent coastal North County homeowners.**
- They have **already been sold the appliance**. What they want now is competence, punctuality, respect for the kitchen, and a clear price.
- A manual-grade site signals competence before a word is read.
- The luxury signal comes from restraint, typography and craft, not from gold. That avoids looking like the existing "luxury" competitors.
- It still lets the Sub-Zero/Wolf/Miele brand hub look at home.

---

## 8. Shared conversion system (applies to every direction)

The award sites optimise for wonder. A repair site has to optimise for **one of three actions within about 10 seconds**: call, text or book. Every element below either comes from a measured competitor or reference, or fixes a defect measured in the current preview: 21 CTAs, 0 `tel:` links, and an Arial H1 at 29–34 px (doc 01).

### 8.1 Header

**Desktop (64 px, fixed height, sticky).**
- Logo, then 5 nav items: Services, Brands, Areas, Guides, Pricing.
- The **phone number as visible text** in a `tel:` link, then the **Book** button (`signal` fill).
- The phone is never an icon alone. SD High-End's desktop header shows "(760) 477-0575" next to "Book Online" (captured), and ECH's shows "Call (619) 642-2444".

**Mobile (56 px).**
- Logo, a Call icon-button with a visible "Call" label, Book, and the menu.
- The menu is a full-screen `<dialog>`. Phone and Book repeat at its foot.

### 8.2 Sticky mobile action bar

| Detail | Rule |
|---|---|
| Buttons | Three equal buttons: **Call · Text · Book**. Each is at least 48 px tall plus `env(safe-area-inset-bottom)`. |
| When it shows | Only after the hero CTAs leave the viewport (IntersectionObserver). This avoids two competing CTA sets on first paint. |
| When it hides | While the booking sheet is open, and while the on-screen keyboard is up (`visualViewport` height drop). |
| Layout safety | `body { padding-bottom: calc(64px + env(safe-area-inset-bottom)) }` on mobile, so it never covers the footer. It is `position: fixed`, so it adds no CLS. |
| Evidence | ECH's mobile site has a sticky bottom bar with **Call** and **Book Online** (captured: `flows/ech-workiz-mobile-1.png`, 8 `tel:` links). SD High-End uses 6 `tel:` links. Invoca reports home-services calls convert at **46%** (2025 benchmark) and **48%** from paid search (2026). Vivint's case study reports callers convert **30% higher** than form leads. All are vendor data; treat them as direction, not truth. |
| "Text" button | `sms:` link. Only if the client's number accepts SMS (doc 05 §5.5, A2P 10DLC registration). Otherwise the bar becomes Call · Book. |

### 8.3 Booking: the "one field first" funnel

Pattern evidence (captured in `flows/`):
- **Jetson** `/intake`: a distraction-free header ("Have questions?" only), a 5-dot vertical progress rail, the H1 "Let's build your custom price.", and **one first field** ("Your address") with an arrow button. Three check-marked benefits and a Google review quote sit beside it.
- **Quilt** `/find-installer`: H1 "Find an installer in your area" over **one input**.
- **Caeli** "Simuler mon projet": a one-number first step ("Saisir un nombre").

Our sheet is a `<dialog>`, full-screen on mobile and a 560 px side sheet on desktop. It is also a standalone `/book/` page, so it works with no JS.

| Step | Fields | Notes |
|---|---|---|
| 1. What's wrong? | Machine (prefilled from Diagnose), brand (typeahead: the 11 named brands plus "Other"), symptom chips | Comes **prefilled** when entered from Diagnose, a brand page or a guide. |
| 2. Where & when | **ZIP** (validated against the service-area list), preferred window (Morning / Afternoon / Flexible), optional photo of the model tag (with a "where to find it" helper per machine) | A ZIP outside the area gets a friendly "we may not reach you; call us" message. No silent rejection. |
| 3. Contact | Name, mobile, optional email, an SMS consent checkbox **unchecked by default** (TCPA; doc 05 §5.5), submit | A "What happens next" box: "We'll text to confirm a time within `[CLIENT FACT]`." |

Implementation rules:
- **Form plumbing.**
  - It is a native `<form method="post">` to the admin endpoint (doc 09).
  - Spam control is a honeypot plus server checks. Turnstile, if it is ever needed, loads only on first `focus` (doc 10 §4.7).
  - Progress survives reloads via `sessionStorage`.
- **No third-party booking iframe on load.**
  - ECH embeds Workiz in the hero. The audit measured about 1.1 MB of JS for it (doc 02).
  - If the client already uses Housecall Pro, Workiz or ServiceTitan, put it behind a click facade. Better: post our own form into their API.
- **Online booking must exist.** ServiceTitan's own Scheduling Pro data says **40%** of online bookings come from new customers and **51%** are made after hours (vendor data). The form has to work at 11 pm, when the phone does not.

### 8.4 Trust rail and pricing card

**Trust rail.** A mono, one-line rail under the hero CTAs; two lines on mobile.
- **Only verifiable items appear:**
  - the BHGS registration number (doc 05 §5.1);
  - the CSLB C-20 number, only once it exists;
  - the Google rating and count, only once real and current;
  - the warranty term;
  - hours.
- **Until those exist,** the rail shows true structural facts only: "Repair only · No upselling replacements · Brands from Sub-Zero to Samsung · San Diego & coastal North County". Every one of those still needs the owner's sign-off.
- SD High-End's mobile hero leads with a rating bar, "4.9 on Google & Yelp · 600+ reviews" (captured). That is the bar to match once real reviews exist.

**Diagnostic-fee card.** One card on home, service and cost pages:
- the fee `[CLIENT FACT]`;
- whether it is credited toward the repair `[CLIENT FACT]`;
- what the visit includes.

Doc 04 §0.7 finds **no San Diego answer** on any cost SERP. This card plus the cost page is the cheapest AI Overview and People Also Ask win available.

**Reviews.**
- Static HTML rebuilt from the admin store (doc 09/10). No widget scripts.
- No self-serving `AggregateRating` markup (doc 05 §2.4).
- First name, neighbourhood and machine, e.g. "Sarah K. · Carmel Valley · Sub-Zero 648PRO". This is the pattern Jetson uses: first name, city, technician name.

### 8.5 "Open now" honesty line

OH Architecture's footer shows a live local clock and state: "2:15 AM QLD, WE ARE CLOSED" (captured). We adapt it to a single line near the CTAs:

- **Open:** "Now 7:42 PM in San Diego. Book now and we'll text you by 8:00 AM."
- **Closed:** "Phones reopen at `[HOURS]`. Online booking is open 24/7."

It is 0.3 KB of JS, computed client-side from the confirmed hours, with a static fallback sentence. It turns after-hours visits into bookings instead of bounces.

### 8.6 Accessibility floor (also Awwwards' Usability and Developer scores)

- Tap targets ≥ 44×44 px. That is beyond WCAG 2.2's 24 px minimum, but it suits one-thumb use.
- A visible `:focus-visible` ring: 2 px `ink` plus 2 px offset on paper, inverted on dark sections.
- Every chip and toggle is a real `<button>` with `aria-pressed`. Diagrams are `role="img"` with `<title>` and `<desc>` naming the parts.
- Text contrast stays ≥ 4.5:1 everywhere. The live preview fails this with `#777` on white at 4.47:1 (doc 10 §0.5).
- No accessibility-overlay widgets. Gaggenau ships one (captured hero, bottom-left icon). Overlays do not fix the underlying issues, and doc 05 §5.6 covers ADA/Unruh exposure.

---

## 9. Implementation notes (Astro, for the build track)

### 9.1 Budgets (home page, mobile; enforced in CI with the doc 10 §5.4 gate)

| Resource | Budget | Notes |
|---|---|---|
| HTML (Brotli) | ≤ 30 KB | Inline critical CSS (`build.inlineStylesheets: 'always'`) |
| CSS | ≤ 15 KB Br | Inlined |
| Fonts | ≤ 85 KB | Mona subset 58 KB (preloaded) plus Geist Mono 22 KB (`optional`, not preloaded) |
| JS on first load | ≤ 15 KB gz | View-transition helpers, the sticky bar, the open-now line. **No framework runtime.** |
| JS on interaction | ≤ 40 KB gz | Diagnose island about 10 KB, booking sheet about 8 KB, WebGL plate about 3 KB (raw WebGL2) |
| Hero SVG | ≤ 20 KB | Inline, so no request |
| Images above the fold | 0 on mobile | The LCP element is the H1 (doc 10 §4.2) |
| **Total transfer, first view** | **≤ 250 KB** | Comparison: the lightest award site we measured is in section 2 |

### 9.2 Design tokens (CSS custom properties)

```css
:root {
  /* colour: Direction A */
  --paper:#F4F2ED; --paper-2:#EAE7DF; --ink:#121518; --graphite:#4E555B; --rule:#CFCAC0;
  --signal:#FF6A2B; --cold:#1F5F8B; --heat:#B93C15; --cold-on-ink:#7FB3E0; --heat-on-ink:#FF8A5C;
  /* type */
  --font-sans:'Field Sans', ui-sans-serif, system-ui, sans-serif; /* renamed Mona Sans subset */
  --font-mono:'Geist Mono', ui-monospace, monospace;
  --step-h1: clamp(2.75rem, 1.6rem + 4.6vw, 6rem);
  --step-h2: clamp(2rem, 1.5rem + 2.2vw, 3.5rem);
  /* motion */
  --ease-mech: cubic-bezier(.65,0,.35,1); --ease-out: cubic-bezier(.22,1,.36,1);
  --dur-micro:120ms; --dur-ui:240ms; --dur-reveal:600ms; --dur-hero:900ms;
  /* shape */
  --radius-ui:12px; --hairline:1px solid var(--rule);
}
[data-temp="cold"] { --accent: var(--cold); }
[data-temp="heat"] { --accent: var(--heat); }
[data-temp="neutral"] { --accent: var(--ink); }
```

### 9.3 Scroll-driven line drawing with fallbacks

```css
.diagram path { stroke-dasharray: var(--len); stroke-dashoffset: 0; } /* default: fully drawn */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .diagram path {
      stroke-dashoffset: var(--len);
      animation: draw linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 45%;
    }
  }
}
@keyframes draw { to { stroke-dashoffset: 0; } }
```

- `--len` is written into each path at build time from `getTotalLength()`, computed once in a small Astro integration. Nothing is measured at runtime.
- Support: `animation-timeline` covers 89.12% of global usage. That is Chrome/Edge 115+, Safari 26+ and Firefox 159+ ([caniuse](https://caniuse.com/mdn-css_properties_animation-timeline)). Everyone else sees the drawn state, which is the correct fallback.
- Chrome's case study (Tokopedia) cut scrolling CPU from about **50% to 2%** by moving from JS scroll handlers to scroll-driven animations ([developer.chrome.com](https://developer.chrome.com/blog/css-ui-ecommerce-sda)).

### 9.4 Kinetic width on section titles

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    h2.kinetic { animation: clamp-in linear both; animation-timeline: view(); animation-range: entry 0% entry 80%; }
  }
}
@keyframes clamp-in { from { font-variation-settings: "wdth" 112, "wght" 640; } to { font-variation-settings: "wdth" 100, "wght" 720; } }
```

This is only for H2s of 6 words or fewer, because width animation triggers layout. Check it in DevTools Performance at 4× CPU: frames must stay under 16.7 ms.

### 9.5 Cross-document View Transitions (replace Barba/Swup)

```css
@view-transition { navigation: auto; }
@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation-duration: .12s; } }
.machine-icon[data-machine="refrigerator"], .page-diagram[data-machine="refrigerator"] { view-transition-name: machine-refrigerator; }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: var(--dur-ui); animation-timing-function: var(--ease-out); }
```

- Support: cross-document View Transitions reach 89.6% global ([caniuse](https://caniuse.com/cross-document-view-transitions)). That is Chrome/Edge 126+ and Safari 18.2+; Firefox is partial from 144. Same-document transitions became Baseline on 2025-10-14 ([web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)).
- Unsupported browsers just navigate normally. **Zero JS.**
- Do **not** use Astro's `<ClientRouter />`. It turns the site into an SPA-style router; the native CSS opt-in is enough for an MPA and keeps every page a full, crawlable document.

### 9.6 LCP-safe hero rules

- The H1 is in the HTML, visible at first paint, and **never** starts at `opacity: 0`. Doc 10 §0.4 measured that this produces `NO_FCP`.
- Animate only *secondary* elements in the first viewport: drawing, toggle, trust rail. Use `transform` and `clip-path`. If opacity must be used, start at 0.01 or higher.
- No preloader. Caeli, OH Architecture, LPAS and Fratelli Simonetti all ship full-screen loaders or a blank first viewport (captured). Simonetti's desktop hero screenshot after load is **pure white**.
- The hero drawing is inline SVG, not `<img>`, so it is not an LCP candidate that competes with the H1.

### 9.7 Library policy

| Need | Use | Avoid |
|---|---|---|
| Entrance/scroll reveals | CSS scroll-driven animations + `@keyframes` | GSAP ScrollTrigger at launch (44.2 KB gz) |
| Page transitions | Native `@view-transition` | Barba (10.2 KB gz), Swup (7.4 KB gz), Astro ClientRouter |
| Smooth scroll | Native scrolling | Lenis (6.1 KB gz, but a permanent rAF loop; doc 10 §4.5) |
| Complex timeline (if a later page needs one) | `import('gsap')` on interaction: core 27.0 KB gz; GSAP is free for commercial use since 2025 | Bundling GSAP into every page |
| Spring UI | CSS `linear()` easing | Motion (28.6 KB gz for animate/scroll/inView) |
| WebGL | Raw WebGL2 (0.5 KB gz) or OGL (12.5 KB gz) in an OffscreenCanvas worker | three.js (129 KB gz even for a single fullscreen shader) |
| Lottie/Rive | Not needed. Diagrams are SVG + CSS. | lottie-web (not measured here; tens of KB gz), the Rive WASM runtime (Breakthrough loads `rive.wasm`, 513 KB) |

### 9.8 Images

- Duotone and grain are **baked at build time** (sharp: greyscale, then a two-stop LUT, then a grain overlay), not CSS `filter`/`mix-blend-mode` on large layers. That keeps painting cheap and the look identical across browsers.
- `astro:assets` `<Picture>` with AVIF and WebP, and correct `sizes`. Non-hero images are lazy.
- Diagrams are an SVG sprite per page plus `vector-effect: non-scaling-stroke`, so hairlines stay at 1–1.25 px at any size.

---

## 10. Awwwards / CSSDA submission plan (portfolio goal)

- **How the score works** ([awwwards.com/about-evaluation](https://www.awwwards.com/about-evaluation/)):
  - Design 40%, Usability 30%, Creativity 20%, Content 10%.
  - The jury has at least 18 members; outliers are trimmed.
  - Honorable Mention needs 6.5 or more.
  - The **Developer Award** goes to SOTD winners that score above 7 on semantics/SEO, animations, accessibility, WPO, responsive design and markup.
  - In our reference set, SOTD scores ranged **7.21 (Caeli) to 7.73 (Why Zero)**, and developer scores ran 7.0–8.09.
- **Cost:** $65 for a standard submission ([awwwards.com/submit](https://www.awwwards.com/submit/)). Also submit to CSSDA (WOTD winners in our set scored 8.25–8.33) and FWA.
- **When:** only after real content exists. That means owner-approved copy, at least a few real photos or technician portraits, and the production domain with HTTPS.
  - Content is only 10% of the score, but placeholder content reads as unfinished to Usability jurors.
  - Fratelli Simonetti won CSSDA WOTD while still showing "Lorem ipsum" body copy in a section (measured), but Awwwards is stricter.
- **What the jury needs to see in the first 30 seconds:**
  1. the hero settle;
  2. the COLD/HEAT toggle;
  3. one Diagnose run ending in a pre-filled booking sheet;
  4. a View Transition from an icon to its page.
- **Case study for the submission:** the performance story with numbers (Lighthouse 100 vs the reference set's measured medians, section 2) and the drawing system.
- **Risk:** the jury rewards spectacle (section 4.4: 10 of 12 award sites use GSAP; 3 create WebGL contexts; 5 run video heroes). The thermal plate exists to give the jury a moment of spectacle **without** taxing the customer.

---

## 11. Open questions for the client (block design finalisation)

1. **Name, logo, existing colours.** Is there a mark to keep? Direction A's palette can absorb one brand colour as `signal` if it passes AA with ink.
2. **Phone, SMS and hours.** Can the number receive texts? What are the hours, after-hours policy and emergency policy? This decides the "Text" button and the open-now line.
3. **Licences.** The BHGS registration number. CSLB C-20 status and expected date (gates the HVAC wave, doc 04 §0.9).
4. **Pricing.** The diagnostic fee, whether it is credited to the repair, and payment methods.
5. **Warranty.** Parts and labour terms, word for word.
6. **Reviews.** Which platforms, how many, and permission to quote first name and neighbourhood.
7. **Photography.** Will the technician(s) be photographed? One half-day shoot (portraits, hands at work, the van, 3 real kitchens) is the single biggest upgrade for trust **and** for an Awwwards Content score.
8. **Booking.** Is there an existing system (Housecall Pro, Workiz, ServiceTitan, Jobber), or do we use our own form plus the admin panel (doc 09)?
9. **Brands.** Exactly which brands they service, and any factory training or certifications. We may only say "authorized" or "certified" if documented (doc 04 §0.10, doc 05 §5.7).
10. **Language.** Is a Spanish version wanted (Spanish-speaking households in the inland service areas)?
11. **Diagram budget.** Will they pay an illustrator for about 12 masters, or approve an AI-trace-and-clean workflow done in-house?
12. **Sign-off.** Direction A, the palette, the fonts and the "no fake team photos" rule.

---

## 12. Sources

**Award pages (accessed 2026-12-03):**
- https://www.awwwards.com/about-evaluation/ — scoring weights, jury, Developer Award
- https://www.awwwards.com/submit/ — submission pricing
- https://www.awwwards.com/websites/sites_of_the_day/ and https://www.awwwards.com/websites/sites_of_the_month/
- https://www.awwwards.com/sites/caeli-energie
- https://www.awwwards.com/sites/terminal-industries
- https://www.awwwards.com/sites/breakthrough-energy
- https://www.awwwards.com/sites/oh-architecture
- https://www.awwwards.com/sites/andrea-diego
- https://www.awwwards.com/sites/lpas
- https://www.awwwards.com/sites/montfort
- https://www.awwwards.com/sites/era-residence
- https://www.awwwards.com/sites/son-daven
- https://www.awwwards.com/sites/energy-upgrades
- https://www.awwwards.com/sites/why-zero
- https://www.awwwards.com/sites/brainbox-ai
- https://www.awwwards.com/sites/elite-interior-design
- https://www.awwwards.com/sites/water-by-falmec
- https://www.awwwards.com/sites/lando-norris
- https://www.cssdesignawards.com/sites/fratelli-simonetti/50436/
- https://www.cssdesignawards.com/sites/casa-momo/50388/

**Live sites captured:** see the URLs in section 2. Screenshots, `capture.json` and the Lighthouse JSON are under `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/design/`.

**Platform and performance:**
- https://caniuse.com/mdn-css_properties_animation-timeline (89.12% global)
- https://caniuse.com/cross-document-view-transitions (89.6% global)
- https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available
- https://developer.chrome.com/blog/view-transitions-in-2025
- https://developer.chrome.com/blog/css-ui-ecommerce-sda — Tokopedia: about 50% → 2% CPU, up to 80% less code
- https://gsap.com/community/standard-license/ and https://webflow.com/blog/gsap-becomes-free — GSAP free incl. plugins
- npm package sizes measured locally with esbuild (minified) + `gzip -9`: gsap 3.15.1, lenis 1.3.30, ogl 1.0.11, three 0.187.0, motion 14.14.0, @barba/core 2.10.3, swup 4.10.0

**Fonts and licences:**
- https://github.com/github/mona-sans — OFL with Reserved Font Name
- https://fonts.google.com — Mona Sans, Instrument Sans, Geist, Geist Mono, Bricolage Grotesque, Fraunces, Hanken Grotesk (all OFL). Woff2 sizes measured from the Google Fonts CSS2 API, latin subset, and with fonttools `pyftsubset`.
- https://www.fontshare.com (ITF Free Font License and FAQ) — free commercial use; files must be used "exactly as they are provided"

**Conversion data (vendor-reported; directional):**
- https://www.invoca.com/report/the-invoca-call-conversion-benchmarks-report-home-services-2025 — 46% call conversion
- https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026 — 48% from paid search
- https://www.invoca.com/customers/vivint — callers convert 30% higher than form leads
- https://www.servicetitan.com/features/pro/scheduling — 40% of online bookings are new customers; 51% after hours

**Food-safety facts used in the Diagnose copy:**
- https://www.fda.gov/food/buy-store-serve-safe-food/refrigerator-thermometers-cold-facts-about-food-safety

**Companion Verdant research:**
- `01-current-site-audit.md`
- `02-competitors-appliance.md`
- `03-competitors-hvac.md`
- `04-keywords.md`
- `05-local-seo-legal-schema.md`
- `09-admin-panel.md`
- `10-pagespeed-100.md`
