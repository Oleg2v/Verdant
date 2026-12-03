# 10 — PageSpeed Insights 100/100/100/100 methodology (mobile + desktop, every page)

Status: research, verified 2026-12-03. Scope: the public Astro site on Netlify. The `/admin` panel is out of scope for PSI and must stay isolated from the public bundle (section 4.14).

Evidence comes from three places:
- Primary sources: Lighthouse source code `lighthouse@13.7.0` from npm, Google docs and changelogs.
- Lighthouse runs in this container against the live preview.
- Controlled A/B experiments on test pages I built in this container. These are marked **[measured]**.

---

## 0. TL;DR

1. **What PSI runs today.** PSI runs **Lighthouse 13.6.0** (updated around Nov 2026). Lighthouse **13.7.0** came out 2026-12-02, and its release notes expect it in PSI "within 2 weeks". Locally, use `lighthouse@13.7.0`, which needs Node ≥ 22.19. This container has Node 22.23.5.
2. **Mobile lab setup.** The profile is a Moto G Power (2022): 412×823 at DPR 1.75. Throttling is *simulated* (Lantern): 150 ms RTT and 1.6 Mbps. CPU slowdown is **4× in stock Lighthouse**, but **PSI uses 1.2× on its own slow servers** (`lr-mobile-config.js`: "Determined using PSI CPU benchmark median").
   - Desktop: 1350×940, 40 ms RTT, 10 Mbps, 1× CPU.
3. **Performance weights.** TBT 30%, LCP 25%, CLS 25%, FCP 10%, SI 10%.
   - Each metric score is rounded to 2 decimals. The category shows `Math.round(weightedMean*100)`, so a **100 needs a weighted mean ≥ 0.995**.
   - Safe targets on **mobile**: LCP ≤ 1.55 s, FCP ≤ 1.07 s, SI ≤ 1.97 s, TBT ≤ 65 ms, CLS ≤ 0.039. Every one of these maps to a metric score of 1.00.
   - **Desktop is stricter on time**: LCP ≤ 0.6–0.74 s, SI ≤ 0.74–0.89 s, FCP ≤ 0.54–0.64 s.
4. **What the experiments showed [measured].**
   - A text hero gives LCP = FCP of about 0.61 s on mobile.
   - A CSS-background JPEG hero, which is the live preview's current pattern, drops mobile to **91**.
   - **Fading all above-the-fold content in from `opacity:0` makes Lighthouse fail with `NO_FCP`. There is no score at all.**
   - A WebGL canvas that starts animating right after `load` costs **SI** and **TBT**: mobile 97, desktop 99.
   - Starting WebGL on first interaction, or about 5 s after load, restores 100/100.
   - A missing `favicon.ico` logs a console 404, which drops **Best Practices to 96**.
5. **Live preview today (mobile, local LH 13.7)**: Perf **99**, A11y **95**, BP **100**, SEO **66**.
   - Perf: LCP 2.1 s, because the hero image is a CSS background (not discoverable) with no `fetchpriority`, plus 110 ms of render-blocking CSS.
   - A11y: `#777` text on white has 4.47:1 contrast.
   - SEO: `<meta name="robots" content="noindex,nofollow">`. This is fine for a preview but must not ship.
6. **PSI API.** It is reachable from this container, but **keyless calls return 429 with quota limit 0**. A Google Cloud API key is required; the default quota is 25k/day per project. Local Lighthouse works in this container with `/opt/pw-browsers/chromium` (Chrome for Testing 158.0.8127.36, headless, `--no-sandbox` as root). The batch script is in section 5.
7. **Field data.** CrUX field data (p75 LCP/INP/CLS over 28 days) **does not affect the Lighthouse score**. A new small-business site will probably show "No data" for a while. Google says it plans to remove CrUX from the PSI API; use the CrUX API instead.
8. **Google's own caveat**: "A 'perfect' score of 100 is extremely challenging to achieve and not expected." Plan for a margin, because run-to-run variance is ±1–3 points.

---

## 1. How PSI scores in late 2026 (verified)

### 1.1 Versions and environment

| Item | Value | Source |
|---|---|---|
| Lighthouse in PSI | 13.0 since 2025-10-20 (official release notes); **13.6.0** as of Nov 2026 (SEJ, 2026-11-02, quoting Barry Pollard) | PSI release notes; SEJ |
| Next | 13.7.0 (2026-12-02): Lantern and LCP simulation fixes; "PSI within 2 weeks" | GitHub releases |
| npm latest | `lighthouse` 13.7.0 (`engines.node >= 22.19`), `@lhci/cli` 0.16.1, `unlighthouse` 0.20.0, `chrome-launcher` 1.2.3 | registry.npmjs.org |
| Mobile device | UA `moto g power (2022)`, 412×823, DPR 1.75 | `core/config/constants.js` |
| Mobile network (simulated) | RTT 150 ms, throughput 1,638.4 Kbps (DevTools-mode equivalents 562.5 ms / 1,474.56 down / 675 up) | constants.js, docs/throttling.md |
| Mobile CPU | 4× (stock CLI/DevTools). **PSI: 1.2×** on PSI hardware | `core/config/lr-mobile-config.js` ("Lightrider" = PSI backend); PSI release note (Dec 2024); DebugBear |
| PSI-only settings | `maxWaitForFcp` 15 s, `maxWaitForLoad` 35 s, `bf-cache` audit skipped | lr-mobile-config.js / lr-desktop-config.js |
| Desktop | 1350×940 DPR 1, RTT 40 ms, 10,240 Kbps, CPU 1× | desktop-config.js, throttling.md |
| Wait heuristics (simulate) | pauseAfterFcp/Load 1 s, network quiet 1 s, CPU quiet 1 s | constants.js |
| PSI server location | Google datacenter; the report shows North America, Europe or Asia | PSI "About" |
| Categories in 13.x | performance, accessibility, best-practices, seo, **agentic-browsing** (new in 13.2–13.3; enabled in the PSI API in 13.4.1; "still under development") | LH releases, CLI `--help` |

**How simulated throttling works.** Lighthouse loads the page **unthrottled**, then Lantern replays the dependency graph under the RTT, throughput and CPU model. Three consequences:
- **CLS is not simulated.** It comes from the real, fast trace. A font swap that shifts layout on a slow phone may show CLS 0 in the lab and still hurt CrUX. Fix CLS for real users anyway (section 4.4).
- CPU tasks are measured on the host and multiplied by the slowdown factor. Host speed therefore matters. This container reports `benchmarkIndex` ≈ 1600–1750, which is "high-end desktop" in the Lighthouse table. The default 4× is the intended multiplier there and is a reasonable, slightly conservative proxy for PSI's 1.2× on slow machines.
- Lantern 13.6 change: "estimates LCP from the same requests and tasks used for FCP when the LCP element is text in the first content frame." **A text hero therefore makes LCP = FCP**, which we confirmed (section 3).

### 1.2 Performance score math

The weights are unchanged since Lighthouse 10 and confirmed in the 13.7 JSON: FCP 10, SI 10, **LCP 25**, **TBT 30**, **CLS 25**. Each metric score comes from a log-normal curve defined by `p10` and `median`, taken from `core/audits/metrics/*.js`.

The table below shows the *maximum metric value* that still yields each rounded score. I computed it with Lighthouse's own `getLogNormalScore`.

| Metric (weight) | Mobile p10 / median | Mobile max for 1.00 / 0.99 / 0.98 / 0.95 | Desktop p10 / median | Desktop max for 1.00 / 0.99 / 0.98 / 0.95 |
|---|---|---|---|---|
| FCP (10%) | 1800 / 3000 ms | 1074 / 1263 / 1373 / 1586 ms | 934 / 1600 ms | 542 / 643 / 702 / 817 ms |
| SI (10%) | 3387 / 5800 ms | 1967 / 2332 / 2547 / 2965 ms | 1311 / 2300 ms | 743 / 887 / 973 / 1140 ms |
| LCP (25%) | 2500 / 4000 ms | **1555** / 1804 / 1949 / 2225 ms | 1200 / 2400 ms | **595** / 742 / 831 / 1011 ms |
| TBT (30%) | 200 / 600 ms | **65** / 93 / 111 / 152 ms | 150 / 350 ms | **63** / 83 / 95 / 121 ms |
| CLS (25%) | 0.10 / 0.25 | 0.039 / 0.052 / 0.061 / 0.079 | same | same |

What this means:
- To display **100**, the weighted mean must be ≥ 0.995.
- If TBT, LCP and CLS are all at 1.00, FCP and SI can both be 0.98 and the page still shows 100.
- A single 0.98 on LCP or CLS (weight 25%) sits right at the edge.
- So design budgets around **every metric at 1.00**.
- **Desktop LCP ≤ 0.6 s is the hardest single target.** On desktop, any image LCP has to arrive almost instantly, which is another reason to prefer a text hero.

### 1.3 Lab vs field (CrUX)

- PSI's top block shows CrUX field data: p75 over the **previous 28 days**, updated daily. It uses URL-level data and falls back to origin-level data if the URL has too little.
- Core Web Vitals thresholds: LCP ≤ 2.5 s, **INP** ≤ 200 ms (INP replaced FID), CLS ≤ 0.1.
- Field data **never changes the Lighthouse score**. The two can disagree, for example when lab CLS is 0 but a slow-network font swap shifts layout in the field.
- Google: "We plan to discontinue including real-world data from the Chrome User Experience Report in this API." For monitoring, use the CrUX API or CrUX History API.
- A low-traffic local business site often has no CrUX data at URL or origin level. Expect "No data" until traffic grows. INP still matters for real users and for SEO, so keep interactions light (section 4.5).

### 1.4 Other categories: what is actually scored

- **Accessibility.** axe-core 4.14.1. A weighted mean of binary audits, so **any single failure drops the score below 100**. The highest-weight audits:
  - Weight 10: `aria-hidden-body`, `button-name`, `image-alt`, `label`, `meta-viewport`, `select-name`.
  - Weight 7: `color-contrast`, `document-title`, `html-has-lang`, `html-lang-valid`, `link-name`, `link-in-text-block`, `list`, `listitem`, `target-size`, `frame-title`.
  - Weight 3: `heading-order`, `landmark-one-main`.
  - Weight 1: `autocomplete-valid`.
  - Plus many lower-weight ARIA audits.
- **Best Practices** (scored audits and weights):
  - Weight 5: `is-on-https`, `deprecations`, `third-party-cookies`.
  - Weight 3: `paste-preventing-inputs`.
  - Weight 1: `geolocation-on-start`, `notification-on-start`, `image-aspect-ratio`, `image-size-responsive`, `doctype`, `charset`, `errors-in-console`, `inspector-issues`.
  - **Informative only, not scored:** `csp-xss`, `has-hsts`, `origin-isolation` (COOP), `clickjacking-mitigation`, `trusted-types-xss`, `baseline`, `js-libraries`.
  - `inspector-issues` fails on DevTools Issues of these types: mixed content, cookie, blocked-by-response (COEP/CORP), heavy ads, **CSP violations**.
- **SEO** (scored audits): `is-crawlable` (weight about 4.04, which alone drops the score to 66), `document-title`, `meta-description`, `http-status-code`, `link-text`, `crawlable-anchors`, `robots-txt`, `image-alt`, `hreflang`, `canonical` (when present). `structured-data` is a manual check.
- **Agentic Browsing** (new): `agent-accessibility-tree`, `cumulative-layout-shift`, `llms-txt`, `ard-schema`, `webmcp-*`. Most are "not applicable" unless the file or feature exists. The current preview already scores 100. Add a valid `/llms.txt` (Markdown with at least one H1) so the audit is applicable and passes.
- **Lighthouse 13.0 change.** The old opportunity audits were replaced by "insights", for example `lcp-discovery-insight`, `render-blocking-insight`, `cache-insight`, `image-delivery-insight`, `font-display-insight`, `cls-culprits-insight`, `network-dependency-tree-insight`, `third-parties-insight`, `legacy-javascript-insight`, `dom-size-insight` and `forced-reflow-insight`. These are **not scored**; they diagnose the 5 metrics. Google: the update "doesn't change how Lighthouse calculates performance scores."

---

## 2. Baseline: current preview (https://verdant-sprinkles-6b34bb.netlify.app/)

Local Lighthouse 13.7.0, mobile defaults, container Chromium 158:

| Category | Score | Cause |
|---|---|---|
| Performance | 99 | LCP 2.1 s (0.96). The LCP element is `section.hero`, whose image is `url('assets/hero-original.webp')` set in `style.css`: not discoverable in the HTML and no `fetchpriority` (`lcp-discovery-insight` fails). Render-blocking CSS costs about 110 ms. All assets are served with `cache-control: public,max-age=0,must-revalidate` (Netlify default), which triggers `cache-insight`. |
| Accessibility | 95 | `color-contrast`: `#777777` on `#ffffff` at 13 px = **4.47:1**, below 4.5:1 (e.g. the "Proposed scope · Approval pending" captions). |
| Best Practices | 100 | — |
| SEO | 66 | `is-crawlable`: `<meta name="robots" content="noindex,nofollow">`. Keep it only on non-production deploy contexts. |
| Agentic Browsing | 100 | — |

Netlify already serves Brotli (`content-encoding: br`) and HSTS (`strict-transport-security: max-age=31536000; includeSubDomains; preload`) on `*.netlify.app`.

---

## 3. Controlled experiments in this container [measured]

Setup:
- Lighthouse 13.7.0 through the batch script in section 5.3.
- Brotli static server, median of 3 runs.
- Mobile at 4× CPU, benchmarkIndex about 1600–1750.
- Minimal pages with the same text and inline CSS, changing one variable at a time.

| Variant | Mobile Perf / LCP / TBT / SI | Desktop Perf / LCP / SI | Takeaway |
|---|---|---|---|
| Text hero, inline CSS, system font | **100** / 0.61 s / 0 ms / 0.61 s | **100** / 0.17 s / 0.17 s | LCP = FCP (Lantern 13.6 text-LCP rule). |
| Text hero + self-hosted Inter variable woff2 (48 KB latin), `preload` + `font-display:swap` + size-adjust fallback | **100** / 0.61 s / 0 ms / 0.61 s | **100** / 0.16 s | The font costs nothing in the lab when preloaded. |
| Same font discovered through a CSS `@import` chain, no fallback metrics | 100 / **0.90 s** (FCP 0.90 s) | 100 / 0.24 s | A render-blocking chain adds about 300 ms on mobile. CLS stayed 0 in the lab because CLS is not simulated. |
| `<picture>` AVIF hero (828w ≈ 40 KB / 1600w), `sizes="100vw"`, `fetchpriority=high`, `loading=eager` | **100** / 0.98 s | **100** / 0.44 s | An image LCP is fine *if* it is small, in the HTML, and high priority. |
| Same with `loading="lazy"` | 100 / 0.83 s | 100 / 0.32 s | On a tiny page the lazy penalty did not show. Lighthouse still flags it (`lcp-discovery-insight`), and on real pages it delays LCP. Never lazy-load the LCP image. |
| **CSS background hero** (JPEG 526 KB in an external stylesheet, i.e. today's pattern) | **91** / **3.45 s** | 100 / 0.68 s | Not discoverable plus heavy. This is the main LCP anti-pattern. |
| H1 animated from `opacity:0` (CSS keyframes) | 100 / 0.61 s, **LCP element = `<p>`** | — | Chrome ignores opacity-0 paints, and a composited fade never produces a new paint. The hero is skipped as LCP. |
| **All above-the-fold content animated from `opacity:0`** (CSS or JS/WAAPI) | **Runtime error `NO_FCP` → no score** | — | Reproduced twice. This is fatal for "Awwwards-style" intro fades. |
| Same animation starting from `opacity:.01`, or a `clip-path: inset()` / `transform` reveal | **100** / 0.61 s, LCP = h1 | — | Use transform or clip-path reveals (or start at ≥ 0.01 opacity). Never start from 0. |
| `<body>` hidden by class, un-hidden by a 76 KB module script (anti-flicker) | 100 / 0.61 s | — | Works on a tiny page but adds risk. Avoid. |
| WebGL canvas behind the hero, started at `load` + `requestIdleCallback` (main thread) | **97** / 0.61 s / **187 ms** / **2.77 s** (re-run: 100 / 2 ms / 2.64 s) | **99** / SI 1.16 s | A continuously animating canvas inflates **Speed Index**. Main-thread GL init (SwiftShader in headless) causes noisy TBT. |
| Same in a Worker via `transferControlToOffscreen()` | 100 / 18 ms / **2.64 s** | **99** / SI 1.15 s | A worker fixes TBT risk but **not SI**, because SI is about pixels. |
| WebGL started on first `pointerdown`/`keydown`/`touchstart`/`wheel`/`scroll` | **100** / 0 ms / 0.62 s | **100** / 0.17 s | Lighthouse never interacts, so effectively no cost. |
| WebGL started 5 s after `load` (then idle) | **100** / 5 ms / 0.62 s | **100** / 0.17 s | The trace had ended (1 s quiet windows). Works, but has less margin than starting on interaction. |
| Google Maps `<iframe loading=lazy>` | 100 / SI 1.75 s | — | 22 third-party requests and about 489 KB. Cross-origin iframe JS runs out of process (no TBT), but SI and bytes still go up. Use a static facade. |
| Page without a favicon | Best Practices **96** | 96 | `/favicon.ico` 404 → `errors-in-console`. |
| First Lighthouse run in a fresh Chrome | TBT 74 ms on a trivial page | — | Warm-up artefact. The script does one discarded warm-up run. |

---

## 4. Techniques needed for 100 on a visually rich site

### 4.1 Hosting, HTML and caching (Netlify)

- **Prerender everything** as static HTML (Astro default output). There is no SSR on public pages, so TTFB is CDN-fast and stable.
- Keep each page's HTML small (target < 30–50 KB Brotli). Data from the admin panel's content store is baked in at build time. **Never fetch content client-side** for anything above the fold. The promo banner, phone number and hours must all be in the HTML.
- `public/_headers`, which Netlify reads from the publish dir:
  ```
  /_astro/*
    Cache-Control: public, max-age=31536000, immutable
  /fonts/*
    Cache-Control: public, max-age=31536000, immutable
  /*
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin
    Permissions-Policy: geolocation=(), camera=(), microphone=(), interest-cohort=()
    Content-Security-Policy: frame-ancestors 'none'
  /admin/*
    X-Robots-Tag: noindex, nofollow
  ```
  - HTML keeps Netlify's default `max-age=0, must-revalidate`, which suits deploy-triggered rebuilds.
  - Netlify headers are global and cannot be scoped by deploy context. To vary them per context, copy a context-specific `_headers` in the build command.
- **One canonical URL form.** Set Astro `trailingSlash` to match Netlify pretty URLs so internal links never 301; each redirect is one extra RTT, about 150 ms simulated on mobile. Use absolute same-origin links.
- No `preconnect` to third parties is needed if there are no third parties in the critical path.

### 4.2 LCP strategy

1. **Prefer a typographic (text) hero as the LCP element.**
   - Under Lantern 13.6+, text LCP is estimated as FCP: 0.61 s mobile and 0.17 s desktop in our tests.
   - The rich visuals (photo, WebGL, illustration) go *beside, behind or below* the headline. Make the headline the largest painted element, e.g. a `clamp()`-sized H1 that covers more area than any image in the first viewport.
2. If a photo must be the LCP element:
   - Use `astro:assets` `<Picture src=… formats={['avif','webp']} priority layout="full-width|constrained" sizes="…" alt="…">`.
   - `priority` (Astro ≥ 5.10) sets `loading="eager"`, `decoding="sync"`, `fetchpriority="high"`.
   - Keep it **in the HTML**: not a CSS `background-image`, not injected by JS, not in a carousel.
   - Mobile candidate around **≤ 50–80 KB AVIF**. Lighthouse mobile is 412 CSS px × DPR 1.75, so about 720 px wide; offer an 828w source.
   - Set `fetchpriority="high"` on **one** image only.
   - A `<link rel=preload>` is not needed when the `<img>` is in the HTML.
3. **Never** lazy-load the LCP image, and never put it behind client hydration.
4. **Never start the LCP element, or the whole first viewport, at `opacity:0`.** Use transform, clip-path or mask reveals, or start at ≥ 0.01 opacity ([measured]: the 0 → `NO_FCP` error). This also helps real-user LCP.
5. Chrome LCP heuristics to know (Chromium LCP changelog):
   - Full-viewport images are ignored (M88).
   - Low-entropy images are ignored (M112).
   - Transparent text is not LCP-eligible (M130).
   - Opacity-0 paints are ignored (M86).
   - Decorative full-bleed backgrounds therefore usually do not become LCP. Text does.

### 4.3 Fonts

- Use the **Astro Fonts API**, stable since Astro 6.0. Astro is now 7.4.14.
  ```js
  // astro.config.mjs
  import {defineConfig, fontProviders} from 'astro/config';
  export default defineConfig({
    fonts: [{
      provider: fontProviders.local(),           // or fontProviders.fontsource()
      name: 'Display', cssVariable: '--font-display',
      options: {variants: [{src: ['./src/fonts/display-var.woff2'], weight: '300 800', style: 'normal'}]},
      fallbacks: ['sans-serif'],                 // generic last → optimized fallback generated
      // display defaults to 'swap'; optimizedFallbacks defaults to true; subsets default ['latin']
    }],
  });
  ```
  ```astro
  ---
  import {Font} from 'astro:assets';
  ---
  <head><Font cssVariable="--font-display" preload /></head>
  ```
- Astro generates metric-matched fallback `@font-face` rules ("optimized fallbacks using font metrics"). These rules use `size-adjust` / `ascent-override` / `descent-override` / `line-gap-override`; support is Chrome 92+, Firefox 92+ and Safari 17+ for `size-adjust`. This prevents **field** CLS on swap.
- Budget:
  - At most 2 families, preferably 1 variable display face plus the system UI stack for body text.
  - woff2, latin subset only. Our Inter variable latin file is 48 KB.
  - Preload **only** the hero heading face. Astro's docs warn that preloading too much competes with other resources.
- `font-display: swap` for the hero font, so text paints immediately and LCP = FCP. Consider `optional` for secondary faces: no swap and no shift.
- No Google Fonts `<link>` or `@import` (an extra origin plus a render-blocking chain; [measured] +300 ms FCP).

### 4.4 CSS and CLS

- `build.inlineStylesheets: 'always'`. Astro's default `auto` inlines only sheets under 4 KB. With per-page CSS kept small (target < 15 KB Brotli including Tailwind output), inlining removes the render-blocking request (the live site loses 110 ms to this).
- No CSS `@import`. No CSS-in-JS runtime.
- CLS (lab measures the real trace; the field is harsher):
  - `width`/`height` on every `img`, `video` and `iframe` (Astro sets them).
  - `aspect-ratio` on media boxes.
  - Reserve space for the CMS promo banner. Render it at build time; never inject it.
  - Fixed-height sticky header.
  - Animate only `transform`/`opacity`/`clip-path`, never `top`/`height`/`margin`.
  - No late cookie banner. If no tracking cookies are used, none is needed.
- Respect `prefers-reduced-motion`. Turn off reveals and WebGL motion.

### 4.5 JavaScript

- **Zero JS by default.** Astro components render to HTML. The hero gets **no hydrated island**: no `client:load` in the first viewport.
- Interactive parts:
  - `client:visible` (IntersectionObserver, `rootMargin` option) for below-the-fold widgets.
  - `client:idle={{timeout: 3000}}` (requestIdleCallback; falls back to `load`; `timeout` since Astro 4.15) for non-critical widgets.
  - Plain `<script>` in `.astro` files is bundled as a deferred module.
- Heavy motion libraries go **behind dynamic `import()`** on first interaction, or on idle after `load`. Current npm versions: GSAP 3.15.1, Lenis 1.3.30, Motion 14.14.0, three 0.187.0, OGL 1.0.11.
  - Prefer native CSS animations (and scroll-driven CSS animations where supported, as progressive enhancement) for entrance effects.
  - Smooth-scroll libraries run a permanent rAF loop and hurt INP. Make them optional or interaction-started.
- Long tasks must stay **< 50 ms on the main thread** at 4× CPU, i.e. about < 12 ms on this container. TBT budget: ≤ 65 ms mobile and ≤ 63 ms desktop for a 1.00 score. Chunk work with `scheduler.yield()` (feature-detect; fall back to `setTimeout(0)`).
- `requestIdleCallback` is **still not in Safari** (caniuse: unsupported through 26.x; WebKit bug open as of Apr 2026). Always use a fallback:
  ```js
  const idle = window.requestIdleCallback ?? ((cb) => setTimeout(() => cb({timeRemaining: () => 0, didTimeout: true}), 200));
  ```
- A reusable "after-load or first-interaction" loader for decorative extras:
  ```js
  export function whenIdleOrInteract(fn, {delay = 4000} = {}) {
    let done = false; const run = () => { if (done) return; done = true; fn(); };
    ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach((e) => addEventListener(e, run, {once: true, passive: true}));
    addEventListener('load', () => setTimeout(() => idle(run, {timeout: 2000}), delay), {once: true});
  }
  ```

### 4.6 WebGL (decorative hero effects)

- The **first frame is a static poster**: AVIF or a CSS gradient that visually matches the shader's first frame. It is never the LCP element, because the H1 is larger.
- **Start the GL context only on first interaction, or ≥ ~4–5 s after `load` + idle** ([measured]: started at load gives mobile 97 and desktop 99; deferred gives 100). Why:
  - PSI and headless Chrome render WebGL on the CPU through **SwiftShader**. Verified here: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device …))`.
  - Any visible animation inside the trace window raises **Speed Index**.
- **Run it in a Worker with `canvas.transferControlToOffscreen()`.** OffscreenCanvas is Baseline (widely available since Mar 2023; Safari full support from 17.0). This keeps shader compilation and draw calls off the main thread (TBT/INP).
  - Fallback: main-thread rendering, or simply the poster.
- Pause when not visible:
  - IntersectionObserver: post `{paused: true}` to the worker when the canvas leaves the viewport.
  - `visibilitychange`.
  - `prefers-reduced-motion`.
- Cap the cost:
  - `devicePixelRatio` capped at 1.5.
  - A small library such as OGL, or raw WebGL2, instead of the full three.js bundle. Measure the bundle size before choosing.
  - `KHR_parallel_shader_compile`.
  - KTX2/Basis textures.
- `aria-hidden="true"` on the canvas, so the accessibility tree and the agent-accessibility audit stay clean.
- This is legitimate staging, not hiding content. All content is in the HTML at first paint; only the decoration is deferred.

### 4.7 Third parties

- **Nothing third-party in the critical path.** No GTM or GA4 in `<head>`.
  - If analytics is required, use the privacy-friendly option chosen for the admin dashboard: a server-side/edge collector, or a ≤ 2 KB first-party script injected after `load`.
  - If ad-conversion tags become mandatory later, run them through **Partytown**: `@astrojs/partytown` 2.1.9 → `@qwik.dev/partytown` 1.0.6, released 2026-12-01; `@builder.io/partytown` is deprecated. Partytown says it "is not guaranteed to work in every scenario", so test it.
- **Maps.** Use a static facade: a build-time image (or SVG) of the service-area map plus a link "Open in Google Maps". In our test the iframe cost 22 requests / 489 KB and raised SI. Only load the iframe on click.
- **Reviews and testimonials.** Static HTML from the admin content store, rebuilt on save. No review widgets or scripts. If you pull Google reviews, check the Google Maps Platform terms on caching and display first.
- **Anti-spam on the lead form.** Honeypot plus server-side checks first. If Turnstile or reCAPTCHA is used, load it on first `focus` of the form, never on page load: it adds third-party cookies and console noise.
- **Video.** Use a lite facade (poster + play button) and load the player on click.
- **Third-party cookies** (Best Practices, weight 5) and **console errors** (weight 1) are the usual BP killers from embeds. Facades avoid both.

### 4.8 Images (non-LCP)

- Use `astro:assets` everywhere:
  - AVIF/WebP `<Picture>`.
  - Responsive `layout` with automatic `srcset`/`sizes`.
  - `loading="lazy"` and `decoding="async"` by default below the fold.
  - Explicit dimensions.
- `image-size-responsive` (BP) wants the natural size ≥ displayed size × DPR (1.75 on mobile). Generate widths of at least about 1.75–2× the rendered CSS width.
- `image-aspect-ratio` (BP): use `object-fit: cover` and never stretch.
- A Netlify image CDN is not needed; build-time `sharp` (0.35.6) is deterministic and cacheable.

### 4.9 Accessibility 100 checklist

- **Contrast.** ≥ 4.5:1 for text < 24 px (or < 18.66 px bold) and ≥ 3:1 for large text. `#767676` on white is the lightest grey that passes (4.54:1); the current `#777` fails at 4.47:1. Check text placed on gradients or images, and semi-transparent text, at its **final** state.
  - Reveal animations must not leave text semi-transparent when the audit runs (after `load`).
- **Links in body text** must be distinguishable without colour (`link-in-text-block`): keep the underline.
- **Names:**
  - Every `input`/`select`/`textarea` has a `<label for>`; placeholder is not a label.
  - Icon buttons have `aria-label` (hamburger, close, call, carousel arrows).
  - `<a>` has discernible text.
  - `iframe` has `title`.
  - `img` has `alt` (`alt=""` for decorative).
- **Touch targets** ≥ 24×24 CSS px with spacing (`target-size`, weight 7). Mind small footer links and inline chips.
- **Viewport:** `<meta name="viewport" content="width=device-width, initial-scale=1">`. Never `user-scalable=no` or `maximum-scale<5`; `meta-viewport` has weight 10.
- **Structure:**
  - `<html lang="en">`.
  - One `<main>`.
  - Headings in order (no h1 → h3 jumps; `heading-order`).
  - Real `<ul>/<li>` lists.
- **Hidden content:** off-canvas menus must not contain focusable elements while `aria-hidden` (use `inert`). Valid ARIA only.
- **Lead form:**
  - `autocomplete` tokens: `name`, `tel`, `postal-code`, `street-address`, `email` (`autocomplete-valid`).
  - `type="tel"`; `inputmode="numeric"` for ZIP.
  - Visible error text linked with `aria-describedby`.

### 4.10 Best Practices 100 checklist

- HTTPS (Netlify), with HSTS enabled for the custom domain.
- A **favicon** in place ([measured]: a missing `favicon.ico` → BP 96). Add both `/favicon.ico` and `<link rel="icon" href="/favicon.svg">`.
- **Zero console errors or warnings promoted to errors** on every page:
  - No 404s (fonts, sourcemaps, manifest, apple-touch-icon).
  - No failed `fetch` calls.
  - No CSP violations.
  - Run the batch audit (section 5) on every build.
- No permission prompts on load: no geolocation, no `Notification.requestPermission()`.
  - Push notifications belong to `/admin`, after a user gesture, and never on public pages.
- No paste blocking on inputs. Correct aspect ratios and resolutions.
- `<!doctype html>` and `<meta charset="utf-8">` in the first 1024 bytes. Put both explicitly in the base layout.
- **No deprecated APIs.** E.g. `unload` handlers and `document.domain`, often added by third-party scripts; this is another reason to avoid them.
- **No third-party cookies.** Use first-party analytics only.
- **CSP:**
  - Astro `security.csp` (stable since 6.0; per-hash `kind` since 7.1) hashes Astro's inline scripts and styles and emits the policy. Not supported in `astro dev`.
  - Put `frame-ancestors` in the `_headers` CSP; a meta CSP cannot carry it.
  - **Every CSP violation is a console error and a DevTools "Issue"**, so it fails two BP audits. Test with the batch audit before shipping.
  - `csp-xss`, `has-hsts`, COOP and Trusted Types are informative only, so they are optional for the score but good hygiene.

### 4.11 SEO 100 checklist

- **Production must not have `noindex`.** Emit the robots meta only when `process.env.CONTEXT !== 'production'` (Netlify build context env var), or set `X-Robots-Tag` on previews by copying a context-specific `_headers` file.
- Unique `<title>` and `<meta name="description">` per page, from the admin content.
- HTTP 200 for every indexed URL, and a custom `src/pages/404.astro`. It builds to `404.html`, which Netlify serves automatically.
- Descriptive link text. Lighthouse flags generic text like "click here", "learn more", "more" and "read more": use "AC repair services", "See refrigerator repair pricing", and so on.
- Crawlable anchors: real `href`, no `javascript:`, no click-only `<div>` links.
- A valid `robots.txt` with a `Sitemap:` line (`@astrojs/sitemap` 3.7.7), plus a self-referencing `rel=canonical`.
- `LocalBusiness`/`HVACBusiness` JSON-LD with NAP, hours, area served and licenses. Not scored by Lighthouse, but valuable.
- Image `alt` on all content images.

### 4.12 Agentic Browsing (new Lighthouse category)

- Add a valid `/llms.txt`: Markdown, at least one `# H1`, a short summary, and key page links (services, areas, pricing, contact). Verified locally: the category then scores 100 with `llms-txt` applicable.
- A well-formed accessibility tree. This comes for free from section 4.9.
- WebMCP is optional. It is not applicable unless tools are registered.

### 4.13 Real-user (INP) safeguards

These keep field data green, which matters for ranking even though it is not part of the lab score:
- Event handlers do minimal synchronous work.
- No `rAF` loops while idle.
- The form submits with a native POST plus progressive enhancement.
- The phone CTA is a plain `tel:` link.

### 4.14 Admin panel isolation (so it can never cost public points)

- `/admin/**` is a separate entry and bundle: separate layout, its own CSS/JS, and an SPA if needed. Public layouts never import admin code.
- Exclude it from the sitemap.
- `X-Robots-Tag: noindex` on `/admin/*`.
- Exclude it from the public audit (`--exclude /admin`).
- Never register a service worker or request notification permission from public pages. Do that inside `/admin` after login, on a user gesture.

---

## 5. Verification workflow

### 5.1 Local Lighthouse in this container: verified working

- Chromium:
  - `/opt/pw-browsers/chromium` is a symlink to a wrapper script, `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
  - That wrapper starts the real binary, `/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome`: **Google Chrome for Testing 158.0.8127.36**.
  - `/usr/bin/google-chrome` is a wrapper that adds `--no-sandbox` when root.
  - The headless shell is at `/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`. Prefer full Chromium with `--headless=new`, which is closer to PSI.
- Flags: `--headless=new --no-sandbox`. Root needs `--no-sandbox`. WebGL 2 works (SwiftShader).
- Install and run against the live site (12.7 s wall time):
  ```bash
  npm i -D lighthouse@13.7.0 chrome-launcher@1.2.3          # Node >= 22.19 (container: 22.23.5)
  CHROME_PATH=/opt/pw-browsers/chromium npx lighthouse https://verdant-sprinkles-6b34bb.netlify.app/ \
    --chrome-flags="--headless=new --no-sandbox" --output=json --output=html --output-path=./lh/home --quiet
  # desktop: add --preset=desktop ; PSI-like CPU: add --throttling.cpuSlowdownMultiplier=1.2 (only meaningful on PSI-class slow CPUs)
  ```
- Bulk mode built into 13.6+, verified: `npx lighthouse --url-file=urls.txt --output=json --output-path=reports/ --chrome-flags="--headless=new --no-sandbox"` writes one file per URL. It has no median or summary table, so use the script below.
- The container reports benchmarkIndex ≈ 1600–1750. Other agents and processes running at the same time add noise, so use ≥ 3 runs and take the median.

### 5.2 PageSpeed Insights API

- The endpoint is **reachable** from this container through the proxy.
- A **keyless** request returns `429 RESOURCE_EXHAUSTED … quota_limit_value "0"` for the shared anonymous project. This was observed on the current site URL for both mobile and desktop, so **an API key is required**:
  1. Go to Google Cloud Console → enable "PageSpeed Insights API" → Credentials → API key. Restrict it to that API.
  2. Store it as `PSI_API_KEY` in the environment or a CI secret. Never commit it.
- Quota per third-party guides and forum reports: **25,000 queries/day per project**; per-minute figures vary (about 240/min, or 400 per 100 s); the daily quota resets at midnight Pacific. Check the Cloud Console quotas page.
- PSI can only test **public URLs**. Use Netlify deploy-preview URLs to run PSI before promoting a deploy.
- Batch script. The keyless error path was tested; the jq parser was validated on a real Lighthouse JSON.
  ```bash
  #!/usr/bin/env bash
  # Usage: PSI_API_KEY=... ./psi-batch.sh https://deploy-preview-12--site.netlify.app/sitemap-0.xml
  #    or: PSI_API_KEY=... ./psi-batch.sh urls.txt
  set -euo pipefail
  SRC="$1"; KEY="${PSI_API_KEY:-}"
  if [[ "$SRC" == http* ]]; then URLS=$(curl -s "$SRC" | grep -oE '<loc>[^<]+' | sed 's/<loc>//'); else URLS=$(cat "$SRC"); fi
  printf '| url | strategy | LH | Perf | A11y | BP | SEO | LCP | TBT | CLS | SI |\n|---|---|---|---|---|---|---|---|---|---|---|\n'
  for u in $URLS; do for s in mobile desktop; do
    q="url=$(jq -rn --arg u "$u" '$u|@uri')&strategy=$s&category=performance&category=accessibility&category=best-practices&category=seo${KEY:+&key=$KEY}"
    r=$(curl -s --max-time 120 "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?$q")
    if echo "$r" | jq -e .error >/dev/null; then echo "| $u | $s | ERROR $(echo "$r" | jq -r '.error.code, .error.status' | paste -sd' ') |"; continue; fi
    echo "$r" | jq -r --arg s "$s" '.lighthouseResult as $l | "| \($l.finalDisplayedUrl) | \($s) | \($l.lighthouseVersion) | " +
      ([$l.categories["performance","accessibility","best-practices","seo"] | (.score*100|round|tostring)] | join(" | ")) + " | " +
      ([$l.audits["largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index"].displayValue] | join(" | ")) + " |"'
  done; done
  ```

### 5.3 Batch-audit script for the local build (tested here)

`scripts/lh-batch.mjs` does the following:
- Serves `dist/` with a built-in Netlify-like server: Brotli, pretty URLs, immutable caching for `/_astro/*` and `/fonts/*`.
- Discovers every `*.html` page, excluding `/admin` and `/404`.
- Runs Lighthouse mobile and desktop N times per page, after one discarded warm-up run, and keeps the median run (`computeMedianRun`).
- Writes `summary.md` and `summary.json`, and optionally the HTML reports.
- **Exits 1 if any category is below `--min`** (default 100), so it can gate CI.

```js
#!/usr/bin/env node
// Batch Lighthouse audit of a static build (Astro dist/) with PSI-equivalent settings.
// Usage: node scripts/lh-batch.mjs [--dist dist] [--runs 3] [--forms mobile,desktop]
//        [--cpu 4] [--min 100] [--only /,/services/] [--html] [--agentic] [--out reports/lighthouse]
// Needs: npm i -D lighthouse chrome-launcher   (Node >= 22.19 for lighthouse 13.x)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {parseArgs} from 'node:util';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse, {desktopConfig} from 'lighthouse';
import {computeMedianRun} from 'lighthouse/core/lib/median-run.js';

const {values: a} = parseArgs({options: {
  dist: {type: 'string', default: 'dist'},
  runs: {type: 'string', default: '3'},
  forms: {type: 'string', default: 'mobile,desktop'},
  cpu: {type: 'string'},                 // override mobile cpuSlowdownMultiplier (default 4; PSI uses 1.2 on slow servers)
  min: {type: 'string', default: '100'}, // fail threshold for every category
  only: {type: 'string'},                // comma list of paths to audit
  exclude: {type: 'string', default: '/admin,/404'},
  out: {type: 'string', default: 'reports/lighthouse'},
  html: {type: 'boolean', default: false},
  port: {type: 'string', default: '4173'},
  agentic: {type: 'boolean', default: false}, // also score the Lighthouse 13.2+ "Agentic Browsing" category
}});

const DIST = path.resolve(a.dist);
const PORT = Number(a.port);
const RUNS = Number(a.runs);
const MIN = Number(a.min);
const CATS = ['performance', 'accessibility', 'best-practices', 'seo', ...(a.agentic ? ['agentic-browsing'] : [])];

// ---------- 1. tiny static server that behaves like Netlify (brotli + cache headers + pretty URLs)
const TYPES = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.avif': 'image/avif',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
  '.glb': 'model/gltf-binary', '.ktx2': 'image/ktx2', '.wasm': 'application/wasm', '.mp4': 'video/mp4', '.webm': 'video/webm'};
const COMPRESSIBLE = /\.(html|css|js|mjs|json|svg|txt|xml|webmanifest)$/;
const cache = new Map();
function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  let f = path.join(DIST, p);
  if (!f.startsWith(DIST)) return null;
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  else if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  return fs.existsSync(f) ? f : null;
}
const server = http.createServer((req, res) => {
  const file = resolveFile(req.url);
  if (!file) {
    const nf = path.join(DIST, '404.html');
    res.writeHead(404, {'content-type': TYPES['.html']});
    return res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : 'Not found');
  }
  const ext = path.extname(file);
  const headers = {'content-type': TYPES[ext] || 'application/octet-stream', 'vary': 'Accept-Encoding',
    // mirror the production _headers file: hashed assets immutable, HTML revalidated
    'cache-control': /\/_astro\/|\/fonts\//.test(req.url) ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate'};
  let body = fs.readFileSync(file);
  if (COMPRESSIBLE.test(ext) && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
    if (!cache.has(file)) cache.set(file, zlib.brotliCompressSync(body));
    body = cache.get(file); headers['content-encoding'] = 'br';
  }
  headers['content-length'] = body.length;
  res.writeHead(200, headers); res.end(body);
});
await new Promise(r => server.listen(PORT, '127.0.0.1', r));
const ORIGIN = `http://localhost:${PORT}`;

// ---------- 2. discover pages from dist/**/index.html (+ *.html)
function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : (e.name.endsWith('.html') ? [p] : []);
  });
}
const excludes = a.exclude ? a.exclude.split(',').filter(Boolean) : [];
let pages = a.only ? a.only.split(',') : walk(DIST).map(f => '/' + path.relative(DIST, f)
  .replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '')).sort();
pages = pages.filter(p => !excludes.some(x => p === x || p.startsWith(x + '/') || p.startsWith(x + '.')));

// ---------- 3. Chrome (Playwright's Chromium in this container; system Chrome elsewhere)
const chromePath = process.env.CHROME_PATH ||
  ['/opt/pw-browsers/chromium', '/usr/bin/google-chrome'].find(p => fs.existsSync(p));
const chromeFlags = ['--headless=new', '--disable-dev-shm-usage'];
if (process.getuid?.() === 0) chromeFlags.push('--no-sandbox'); // root in containers/CI only
const chrome = await chromeLauncher.launch({chromePath, chromeFlags});

const configs = {
  mobile: {extends: 'lighthouse:default', settings: {onlyCategories: CATS, skipAudits: ['bf-cache'],
    // partial throttling objects are deep-merged with the mobileSlow4G defaults (same as PSI's lr-mobile-config)
    ...(a.cpu ? {throttling: {cpuSlowdownMultiplier: Number(a.cpu)}} : {})}},
  desktop: {...desktopConfig, settings: {...desktopConfig.settings, onlyCategories: CATS, skipAudits: ['bf-cache']}},
};

// ---------- 4. run (one discarded warm-up run: the first Lighthouse run in a fresh Chrome shows inflated TBT)
await lighthouse(ORIGIN + pages[0], {port: chrome.port, logLevel: 'error'}, configs.mobile);
const rows = [];
let lhVersion = '?';
fs.mkdirSync(a.out, {recursive: true});
for (const form of a.forms.split(',')) {
  for (const p of pages) {
    const lhrs = [];
    for (let i = 0; i < RUNS; i++) {
      const r = await lighthouse(ORIGIN + p, {port: chrome.port, logLevel: 'error', output: 'html'}, configs[form]);
      if (r?.lhr && !r.lhr.runtimeError) lhrs.push(r);
      else console.error(`! ${form} ${p} run ${i + 1}:`, r?.lhr?.runtimeError?.message);
    }
    if (!lhrs.length) { rows.push({page: p, form, error: true}); continue; }
    const medianLhr = computeMedianRun(lhrs.map(r => r.lhr));
    const median = lhrs.find(r => r.lhr === medianLhr);
    const s = id => Math.round((medianLhr.categories[id]?.score ?? 0) * 100);
    const m = id => medianLhr.audits[id]?.numericValue ?? NaN;
    const failing = CATS.flatMap(c => medianLhr.categories[c].auditRefs
      .filter(ref => ref.weight > 0 && (medianLhr.audits[ref.id].score ?? 1) < 1).map(ref => ref.id));
    lhVersion = medianLhr.lighthouseVersion;
    rows.push({page: p, form, perf: s('performance'), a11y: s('accessibility'), bp: s('best-practices'), seo: s('seo'),
      ai: a.agentic ? s('agentic-browsing') : undefined,
      fcp: m('first-contentful-paint'), lcp: m('largest-contentful-paint'), tbt: m('total-blocking-time'),
      cls: m('cumulative-layout-shift'), si: m('speed-index'), bi: medianLhr.environment.benchmarkIndex,
      failing: [...new Set(failing)]});
    if (a.html) fs.writeFileSync(path.join(a.out, `${form}${p.replace(/\//g, '_') || '_'}.html`), median.report);
    console.error(`done ${form} ${p}`);
  }
}
await chrome.kill();
server.close();

// ---------- 5. report
const ms = v => (Number.isFinite(v) ? `${(v / 1000).toFixed(2)}s` : '-');
const lines = [
  `Lighthouse ${lhVersion} | runs/page: ${RUNS} (median) | mobile CPU x${a.cpu || 4} | ` +
  `benchmarkIndex ${rows.find(r => r.bi)?.bi ?? '?'} | ${new Date().toISOString()}`, '',
  `| page | form | Perf | A11y | BP | SEO |${a.agentic ? ' AI |' : ''} FCP | LCP | TBT | CLS | SI | failing weighted audits |`,
  `|---|---|---|---|---|---|${a.agentic ? '---|' : ''}---|---|---|---|---|---|`,
  ...rows.map(r => r.error ? `| ${r.page} | ${r.form} | ERROR (see stderr) |` :
    `| ${r.page} | ${r.form} | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} |${a.agentic ? ` ${r.ai} |` : ''} ${ms(r.fcp)} | ${ms(r.lcp)} | ` +
    `${Math.round(r.tbt)}ms | ${r.cls.toFixed(3)} | ${ms(r.si)} | ${r.failing.join(', ') || '-'} |`),
];
const md = lines.join('\n');
fs.writeFileSync(path.join(a.out, 'summary.md'), md + '\n');
fs.writeFileSync(path.join(a.out, 'summary.json'), JSON.stringify(rows, null, 2));
console.log(md);
const bad = rows.filter(r => r.error || [r.perf, r.a11y, r.bp, r.seo, r.ai].some(v => v !== undefined && v < MIN));
if (bad.length) { console.error(`\n${bad.length} page/form combos below ${MIN}`); process.exit(1); }
```

Wiring (package.json):
```json
{
  "scripts": {
    "audit": "astro build && node scripts/lh-batch.mjs --runs 3",
    "audit:quick": "node scripts/lh-batch.mjs --runs 1 --forms mobile",
    "audit:psi": "bash scripts/psi-batch.sh"
  },
  "devDependencies": { "lighthouse": "13.7.0", "chrome-launcher": "1.2.3" }
}
```

Sample output from this container, with `--agentic` on four test pages:
```
Lighthouse 13.7.0 | runs/page: 1 (median) | mobile CPU x4 | benchmarkIndex 1731 | 2026-12-03T15:29:25.933Z
| page | form | Perf | A11y | BP | SEO | AI | FCP | LCP | TBT | CLS | SI | failing weighted audits |
| / | mobile | 100 | 100 | 100 | 100 | 100 | 0.60s | 0.60s | 0ms | 0.000 | 0.60s | - |
| /services/ac-repair/ | mobile | 100 | 100 | 100 | 100 | 100 | 0.60s | 0.60s | 0ms | 0.000 | 0.60s | - |
| /reveal-all-css/ | mobile | ERROR (see stderr) |          <- NO_FCP from opacity:0 intro
| /bg-hero/ | mobile | 91 | 100 | 100 | 100 | 100 | 0.75s | 3.45s | 0ms | 0.000 | 0.75s | largest-contentful-paint |
```

Run time is about 10 s per Lighthouse run. With 20 pages × 2 form factors × 3 runs, expect about 20 min. Use `--runs 1 --forms mobile` while iterating.

### 5.4 Release gate (recommended)

1. **On every build:** `npm run audit`, the local gate. Anything below 100 fails the build.
2. **On each Netlify deploy preview:** run `psi-batch.sh` against the preview sitemap with `PSI_API_KEY`, 3 times. Investigate any median below 100. This is a GitHub Action or Netlify build plugin step, not part of the content-edit flow.
3. **Admin-triggered content rebuilds:** run the quick local gate (`--runs 1`) on the changed pages. If a CMS edit breaks a budget (e.g. a 2 MB uploaded photo), the build should fail loudly rather than ship a 90. The admin image upload should also re-encode through `astro:assets` anyway.
4. Optional alternatives:
   - `@lhci/cli` 0.16.1, if you want assertion files and trend storage.
   - `unlighthouse` 0.20.0, if you want a crawler UI.
   The script above is lighter and matches PSI settings exactly.

---

## 6. Caveats and honest limits

- Google: "A 'perfect' score of 100 is extremely challenging to achieve and not expected." Moving from 99 to 100 takes about as much metric improvement as moving from 90 to 94. The budgets in section 1.2 give a margin. Expect ±1–3 points of PSI variance from server location, hardware and network routing. Re-run before concluding.
- Lantern changed in 13.6 and 13.7. Scores can move between Lighthouse versions with no site change. Re-baseline when PSI updates; check the version at the bottom of the PSI report.
- The "start decorative WebGL on interaction" pattern is standard progressive enhancement. All content and meaning are in the static HTML. Do not use these techniques to hide real content from the test: Google evaluates field data (CrUX) for ranking, not the lab score.
- Our experiments used minimal pages. Real pages with more CSS, images and fonts will sit closer to the thresholds. Run the batch audit continuously from day one rather than optimizing at the end.

---

## 7. Sources

Local primary sources, inspected in `node_modules/lighthouse@13.7.0`:
- `core/config/constants.js`
- `core/config/lr-mobile-config.js` and `lr-desktop-config.js` (PSI/Lightrider)
- `core/audits/metrics/*.js` (p10/median)
- `shared/statistics.js` (log-normal)
- `core/audits/audit.js` (2-decimal rounding)
- `report/renderer/category-renderer.js` (`Math.round(score*100)`)
- `core/audits/dobetterweb/inspector-issues.js`

Web:
- Lighthouse releases (13.2–13.7, PSI rollout notes): https://github.com/GoogleChrome/lighthouse/releases
- Lighthouse 13.0 announcement (insight audits, Node 22.19): https://developer.chrome.com/blog/lighthouse-13-0
- PSI release notes (13.0 on 2025-10-20; Dec 2024 CPU throttling adjustment): https://developers.google.com/speed/docs/insights/release_notes
- PSI about (lab vs field, CrUX p75 / 28 days, thresholds, locations): https://developers.google.com/speed/docs/insights/v5/about
- PSI API get started (key; plan to drop CrUX from the API): https://developers.google.com/speed/docs/insights/v5/get-started
- PSI on Lighthouse 13.6 (Lantern text-LCP change), SEJ 2026-11-02: https://www.searchenginejournal.com/pagespeed-insights-scores-lighthouse-update/595698/
- PSI 4× → 1.2× CPU, DebugBear: https://www.debugbear.com/blog/cpu-throttling-in-chrome-devtools-and-lighthouse
- Lighthouse throttling and benchmarkIndex: https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md
- Performance scoring (weights, "100 not expected"): https://developer.chrome.com/docs/lighthouse/performance/performance-scoring
- PSI API quotas (third-party): https://unlighthouse.dev/learn-lighthouse/pagespeed-insights-api/rate-limits
- Chromium LCP changelog: https://chromium.googlesource.com/chromium/src/+/main/docs/speed/metrics_changelog/lcp.md
- Optimize LCP: https://web.dev/articles/optimize-lcp
- TBT definition: https://web.dev/articles/tbt
- CSS size-adjust and font metric overrides: https://web.dev/articles/css-size-adjust
- Astro Fonts guide: https://docs.astro.build/en/guides/fonts/
- Astro config reference (fonts, `inlineStylesheets`, `security.csp`, image): https://docs.astro.build/en/reference/configuration-reference/
- Astro assets (`priority`, `<Font>`): https://docs.astro.build/en/reference/modules/astro-assets/
- Astro images: https://docs.astro.build/en/guides/images/
- Astro directives (`client:idle` timeout, `client:visible` rootMargin): https://docs.astro.build/en/reference/directives-reference/
- Netlify custom headers: https://docs.netlify.com/manage/routing/headers/
- OffscreenCanvas (MDN Baseline): https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas ; caniuse: https://caniuse.com/offscreencanvas
- requestIdleCallback support (Safari unsupported): https://caniuse.com/mdn-api_window_requestidlecallback ; https://bugs.webkit.org/show_bug.cgi?id=285049
- Partytown: https://github.com/QwikDev/partytown ; npm `@qwik.dev/partytown` 1.0.6 (2026-12-01), `@builder.io/partytown` deprecated
- npm registry, checked 2026-12-03: lighthouse 13.7.0, @lhci/cli 0.16.1, unlighthouse 0.20.0, chrome-launcher 1.2.3, astro 7.4.14 (2026-12-01), @astrojs/partytown 2.1.9, @astrojs/sitemap 3.7.7, sharp 0.35.6, three 0.187.0, ogl 1.0.11, gsap 3.15.1, lenis 1.3.30, motion 14.14.0, web-vitals 6.2.3, fontaine 1.1.0
