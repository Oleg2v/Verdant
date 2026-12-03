# 07 — Technical architecture and performance plan

- **Researched:** 2026-12-03.
- **Scope:** the public marketing site, a static Astro site on Netlify.
- **Related docs:**
  - The admin panel, lead intake and analytics backend are specified in `09-admin-panel.md`.
  - The PageSpeed scoring maths and the audit workflow are in `10-pagespeed-100.md`.
  - URL and keyword decisions are in `04-keywords.md`.
  - Schema and compliance are in `05-local-seo-legal-schema.md`.
- **What this doc adds:** the stack and its versions, the rendering, navigation and motion architecture, the image, font and CSS pipeline, Netlify configuration, the data model and page generation, the folder structure, the WCAG 2.2 plan, and the performance budget.

How each claim is labelled:
- **[measured]**: I ran it in this container, in a proof-of-concept Astro 7 project built for this report (Appendix B).
- **[verified]**: read from the npm registry, from package source in `node_modules`, or from vendor docs on 2026-12-03.
- **[inferred]**: my reasoning, not yet tested.

Every business fact (name, phone, licences, prices, warranty, reviews) stays a placeholder. §11.3 shows how the build stops a placeholder reaching production.

---

## 0. TL;DR

1. **Astro is on 7.x now, not 5.x.**
   - `astro@7.4.14` came out on 2026-12-01; 7.0.0 shipped on 2026-06-22 and 6.0.0 on 2026-03-10 [verified].
   - Node ≥ 22.23.4, Vite 8 (Rolldown) and Zod 4 [verified].
   - The features we rely on are stable: the content layer with `file()`/`glob()` loaders and `reference()`, `astro:assets` `<Picture priority layout>`, the **Fonts API** (stable since 6.0) and **CSP** (stable since 6.0).
   - Pin **TypeScript 6.0.3, not 7.0.2.** `@astrojs/check@0.9.12` has a peer dependency of `typescript ^5 || ^6` [verified].
   - npm registry access works from this container: `npm view astro version` returns `7.4.14`, and the PoC installed 734 packages in 38 s [measured].
2. **The PoC scores 100/100/100/100 on mobile and desktop with a photo hero** [measured, Lighthouse 13.7.0, median of 3].

   | Page | LCP | FCP | TBT | CLS | Transfer | Requests |
   |---|---|---|---|---|---|---|
   | Home, mobile | 1.0 s | 0.6 s | 0 ms | 0 | 42 KiB | 5 |
   | Home, desktop | 0.3 s | — | — | — | — | — |
   | Brand page (text LCP), mobile | 0.6 s | — | — | — | 26 KiB | 4 |
   | Brand page (text LCP), desktop | 0.2 s | — | — | — | — | — |

   The best competitor in doc 02 is SD High-End at 126–273 KB and 9–13 requests.
3. **Navigation: zero-JS "instant" page loads with Speculation Rules plus native cross-document view transitions. Don't use `<ClientRouter />`.**
   - ClientRouter costs 4.3 KB br of JS [measured] and turns the site into a SPA lifecycle that GSAP, Lenis and analytics then have to handle.
   - Astro's own `prefetch` adds 2 module requests (~1 KB br) to every page [measured]. Its Speculation Rules mode, `experimental.clientPrerender`, is still experimental in 7.4 [verified].
   - Cross-document view transitions run in Chrome 126+, Safari 18.2+ and Firefox 162, which is in beta with release on 2026-12-08 [verified, MDN BCD].
4. **Astro CSP trap (found in the PoC).**
   - Astro's CSP hashes only the scripts it processes. Two kinds of inline script stay unhashed:
     - `is:inline` scripts. An inline speculation-rules block or the inline analytics beacon from doc 09 is **blocked**.
     - Data blocks. JSON-LD is unhashed too, but it is not executed, so it is not blocked.
   - Each blocked script logs a console error, which costs Best Practices points [measured in Chromium 158].
   - **Fix:** compute the hash of the rules JSON in config and pass it through `security.csp.scriptDirective.hashes`. Verified: no CSP errors, and the rule set was accepted. §4.2 has the code.
5. **Motion stack (measured bundle sizes, brotli).**

   | Library | Size | Where it goes |
   |---|---|---|
   | GSAP core | 25.1 KB | Motion bundle |
   | + ScrollTrigger | 40.9 KB | Motion bundle |
   | + SplitText | 43.7 KB | Motion bundle |
   | Lenis | 5.7 KB | Motion bundle |
   | GSAP + ScrollTrigger + Lenis as Astro emits it | 45.0 KB | **The whole motion tier** |
   | OGL (minimal) | 10.9 KB | WebGL option |
   | three.js (minimal) | **109.7 KB** | Avoid |
   | Raw WebGL2 | 0.36 KB | WebGL option |

   - The motion tier loads after idle or first interaction, never during a prerender, and never with reduced motion or Save-Data.
   - Its evaluation at 4× CPU costs 25–36 ms to init, with at most one 57 ms long task [measured].
   - **CSS scroll-driven animations are now cross-browser:** Chrome 115, Safari 26, Firefox 159 (2026-10-27) [verified]. Simple reveals need no JS at all.
6. **Images.** Build-time `sharp` 0.35.6, AVIF plus a WebP fallback (drop the JPEG fallback). Measured on the sample photo:
   - The AVIF 750w variant is **14 KB**. That is the one Lighthouse mobile picks: 412 px × DPR 1.75.
   - AVIF is about 46% smaller than WebP.
   - AVIF `effort` 6 is only 2–3% smaller than effort 4 but 2.5× slower to encode.
   - Keep the default effort (4), trim the breakpoints, and **persist Astro's image cache between Netlify builds**. A cold encode of one photo took 83 s at effort 6; the cached rebuild took 13 ms.
7. **Fonts.** One self-hosted variable display face, through the Astro Fonts API with the local provider and a preloaded file. Body text uses the system stack.
   - Subsetting the Inter variable latin file [measured]:

     | Step | Size |
     |---|---|
     | Original | 48,256 B |
     | After glyph subsetting | 30,744 B |
     | After also clamping the `wght` axis to 400–800 | **23,156 B** |

   - Astro generates metric-matched fallback `@font-face` rules automatically (`size-adjust`, `ascent-override` and so on) [measured].
8. **Programmatic pages are cheap to build. Google's doorway policy is the real limit.**
   - 6,000 generated pages built in about 11 s end to end, with images from cache [measured].
   - Generation is gated by data: `status`, client facts, and the doc 04 §7.4 city gate.
   - A shingle-similarity lint fails the build on near-duplicates. Run against 7 of the prototype's city×service pages, it flagged Carlsbad vs La Jolla refrigerator pages at **62%** Jaccard [measured]. Doc 04's limit is 30%.
9. **Netlify.**
   - Keep `@astrojs/netlify` 8.2.14 with `imageCDN: false` and `staticHeaders: true`. The adapter then:
     - writes the per-page CSP as an HTTP header, not a `<meta>` tag;
     - adds `Cache-Control: public, max-age=31536000, immutable` to `/_astro/*`;
     - turns Astro `redirects` into real 301 rules in `_redirects`.
     [all verified in its output]
   - Forms:
     - Netlify Forms submissions cost **0 credits** on credit-based plans [verified].
     - It is a valid launch-day fallback with `netlify-honeypot` and Akismet.
     - The lead endpoint designed in doc 09 stays the target.
   - Each production deploy costs 15 credits [verified].
10. **Budget**, enforced in CI (§14):
    - ≤ 30 KB br HTML and ≤ 12 KB br inline CSS per page.
    - 0 render-blocking JS, ≤ 2 KB br JS at load, ≤ 50 KB br lazy motion JS.
    - One preloaded font ≤ 25 KB.
    - Mobile lab LCP ≤ 1.2 s (text hero ≤ 0.8 s), TBT ≤ 50 ms, CLS ≤ 0.02.
    - Field p75 INP ≤ 100 ms.
11. **Hosting portability.** The project task list mentions Cloudflare for the admin.
    - Everything above except Netlify Forms and the adapter's header injection is host-agnostic:
      - `public/_headers` and `public/_redirects` use the same syntax on Cloudflare Workers static assets;
      - the inline speculation rules and their CSP hash are plain HTML;
      - build-time images and the Fonts API produce static files.
    - Appendix A covers the move.

---

## 1. Stack and versions (npm `latest`, 2026-12-03) [verified]

| Layer | Package | Version | Notes |
|---|---|---|---|
| Runtime | Node | **22.23.5** (`.nvmrc`) | `astro@7.4.14` `engines.node >=22.23.4`. Pin an exact version on Netlify; a bare `"22"` could resolve to an older patch. |
| Framework | `astro` | **7.4.14** | Deps: `vite ^8.4.0` (Rolldown), `zod ^4.6.7`, `shiki ^4.6.0`. Rust `.astro` compiler by default. Sätteri is the default Markdown processor. |
| Adapter | `@astrojs/netlify` | 8.2.14 | Only needed for `_redirects` emission, per-route CSP headers, and the admin/API routes in doc 09 |
| Sitemap | `@astrojs/sitemap` | 3.7.7 | `filter`, `serialize`, `namespaces` |
| Type check | `@astrojs/check` + `typescript` | 0.9.12 + **6.0.3** | TS 7.0.2 is npm latest but outside the check tool's peer range |
| Images | `sharp` (via `astro:assets`) | 0.35.6 (libvips 8.18.8, aom 3.15.3) | Build-time AVIF/WebP |
| Fonts | Astro Fonts API (built in) + `subset-font` | — / 2.10.0 | `subset-font` is HarfBuzz WASM, so no Python is needed. `fonttools` is not installed in this container [measured]. |
| Motion | `gsap` | 3.15.1 | Licence: "Standard 'no charge' license". All plugins ship in the package, including ScrollTrigger, SplitText, ScrollSmoother, Flip and MorphSVG. |
| Smooth scroll | `lenis` | 1.3.30 | `respectReducedMotion` defaults to `true`; `syncTouch` defaults to `false` (touch stays native) |
| WebGL | `ogl` | 1.0.11 | Or raw WebGL2. `three` 0.187.0 only if real 3D models are ever needed. |
| OG images | `satori` + `@resvg/resvg-js` | 0.64.3 + 2.6.2 | Build-time PNG |
| Schema typing | `schema-dts` | 2.1.0 | Compile-time types for JSON-LD |
| QA | `lighthouse`, `@lhci/cli`, `@axe-core/playwright`, `@playwright/test`, `html-validate`, `linkinator` | 13.7.0, 0.16.1, 4.14.1, 1.65.2, 11.25.0, 8.1.0 | §15 |
| RUM | `web-vitals` | 6.2.3 | Attribution build, sent through the doc 09 beacon |
| Deploy tooling | `netlify-cli` | 27.23.0 | Local emulation is only partial (§10.6) |

**Deliberately not used:**
- `<ClientRouter />` (4.3 KB br, SPA lifecycle).
- Astro `prefetch` and `experimental.clientPrerender` (experimental; 2 extra requests per page).
- Tailwind 4.3.5: optional. Scoped CSS plus tokens gives smaller per-page CSS (§8).
- `@astrojs/mdx` 8.1.6: plain Markdown is safer for owner editing in doc 09.
- `@astrojs/partytown`: there are no third parties.
- `three`: 110 KB br for a full-screen shader.
- `motion` 14.14.0: 26.9 KB br full; `motion/mini` is 3.0 KB br and is a fine alternative if GSAP is dropped.
- Netlify Image CDN: see §6.4.

**Astro 7 breaking changes that affect authoring** [verified, astro.build/blog/astro-7]:
- The compiler no longer auto-corrects HTML. Unclosed tags are build errors.
- `compressHTML` now defaults to `'jsx'`: whitespace between inline elements collapses. Write `{' '}` where a space matters, e.g. "Call{' '}<a>…</a>".
- Sätteri replaced unified as the default Markdown processor. Remark or rehype plugins need `markdown.processor: unified({...})`.
- Vite 8 auto-converts `esbuild` and `rollupOptions` settings. Check any custom Vite plugin.

**Experimental flags in 7.4.14** (from `config.d.ts`): `clientPrerender`, `contentIntellisense`, `chromeDevtoolsWorkspace`, `svgOptimizer` (6.2), `collectionStorage` (7.1), `incrementalBuild` (7.2), `redirectPage` (7.4), `parallelPrerender` (7.4).
- None are needed at about 100–150 pages.
- `incrementalBuild` and `parallelPrerender` become interesting only past several thousand pages (§12.4).

---

## 2. Astro features used, and how

| Feature | Status | How we use it |
|---|---|---|
| Static output (`output: 'static'`) | Stable | Every public page is prerendered. Only doc 09's `/admin/**` and `/api/**` set `prerender = false`. |
| Content layer | Stable | `file()` loader for JSON in `src/content/site/*.json` (admin-editable, doc 09). `glob()` for `src/content/guides/*.md`. Cross-links with `reference()` and `getEntries()` (§11). |
| `astro:assets` `<Picture>` | Stable (`layout`/`priority` since 5.10) | `formats={['avif']}`, `fallbackFormat="webp"`, `layout="constrained"`, `priority` on exactly one image per page. `priority` emits `loading="eager" decoding="sync" fetchpriority="high"` [measured]. |
| Fonts API (`fonts`, `<Font preload>`) | Stable (6.0) | Local provider with a pre-subset woff2. Fallback metrics are generated automatically (§7). |
| CSP (`security.csp`) | Stable (6.0) | Hashes for Astro-processed scripts and styles. The adapter's `staticHeaders: true` moves the policy into an HTTP header [measured]. Extra directives go in `csp.directives`. |
| `redirects` config | Stable | The adapter writes it to `dist/_redirects` as real 301s [measured]. Don't use it for `.html` sources (§9.7). |
| `trailingSlash: 'always'` + `build.format: 'directory'` | Stable | Doc 04 URL rule. Netlify Pretty URLs then 301 `/x` → `/x/`. |
| `build.inlineStylesheets: 'always'` | Stable | No render-blocking CSS request (§8) |
| `prerenderConflictBehavior: 'error'` | Stable (6.0) | Needed because `src/pages/[service].astro` sits at the root next to static pages. A route collision must fail the build, not just warn. |
| `markdown.syntaxHighlight: false` | Stable | Silences the Shiki-vs-CSP build warning we saw [measured]. The site has no code blocks. |
| Endpoints (`*.png.ts`, `robots.txt.ts`) | Stable | Build-time OG images and robots.txt (§9) |
| ClientRouter / prefetch / clientPrerender | Not used | §4 |

---

## 3. Proof of concept: what was built and what it measured

**Project:** `astro@7.4.14` with the Netlify adapter, sitemap, the Fonts API (local, subset Inter variable), CSP with the speculation-rules hash, content collections and pages (§11), and satori OG images.

**Sample data:** 8 services, 7 brands, 4 areas and 2 symptoms. One real 2400×1438 kitchen photo (Unsplash).

**Motion:** a GSAP + ScrollTrigger + Lenis chunk behind an idle/interaction loader.

**Serving:** pages were served by a small Netlify-like static server that applies `.netlify/v1/config.json` headers and Brotli.

### 3.1 Lighthouse 13.7.0 (local, `--headless=new`, Chrome for Testing 158) [measured]

| Page | Form factor | Perf | A11y | BP | SEO | Agentic | FCP | LCP | TBT | CLS | SI | Transfer | Req |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` (AVIF photo + text) | mobile ×3 | 100/100/100 | 100 | 100 | 100 | 100 | 0.6 s | 1.0 s | 0 / 0 / 40 ms | 0 | 0.6 s | 42 KiB | 5 |
| `/` | desktop | 100 | 100 | 100 | 100 | 100 | 0.3 s | 0.3 s | 0 | 0 | 0.3 s | 42 KiB | 5 |
| `/brands/sub-zero/` (text LCP) | mobile ×3 | 99/100/100 | 100 | 100 | 100 | 100 | 0.6 s | 0.6 s | 120 / 0 / 0 ms | 0 | 0.6 s | 26 KiB | 4 |
| `/brands/sub-zero/` | desktop | 100 | 100 | 100 | 100 | 100 | 0.2 s | 0.2 s | 0 | 0 | 0.2 s | 26 KiB | 4 |

Notes:
- **The TBT outliers were noise.** They were "Unattributable" 54–199 ms tasks while the container load average was 4.3 on 4 cores, with parallel agents running. Always take the median of 3 or more runs (same caveat as doc 10).
- **The first a11y run scored 95** because list links were under 24 px tall (`target-size`). Adding 8 px of vertical padding fixed it. That is WCAG 2.5.8 in practice (§13).
- **Request list for `/`:**

  | Request | Size |
  |---|---|
  | HTML | 2.5 KB |
  | Font | 23.4 KB |
  | AVIF 750w | 15.1 KB |
  | Idle-loader module | 1.3 KB |
  | Favicon | 0.4 KB |

  The 46 KB br motion chunk is not fetched in the Lighthouse window.

### 3.2 Sizes [measured]

**HTML** (skeleton pages, so real pages will be larger):

| Page | Raw | Brotli |
|---|---|---|
| `/` | 6,741 B | 1,853 B |
| Brand page | 4,617 B | 1,320 B |

- The inline CSS from `image.responsiveStyles` is 2,223 chars per page. Consider styling images yourself and turning the option off (§6.1).

**Image variants** for a 1200-px `constrained` hero (9 widths × 3 formats = 27 files):

| Width | AVIF | WebP | JPEG |
|---|---|---|---|
| 640w | 11 KB | 21 KB | 34 KB |
| 750w | 14 KB | 27 KB | 43 KB |
| 828w | 16 KB | 32 KB | 51 KB |
| 1080w | 24 KB | 46 KB | 79 KB |
| 1200w | 28 KB | 53 KB | 93 KB |
| 1668w | 44 KB | 84 KB | 158 KB |
| 2048w | 58 KB | 111 KB | 220 KB |
| 2400w | 74 KB | 143 KB | 333 KB |

**AVIF effort vs time** (sharp 0.35.6, same photo):

| Width / settings | AVIF e2 | AVIF e4 | AVIF e6 | AVIF e4 q45 | WebP e4 | mozjpeg |
|---|---|---|---|---|---|---|
| 828w size / time | 18.6 KB / 0.42 s | 17.4 KB / 1.59 s | 17.0 KB / 4.12 s | 14.6 KB / 2.08 s | 32.1 KB / 0.16 s | 43.8 KB / 0.13 s |
| 1600w size / time | 48.2 KB / 0.90 s | 42.5 KB / 4.74 s | 41.4 KB / 11.99 s | 35.6 KB / 4.04 s | 79.5 KB / 0.23 s | 121.2 KB / 0.18 s |

**JS bundles** (esbuild 0.28.2, minified ESM):

| Bundle | Min | Gzip | Brotli |
|---|---|---|---|
| gsap core | 71.1 KB | 27.7 KB | 25.1 KB |
| gsap + ScrollTrigger | 115.8 KB | 45.3 KB | 40.9 KB |
| gsap + ScrollTrigger + SplitText | 123.6 KB | 48.5 KB | 43.7 KB |
| lenis | 22.3 KB | 6.3 KB | 5.7 KB |
| gsap + ScrollTrigger + lenis | 138.1 KB | 51.2 KB | 46.2 KB |
| Astro-emitted motion chunk (same three) | 135.8 KB | — | 45.0 KB |
| ogl (Renderer + Program + Mesh + Triangle) | 44.7 KB | 12.9 KB | 10.9 KB |
| three (WebGLRenderer + ShaderMaterial + PlaneGeometry) | 532.4 KB | 132.2 KB | 109.7 KB |
| raw WebGL2 full-screen shader | 0.6 KB | 0.4 KB | 0.36 KB |
| motion (`animate`, `scroll`, `inView`) | 79.7 KB | — | 26.9 KB |
| motion/mini (`animate`) | 8.6 KB | — | 3.0 KB |
| Astro `<ClientRouter />` script | 14.2 KB | — | 4.3 KB |
| Astro `prefetch` script (+ 47 B `page.js`) | 2.5 KB | — | 1.0 KB |
| Our idle/interaction loader | 2.5 KB | — | 1.0 KB |

### 3.3 Build times [measured, 4-core container]

- **Cold image encode** (one photo, 27 variants, AVIF effort 6): **1 min 23 s**. The 2400w AVIF alone took 21 s.
- **Rebuild with Astro's image cache warm:** 13 ms for the same 27 files ("reused cache entry").
- **6,000-page synthetic matrix** (10 services × 40 cities × 15 brands) plus the PoC pages: **about 11 s for the whole build**, roughly 1–2 ms per page.
- **OG images:** satori 4.2 ms plus resvg 35.1 ms per 1200×630 PNG, about 22 KB each. About 4 s per 100 pages.

### 3.4 Correctness findings [measured]

1. **Inline speculation rules versus Astro CSP.**
   - Astro does not hash `<script type="speculationrules" is:inline>`.
   - Chromium logs twice: "Applying inline speculation rules violates the following Content Security Policy directive…" and no speculation happens.
   - Passing the hash through `security.csp.scriptDirective.hashes` fixes it: zero console messages, and CDP `Preload.ruleSetUpdated` fires.
2. **`is:inline` JavaScript is not hashed either.** `window.__a=1` was blocked: "Executing inline script violates…". Two consequences:
   - The doc 09 beacon must be a normal processed `<script>`. Astro inlines small processed scripts as `type="module"` and **does** hash them; `console.log('bundled')` ran.
   - Or its hash must go into config.
   - JSON-LD (`type="application/ld+json"`) caused no violation.
3. **Prerender cannot be verified under automation.**
   - CDP reports `PrerenderingDisabledByDevTools` under Playwright.
   - The browser fell back to prefetch, and the navigation used it: `deliveryType: "navigational-prefetch"`, `PrefetchResponseUsed`.
   - Check prerender manually in Chrome DevTools → Application → Speculative loads on the deploy preview.
4. **Netlify adapter output** (`.netlify/v1/config.json`):
   - `"/_astro/*": Cache-Control: public, max-age=31536000, immutable`.
   - One `Content-Security-Policy` header per prerendered route.
   - Route keys have no trailing slash for static pages (`/csp-test`) but do have one for dynamic routes (`/brands/lg/`). `netlify serve` applied both to the slashed URL, but confirm on a real deploy (§10.6).
5. **Astro `redirects` with a `.html` key** emits `/refrigerator.html/ /refrigerator-repair/ 301`. Astro appends a slash, so generate `.html` rules yourself (§9.7).
6. **The prototype fails the doorway lint.** 7 live city×service pages from the preview show 62% worst-pair 5-gram Jaccard (Carlsbad vs La Jolla refrigerator). The rebuild must never reproduce that template.

---

## 4. Rendering and navigation architecture

### 4.1 Principles

- **All public HTML is prerendered and contains every word of content, price placeholder, phone CTA and form.** Nothing above the fold depends on JS (doc 10 §4.1).
- **Zero render-blocking resources:**
  - CSS is inlined.
  - Fonts are preloaded with `swap`.
  - Scripts are `type="module"` (deferred).
- **One canonical URL form:** `https://{domain}/path/`, with a trailing slash. Internal links always use the final form, so no 301 hops.
- **bfcache-friendly:**
  - No `unload` listeners.
  - HTML keeps Netlify's default `public,max-age=0,must-revalidate` with an ETag (observed on the preview). Never `no-store`.

### 4.2 Speculation Rules (instant navigation) [measured]

Use **document rules with `moderate` eagerness**: prerender on hover (about 200 ms) or pointer-down. Support [verified, MDN BCD]:
- Prerender: Chrome/Edge 105+.
- `where` and `eagerness`: Chrome 121+.
- Safari 27.3 (beta) adds prefetch and `where`, but not prerender.
- Firefox: preview only.

Browsers without support just navigate normally.

```js
// src/lib/speculation.mjs — imported by astro.config.mjs AND the layout, so the hash always matches
import { createHash } from 'node:crypto';
export const SPECULATION_RULES = JSON.stringify({
  prerender: [{
    where: { and: [
      { href_matches: '/*' },
      { not: { href_matches: '/admin/*' } },
      { not: { href_matches: '/api/*' } },
      { not: { selector_matches: '[data-no-prerender]' } },   // e.g. thank-you page, tel:/sms: are ignored anyway
    ] },
    eagerness: 'moderate',
  }],
});
export const SPECULATION_RULES_HASH = 'sha256-' + createHash('sha256').update(SPECULATION_RULES).digest('base64');
```

```js
// astro.config.mjs (excerpt)
security: { csp: { scriptDirective: { hashes: [SPECULATION_RULES_HASH] }, directives: [/* §10.3 */] } },
```

```astro
<!-- Base.astro <head> -->
<script type="speculationrules" is:inline set:html={SPECULATION_RULES} />
```

**Alternative: zero HTML bytes.**
- Send the rules as a `Speculation-Rules: "/speculation-rules.json"` response header (Chrome 121+, Safari 27.3 per BCD), served as `Content-Type: application/speculationrules+json`.
- It worked under CSP in the PoC with a local server.
- But `netlify serve` ignored the `Content-Type` override, and community threads disagree on whether Netlify `_headers` can override `Content-Type`.
- Only switch after `curl -I` on a real deploy shows the right MIME type.

**Prerender-safe page code** (required once prerendering is on):
- **Analytics.** Never count a view while `document.prerendering` is true. Send on `prerenderingchange`:
  ```js
  const send = () => navigator.sendBeacon('/api/t', payload);
  document.prerendering ? document.addEventListener('prerenderingchange', send, { once: true }) : send();
  ```
- **Motion and WebGL.** Do not boot while prerendering. The PoC layout already gates on `prerenderingchange`.
- **Pages with side effects.** Mark links to pages like the form thank-you or conversion pages with `data-no-prerender`.
- **Cost.** Moderate eagerness on a site averaging about 40 KB per page means about 1–2 extra page loads per visit. At 20 credits/GB that is negligible (§10.5).

### 4.3 Page transitions without a router

```css
@view-transition { navigation: auto; }                 /* same-origin MPA transitions */
h1 { view-transition-name: page-title; }               /* shared-element morph of the headline */
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 280ms; }
@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }
```

- **Support:** cross-document view transitions run in Chrome 126+, Safari 18.2+ and Firefox 162 (beta, release 2026-12-08) [verified, MDN BCD]. caniuse puts full support at 87.7% of global usage.
- **Fallback:** an instant navigation, which is acceptable.
- **Choreography:** use the `pageswap` and `pagereveal` events for JS-driven choreography, e.g. starting a GSAP timeline on `pagereveal`. They run only after activation, so they also work with prerendered pages.
- **Don't** add `<link rel="expect" blocking="render">` to the first view. It holds back first paint, which costs FCP/LCP.

### 4.4 Zero-JS interaction primitives (keep INP near zero)

| UI | Primitive | Notes |
|---|---|---|
| Mobile menu | `popover` + `popovertarget` button | Baseline since 2024. Top layer, light-dismiss and Esc handling are free. |
| FAQ accordion | `<details name="faq">` exclusive group | Find-in-page can open them. Mark up with FAQ content only (doc 05 on FAQ schema). |
| Form validation styling | `:user-invalid` + native constraints | JS enhancement is loaded on first `focusin` (doc 09 §8.2) |
| Phone CTA | `<a href="tel:+1…">` | Number from `business.json`. Never a JS handler. |
| Reveal-on-scroll | CSS `animation-timeline: view()` inside `@supports` | Chrome 115, Safari 26, Firefox 159 [verified]. Falls back to static content. |
| Below-fold heavy sections | `content-visibility: auto` + `contain-intrinsic-size` | Chrome 85, Firefox 125; Safari 18 (the `auto` value from 26) [verified] |

---

## 5. Motion and WebGL architecture

### 5.1 Tiers

| Tier | What | When it loads | Budget |
|---|---|---|---|
| 0: CSS | View transitions, scroll-driven reveals, hover and focus states, the `clip-path` hero headline reveal | With the page (inline CSS) | 0 KB JS |
| 1: GSAP | ScrollTrigger timelines, SplitText headline choreography, Lenis on desktop | `whenIdleOrInteract` (below): first `pointerdown`/`keydown`/`touchstart`/`wheel`, or `load` + 3.5 s + idle. Never during prerender, never with `prefers-reduced-motion: reduce`, never with `navigator.connection.saveData` | ≤ 50 KB br (measured 45 KB) |
| 2: WebGL | One "signature" shader (hero background or service-card hover distortion) | First interaction, or ≥ 4–5 s after load (doc 10 §4.6 measured that starting at `load` costs SI and TBT) | ≤ 15 KB br JS + ≤ 100 KB textures |

```ts
// src/scripts/idle.ts — Safari still lacks requestIdleCallback (BCD: "preview (flag)")
const idle = (cb: () => void) => ('requestIdleCallback' in window
  ? requestIdleCallback(cb, { timeout: 2000 }) : setTimeout(cb, 200));
export function whenIdleOrInteract(fn: () => void, { delay = 3500 } = {}) {
  let done = false; const run = () => { if (!done) { done = true; fn(); } };
  for (const e of ['pointerdown', 'keydown', 'touchstart', 'wheel']) addEventListener(e, run, { once: true, passive: true });
  const afterLoad = () => setTimeout(() => idle(run), delay);
  document.readyState === 'complete' ? afterLoad() : addEventListener('load', afterLoad, { once: true });
}
```

```astro
<!-- Base.astro, end of <body> -->
<script>
  import { whenIdleOrInteract } from '../scripts/idle';
  const ok = !matchMedia('(prefers-reduced-motion: reduce)').matches
          && !(navigator as any).connection?.saveData
          && document.querySelector('[data-motion]');
  const boot = () => whenIdleOrInteract(() =>
    import('../scripts/motion').then((m) => m.init()).catch(() => {}));  // decoration: fail silently (deploy skew → 404 chunk)
  if (ok) (document as any).prerendering ? document.addEventListener('prerenderingchange', boot, { once: true }) : boot();
</script>
```

### 5.2 GSAP and Lenis rules (INP, accessibility)

- **Lenis only on fine pointers:**
  - Set `matchMedia('(pointer: fine)')`. Touch devices keep native scroll (`syncTouch: false` is the default).
  - `anchors: true`, `stopInertiaOnNavigate: true`, `autoRaf: false`, driven by `gsap.ticker`.
  - Use `data-lenis-prevent` on any nested scroller, such as a modal or a long table.
  - `respectReducedMotion` defaults to true in 1.3.30 [verified, README]. We also don't load the tier at all under reduced motion.
- **Stop the loop when idle.** Lenis plus the GSAP ticker keeps a permanent rAF loop. Pause it in two cases:
  - On `visibilitychange`.
  - When no ScrollTrigger is active, via `lenis.stop()`/`start()` in its `isStopped` handling.
- **Use `gsap.matchMedia()`** for breakpoint and reduced-motion variants. `ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })`.
- **Animate only `transform`, `opacity`, `clip-path` and `filter`.** Never start a first-viewport element at `opacity: 0`. Doc 10 measured `NO_FCP`; use `autoAlpha: 0.01` or a `clip-path` reveal.
- **Chunk `init()`** with `scheduler.yield()` between groups of ScrollTriggers.
  - Support: Chrome 129+, Firefox 142+; not Safari, so fall back to `setTimeout(0)` [verified].
  - The PoC init took 25–36 ms at 4× CPU; real pages with 20–40 triggers will take longer.
- **SplitText:**
  - Run it after fonts load (`document.fonts.ready`) to avoid reflow.
  - Keep the original text in the DOM: it adds `aria-label` and `aria-hidden` on its spans. Verify with axe.
- **Dynamic-import failures must be silent.**
  - A tab opened before a deploy can request a hashed chunk that no longer exists.
  - Since Astro 5.15, Netlify skew protection is used by the adapter for on-demand routes [verified, Netlify docs]. Static `_astro` files from older deploys are not guaranteed.

### 5.3 WebGL signature

- **Library:**
  - Raw WebGL2 (0.36 KB br) for a full-screen fragment shader.
  - OGL (10.9 KB br) if we need meshes, textures and render targets.
  - Never three.js for this (109.7 KB br minimum) [measured].
- **Run it off the main thread** with `canvas.transferControlToOffscreen()` and a module Worker.
  - Support: Chrome 69, Firefox 105, Safari 16.4 [verified, BCD].
  - Fallback: the static poster only. Do not fall back to main-thread rendering on low-end phones.
  ```ts
  // src/scripts/webgl/mount.ts (loaded by tier 2)
  const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-gl]');
  if (canvas && 'transferControlToOffscreen' in canvas) {
    const off = canvas.transferControlToOffscreen();
    const worker = new Worker(new URL('./gl.worker.ts', import.meta.url), { type: 'module' });
    worker.postMessage({ canvas: off, dpr: Math.min(devicePixelRatio, 1.5), w: canvas.clientWidth, h: canvas.clientHeight }, [off]);
    new IntersectionObserver(([e]) => worker.postMessage({ paused: !e.isIntersecting })).observe(canvas);
    document.addEventListener('visibilitychange', () => worker.postMessage({ paused: document.hidden }));
    new ResizeObserver(([e]) => worker.postMessage({ w: e.contentRect.width, h: e.contentRect.height })).observe(canvas);
  }
  ```
- **Markup and first frame:**
  - `<canvas data-gl aria-hidden="true">` sits over a CSS-gradient or AVIF poster that matches the shader's first frame.
  - The H1 stays the LCP element.
  - Worker scripts fall under `script-src 'self'` unless `worker-src` is set, so CSP needs nothing extra [inferred: verify in the batch audit].
- **WCAG 2.2.2 Pause, Stop, Hide (AA):**
  - Any auto-moving content that lasts more than 5 s next to other content needs a pause mechanism. This applies even when it is decorative.
  - Ship a visible "Pause motion" toggle in the header or footer: a `<button aria-pressed>` stored in `localStorage`.
  - It stops the shader, ScrollTrigger scrubbing and the Lenis smoothing.
  - It is also good craft for an Awwwards jury.

---

## 6. Image pipeline

### 6.1 Settings

```js
// astro.config.mjs (excerpt)
image: {
  breakpoints: [640, 828, 1080, 1280, 1668, 2048],       // trimmed from 8 defaults → fewer encodes
  responsiveStyles: false,                                // we ship our own 3-line img CSS instead of 2.2 KB/page
  service: { config: { avif: { effort: 4 }, webp: { effort: 4 } } },
},
cacheDir: './.cache/astro',                               // persisted by the Netlify build plugin in §10.4
```

```astro
<Picture src={hero} alt="…" formats={['avif']} fallbackFormat="webp" layout="constrained"
  width={1200} sizes="(min-width: 1024px) 50vw, 100vw" quality={55} priority />
```

### 6.2 Rules

1. **Format.** Use AVIF with a WebP fallback; WebP is universal in 2026, so skip the JPEG `<img>` fallback.
   - Two formats instead of three cut the encode count by a third.
   - AVIF was 46% smaller than WebP at every width [measured].
2. **LCP image** (only if the design needs a photo as the LCP element; a text hero is preferred, doc 10 §4.2):
   - `priority` on one image.
   - The image is in the HTML, not a CSS background.
   - Mobile candidate ≤ 30 KB; the PoC's 750w was 14 KB.
   - Never lazy-loaded, never faded from 0.
3. **Below the fold:** Astro's default `loading="lazy" decoding="async"`, explicit dimensions and `object-fit: cover`.
4. **Source masters:**
   - ≥ 2400 px wide, sRGB.
   - Strip GPS EXIF from job photos (doc 04 §7.4).
   - Store in `src/assets/img/**`, or `src/assets/uploads/**` for admin uploads (doc 09).
5. **Icons and illustrations:**
   - Inline SVG components. Astro SVG imports are stable.
   - Optionally `experimental.svgOptimizer: svgoOptimizer()` (6.2+).
   - No icon font.
6. **Video:** avoid a hero video on mobile. If used on desktop, use a poster image, `preload="none"`, ≤ 1.5 MB AV1/H.264, start on interaction, plus a pause control (WCAG 2.2.2).

### 6.3 OG images (build time)

- The endpoint `src/pages/og/[...slug].png.ts` uses `getStaticPaths()` over the same collections as the pages. It renders `satori` → `@resvg/resvg-js` with static Inter 400/700 `.woff` files.
  - satori does not take woff2.
  - Use the brand display face as a static TTF/WOFF instance if its licence allows.
- Each page sets `og:image` (absolute), `og:image:width=1200` and `og:image:height=630`. Filter `/og/` out of the sitemap.
- Cost: about 40 ms and 22 KB per image [measured]. PNG is fine for flat graphics; mozjpeg only saved 18%.
- Doc 05 says Google doesn't use OG tags for ranking. They exist for link previews in iMessage, WhatsApp, Nextdoor and Facebook.

### 6.4 Why not Netlify Image CDN

The adapter's default (`imageCDN: true`) transforms on demand at `/.netlify/images` and negotiates the format [verified, Netlify docs]. We still prefer build time:
- Output is deterministic and can be audited locally with Lighthouse before deploy.
- There is no first-request transform latency right after each deploy, when PSI tests usually run.
- It is identical on Cloudflare (Appendix A).
- Doc 10 §4.8 reached the same conclusion.

The cost of build time is encode time, so the cache in §10.4 is mandatory.

---

## 7. Fonts

1. **Families:**
   - At most 2, preferably 1 variable display face plus the system UI stack for body text.
   - Each extra family costs about 20–30 KB and a preload decision.
2. **Subset at source:**
   - Run `scripts/subset-fonts.mjs` with `subset-font` (HarfBuzz WASM).
   - Charset: Basic Latin plus `– — ‘ ’ “ ” • … © ® ™ ° × → ←`, NBSP, thin space, and `é ñ Ñ` for "Peñasquitos".
   - Clamp variable axes to the weights the design uses.
   - Measured on Inter: 48.3 → 30.7 KB (glyphs), then **23.2 KB** with `wght` 400–800.
   - **Check that the font licence allows self-hosting and subsetting.** OFL fonts do. Many foundry web licences do too, but restrict modification.
3. **Astro Fonts API, local provider:**
   ```js
   fonts: [{ provider: fontProviders.local(), name: 'Display', cssVariable: '--font-display',
     options: { variants: [{ src: ['./src/assets/fonts/display-var-sub.woff2'], weight: '400 800', style: 'normal' }] },
     fallbacks: ['sans-serif'] }],
   ```
   ```astro
   <Font cssVariable="--font-display" preload />
   ```
   The generated output [measured]:
   - an `@font-face` with `font-display: swap`;
   - a hashed file under `/_astro/fonts/`;
   - a `<link rel="preload" as="font" crossorigin>`;
   - a fallback face `"Display-… fallback: Arial"` with `size-adjust: 107.1194%; ascent-override: 90.4365%; descent-override: 22.518%`.
4. **Preload only the face used by the hero H1.** Secondary faces use `font-display: optional`, which never shifts.
5. **[inferred] Android caveat:** the metric fallback targets `local("Arial")`. Android does not ship Arial, so the swap there goes from Roboto, without overrides. Watch field CLS on Android through the RUM beacon. If CLS appears, add a second fallback family.
6. **Never** load Google Fonts `<link>` or `@import`. Doc 10 measured +300 ms FCP.

---

## 8. CSS architecture ("critical CSS" by construction)

- **Scoped `<style>` in Astro components plus a small global layer.** Astro then emits, per page, only the CSS of the components that page uses. `inlineStylesheets: 'always'` puts all of it in `<head>`, so all of the page's CSS is critical CSS and there is no render-blocking request.
  - The preview loses 110 ms to its render-blocking CSS (doc 10).
  - No Critters or Beasties step is needed.
- **Budget: ≤ 12 KB br inline CSS per page.**
  - If a template exceeds it, move rarely used component CSS (e.g. the form step-2 UI) behind a JS-loaded stylesheet, or simplify.
  - Inlining means no cross-page CSS cache. At about 10 KB br that is cheaper than one extra mobile RTT (about 150 ms simulated).
- **Tokens in `src/styles/tokens.css`** as custom properties: colour, type scale with `clamp()`, spacing, radii, motion durations and easing.
- **Layers:** `@layer reset, tokens, base, components, utilities;`.
- **Modern CSS that is now Baseline** [verified, caniuse]:
  - native nesting (93% of usage);
  - container queries (96%);
  - `:has()` (96%);
  - `text-wrap: balance` for headings (89%);
  - `content-visibility`.
- **Tailwind is optional.** v4.3.5 through `@tailwindcss/vite` works with Astro 7, but it emits one global sheet scanned from all files. With `inlineStylesheets: 'always'` every page then inlines the whole utility set. Hand-authored scoped CSS fits an Awwwards-grade bespoke design and the per-page budget better [inferred].
- **CLS rules** (doc 10 §4.4):
  - Fixed-height sticky header.
  - Reserve the promo banner's space at build time.
  - Explicit media dimensions.
  - No late-injected UI.

---

## 9. SEO plumbing

### 9.1 `<head>` template (order matters)

1. `<meta charset>`
2. viewport
3. `<title>` (from data, ≤ 60 chars per doc 04)
4. meta description
5. canonical
6. robots (non-production only)
7. OG/Twitter
8. icons
9. `<Font preload>`
10. speculation rules
11. JSON-LD
12. inline CSS (Astro places it)

All of this lives in one `src/components/seo/Head.astro` that takes a typed `seo` prop.

### 9.2 Canonical and indexing

- Canonical is `new URL(Astro.url.pathname, Astro.site)`: absolute, with a trailing slash, no query string. Set `site` to the production origin so deploy previews also point canonicals at production.
- Robots by `process.env.CONTEXT`. Netlify sets `production`, `deploy-preview`, `branch-deploy` or `dev`.
  - Production: no robots meta.
  - Everything else: `<meta name="robots" content="noindex, nofollow">`.
- `robots.txt` comes from an endpoint (`src/pages/robots.txt.ts`):
  - Production: `Allow: /`, `Disallow: /admin/` and `/api/`, plus the `Sitemap:` line.
  - Previews: also `Allow`, so crawlers can **see** the noindex. A `Disallow: /` would hide it.
  - (The PoC used `Disallow` for previews; change that.)

### 9.3 Sitemap

```js
sitemap({
  filter: (p) => !/\/(admin|api|og|thanks)\//.test(p),
  namespaces: { news: false, video: false, image: false, xhtml: false },   // default output declares all four [measured]
  serialize: (item) => ({ ...item, lastmod: lastmodByUrl.get(item.url) }), // from data `updatedAt`, set by the admin on publish
}),
```

- Skip `changefreq` and `priority`; Google ignores them.
- `lastmod` must be truthful: per-entity `updatedAt`, not the build time.
- The 404 page is excluded automatically [measured].
- A post-build check asserts that every sitemap URL:
  - exists in `dist`;
  - has a self-canonical;
  - has no `noindex`;
  - is linked from at least one other page (no orphans).

### 9.4 404

- `src/pages/404.astro` becomes `dist/404.html`. Netlify serves it with status 404 (observed on the preview).
- Content: an H1, the phone CTA, links to `/services/`, `/brands/` and `/service-areas/`, and search-intent shortcuts.
- No canonical, not in the sitemap.

### 9.5 Structured data

- One `@graph` per page, built by `src/lib/schema/*.ts` and typed with `schema-dts`. Stable `@id`s: `{site}/#business`, `{url}#webpage`, `{url}#breadcrumb`, `{url}#service`.
- Content follows doc 05 §3: `HomeAndConstructionBusiness`/`HVACBusiness` with NAP from `business.json`, `areaServed` cities, licences, hours.
- Output through `<script type="application/ld+json" is:inline set:html={json}>`. Escape `<` as `<`.
- Data blocks are not blocked by CSP [measured].
- Validate in CI with a JSON parse and required-property assertions per page type. Spot-check with Google's Rich Results Test on the deploy preview.

### 9.6 Other

- `/llms.txt` (doc 10 §4.12) is generated from the same collections. That keeps it in sync with the pages.
- **hreflang is not needed** (English only). If a Spanish edition ever ships, use Astro `i18n` routing with an `/es/` prefix and the sitemap's `i18n` option to emit alternates.
- **Breadcrumbs:** visible `<nav aria-label="Breadcrumb">` plus `BreadcrumbList`, derived from the route table.
- **Internal links are generated from data relations:**
  - service ↔ brands that service the product;
  - service ↔ symptoms/guides;
  - brand ↔ error-code libraries;
  - city ↔ jobs and brands seen there.
- Use descriptive anchors only. Lighthouse flags "learn more".

### 9.7 Redirects (prototype → new URLs, doc 04 §6.10)

Facts:
- Netlify's CDN normalizes trailing slashes **before** redirect matching, so `/x` and `/x/` hit the same rule [Netlify support guide].
- Netlify splats only work as a trailing `*`, so `/*.html` is not a valid pattern.
- `:placeholder` matches whole path segments only (doc 04).

So:
- `scripts/gen-redirects.mjs` (prebuild) reads `src/content/site/redirects.json`, plus the area and service lists that the prototype's `/{city}-{service}-repair` URLs derive from.
- It writes **`public/_redirects`** with explicit lines for both `/old` and `/old.html` forms. That is about 2 × 200 lines.
- Astro copies the file to `dist/`. The adapter **appends** its own rules after it [verified in adapter source], and Netlify reads top to bottom, so these hand-written rules win.
- Use Astro's `redirects` config only for a few clean extensionless moves. It writes `/old.html/` for `.html` keys [measured].
- Redirect rules never shadow an existing file (no `!` force), so a mistaken rule cannot hide a real page.

Example output:
```
/san-diego              /                                301
/refrigerator           /refrigerator-repair/            301
/refrigerator.html      /refrigerator-repair/            301
/la-jolla-refrigerator-repair       /service-areas/la-jolla/   301
/la-jolla-refrigerator-repair.html  /service-areas/la-jolla/   301
/ac-repair              /services/                       302   # until the HVAC wave ships (doc 04)
```

---

## 10. Netlify configuration

### 10.1 `netlify.toml`

```toml
[build]
  command = "npm run build"          # = gen-redirects → astro check → astro build → postbuild checks (§15)
  publish = "dist"

[build.environment]
  NPM_FLAGS = "--no-audit --no-fund"
  # Node comes from .nvmrc (22.23.5): Astro 7 needs >= 22.23.4

[[plugins]]
  package = "/netlify/plugins/astro-cache"   # §10.4

[context.production.environment]
  PUBLIC_SITE_ENV = "production"
```

### 10.2 `public/_headers` (static; the adapter adds CSP and `/_astro/*` immutable)

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin
/og/*
  Cache-Control: public, max-age=86400
/favicon.ico
  Cache-Control: public, max-age=604800
/admin/*
  X-Robots-Tag: noindex, nofollow
```

- **HSTS.** The preview on `*.netlify.app` already sends `strict-transport-security: max-age=31536000; includeSubDomains; preload` (observed). Add `Strict-Transport-Security: max-age=63072000; includeSubDomains` for the custom domain once every subdomain is HTTPS. Submit to the preload list only deliberately.
- **Context.** `_headers` cannot vary by deploy context (doc 10). The preview noindex therefore comes from the meta tag (§9.2).

### 10.3 CSP

- Astro emits `script-src` and `style-src` with hashes, plus `font-src 'self'` from the Fonts API [measured].
- Add through `security.csp.directives`:
  ```js
  directives: ["default-src 'self'", "img-src 'self' data:", "connect-src 'self'",
               "form-action 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'none'"]
  ```
- `frame-ancestors` only works because the adapter sends CSP as a header. A `<meta>` CSP ignores it, so we also keep `X-Frame-Options`.
- If doc 09's Turnstile is used, add `https://challenges.cloudflare.com` to `scriptDirective.resources` and `frame-src`, on form pages only if possible.
- Rule: **no `is:inline` executable scripts.** Use processed `<script>` (hashed automatically) or add a config hash (§3.4).

### 10.4 Persist Astro's image cache between builds

Netlify does not keep `node_modules/.astro` reliably. One forum report saw images re-encoded on every deploy until that folder was cached through a plugin. A 6-line local build plugin is clearer than the unmaintained `netlify-plugin-cache@1.0.3` (last published 2022):

```js
// netlify/plugins/astro-cache/index.js   (+ manifest.yml: "name: astro-cache")
const DIR = '.cache/astro';                       // = astro cacheDir (§6.1)
export const onPreBuild  = async ({ utils }) => { await utils.cache.restore(DIR); };
export const onPostBuild = async ({ utils }) => { await utils.cache.save(DIR); };
```

[inferred] To verify, the second deploy's log should show "reused cache entry" for every image, as the PoC rebuild did.

### 10.5 Credits (doc 09 §2.1 has the full plan discussion) [verified]

| Item | Cost |
|---|---|
| Production deploy | 15 credits |
| Deploy previews and branch deploys | 0 |
| Bandwidth | 20 credits per GB |
| Web requests | 2 credits per 10k |
| Netlify Forms submissions | **free (unlimited)** |
| Compute | 10 credits per GB-hour |

- **Plans:** Free has 300 credits/month as a **hard limit; the whole account pauses** when it runs out. Personal has 1,000.
- **Estimate** [inferred]: 5,000 visits/month × about 3 pages × about 60 KB (including speculative loads) ≈ 0.9 GB ≈ 18 credits. Deploys dominate the bill, not traffic.

### 10.6 Things only a real deploy can confirm

`netlify serve` 27.23.0 was tried here. It did not apply the adapter's `/_astro/*` cache header, ignored the `Content-Type` override, and returned 500 for redirects offline. So the first deploy preview must be checked with a `curl -sI` script:

| URL | Expect |
|---|---|
| `/` | 200; `content-security-policy` containing the speculation hash; no robots meta in production |
| `/refrigerator-repair` | 301 → `/refrigerator-repair/` |
| `/brands/sub-zero/` | 200; CSP header present. Also check one static page like `/about/`, because of the slash difference in §3.4 |
| `/_astro/<any>.js` | `cache-control: public, max-age=31536000, immutable` |
| `/refrigerator.html`, `/la-jolla-refrigerator-repair` | 301 to the new URLs |
| `/nope/` | 404 with the custom page |
| `/robots.txt`, `/sitemap-index.xml` | 200 |

### 10.7 Repair-request form: two compatible options

The form is a plain Astro component in the static HTML: labels, `autocomplete`, `type="tel"`, ZIP `inputmode="numeric"`, and an optional photo `input type=file accept="image/*" capture="environment"`. It works with JavaScript off.

**A. Netlify Forms (launch fallback, zero backend).**
- Markup: `<form name="repair-request" method="POST" data-netlify="true" netlify-honeypot="company" action="/thanks/">` with a visually hidden `company` field.
- Netlify injects `form-name` at deploy time and filters with Akismet.
- Submissions are free under credit plans.
- Uploads: 8 MB max per request, one file per field, 30 s timeout [verified].
- Notifications: email from the Netlify UI, or a `submission-created` event function that pushes to Telegram.
- Caveats:
  - Netlify itself recommends extra measures (VGS) for PII.
  - No reCAPTCHA: it injects third-party script and cookies.

**B. Own endpoint `POST /api/lead` (doc 09 §8, the target).** Same field names, so switching is one `action` attribute change. It adds:
- rate limiting;
- Turnstile on interaction;
- a Postgres inbox;
- multi-channel alerts.

---

## 11. Data model

### 11.1 Collections (`src/content.config.ts`)

All entities live in Git as JSON or Markdown and are validated by Zod 4 at build. The same schemas are used by the admin before it commits (doc 09 §6.2). File paths follow doc 09: `src/content/site/*.json`.

```ts
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const status = z.enum(['draft', 'review', 'published']);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const seo = z.object({ title: z.string().max(60), description: z.string().max(160), h1: z.string() });
const md = z.string();                                             // Markdown, rendered with raw HTML disabled

const services = defineCollection({ loader: file('src/content/site/services.json'), schema: z.object({
  name: z.string(), navLabel: z.string(), category: z.enum(['appliance', 'hvac']),
  appliances: z.array(z.enum(['refrigerator','freezer','ice-maker','wine-cooler','washer','dryer','dishwasher',
    'oven','range','cooktop','rangetop','microwave','warming-drawer','ac','heat-pump','mini-split','furnace'])),
  requiresLicense: z.enum(['bhgs', 'cslb']),                       // hvac → cslb: blocked until licence fact exists (doc 04/05)
  seo, intro: md, sections: z.array(z.object({ h2: z.string(), body: md })),
  symptoms: z.array(reference('symptoms')).default([]), faqs: z.array(reference('faqs')).default([]),
  priceFromCents: z.number().int().nullable().default(null),       // CLIENT FACT; null → "[CLIENT FACT]" placeholder in preview
  heroImage: z.string().optional(), order: z.number().int(), status, wave: z.number().int().min(0).max(4),
  updatedAt: z.coerce.date(),
}) });

const brands = defineCollection({ loader: file('src/content/site/brands.json'), schema: z.object({
  name: z.string(), tier: z.enum(['luxury', 'premium', 'standard']), parent: reference('brands').optional(), // Monogram → GE
  products: z.array(z.object({ service: reference('services'), modelFamilies: z.array(z.string()).default([]),
    notes: md.optional(), ownPage: z.boolean().default(false) })),   // ownPage → /brands/{b}/{product}-repair/ (gate §11.2)
  errorCodeLibraries: z.array(reference('errorCodes')).default([]),
  authorized: z.boolean().default(false),                          // must stay false unless documented (doc 05 §5.7)
  seo, intro: md, status, updatedAt: z.coerce.date(),
}) });

const areas = defineCollection({ loader: file('src/content/site/areas.json'), schema: z.object({
  name: z.string(), kind: z.enum(['city', 'community', 'neighborhood']), parent: reference('areas').optional(),
  zips: z.array(z.string().regex(/^9[12]\d{3}$/)), wikidata: z.string().regex(/^Q\d+$/).optional(),
  tier: z.enum(['primary', 'secondary', 'boundary']),
  local: z.object({                                                 // doc 04 §7.4 unique blocks
    water: z.object({ supplier: z.string(), hardness: z.string(), sourceUrl: z.string().url() }).array().min(1),
    climateZone: z.string(), coastal: z.enum(['coastal', 'near-coastal', 'inland', 'mixed']),
    housing: md, access: md.optional(), qa: z.array(reference('faqs')).default([]),
  }).optional(),
  seo: seo.optional(), status, updatedAt: z.coerce.date(),
}) });

const symptoms = defineCollection({ loader: file('src/content/site/symptoms.json'), schema: z.object({
  title: z.string(), appliance: z.string(), service: reference('services'),
  causes: z.array(z.object({ cause: z.string(), diy: md.optional(), part: z.string().optional(),
    risk: z.enum(['diy-safe', 'caution', 'pro-only']) })),
  brands: z.array(reference('brands')).default([]), guide: reference('guides').optional(), status,
}) });

const errorCodes = defineCollection({ loader: glob({ pattern: '*.json', base: 'src/content/error-codes' }), schema: z.object({
  brand: reference('brands'), appliance: z.string(), seo,
  codes: z.array(z.object({ code: z.string(), meaning: z.string(), checks: md, part: z.string().optional(),
    proOnly: z.boolean() })), status, updatedAt: z.coerce.date(),
}) });

const guides = defineCollection({ loader: glob({ pattern: '**/*.md', base: 'src/content/guides' }), schema: z.object({
  seo, kind: z.enum(['symptom', 'cost', 'decision', 'local']), services: z.array(reference('services')),
  brands: z.array(reference('brands')).default([]), reviewedBy: reference('technicians').optional(),
  status, publishedAt: z.coerce.date(), updatedAt: z.coerce.date(),
}) });

const jobs = defineCollection({ loader: file('src/content/site/jobs.json'), schema: z.object({   // anonymised job log = proof
  month: z.string().regex(/^\d{4}-\d{2}$/), area: reference('areas'), brand: reference('brands'),
  service: reference('services'), modelFamily: z.string().optional(), symptom: reference('symptoms').optional(),
  errorCode: z.string().optional(), finding: z.string(), fix: z.string(), visits: z.number().int().min(1),
  photos: z.array(z.string()).default([]),                         // GPS stripped; no faces / house numbers
  technician: reference('technicians').optional(), consent: z.literal(true),
}) });

// faqs, reviews (sourceUrl required unless 'direct'), technicians (Person), pricing, promo, business, redirects:
// as in doc 09 §6.2, plus `updatedAt` on each. business.json fields are nullable = "not yet known".
export const collections = { services, brands, areas, symptoms, errorCodes, guides, jobs /*, faqs, reviews, … */ };
```

**Relations at a glance:**

```
services ─┬─< symptoms >── guides
          ├─< faqs
brands ───┼─ products[].service ──> services
          ├─< errorCodes
areas ────┼─< jobs >── brands, services, symptoms, technicians
          └─ local.{water, climate, housing, access, qa}
reviews ──> area?, service?   (display only; no self-serving review markup, doc 05 §2.4)
business (singleton) ─ facts used site-wide (NAP, licences, fee, warranty, hours)
```

### 11.2 Route generation and publish gates

Each dynamic route's `getStaticPaths()` filters through one function, `src/lib/gates.ts`. A page exists only if its gate passes. A gate failure in preview renders a red "gate failed: reason" banner; in production the page is not generated.

| Template (file) | URL | Gate | Launch count (doc 04 §8) |
|---|---|---|---|
| `pages/index.astro` | `/` | Business facts complete (§11.3) | 1 |
| `pages/[service].astro` | `/refrigerator-repair/` … | `published` and (`category !== 'hvac'` or `business.licenses.cslb`) | 7–8 |
| `pages/brands/[brand].astro` | `/brands/sub-zero/` | `published`; ≥ 1 product; `authorized` claim only with proof | 13 |
| `pages/brands/[brand]/[product].astro` | `/brands/samsung/washer-repair/` | `ownPage`, ≥ 3 job write-ups for that brand×product, and the doc 04 §6.9 demand condition | 0 |
| `pages/service-areas/[city].astro` | `/service-areas/la-jolla/` | doc 04 §7.4: ≥ 3 jobs, ≥ 2 photos, ≥ 2 reviews from that area, `local` block present, ≥ 600 main words, similarity ≤ 0.30 (§12.3) | 10 |
| `pages/service-areas/[city]/[service].astro` | `/service-areas/poway/ac-repair/` | doc 04 §7.6 (GSC ≥ 100 impressions/month for 3 months, ≥ 5 jobs…) | 0 |
| `pages/guides/[...slug].astro` | `/guides/dishwasher-not-draining/` | `published` | 0 (wave 2: 24) |
| `pages/guides/error-codes/[library].astro` | `/guides/error-codes/lg-washer/` | `published`, ≥ 5 codes | 0 (wave 2) |
| Hubs: `services/`, `brands/`, `service-areas/`, `guides/` | — | ≥ 1 child published | 3–4 |
| `pages/appliance-repair-cost/index.astro` | — | `business.diagnosticFee` known | 1 |
| `pages/og/[...slug].png.ts`, `robots.txt.ts`, `llms.txt.ts`, `404.astro` | — | Derived | — |

### 11.3 Facts guard: placeholders can never reach production

```ts
// src/lib/facts.ts
import business from '../content/site/business.json';
const PROD = process.env.CONTEXT === 'production';
export function fact<K extends keyof typeof business>(key: K) {
  const v = business[key];
  if (v === null || v === undefined || v === '') {
    if (PROD) throw new Error(`Client fact "${String(key)}" is missing — production build blocked.`);
    return `[CLIENT FACT: ${String(key)}]`;                       // visible in previews, by design
  }
  return v as NonNullable<typeof v>;
}
```

A second line of defence: `scripts/check-placeholders.mjs` fails a production build if any `dist/**/*.html` contains any of:
- `[CLIENT FACT`
- `[PLACEHOLDER`
- `lorem ipsum`
- `example.com`
- `(000)`

---

## 12. Project folder structure

This merges with doc 09 §5.2. Admin paths are unchanged.

```
.
├─ .nvmrc                          # 22.23.5
├─ astro.config.mjs                # §2, §6.1, §7, §9.3, §10.3
├─ netlify.toml                    # §10.1
├─ package.json  package-lock.json  tsconfig.json (extends "astro/tsconfigs/strictest")
├─ netlify/
│  ├─ functions/                   # lead.mts, t.mts, … (doc 09 §7)
│  └─ plugins/astro-cache/         # index.js + manifest.yml (§10.4)
├─ public/
│  ├─ _headers                     # §10.2 (hand-written)
│  ├─ _redirects                   # GENERATED by scripts/gen-redirects.mjs (git-ignored)
│  ├─ favicon.ico  favicon.svg  apple-touch-icon.png  site.webmanifest(minimal, public)
│  └─ admin/                       # doc 09 PWA files
├─ scripts/
│  ├─ gen-redirects.mjs            # prebuild
│  ├─ subset-fonts.mjs             # manual, when fonts change; output committed to src/assets/fonts/
│  ├─ check-placeholders.mjs       # postbuild (production)
│  ├─ check-public-js.mjs          # postbuild (doc 09 §12)
│  ├─ check-budgets.mjs            # postbuild: HTML/CSS/JS/font/image bytes per page (§14)
│  ├─ check-seo.mjs                # postbuild: canonical/sitemap/noindex/orphans/JSON-LD parse (§9.3, §9.5)
│  ├─ doorway-lint.mjs             # postbuild: shingle similarity per template (§12.3)
│  └─ lh-batch.mjs                 # Lighthouse batch (doc 10 §5.3)
├─ src/
│  ├─ content.config.ts            # §11.1
│  ├─ content/
│  │  ├─ site/                     # business services brands areas symptoms faqs reviews pricing promo jobs technicians redirects (.json)
│  │  ├─ error-codes/              # lg-washer.json, sub-zero.json, …
│  │  └─ guides/                   # *.md (wave 2)
│  ├─ assets/
│  │  ├─ img/                      # master photos ≥ 2400 px
│  │  ├─ uploads/                  # admin uploads (doc 09)
│  │  └─ fonts/                    # subset woff2 (+ static woff for satori)
│  ├─ components/
│  │  ├─ seo/                      # Head.astro, JsonLd.astro, Breadcrumbs.astro
│  │  ├─ ui/                       # Button, Link, Icon (inline SVG), Media (Picture wrapper), MotionToggle
│  │  ├─ sections/                 # Hero, ServiceGrid, BrandWall, JobLog, LocalFacts, Faq, CtaBand, AreaMap(static), Reviews
│  │  └─ forms/                    # RepairRequestForm.astro (+ enhance.ts loaded on focus)
│  ├─ layouts/                     # Base.astro, Page.astro, Guide.astro
│  ├─ lib/
│  │  ├─ facts.ts  gates.ts  routes.ts  links.ts  seo.ts  speculation.mjs
│  │  └─ schema/                   # graph builders per page type (schema-dts)
│  ├─ scripts/                     # client: idle.ts, motion.ts, webgl/{mount.ts, gl.worker.ts, shaders/*.glsl}, beacon.ts
│  ├─ styles/                      # tokens.css, base.css, layers.css
│  └─ pages/                       # §11.2 table + admin/** + api/** (doc 09)
└─ tests/
   ├─ unit/                        # vitest: gates, facts, schema builders, redirects generator
   └─ e2e/                         # Playwright + @axe-core/playwright: keyboard, forms, menu, reduced-motion, no console errors
```

### 12.3 Doorway lint (CI)

`scripts/doorway-lint.mjs` works per template folder:
1. Take the `<main>` text and mask city, sub-area and brand names.
2. Build the set of 5-word shingles.
3. Compute the Jaccard similarity of every pair.
4. Fail the build above the doc 04 limit, 0.30 for city pages.

The PoC version, 30 lines, flagged the prototype's city×service template at 62% [measured, §3.4].

### 12.4 Scale headroom

6,000 synthetic pages built in about 11 s [measured], so `experimental.incrementalBuild` and `parallelPrerender` are not needed. Revisit only if images per build grow into the hundreds without the cache.

---

## 13. Accessibility: WCAG 2.2 AA plan

Legal context (ADA Title III, California Unruh) is in doc 05 §5.6. Lighthouse a11y 100 is necessary but nowhere near sufficient: axe catches roughly a third of issues, so manual checks are planned too.

| WCAG 2.2 SC | Risk in this design | Implementation |
|---|---|---|
| 1.4.3 Contrast (AA) | Text over photos, gradients or WebGL; grey captions | Tokens are checked at ≥ 4.5:1. Text over imagery always sits on a solid or scrim layer. Check the **final** animation state (doc 10). |
| 1.4.10 Reflow / 1.4.12 Text spacing | Display type with `clamp()` | No fixed-height text boxes; test at 320 px and 200% zoom |
| 2.1.1 Keyboard / 2.4.3 Focus order | Custom menus, Lenis | Use `popover`, `details` and `dialog`. Lenis leaves keyboard scrolling native; test Space, PageDown and Tab. |
| **2.2.2 Pause, Stop, Hide (A)** | WebGL ambient motion, marquee brand strips, auto carousels | A "Pause motion" toggle stops all auto motion. No auto-rotating carousels. Marquees stop on hover and focus and through the toggle. |
| 2.3.1 Three flashes | Shaders | No full-field flashing; cap luminance change rate |
| 2.3.3 Animation from interactions (AAA, honoured anyway) | Scroll choreography | `prefers-reduced-motion: reduce` means: no Lenis, no ScrollTrigger scrub, no view transitions, no WebGL motion (static poster) |
| 2.4.1 Bypass blocks | Long header | A "Skip to content" link as the first focusable element. Native anchor jump; don't let Lenis intercept it. |
| **2.4.11 Focus not obscured (AA, new)** | Sticky header, sticky "Call" bar on mobile | `scroll-padding-top` (and bottom) equal to the sticky bar heights. Focused fields are never under the bar. |
| 2.4.7 Focus visible | Designer resets | `:focus-visible` ring token at ≥ 3:1 against adjacent colours |
| **2.5.7 Dragging movements (AA, new)** | Before/after sliders, draggable galleries | A button or keyboard alternative for every drag |
| **2.5.8 Target size minimum (AA, new)** | Footer links, chips, inline nav | ≥ 24×24 CSS px or enough spacing. The PoC failed `target-size` until list links got 8 px padding [measured]. |
| 3.2.6 Consistent help (A, new) | Phone, text and form CTAs | The same contact mechanisms in the same relative place on every page (header CTA plus footer block) |
| 3.3.1–3.3.3 Errors | Lead form | Visible text errors linked through `aria-describedby`; `:user-invalid` styling; server errors re-render with values kept |
| **3.3.7 Redundant entry (A, new)** | Multi-step form | Never ask twice for ZIP or phone. Carry step-1 values forward. |
| 3.3.8 Accessible authentication (AA, new) | Admin only (doc 09) | Passkeys, and password-manager friendly |
| 4.1.2 Name, role, value | Icon buttons, canvas | `aria-label` on icon buttons; `aria-hidden="true"` on the decorative canvas; `aria-pressed` on the motion toggle |

**Tests:**
- Run `@axe-core/playwright` 4.14.1 on every template with tags `wcag2a, wcag2aa, wcag21aa, wcag22aa`. Run it twice: with reduced motion emulated, and after all animations finish.
- A Playwright keyboard-only flow: skip link → menu → form submit.
- Manual passes:
  - VoiceOver on iOS Safari (most local homeowners are on iPhones [inferred]);
  - TalkBack on Android Chrome;
  - NVDA on Firefox, once per release.

---

## 14. Performance budget

These are hard limits checked by `scripts/check-budgets.mjs` on `dist/`, plus Lighthouse CI on deploy previews. The "PoC" column shows what the skeleton measured. Doc 02's competitive bar is SD High-End: 126–273 KB, 6 KB JS, LCP 1.1–1.5 s.

| Metric (per page, mobile unless stated) | Budget | PoC [measured] | Where enforced |
|---|---|---|---|
| HTML transfer (br) | ≤ 30 KB; guides ≤ 45 KB | 1.3–1.9 KB (skeleton) | check-budgets |
| Inline CSS (br) | ≤ 12 KB | ≈ 1.5 KB | check-budgets |
| Render-blocking requests | 0 | 0 | Lighthouse `render-blocking-insight` |
| JS executed before `load` (br) | ≤ 2 KB (idle loader + beacon) | 1.0 KB | check-public-js |
| JS lazy, motion tier (br) | ≤ 50 KB, after idle or interaction | 45.0 KB | check-budgets (chunk size) |
| JS lazy, WebGL tier (br) | ≤ 15 KB + ≤ 100 KB textures | n/a (raw 0.36 KB / OGL 10.9 KB) | check-budgets |
| Fonts | 1 preloaded ≤ 25 KB; ≤ 2 files ≤ 50 KB total | 23.2 KB | check-budgets |
| LCP image (if any) | ≤ 30 KB at mobile width; ≤ 60 KB desktop | 14–15 KB | check-budgets (srcset candidate sizes) |
| Total first-view transfer | ≤ 150 KB (target); 250 KB hard cap (doc 02) | 42 KB | Lighthouse `total-byte-weight` |
| Requests, first view | ≤ 10 | 5 | Lighthouse |
| Third-party origins | 0 | 0 | check-public-js + CSP |
| Lab LCP, mobile / desktop | ≤ 1.2 s (text hero ≤ 0.8 s) / ≤ 0.5 s | 1.0 s (photo), 0.6 s (text) / 0.3 s | lhci assert (median of 3) |
| Lab FCP / SI, mobile | ≤ 0.9 s / ≤ 1.5 s | 0.6 s / 0.6 s | lhci |
| Lab TBT, mobile | ≤ 50 ms | 0 ms (median) | lhci |
| CLS (lab and field) | ≤ 0.02 | 0 | lhci + RUM |
| Field p75 (CrUX or our RUM) | LCP ≤ 1.8 s, INP ≤ 100 ms, CLS ≤ 0.05 | — | `web-vitals` 6.2.3 attribution → doc 09 beacon |
| Long tasks from the motion init | each < 50 ms | 25–36 ms init; one 57 ms task in 1 of 3 runs | Playwright perf test at 4× CPU |
| Lighthouse scores | 100/100/100/100 on every template, mobile and desktop | 100 ×4 (+ Agentic 100) | doc 10 release gate |
| Build | Cold ≤ 5 min; warm ≤ 60 s | 83 s cold (1 photo, effort 6); 11 s warm with 6,000 pages | Netlify build log |

Google's "good" thresholds are LCP 2.5 s, INP 200 ms and CLS 0.1. These budgets are deliberately 2× tighter.

---

## 15. Build and CI pipeline

```jsonc
// package.json scripts
"prebuild":  "node scripts/gen-redirects.mjs",
"build":     "astro check && astro build && npm run postbuild:checks",
"postbuild:checks": "node scripts/check-placeholders.mjs && node scripts/check-public-js.mjs && node scripts/check-budgets.mjs && node scripts/check-seo.mjs && node scripts/doorway-lint.mjs dist service-areas/* 0.30 && html-validate \"dist/**/*.html\"",
"test":      "vitest run && playwright test",
"lh":        "node scripts/lh-batch.mjs"            // doc 10 §5.3
```

1. **Inside the Netlify build** (fast, under about 20 s extra): type check, the generators, and every postbuild check above. A failing check fails the deploy. Deploy previews cost 0 credits.
2. **GitHub Actions on every PR**, against the Netlify deploy-preview URL:
   - Playwright e2e with axe. The suite asserts "zero console errors on every template", which is a BP 100 prerequisite.
   - `lhci autorun`: 3 runs, mobile and desktop, one URL per template, with assertions from §14.
   - `linkinator` crawl.
   - The `curl -sI` header and redirect checks (§10.6).
3. **Weekly scheduled job:**
   - `unlighthouse` full-site scan;
   - the PSI API batch (doc 10 §5.2; needs `PSI_API_KEY`);
   - CrUX/RUM review.

---

## 16. Risks and open questions

| # | Item | Why it matters | Action |
|---|---|---|---|
| 1 | `Content-Type` override on Netlify for header-delivered speculation rules | Unverified; community threads disagree | Use inline rules + CSP hash (verified). Test the header variant on a preview only if HTML bytes matter. |
| 2 | Adapter per-route CSP keys without a trailing slash for static pages | Header might not attach to `/about/` | Check with curl on the first preview (§10.6). Fallback: `staticHeaders: false`, which puts CSP in a meta tag, and keep `X-Frame-Options`. |
| 3 | Image cache persistence on Netlify | Cold AVIF encodes are minutes per dozen photos | Local plugin (§10.4); confirm "reused cache entry" in the second deploy log |
| 4 | Prerender behaviour (needs a real browser, not automation) | `PrerenderingDisabledByDevTools` under Playwright | Manual check in Chrome DevTools "Speculative loads" on the preview |
| 5 | Field CLS from font swap on Android | Metric fallback targets Arial | RUM monitoring (§7.5) |
| 6 | Firefox 162 (cross-document VT) still in beta until 2026-12-08 | Transitions degrade to instant navigation | None needed (progressive) |
| 7 | GSAP licence | "Standard 'no charge' license" | Fine for a client marketing site. Re-read https://gsap.com/standard-license before launch. |
| 8 | Cloudflare move (task list) | Netlify Forms and `staticHeaders` don't exist there | Appendix A |
| 9 | Missing client facts | Production build blocked by design (§11.3) | Doc 05 §7 and doc 04 §10 checklists |

---

## Appendix A: Portability to Cloudflare (if the public site follows the admin there)

| Concern | Netlify (this plan) | Cloudflare Workers static assets [verified, developers.cloudflare.com] |
|---|---|---|
| Adapter | `@astrojs/netlify` 8.2.14 | `@astrojs/cloudflare` 14.4.10 (peer `astro ^7.4.0`, `wrangler ^4.125.0`; wrangler 4.170.0) |
| `_headers` | Supported | Supported: max 100 rules, 2,000 characters per line; values set twice are joined with commas; `! Header` detaches |
| `_redirects` | Supported; the adapter appends rules | Supported. Redirects apply before headers. Check the static and dynamic rule limits in the docs. |
| Default HTML caching | `public,max-age=0,must-revalidate` + ETag (observed) | `public, max-age=0, must-revalidate` + ETag |
| Per-route CSP header | Adapter `staticHeaders` | Not confirmed. Fallback: Astro meta CSP plus `X-Frame-Options` in `_headers`. |
| Forms | Netlify Forms or own function | Own Worker endpoint only (doc 09 design maps 1:1) |
| Image cache between builds | Local build plugin | CF build cache restores `node_modules/.astro` for Astro (community report). Keep the default `cacheDir` there. |
| Speculation rules, view transitions, fonts, images | Host-agnostic | Same |

---

## Appendix B: Reproduction

Scratch directory (not committed): `/tmp/claude-0/-home-user-Verdant/7f3c0f85-69c6-56f9-8df6-b002a6e95d4b/scratchpad/research/`

| File | What it is |
|---|---|
| `astro-poc/` | The Astro 7.4.14 PoC: `astro.config.mjs`, `src/content.config.ts`, `src/layouts/Base.astro`, `src/lib/speculation.mjs`, `src/pages/og/[...slug].png.ts`, `src/scripts/{idle,motion}.ts`, `scripts/{subset.mjs, avif-bench.mjs, og-bench.mjs, doorway-lint.mjs}` |
| `astro-poc/bench/` | The esbuild bundle-size entry files (§3.2) |
| `tools/serve.mjs` | Netlify-like static server (headers from `.netlify/v1/config.json`, Brotli) |
| `tools/spec-test.cjs`, `tools/prerender-cdp.cjs` | Speculation-rules and CSP checks |
| `tools/console.cjs` | Inline-script CSP check |
| `tools/evalcost.cjs` | Motion chunk eval cost at 4× CPU |
| `tools/lh.sh` | Lighthouse 13.7.0 runner |
| `lh/*.json` | Raw Lighthouse reports |
| `caniuse/*.json` | caniuse and MDN BCD snapshots used for the support claims |

Commands:
```bash
cd …/scratchpad/research/astro-poc && npx astro build          # needs Node >= 22.23.4
node ../tools/serve.mjs dist 4325 &                              # then:
../tools/lh.sh http://localhost:4325/ home-mobile                # CHROME_PATH=/opt/pw-browsers/chromium inside
node scripts/doorway-lint.mjs dist "service-areas/*" 0.30
```

---

## Appendix C: Sources (fetched 2026-12-03)

- npm registry (`npm view <pkg> version`, `engines`, `time`): every version in §1.
- Astro 7.4.14 source: `node_modules/astro/dist/types/public/config.d.ts` (all config options and experimental flags), `components/Picture.astro` (`fallbackFormat`), `dist/assets/fonts/providers/index.js` (providers: adobe, bunny, fontshare, fontsource, google, googleicons, local, npm).
- `@astrojs/netlify` 8.2.14 source: `dist/index.js` (the `_redirects` append, framework-config headers), `dist/index.d.ts` (`imageCDN`, `staticHeaders`, `middlewareMode`, `cacheOnDemandPages`).
- Astro blog: https://astro.build/blog/astro-6/ and https://astro.build/blog/astro-7/
- Astro docs, prefetch: https://docs.astro.build/en/guides/prefetch/
- Netlify docs:
  - Forms setup: https://docs.netlify.com/manage/forms/setup/
  - Spam filters: https://docs.netlify.com/manage/forms/spam-filters/
  - How credits work: https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/
  - Frameworks API: https://docs.netlify.com/build/frameworks/frameworks-api/
  - Astro on Netlify: https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/
- Netlify Support Forums:
  - Trailing-slash normalization: https://answers.netlify.com/t/support-guide-how-can-i-alter-trailing-slash-behaviour-in-my-urls-will-enabling-pretty-urls-help/31191
  - Astro image cache: https://answers.netlify.com/t/caching-built-images-between-deployments-astro-project/114579
  - `Content-Type` in headers: https://answers.netlify.com/t/content-type-header-not-working-in-netlify-toml/7718
- Live preview response headers (curl): https://verdant-sprinkles-6b34bb.netlify.app/ (HSTS, `cache-control`, Pretty URLs 301, 404 status).
- MDN browser-compat-data (raw JSON from github.com/mdn/browser-compat-data):
  - `html/elements/script.json` (speculationrules)
  - `http/headers/Speculation-Rules.json`
  - `css/at-rules/view-transition.json`
  - `css/properties/animation-timeline.json`
  - `css/properties/content-visibility.json`
  - `api/Scheduler.json`
  - `api/HTMLCanvasElement.json`
  - `api/Window.json`
  - `browsers/{chrome,firefox,safari}.json` (release dates)
- caniuse raw data (github.com/Fyrd/caniuse): `cross-document-view-transitions`, `view-transitions`, `offscreencanvas`, `requestidlecallback`, `css-container-queries`, `css-nesting`, `css-has`, `avif`, `variable-fonts`, `css-text-wrap-balance`.
- Speculation Rules API (MDN): https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API
- Mozilla intent to prototype speculation-rules prefetch: https://groups.google.com/a/mozilla.org/g/dev-platform/c/gBZYcVxrJN4
- Lenis 1.3.30 README (`node_modules/lenis/README.md`). GSAP 3.15.1 `package.json` licence field and https://gsap.com/standard-license
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Cloudflare Workers static assets, headers: https://developers.cloudflare.com/workers/static-assets/headers/
- Internal: `01-current-site-audit.md` (shingle overlap), `02-competitors-appliance.md` §5.6 and §9.5 (competitor performance), `04-keywords.md` §6–§8 (URLs, gates, phasing), `05-local-seo-legal-schema.md` §3 and §5, `09-admin-panel.md` §5–§12, `10-pagespeed-100.md` §1–§5.
