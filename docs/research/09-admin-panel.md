# 09 — Admin panel architecture (leads inbox, notifications, content editing, analytics)

- Researched: 2026-12-03. **Revised the same day after three independent reviews** (security, cost and free-tier limits, operations for non-technical owners). What changed and what was rejected, with reasons, is in §20.
- All versions are npm `latest` as of that date (`https://registry.npmjs.org/<pkg>/latest`). Prices and limits come from vendor pages and docs fetched on that date (see §19).
- Context: Astro static site on Netlify for **appliancehvacexperts.com** (the prototype already carries a hidden `site_id` field, and the phone platform is **Quo**, formerly OpenPhone; see `01-current-site-audit.md` §2). Hard requirement: every public page scores 100/100/100/100 on PageSpeed Insights (mobile and desktop). The admin must not add a single byte of JS to public pages.
- Labels used below: **[verified]** = read on a vendor page, advisory or registry today; **[review-verified]** = verified by a reviewer on 2026-12-03 and not re-fetched for this revision; **[inferred]** = my reasoning or estimate, not a vendor statement.

---

## 0. TL;DR (decision)

**Build the admin into the same Astro project** (option A), but serve it on its own host, **`admin.appliancehvacexperts.com`**. That host is a free domain alias of the same Netlify site. Only `/admin/*`, `/_actions/*` and a few API functions run on demand. Every public page stays prerendered with 0 bytes of admin JS.

Core choices:
- **Hosting: Netlify Pro, $20/mo, in a team the business owns, with the agency as members.**
  - Personal ($9) does not work with a private repo. Netlify builds private-repo commits only from recognized authors, and Free/Personal cannot add Git Contributors on private repos. Agency commits would wait at "Pending approval" [verified].
  - Pro also gives the agency its own seats, so nobody shares the owner's login.
  - **Auto-recharge is switched on at setup.** On every credit plan, a zero balance pauses every site [verified].
- **Data: Postgres on Neon, direct.**
  - Develop on Free. Run production on **Neon Launch** (pay as you go, no minimum, expected ~$3–9/mo), so a quota can never suspend the database.
  - Compute is pinned to 0.25 CU.
  - No background job wakes the database on a timer.
- **Auth: Better Auth 1.7.29, passkeys only, invite only.**
  - No passwords, magic links or TOTP.
  - An owner issues a single-use 72-hour invite, and the new user registers a passkey (Face ID or fingerprint, user verification required).
  - Two owner accounts plus an agency break-glass account.
  - No session cookie cache, so revoking access takes effect immediately.
- **Content: JSON in a separate, content-only Git repo.**
  - The GitHub App that commits content is installed on that repo only, so a compromised admin can change copy but not code.
  - **Publish** = one commit plus a Netlify **build hook** (a trusted deploy, 15 credits).
  - **Preview** = an authenticated page inside the admin that renders the real templates with the draft (0 credits).
  - v1 edits only what owners actually change: phone, hours, licences, diagnostic fee and prices, service areas on/off, promo banner, reviews and FAQs. Service and area copy stays with the developer.
- **Lead intake: our own small Netlify Function**, not Netlify Forms.
  - Honeypot, Turnstile loaded on interaction, a Netlify rate limit, and an encrypted Blobs outbox for when the DB is down.
  - Photos are type-checked by magic bytes, re-encoded (EXIF and GPS stripped) and stored encrypted.
- **Notifications: one primary channel per person, chosen at onboarding.**
  - The channel is either Web Push to the installed admin app or SMS. There is also one email record per lead.
  - SMS uses plain GSM-7 text (one segment) from a **dedicated internal Quo number**.
  - If nobody contacts a lead within 10 minutes during business hours, a **second person** is alerted. Overnight leads escalate at opening time.
  - Telegram is optional, per person, by direct message.
- **Quo drives follow-up.**
  - Call and Text buttons open the Quo app on the business line through deep links.
  - Quo webhooks mark a lead "contacted" automatically when someone calls or texts that number.
  - Missed calls from unknown numbers become leads.
- **Analytics:** a first-party cookieless beacon (~600 bytes inline), buffered in Blobs and rolled up into Postgres twice a day. Lead analytics are plain SQL.
- **Operations:**
  - The agency is the named ops owner, on a maintenance retainer.
  - A daily synthetic lead tests intake → DB → notification.
  - Failures, failed builds, outbox backlog and spend thresholds alert the developer, not the owners.
  - Owners see one status chip.

**Step one is a discovery call, not code.** If the owners already run a field-service app (Jobber, Housecall Pro, Workiz), the admin keeps intake, triage, content and analytics. Scheduling is then handed to that app by webhook or Zapier instead of duplicating statuses.

**Cost:** about **$29–39/mo** typical:
- Netlify Pro $20
- Neon Launch ~$3–9
- Quo internal-alert number $5 (skip it if everyone chooses push)
- SMS ~$1–2

Everything else is free tier. The worst case, with Neon awake 24/7, is about $50. The agency retainer comes on top.

Why not the other options:
- **Netlify Database** (GA on 2026-04-28) is Neon underneath, but its compute is billed in Netlify credits with a 1-unit minimum. Our realistic 100–300 awake hours a month would cost 1,000–3,000 credits, the whole Pro allowance. Neon Launch at 0.25 CU costs about $3–9. Keep Netlify Database as the upgrade path.
- **Netlify Identity** has no documented MFA or passkeys.
- **Git CMSs:** Sveltia CMS plus its free "Additions" Worker now gives username/password logins without Git-host accounts [verified]. There is still no leads inbox, so owners would have two apps and two logins.
- **Headless CMSs** mean more vendors and lock-in, and still no inbox.
- **Supabase** is the runner-up.
  - Its free-tier inactivity pause would not hit a database that is active daily.
  - Free has no backups and 500 MB, and Pro costs $25/mo.
  - Pick it for a live multi-dispatcher board or heavy photo/video storage.

### Кратко (RU)

Админка делается внутри того же Astro-проекта, но открывается на отдельном адресе `admin.appliancehvacexperts.com`. Публичные страницы остаются чистой статикой, 0 байт JS от админки.
- **Хостинг:** Netlify Pro за $20 в месяц на аккаунте владельцев, разработчики приглашены как участники.
  - Personal за $9 не подходит: при приватном репозитории коммиты агентства зависают в статусе «ожидает одобрения».
  - Автопополнение кредитов включаем сразу. При нуле Netlify останавливает весь сайт на любом тарифе.
- **База:** Postgres в Neon, тариф Launch с оплатой по факту, ожидается $3–9 в месяц. Фоновые задачи не будят базу по таймеру.
- **Вход:** только passkey (Face ID или отпечаток), только по приглашению.
  - Без паролей, магических ссылок и кодов 2FA.
  - Два владельца плюс аварийный аккаунт агентства на аппаратном ключе.
- **Контент:** JSON в отдельном репозитории только для контента.
  - «Опубликовать» делает коммит и запускает build hook Netlify, сайт обновляется примерно за 2 минуты.
  - «Предпросмотр» открывается прямо в админке и ничего не стоит.
  - Владельцы правят телефон, часы, лицензии, цены, районы, промо-баннер, отзывы и FAQ.
- **Заявки:** своя функция с Turnstile и honeypot. Фото проверяются, очищаются от EXIF/GPS и хранятся зашифрованными.
- **Уведомления:** у каждого один основной канал (push в приложение или SMS с отдельного внутреннего номера Quo) плюс письмо-копия.
  - Если за 10 минут в рабочее время никто не связался с клиентом, уведомление получает второй человек.
  - Кнопки «Позвонить» и «Написать» открывают приложение Quo с рабочего номера, и Quo сам отмечает заявку как «связались».
- **Статистика:** свой cookieless-счётчик.
- **Сопровождение:** агентство на абонентском обслуживании. Ежедневная тестовая заявка проверяет всю цепочку, сбои приходят разработчику.
- **Итого:** около $29–39 в месяц.

---

## 1. Requirements and constraints

| # | Requirement | Design consequence |
|---|---|---|
| R1 | Public site 100/100/100/100 PSI, mobile and desktop, every page | Public pages prerendered. Admin code lives only in `/admin` routes on the admin host. The lead form ships ≤1 KB of JS at load, and everything heavy (Turnstile, photo resize) loads on interaction. CI enforces a JS budget, runs Lighthouse on a local production build, and runs PSI on production after each deploy (§12). |
| R2 | Leads inbox: statuses, notes, assignment, filters, search, CSV | Relational data plus full-text search, so **Postgres**. |
| R3 | Instant notifications | Fire from the intake function with `context.waitUntil` to each person's one primary channel. A **second person** is alerted if a lead is untouched for 10 minutes in business hours. Quo activity marks leads contacted automatically, so alerts stay meaningful. |
| R4 | Content editing without a developer, public site stays static | Drafts in the DB. Publishing commits to a content-only repo and fires a Netlify build hook. Preview renders inside the admin. |
| R5 | Basic analytics, privacy-friendly | SQL over leads, plus a cookieless first-party beacon. |
| R6 | 1–5 staff, secure, phone-first | Invite-only. Passkeys only. Admin on its own host with host-only cookies. Roles plus object-level checks. Installable PWA for push. |
| R7 | Owners are non-technical | One app, one Face ID login, plain-English labels, preview before publish, undo. No GitHub or Netlify accounts for staff. Failures go to the developer, not the owners. |
| R8 | Predictable running cost, few vendors | Pay small, known amounts where a free tier's failure mode is downtime (Netlify credits, Neon quota). Use free tiers only where hitting the limit is harmless. |
| R9 | Runs without a developer watching | Named ops owner (agency), daily synthetic lead, heartbeat from outside Netlify, developer alerts, a one-page runbook. |

---

## 2. Platform facts that drive the decision (verified 2026-12-03)

### 2.1 Netlify credit-based pricing (all accounts created on or after 2025-09-04)

| Item | Value [verified] |
|---|---|
| Plans | Free $0, 300 credits/mo, **hard limit**. Personal $9/mo, 1,000 credits. Pro $20/mo, 3,000 credits. |
| **Auto-recharge** | **Off by default** for every project. Only a Team Owner can switch it on, and only team-wide. Personal: 500 credits for $5. Pro: 1,500 credits for $10. Free: not available. |
| **Running out** | "Once your credit balance is completely used up, all of your web projects (sites/apps) are paused", and visitors see "Site not available". This applies to **every credit plan**, Personal and Pro included, unless auto-recharge is on. |
| **Production deploy** | **15 credits each.** Deploy Previews and branch deploys cost 0. Failed deploys and rollbacks are free. |
| Compute (functions, scheduled, background, Database) | 10 credits per GB-hour. Default function memory is 1,024 MB. |
| Bandwidth | 20 credits/GB |
| Web requests | 2 credits per 10,000 |
| Netlify Forms submissions | Free on all credit plans |
| Team members | Free/Personal: N/A (Team Owner only). Pro: unlimited, included (since the 2026-04-14 change). |
| **Git Contributors** | On public repos: unlimited on all plans. **On private repos: N/A on Free and Personal**, unlimited on Pro. |
| **Deploy Request Policy** | Netlify "only builds and deploys changes pushed to private repositories from recognized authors": Owners, Developers, Git Contributors, and GitHub Marketplace bots. It covers production, branch deploys and Deploy Previews. Other authors' deploys sit at "Pending approval". **Build hooks are exempt**: "Deploys triggered by build hooks are treated as trusted deploys." |
| Private projects and previews | Teams created on or after 2026-07-28 default new projects to private, and previews stay private unless changed. On Free/Personal "private projects can only be seen by the Team Owner". Pro can invite members. Private URLs are unreachable for unauthenticated tools such as Lighthouse CI. |
| Password protection | Pro only |
| Web analytics (built-in) | Free: current or past day. Personal: past 24 hours. Pro: past 30 days. |
| Concurrent builds | Free 1. Personal 1 (more can be bought). Pro 3. |
| Code-based rate-limit rules | 2 per project on Free/Personal, 5 on Pro. Matched by path only, defined in a function's `config` or on a `netlify.toml` redirect. Rules set in the UI are Enterprise-only. |
| Custom headers | `_headers`/`netlify.toml` rules "apply only to files Netlify serves from our own backing store". They do **not** apply to Functions, Edge Functions or SSR pages, so those must set their own headers. |
| Legacy plans | Accounts created before 2025-09-04 stay on Legacy plans. Switching to credits is **irreversible**. Netlify Database is **credit-plans only**. |

**Consequence [inferred]:** Personal fails this project twice.
1. Agency commits to a private repo can't be approved, because Git Contributors aren't available there. Every code deploy would wait for the owner, and approval would need a seat Personal doesn't have.
2. Previews are visible to the owner only.

Pro fixes both. It also triples the credits, gives 5 rate-limit rules and 3 concurrent builds, and gives the agency its own seats.

Personal stays viable only with a **public** site repo and an agency that never needs the Netlify dashboard. That is a budget fallback we don't recommend (§15.3).

### 2.2 Netlify Database (the former "Netlify DB")

- The beta ("Netlify DB powered by Neon", `@netlify/neon` 0.1.2) stopped accepting new databases on **2026-04-13**. Existing beta databases keep working, and unclaimed new ones had to be claimed in Neon within 7 days. [verified]
- It went **GA on 2026-04-28** as a "full Netlify primitive" ([changelog](https://www.netlify.com/changelog/2026-04-28-netlify-database/)). The package is `@netlify/database` **2.0.4**: `getDatabase()` reads `NETLIFY_DB_URL`, and the package depends on `@neondatabase/serverless`, so it is Neon underneath. Other features:
  - automatic migrations from `netlify/database/migrations/`
  - a DB branch per deploy preview
  - `netlify database init` (Drizzle or raw SQL)
  - a local Postgres under `netlify dev` [verified]
- Billing: compute **10 credits per compute-unit-hour** and bandwidth 20 credits/GB. Storage is "currently free" (the changelog said free until 2026-07-01, and the docs now say users will be notified before charging). [verified]

  | Plan | Free | Personal | Pro |
  |---|---|---|---|
  | Min/max compute units | 1/1 | 1/4 | 1/16 |
  | Sleep-on-inactivity | fixed at 5 min | fixed at 5 min | 5 min to always-on |
  | Compute | 48 CU (unit-hours)/period | | |
  | Storage | 5 GB | | |
  | Backups | 7 days on the plans page (the billing page said 3) | 7 days | 30 days |

  The two Netlify pages disagree on Free backup retention. [verified]

- **Cost model for our workload [inferred]:** the database will realistically be awake 100–300 h/month (§15.2). At a 1-unit minimum and 10 credits per unit-hour, that is **1,000–3,000 credits/month**, which competes with deploys for the whole Pro allowance. Netlify does not publish the size of a "compute unit".
- **Verdict:** Netlify Database is technically excellent (zero config, preview branches), but it puts DB usage and the public site's uptime in the same credit pool. Use Neon directly. Switching later means changing `DATABASE_URL` and running `pg_dump`/`pg_restore`, with the same driver.

### 2.3 Netlify Blobs (`@netlify/blobs` 11.1.12)

- API: `getStore` (site-wide) or `getDeployStore`, plus `set`/`setJSON`/`get(type)`/`getWithMetadata`/`list({prefix, paginate})`/`delete`.
  - **Conditional writes** are available: `onlyIfNew`, and `onlyIfMatch` with an etag.
  - Consistency is eventual by default (up to 60 s), or `consistency: "strong"`.
- Limits: object ≤ 5 GB, key ≤ 600 bytes, metadata ≤ 2 KB, list pages of 1,000, store name ≤ 64 bytes. The default region is `us-east-2`. [verified]
- **Deploy-context exposure [verified]:**
  - Site-wide stores are "available on all deploy contexts and accessible from Functions, Edge Functions and Build Plugins". Build Plugins "can read from any stores on the site".
  - Netlify encrypts blobs at rest and in transit. Still, code in any Deploy Preview or branch deploy can read production blobs.
  - We therefore **encrypt anything containing PII at the application level** with a production-only key (§13.6).
- No per-operation price is published, and the plans page labels Blobs "(Beta)". There are no backups or point-in-time restore. **Not a system of record:**
  - Blobs holds only encrypted transient data (lead outbox, lead photos), raw analytics hits, escalation markers and buffered webhook events.
  - Backups go **off Netlify**, to Cloudflare R2 (§13.7). [inferred]

### 2.4 Netlify Identity and Git Gateway

- Identity was deprecated on 2025-02-28, then the deprecation was **reversed on 2026-02-19**: "Netlify Identity will continue as a supported authentication option".
- It is free on all credit plans with unlimited users, invite-only signup, and Google/GitHub/GitLab/Bitbucket login.
- The new library is `@netlify/identity` **2.0.1**, which works server-side in v2 functions and edge functions and sets the `nf_jwt` cookie. [verified]
- Custom invite and confirmation email templates and a custom sender address are **Pro-only**. MFA and passkeys are not documented. [verified/inferred]
- **Git Gateway is still deprecated**: it keeps working with security fixes only, and new setups are not recommended. That rules out the classic Decap + Identity + Git Gateway stack. [verified, community thread plus docs sidebar]

### 2.5 Netlify Forms vs. our own function

| | Netlify Forms | Own Netlify Function (chosen) |
|---|---|---|
| Cost | Free on credit plans | Compute is negligible (<1 credit/month) |
| Spam | Akismet (automatic), `netlify-honeypot`, **reCAPTCHA v2 only** | Honeypot + **Turnstile** (free, unlimited, 20 widgets) + Netlify `rateLimit` + server validation + duplicate merge |
| Files | One file per field, **8 MB request**, 30 s upload timeout | 6 MB buffered body (about 4.5 MB of binary after base64), so photos are resized client-side (§8.3) |
| Data | Stored in the Netlify UI, which would need syncing to our DB | Straight into Postgres, with an encrypted Blobs outbox if the DB is down |
| Notifications | Email/Slack/webhook, plus a `submission-created` function | Per-person routing, escalation, Quo integration |
| Verdict | Fallback only | **Chosen.** Netlify can only verify reCAPTCHA v2, whose script would hurt PSI if loaded eagerly and is a weaker UX. |

### 2.6 Functions limits that matter

| Limit | Value |
|---|---|
| Memory | 1,024 MB default |
| Buffered request/response | 6 MB; streaming response 20 MB / 60 s |
| Scheduled functions | 30 s limit, UTC cron, available on all plans, run only on the published deploy |
| Background functions | 15 min. Not available on Legacy (non-Enterprise) plans. |
| `context.waitUntil()` | Lets the function respond first and finish notification work afterwards |
| Rate limiting | `config.rateLimit` on a function's `path` (2 rules on Free/Personal, 5 on Pro). The docs don't cover the framework's SSR function, so every endpoint that needs a limit is its own plain function: lead, beacon, **auth**, Quo webhook, Telegram webhook. [verified/inferred] |
| Response headers | Functions and SSR responses must set their own headers (§2.1) [verified] |

### 2.7 Astro 7 and the Netlify adapter

| Package | Version / fact |
|---|---|
| `astro` | **7.4.14** (7.0.0 on 2026-06-22, 6.0.0 on 2026-03-10). `engines.node >= 22.23.4`. |
| `@astrojs/netlify` | **8.2.14** (peer `astro ^7`) |
| On-demand routes | The default `output: 'static'` with `export const prerender = false` per route. That is the documented hybrid pattern. |
| Adapter features | Sessions default to Netlify Blobs; `session: false` (Astro ≥ 7.2) drops the session runtime. Image CDN on by default (`imageCDN: false` to opt out). `cacheOnDemandPages`, skew protection, `staticHeaders: true` (≥ 7.0). `middlewareMode: 'edge'` would run middleware for every static request, so we do **not** use it. |
| Actions | Exposed as **public endpoints at `/_actions/<name>`**. Middleware runs for them, but authorization must also live inside each handler. |
| `security.checkOrigin` | Default `true`. CSRF protection for on-demand unsafe methods; cross-origin requests get 403. [verified] |
| `security.csp` | Stable since 6.0. Adds a `<meta>` CSP to each page with SHA-256 hashes for the scripts and styles Astro processes. `directives` adds extra directives to every page. External scripts need explicitly listed resources or hashes. Not supported with `<ClientRouter />` view transitions, Shiki, or `astro dev`. `frame-ancestors` can't be set by a meta tag, so a header is still needed. [verified] |
| `build.inlineStylesheets` | `'auto'`: stylesheets under 4 KB are inlined, and CSP must hash them [verified] |
| `image.dangerouslyProcessSVG` | `false` by default (since 6.3) [verified] |
| Recent advisories [verified] | **GHSA-3285-4h5r-3q5x** (2026-12-02): middleware checks on action names could be bypassed with double-encoded names, fixed in **7.4.14**. **GHSA-376h-93r7-7g6f** (2026-08-27): authorization bypass when stripping the configured `base`. **GHSA-f4j9-crrj-867q**: reflected XSS in `@astrojs/svelte` ≤ 9.1.1, fixed in 9.1.2. The lesson: never authorize only by matching paths or action names in middleware. |

### 2.8 Better Auth facts that drive the auth design (verified 2026-12-03)

- **2FA scope:** the challenge applies only to `/sign-in/email`, `/sign-in/username` and `/sign-in/phone-number`. Magic link, email OTP, passkey and OAuth sign-ins "are not gated by 2FA by default".
- **Cookie cache:** "revoked sessions may remain active on other devices until the cookie cache expires".
  - Advisory **GHSA-fvxx-76fc-893x** (2026-11-03, fixed in 1.7.16): revoked sessions could stay valid with the cookie cache or secondary storage. A cached session could also be used to create a passkey or a new stored session.
  - The stated workaround is to turn the cookie cache off.
- **Rate limiter:**
  - It keys on client IP, read from `X-Forwarded-For` by default, and "Clients can send this header themselves". `advanced.ipAddress.ipAddressHeaders` selects a trusted header.
  - Storage options are memory (the default, unsuitable for serverless), `database`, `secondary-storage`, or custom.
  - It is on by default in production (100 requests per 10 s).
- **Passkey plugin** (`@better-auth/passkey`):
  - `userVerification` and `residentKey` both default to `'preferred'`.
  - `registration.requireSession` (default `true`) can be `false` with a `resolveUser` that receives an opaque `context` string. That gives passkey-first onboarding, and `createSession: true` signs the user in after registration.
  - `origin` defaults to the `baseURL` origin.
- **Admin plugin:**
  - `adminRoles` defaults to `["admin"]`. Custom roles need `createAccessControl` and `ac.newRole(...)`.
  - Impersonation exists, with 1-hour sessions.
  - `banUser` revokes all of a user's sessions, and so does `revokeUserSessions`.
- **Sessions:**
  - `freshAge` defaults to 1 day, measured from session creation.
  - `getSession({ disableCookieCache: true })` forces a DB read.
- **Email OTP plugin:** stores codes as plain text by default and expires them after 300 s.
- **Recent advisories on plugins we had planned to use:**
  - **GHSA-qq9h-g4jm-xgf3** (High, 2026-06-26): an attacker's password keeps working after a magic-link or email-OTP sign-in.
  - **GHSA-965c-763c-88jm** (Critical, 2026-09-30): an OAuth state value could be used as a magic link to sign in as another user.
  - **GHSA-gv75-j3v8-3crm** (Low, 2026-11-03): passkey verification did not enforce origin or user verification. Fixed in `@better-auth/passkey` 1.7.16.
  - **GHSA-2f9c-7xj7-gh55** (Moderate, 2026-11-03): the email OTP attempt limit can be raced.
  - **GHSA-44jh-23m7-hpcf** (Low, 2026-09-30): the drizzle adapter's rate limits can be exceeded by concurrent requests on PostgreSQL. Fixed in 1.7.7 or later [review-verified].
  - We pin **1.7.29** for `better-auth`, `@better-auth/passkey` and `@better-auth/drizzle-adapter` together.
- **Design consequence:** the smallest plugin surface that does the job. That is the core, `passkey`, and `admin` (only for role-aware session revocation, with impersonation removed). No `emailAndPassword`, `twoFactor`, `magicLink` or `emailOTP`.

### 2.9 Quo facts (verified 2026-12-03)

- **Webhooks (API version 2026-03-30):**
  - Created with `POST /webhooks` and an `events` array. The response returns a `whsec_` signing key.
  - Deliveries carry `webhook-id`, `webhook-timestamp` and `webhook-signature` (base64 HMAC-SHA256 over `id.timestamp.rawBody`). The Svix SDKs can verify them.
  - The docs say to reject deliveries more than "a few minutes" old; their example uses 300 s.
  - Webhooks made **in the Quo app or with `/v1/webhooks` are "legacy"** and sign with `OpenPhone-Signature`. Convert them with "Duplicate as new webhook" or `POST /webhooks`.
- **Events:** 31 types.
  - `call.completed` carries `direction: incoming | outgoing`. `call.missed` is incoming only. `message.delivered`, `message.failed` and `message.undelivered` are outgoing.
  - Call and message payloads include **`contacts.lookupStatus`**: `matched`, `none` or `unavailable`.
- **API keys:** "each key has full access to your workspace's API", with "the same reach as an admin". Only owners and admins can create keys. The docs advise one key per integration and rotating keys when someone leaves.
- **Call summaries and transcripts** through the API are Business and Scale plans only, so `call.summary.completed` can't be relied on for Starter.
- **Deep links (mobile apps only):**
  - `openphone://dial?number=<n>&from=<quo number>&action=call`
  - `openphone://message?number=<n>&from=<quo number>&text=<urlencoded>`
  - Without the app installed, they open the App Store or Google Play.
- **Pricing:**
  - SMS costs $0.01 per segment from prepaid credits. Any non-GSM character (an emoji, for example) forces 70-character segments [review-verified].
  - An additional number is $5/mo on every plan (Quo support pricing page, via search). Confirm in the console.
  - A2P 10DLC fees appear on Quo's own pricing page: about $19.50 one-time plus $1.50–3/mo [review-verified]. If the owners already text customers from Quo, they are already paying these.

---

## 3. Third-party free tiers (verified 2026-12-03)

| Service | Free tier | Gotchas |
|---|---|---|
| **Neon** (Postgres) | 100 projects. **100 CU-hours/project/month**, autoscaling up to 2 CU, 1 GB storage/project. **Scale-to-zero after 5 min, which can't be disabled.** 6 h restore. 5 GB egress. No credit card. | When CU-hours run out, "compute is suspended until the next billing period". A job that queries every 5 min keeps compute awake 24/7 (~180 CU-h at 0.25 CU). **Launch:** $0.106/CU-h, $0.35/GB-month storage, history 1 day by default (max 7), instant restore $0.20/GB-month, no minimum. **Schema-only branches** are in Beta and work on Free, which allows 3 root branches. |
| Supabase | 500 MB DB, 1 GB storage, 5 GB egress, 50k MAU, 2 projects | Pauses after 1 week of *inactivity*, which a daily-active app never hits. **No backups on Free.** Pro $25/mo. |
| Turso (libSQL) | 100 DBs, 5 GB, 500M rows read, 10M writes, 1-day point-in-time restore | SQLite semantics. Plan details have changed often. |
| **Resend** | 3,000 emails/mo, **100/day**, 3 domains | Needs DNS (SPF/DKIM) on a sending subdomain. No longer used for auth (§13.1). |
| Postmark | 100 emails/mo | Basic plan $15/mo |
| **Cloudflare Turnstile** | Free, unlimited challenges, 20 widgets, 10 hostnames/widget | Works without moving DNS to Cloudflare |
| **Cloudflare R2** | 10 GB-month storage, 1M Class A and 10M Class B operations per month, free egress (Standard storage only) | For encrypted off-Netlify backups (§13.7) |
| GitHub (Free organization) | Private repos, Actions, org-wide "require 2FA" | Branch restrictions for **private** repos need GitHub Team or Enterprise [verified]. Rulesets and push rulesets on private repos need paid plans [review-verified]. |
| Umami Cloud | 100k events/mo, 1 site, 6-month retention, no cookies | A third-party script (Plan B for analytics) |
| Clerk | 50k retained users | **No MFA and no passkeys on the free plan**, 7-day fixed sessions, "Secured by Clerk" branding. Pro $25/mo. |
| Sanity | 20 seats, 10k documents, 250k API requests, 1M CDN requests | Two roles only on free |
| TinaCloud | 2 users | Team $24/project/mo |
| Strapi Cloud | No free plan listed. Essential $35/mo, sleeps when idle. | |
| Directus | Self-host free for organizations under $5M revenue and 50 staff. Cloud from $99/mo. | |
| Payload | OSS, owned by Figma since June 2025 | Next.js app plus your own DB hosting |
| **Quo API** (the owners' phone system) | Needs an active Quo subscription. $0.01/SMS segment. 31 webhook events. 10 req/s per key. Extra number $5/mo. | API keys are full-workspace admin keys. Summaries and transcripts are Business/Scale only. US texting needs carrier registration through Quo. See §2.9. |
| Twilio (fallback only) | US SMS $0.0083/segment + carrier fee $0.0035–0.005. Number $1.15/mo (10DLC) or $2.15/mo (toll-free). | Toll-free verification has required an **EIN (BRN) since 2026-02-17**. Used only if Quo's API is unavailable. |
| Carrier email-to-SMS | **Dead.** AT&T shut it down on 2025-06-17. | Don't use it. |
| Telegram Bot API | Free | Optional. Lead PII sits in Telegram's cloud. |
| Web Push (`web-push` 4.0.0) | Free (VAPID) | On iOS it requires an **installed Home Screen web app** (iOS 16.4+) and a permission request from a user gesture. Declarative Web Push arrived in iOS 18.4. |

---

## 4. Options compared

Scores run from 1 (bad) to 5 (good). "A*" is the recommended configuration.

| Criterion | **A\***: Astro admin + Neon + Better Auth (passkeys) + content repo | A-Blobs: same, but Blobs as the only store | A-NDB: same, on Netlify Database | A-Identity: same, auth by Netlify Identity | B: Supabase backend + custom UI | C: Git CMS + separate inbox | D: Headless CMS (Sanity/Payload/Directus/Strapi) |
|---|---|---|---|---|---|---|---|
| Cost | **4** (~$29–39/mo all-in, predictable) | 4 | 2 (DB compute in credits) | 4 | 3 (Free has no backups; Pro $25 on top of Netlify) | 4 (Sveltia free; Tina 2 users) | 3 (Sanity free OK; others paid or self-hosted) |
| Build complexity for us | 3 | 2 (we hand-roll indexes, search and concurrency) | 4 | 3 | 3 (row-level security, two platforms) | 2 (two systems, still need an inbox) | 2 |
| Vendor lock-in | **4** (Postgres + OSS libraries; Netlify only hosts) | 2 | 3 | 2 | 3 | 4 | 2 |
| Security | **5** (passkeys only, admin on its own host, least-privilege publish, encrypted blobs) | 4 | 5 | 3 (no MFA documented) | 4 (row-level-security mistakes are common) | 3 (OAuth proxy or Additions Worker) | 4 |
| Our DX | **5** (one code repo, types end-to-end, schema-only preview DB) | 3 | 5 | 4 | 4 | 3 | 3 |
| Owner UX | **5** (one PWA, one Face ID login) | 4 | 5 | 3 (no passkeys) | 5 | 3 (username/password via Sveltia Additions, but two apps and two logins) | 3 |
| Fit with Netlify + Astro static | **5** | 5 | 5 | 5 | 4 | 4 | 3 |
| Public-site JS cost | 0 | 0 | 0 | 0 | 0 | 0 (the CMS is a separate SPA) | 0 |

### A. Custom admin inside the Astro project (chosen)

- **Why:**
  - Same code repo, same deploy, same types and Zod schemas for public and admin.
  - The public site stays static. Astro only bundles admin islands into admin pages, which are served on the admin host.
  - One login for owners.
  - Full control of lead workflow, notifications and analytics.
- **Data store: Neon direct, Launch in production.**
  - It costs no Netlify credits and has a 0.25 CU minimum, versus Netlify's 1 unit.
  - Pay-as-you-go removes the "suspended until the 1st" failure mode of the Free quota.
  - Neon also wins on portability, schema-only preview branches, and the Netlify Database upgrade path. It does not win on "$0".
  - Blobs-only would mean hand-rolled indexes, last-write-wins semantics and no backups.
  - Turso is fine technically, but Postgres keeps the upgrade path and ecosystem.
- **Auth:**
  - **Better Auth 1.7.29**, passkey-only (§13.1). It is MIT-licensed. Auth.js has been maintained by Better Auth since 2025-09-22, and Vercel acquired Better Auth on 2026-07-07 and kept the MIT licence.
  - Lucia is **deprecated** (`lucia` 3.2.2 is marked deprecated).
  - Auth.js gets maintenance only.
  - Clerk free has no MFA or passkeys.
  - Netlify Identity has no documented MFA or passkeys.
  - Hand-rolled auth (`@simplewebauthn/server` 14.1.0 + `@oslojs/*`) remains the fallback if Better Auth ever becomes a problem.
- **Content:** Git-backed JSON in a **content-only repo** (§10).
  - It gives versioning, rollback and reproducible builds, and the build never depends on DB uptime.
  - The runtime's Git credential can touch content only.

### B. Supabase backend + custom admin UI (runner-up)

- **Pros:**
  - Auth with MFA, magic links and invites
  - Storage with **signed upload URLs**, which avoid the 6 MB function limit
  - Realtime for a live multi-dispatcher inbox
  - Postgres (portable)
  - `@supabase/supabase-js` 2.120.0 and `@supabase/ssr` 0.12.7
- **Cons:**
  - **No backups on Free**, and 500 MB. The 7-day inactivity pause is not the issue: a database with daily leads and staff activity never goes idle for a week.
  - A second platform and a second dashboard.
  - Row-level-security policies are needed if the browser talks to Supabase directly. Otherwise everything goes through the service role on the server, and most of Supabase's value disappears.
  - Production-grade means Pro at $25/mo (always-on, daily backups). Neon Launch is ~$3–9 with point-in-time restore.
- **Pick it if** the owners want realtime with several dispatchers watching the board, or if photo volume grows (videos).

### C. Git-based CMS for content + separate leads inbox

- **Sveltia CMS 5.2.0** (active, mobile support, a drop-in Decap successor). The free, MIT-licensed **Sveltia CMS Additions** runs as a Cloudflare Worker on the Workers Free plan [verified]. It adds:
  - username/password sign-in, so editors **don't need Git-host accounts**
  - admin/editor/viewer roles
  - entry locks
- **Decap CMS 3.19.0:** still released, but its classic no-GitHub-account login (Identity + **Git Gateway**) depends on a deprecated component.
- **Keystatic** (`@keystatic/core` 0.6.10, `@keystatic/astro` 6.0.0): GitHub mode needs a GitHub App plus collaborators with `write` access, and SSR API routes.
- **TinaCMS 3.15.2:** TinaCloud free is 2 users, Team is $24/project/mo.
- **Remaining flaw:** we would still build a leads inbox, notifications and analytics, so owners get **two admin apps and two logins**. We borrow C's best idea (content in Git) without its UI.

### D. Headless CMS (Sanity / Payload / Directus / Strapi)

- **Sanity** (20 free seats, 10k docs) has the best editor UX here, and webhooks can trigger the build hook. But a leads inbox inside a CMS is awkward, puts PII in a content platform, and creates lock-in through GROQ and the Studio.
- **Payload 3.94.2** (Figma-owned) is a Next.js app plus a DB: another deploy target.
- **Directus** means self-hosting or $99/mo. **Strapi Cloud** is $35/mo and sleeps when idle.
- **Verdict:** overkill for about 7 content types and 1–5 users, and it still needs custom lead tooling.

---

## 5. Recommended architecture

```
  VISITORS → appliancehvacexperts.com (PSI 100×4)          STAFF → admin.appliancehvacexperts.com (installed PWA)
                │                                                         │
  ┌─────────────▼──────────────────┐                  ┌───────────────────▼──────────────────────────┐
  │ Netlify CDN: prerendered Astro │                  │ /admin/*, /_actions/*, /api/admin/* (Astro SSR)│
  │ HTML/CSS/AVIF, 0 framework JS  │                  │ host split · default-deny middleware ·         │
  │ /admin* → 404 on this host     │                  │ requireRole + object checks · CSP · Svelte     │
  └──────┬───────────────┬─────────┘                  └──────┬──────────────┬──────────────┬───────────┘
 POST /api/lead          │ sendBeacon /api/t                 │              │              │
  ┌──────▼────────────┐ ┌▼───────────────┐   fn auth.mts (Better Auth,   ┌──▼──────────┐  ┌▼─────────────────────────┐
  │ fn lead (rate-lim)│ │ fn t (rate-lim)│   passkeys, rate-limited) ──▶ │ Neon        │  │ GitHub App (content repo │
  │ honeypot·Turnstile│ └──────┬─────────┘                               │ Postgres    │  │ only) → commit JSON/imgs │
  │ zod·dedupe·score  │        └─ raw hits → Blobs (rollup 2×/day) ───▶  │ (Launch,    │  │ → Netlify build hook     │
  └─┬──────┬──────┬───┘                                                  │ 0.25 CU)    │  └────┬─────────────────────┘
    │      │      └─ photos: magic bytes → sharp re-encode → AES-GCM → Blobs   ▲         │       ▼ build fetches content @sha
    │      └─ INSERT lead ─────────────────────────────────────────────────────┘         │       (read-only deploy key), 15 cr
    │         (DB down → encrypted Blobs outbox; cron-outbox lists Blobs only)           │       deploy webhook (JWS) → "Live ✓"
    └─ waitUntil: each first responder's primary channel (push or SMS) + email record; Blobs marker escalate/<id>
 Quo webhooks → fn quo-webhook (verify, dedupe by webhook-id) → Blobs buffer; only missed calls from unknown
   numbers and outgoing contact to a lead with an open marker touch the DB immediately; the rest is batched
 GitHub Actions: CI (types, tests, JS budget, LHCI on a local prod build) · migrations (DDL role) · nightly
   encrypted pg_dump → Cloudflare R2 · post-deploy PSI on production · heartbeat check · spend checks
```

### 5.1 Packages (pin these; npm latest on 2026-12-03)

| Purpose | Package | Version |
|---|---|---|
| Framework | `astro` | 7.4.14 (≥ 7.4.14 is required for GHSA-3285-4h5r-3q5x) |
| Netlify adapter | `@astrojs/netlify` | 8.2.14 |
| Admin islands | `svelte`, `@astrojs/svelte` | 5.60.0, 9.1.6 (≥ 9.1.2 for GHSA-f4j9-crrj-867q) |
| Sitemap (exclude /admin) | `@astrojs/sitemap` | 3.7.7 |
| Netlify runtime types / Blobs | `@netlify/functions`, `@netlify/blobs` | 6.1.2, 11.1.12 |
| Postgres driver | `@neondatabase/serverless` (+ `ws` 8.23.1 for the Pool) | 1.2.2 |
| ORM and migrations | `drizzle-orm`, `drizzle-kit` (stay on 0.45.x; 1.0 is still RC) | 0.45.4, 0.31.11 |
| Validation | `zod` (or `astro/zod`) | 4.6.7 |
| Auth (pin all three together) | `better-auth`, `@better-auth/passkey`, `@better-auth/drizzle-adapter` | 1.7.29, 1.7.29, 1.7.29 |
| Quo webhook signatures | `svix` (or `standardwebhooks` 1.4.1, or ~20 lines of WebCrypto) | 2.11.2 |
| Image re-encode (photos, admin uploads) | `sharp` (server); file type checked from magic bytes (hand-rolled or `file-type` 22.3.0) | 0.35.6 |
| JWT/JWS verification (Netlify deploy webhook) | `jose` | 6.2.19 |
| IDs | `ulid` | 3.0.2 |
| Phone normalization | `libphonenumber-js` | 1.13.18 |
| Email | `resend` | 6.41.0 |
| Web Push | `web-push` (+ `@types/web-push` 3.6.4) | 4.0.0 |
| Telegram (optional) | plain `fetch` to the Bot API | — |
| GitHub commits (content repo) | `@octokit/auth-app` + REST via `fetch` | 8.3.1 |
| Charts (admin only) | server-rendered SVG, or `uplot` | 1.6.32 |
| CSV | hand-rolled streaming writer | — |
| Testing | `vitest`, `@playwright/test`, `@lhci/cli`, `unlighthouse` | 5.1.2, 1.65.2, 0.16.1, 0.20.0 |

Not used, and why:
- `lucia` is deprecated.
- `auth-astro` / `@auth/core` get maintenance only.
- `@clerk/astro` has no MFA or passkeys on free.
- Better Auth `twoFactor`, `magicLink`, `emailOTP` and `emailAndPassword` are not needed with passkey-only sign-in, and they are where recent advisories cluster (§2.8).
- `@astrojs/db` is an extra abstraction.
- `@netlify/neon` is the beta-era client.
- `twilio` is dropped. Quo is the SMS path, and Twilio comes back only if Quo's API is unavailable.

### 5.2 Repos and layout

Two private repos in the business's GitHub organization:

```
verdant-site/                         # code; linked to Netlify; agency members push here
  astro.config.mjs  netlify.toml  drizzle.config.ts  drizzle/ (SQL migrations)
  src/
    content.config.ts                 # Zod schemas for content JSON (build-time validation)
    pages/                            # PUBLIC, prerendered (default)
    pages/admin/**                    # export const prerender = false; all load data via AdminLayout → requireRole
    pages/api/admin/**                # export.csv, photo stream (prerender=false)
    actions/index.ts                  # Astro Actions (admin mutations), names allowlisted in middleware
    middleware.ts                     # host split, default-deny, headers (§13.3)
    templates/                        # page bodies that take data as props (used by public pages AND /admin/preview)
    admin/                            # admin-only components (Svelte), styles, i18n (en/ru)
    lib/{db,auth,leads,notify,content,analytics,crypto}/   # shared server code (no browser imports)
  netlify/functions/                  # lead.mts t.mts auth.mts quo-webhook.mts telegram-webhook.mts deploy-webhook.mts
                                      # cron-outbox.mts cron-escalate.mts cron-quo-batch.mts cron-rollup.mts
                                      # cron-promo.mts cron-retention.mts cron-health.mts
  public/admin/                       # manifest.webmanifest, sw.js (scope /admin/), icons
  scripts/                            # fetch-content.mjs, check-public-js.mjs, restore-backup.ts, seed-fake.ts
  .github/workflows/                  # ci.yml, migrate.yml, backup.yml, psi.yml, heartbeat.yml, spend.yml

verdant-content/                      # content only; NOT linked to Netlify; the Content Bot App is installed only here
  site/business.json pricing.json areas.json promo.json reviews.json faqs.json   # owner-editable (v1)
  site/services.json brands.json                                                  # developer-owned copy
  uploads/                            # admin images (already re-encoded by the admin)
```

### 5.3 `astro.config.mjs` (sketch)

```js
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://appliancehvacexperts.com',
  output: 'static',                       // public pages prerendered by default
  adapter: netlify({ imageCDN: false }),  // build-time sharp images → fully static public assets
  session: false,                         // Better Auth owns sessions (Astro ≥ 7.2)
  integrations: [svelte(), sitemap({ filter: (u) => !u.includes('/admin') })],
  security: {
    checkOrigin: true,
    csp: {                                // meta tag with hashes; verify option names against the docs when implementing
      scriptDirective: { resources: ["'self'", 'https://challenges.cloudflare.com'] },  // Turnstile, public form only
      directives: ["frame-src https://challenges.cloudflare.com", "img-src 'self' data: blob:", "connect-src 'self'"],
    },
  },
});
```

`netlify.toml` essentials:
- `[build] command = "node scripts/fetch-content.mjs && npm run build"`, `publish = "dist"`.
  - `fetch-content` clones `verdant-content` at the SHA passed in `INCOMING_HOOK_BODY`, or at `main`, with the read-only deploy key.
- `[build.environment] NODE_VERSION = "22"`. Astro needs ≥ 22.23.4. Move to 24 once the functions runtime is confirmed on first deploy.
- Host split with redirects:
  - On `admin.<domain>`, only `/admin/*`, `/_actions/*`, `/api/admin/*`, `/api/auth/*` and `/l/*` are served. Everything else gets a 301 to the public host.
  - On the public host, `/admin*` and `/_actions/*` return 404.
  - Middleware enforces the same rules (§13.3).
- Security headers for **static** public files go in `netlify.toml`. Functions and SSR set their own (§2.1).
- `sharp` is marked as an external node module for `lead.mts` and the SSR function.

---

## 6. Data model

### 6.1 Postgres (Drizzle schema mirrors this DDL)

Better Auth tables (`user`, `session`, `account`, `verification`, `passkey`, `rateLimit`) are generated by its CLI. We extend `user` with:
- `role` (owner | manager | tech)
- `active`
- `phone_e164`
- `notify_prefs jsonb`: primary channel (push | sms | telegram), quiet hours, and whether the user is a first responder or a backup
- `telegram_user_id`
- `locale`

```sql
create type lead_status as enum ('new','contacted','scheduled','done','lost','spam');
create type lead_channel as enum ('web_form','phone_call','missed_call','sms','manual');

create table leads (
  id                text primary key,                 -- ULID: sortable, NOT secret; never used as an authorization factor
  site_key          text not null default 'appliancehvacexperts.com',  -- multi-site ready
  channel           lead_channel not null default 'web_form',
  status            lead_status  not null default 'new',
  needs_review      boolean not null default false,   -- no valid Turnstile token or high spam score: push only, no SMS/email/escalation
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  first_contacted_at timestamptz,                     -- speed-to-lead KPI
  first_contact_via text,                             -- 'quo_call'|'quo_sms'|'manual'|'telegram'
  scheduled_for     timestamptz,
  completed_at      timestamptz,
  lost_reason       text,                             -- 'price','no_answer','out_of_area','diy','competitor','other'
  assigned_to       text references "user"(id),
  -- customer
  name              text not null,
  phone_e164        text not null,
  email             text,
  zip               text not null,
  city              text,                             -- derived from areas.json ZIP map at intake
  in_service_area   boolean not null default true,
  address_note      text,                             -- optional; never gate codes (form copy says so)
  -- job
  category          text not null,                    -- 'appliance' | 'hvac'
  service_slug      text not null,
  brand             text,
  model             text,
  symptoms          text,
  preferred_window  text,                             -- 'asap','morning','afternoon','evening','any'
  preferred_date    date,
  photo_keys        text[] not null default '{}',     -- Blobs keys in store 'lead-photos' (AES-GCM encrypted)
  job_value_cents   integer,                          -- optional, for revenue-by-source
  -- consent (evidence if customer SMS is ever automated)
  sms_consent       boolean not null default false,
  sms_consent_text_v text,
  sms_consent_at    timestamptz,
  -- attribution
  source            text,                             -- google_organic|google_ads|gbp|lsa|yelp|nextdoor|facebook|direct|referral|phone|other
  utm_source text, utm_medium text, utm_campaign text, utm_term text, utm_content text,
  gclid text, gbraid text, wbraid text, msclkid text,
  referrer          text,
  landing_page      text,
  submit_page       text,
  device            text,                             -- 'mobile'|'tablet'|'desktop'
  -- anti-abuse (no raw IP stored)
  ip_hash           text,                             -- HMAC-SHA256(IP_HASH_SECRET, ip)
  turnstile_ok      boolean,
  spam_score        smallint not null default 0,
  spam_reasons      text[] not null default '{}',
  duplicate_of      text references leads(id),
  external_ref      text,                             -- Quo call/message id
  search tsvector generated always as (
    to_tsvector('simple', coalesce(name,'')||' '||coalesce(phone_e164,'')||' '||coalesce(zip,'')||' '||
                coalesce(city,'')||' '||coalesce(brand,'')||' '||coalesce(model,'')||' '||coalesce(symptoms,''))
  ) stored
);
create index leads_inbox_idx  on leads (site_key, status, created_at desc);
create index leads_phone_idx  on leads (phone_e164, created_at desc);
create index leads_assignee   on leads (assigned_to, status);
create index leads_search_idx on leads using gin (search);
create unique index leads_external_ref on leads (external_ref) where external_ref is not null;

create table lead_events (              -- timeline: notes, status changes, calls, notifications
  id        bigint generated always as identity primary key,
  lead_id   text not null references leads(id) on delete cascade,
  at        timestamptz not null default now(),
  actor_id  text references "user"(id), -- null = system
  type      text not null,              -- created|status|assigned|note|call|sms|photo|photo_rejected|edit|duplicate|notified|escalated
  from_status lead_status, to_status lead_status,
  body      text,
  meta      jsonb not null default '{}'
);
create index on lead_events (lead_id, at);

create table invites (                  -- owner-issued, single use; the token itself is never stored
  id text primary key,
  token_hash text not null unique,      -- SHA-256 of 32 random bytes
  user_id text not null references "user"(id) on delete cascade,   -- user row created inactive at invite time
  created_by text not null references "user"(id),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,      -- created_at + 72 h
  used_at timestamptz
);

create table notification_log (
  id bigint generated always as identity primary key,
  lead_id text references leads(id) on delete cascade,
  channel text not null,                -- push|sms|email|telegram
  recipient_user_id text references "user"(id), status text not null, error text,
  at timestamptz not null default now()
);

create table push_subscriptions (
  id text primary key, user_id text not null references "user"(id) on delete cascade,
  endpoint text not null unique, p256dh text not null, auth text not null,
  user_agent text, created_at timestamptz default now(), last_success_at timestamptz
);

create table content_drafts (           -- one row per collection; autosaved
  collection text primary key,          -- 'business','pricing','areas','promo','reviews','faqs'
  data jsonb not null,
  base_commit text,                     -- content-repo sha the draft was based on (conflict detection)
  updated_by text references "user"(id), updated_at timestamptz default now()
);

create table publishes (
  id text primary key,
  content_sha text,                     -- commit in verdant-content
  deploy_id text unique,                -- idempotency key for the deploy webhook
  deploy_url text,
  state text not null default 'committing',   -- committing|building|ready|error
  summary jsonb,                              -- plain-English change list
  requested_by text references "user"(id), created_at timestamptz default now(), finished_at timestamptz
);

create table analytics_daily (          -- cookieless traffic, rolled up from Blobs
  day date not null, site_key text not null, path text not null, source text not null, device text not null,
  views integer not null default 0, visitors integer not null default 0,
  primary key (day, site_key, path, source, device)
);
create table analytics_events_daily (   -- call_click, form_start, form_submit, sms_click
  day date not null, site_key text not null, name text not null, path text not null, source text not null,
  count integer not null default 0,
  primary key (day, site_key, name, path, source)
);

create table audit_log (                -- every admin write, auth event (new passkey, new device, role change, break-glass), export
  id bigint generated always as identity primary key, at timestamptz default now(),
  actor_id text, action text not null, entity text not null, entity_id text, diff jsonb, ip_hash text
);
create table settings (key text primary key, value jsonb not null);
  -- business hours per weekday, escalation minutes, quiet hours, alert thresholds, monthly publish budget
```

Database roles:
- `app_rw`: DML on app tables only. Used by Functions.
- `migrator`: DDL. Used only from GitHub Actions.
- `backup_ro`: read-only. Used by the nightly dump.

### 6.2 Content JSON (in `verdant-content`, validated by Zod in `src/content.config.ts`)

Owner-editable in v1. All fields are **plain text**: a blank line starts a new paragraph, and there is no Markdown or HTML.

```ts
// business.json (single object) — "Quick settings"
{ name, legalName, phoneDisplay, phoneE164 /* Quo business number */, smsE164?, email,
  serviceAreaBusiness: true, address?: { street, city, state, zip },
  hours: [{ day: 'mon'..'sun', open: '08:00', close: '18:00', closed?: boolean }], hoursNote?,
  licenses: { bhgs?: { number, label: 'BHGS Registration' }, cslb?: { number, classification: 'C-20' } },
  diagnosticFee: { amountCents, waivedWithRepair: boolean, note? }, warranty: { partsDays, laborDays, note? },
  paymentMethods: string[], gbpUrl?, social: { yelp?, facebook?, nextdoor? }, foundedYear? }

// pricing.json: [{ id, label, fromCents?, note?, order }]
// areas.json:   [{ slug, city, zips: string[], order, published }]      // owners toggle/reorder; intro copy is developer-owned
// promo.json:   { enabled, text, linkText?, href? /* same-site paths only */, startsAt?, endsAt?, variant: 'info'|'deal' }
// faqs.json:    [{ id, question, answer, services: string[], order, published }]
// reviews.json: [{ id, author, rating: 1..5, text, date, source: 'google'|'yelp'|'nextdoor'|'direct',
//                  sourceUrl /* required unless 'direct' */, serviceSlug?, city?, featured, published }]
```

Developer-owned (edited in Git by the agency):
- `services.json`: slugs, names, body copy, symptoms, brand links
- `brands.json`
- area intro copy

These are SEO-critical. A later "advanced" toggle can expose them to managers.

Content rules:
- The admin validates with the same Zod schemas before committing. The build validates again, so content can't break the site.
- Text is rendered escaped. Links in `promo.href` must be same-site paths.
- Reviews require a source URL. The FTC rule banning fake reviews has been in force since 2024-10-21.
- The licence numbers render site-wide (footer and contact page).
- Admin image uploads accept JPEG, PNG and WebP only (**no SVG**). They are re-encoded before commit (§10).

---

## 7. Routes and functions

| Route | Host | Runtime | Auth | Purpose |
|---|---|---|---|---|
| `POST /api/lead` | public | Function `lead.mts`, `rateLimit` 5/60 s per IP+domain | public | Lead intake (multipart or urlencoded). Returns `303 → /contact/#request-sent` for no-JS, or JSON. |
| `POST /api/t` | public | Function `t.mts`, `rateLimit` 60/60 s | public | Cookieless pageview and event beacon → Blobs `analytics-raw` |
| `ALL /api/auth/*` | admin | Function `auth.mts` (Better Auth handler), `rateLimit` 30/60 s | Better Auth | Passkey sign-in, invite passkey registration, sessions. Overwrites a trusted client-IP header from `context.ip`. Sets its own headers. |
| `POST /api/hooks/quo` | admin | Function `quo-webhook.mts`, `rateLimit` 120/60 s | Standard Webhooks signature | Verify, dedupe by `webhook-id`, buffer to Blobs. Fast path for missed calls from unknown numbers and outgoing contact (§9.4). |
| `POST /api/hooks/telegram` | admin | Function (optional), `rateLimit` | `X-Telegram-Bot-Api-Secret-Token` + `from.id` check | Inline buttons (Contacted / Assign to me / Spam), account linking |
| `POST /api/hooks/netlify-deploy` | admin | Function | JWS `x-webhook-signature` (HS256, `iss: netlify`, body sha256) | Updates `publishes.state`, idempotent by `deploy_id` |
| cron `cron-outbox` (*/10 min) | — | Scheduled | — | Lists Blobs `lead-outbox/`. Touches the DB **only if the list isn't empty.** |
| cron `cron-escalate` (*/5 min) | — | Scheduled | — | Lists Blobs `escalate/`. Touches the DB **only for markers that are due** (§9.3). |
| cron `cron-quo-batch` (3×/day in business hours) | — | Scheduled | — | Ingests buffered Quo events (known contacts, answered calls, inbound texts) |
| cron `cron-rollup` (2×/day: 13:00 and 23:30 PT) | — | Scheduled | — | Blobs raw hits → `analytics_*_daily`, then delete raw |
| cron `cron-promo` (daily, 08:05 PT) | — | Scheduled | — | Compares the promo window with the live site's `/_status.json`. Fires the build hook only when the state changes. **No DB.** |
| cron `cron-retention` (weekly) | — | Scheduled | — | Anonymize spam/lost leads after 24 months. Delete photos 12 months after a lead closes. |
| cron `cron-health` (daily, 07:00 PT) | — | Scheduled | — | Synthetic lead through the full path to a test recipient. Writes a heartbeat (§13.7). |
| `/admin/login`, `/admin/accept-invite?t=…` | admin | Astro SSR | public (allowlisted) | Passkey sign-in; invite acceptance (register passkey) |
| `/l/<leadId>` | admin | Astro SSR | staff | Short deep link used in SMS/push → `/admin/leads/<id>` |
| `/admin` | admin | Astro SSR | any staff | Today: new leads, untouched > 10 min, scheduled today, status chip |
| `/admin/leads?status=&assignee=&service=&city=&source=&from=&to=&q=` | admin | Astro SSR | staff (techs: assigned only) | Inbox (cards on mobile, table on desktop) |
| `/admin/leads/[id]` | admin | Astro SSR | staff (object-level check) | Detail. **Call** = `openphone://dial?number=<lead>&from=<business number>&action=call`; **Text** = `openphone://message?number=…&from=…`. Desktop falls back to `tel:`/`sms:` or copy. Also status, assign, notes, photos, timeline. |
| `/admin/leads/new` | admin | Astro SSR | owner/manager | Manual lead (Yelp, LSA, referral, walk-in) |
| `/api/admin/leads.csv?<filters>` | admin | Astro endpoint | owner/manager + **step-up** | Streaming CSV export (formula-injection safe, audit-logged) |
| `/api/admin/photos/[leadId]/[n]` | admin | Astro endpoint | staff + object-level check | Decrypts and streams a photo with sandboxing headers (§13.4) |
| `/admin/content`, `/admin/content/[collection]` | admin | Astro SSR | owner/manager | Editors per collection, autosaved drafts |
| `/admin/preview/[...path]` | admin | Astro SSR | owner/manager | Renders the real public templates with draft content. `noindex`, `no-store`, 0 credits. |
| `/admin/publish` | admin | Astro SSR | owner/manager + **step-up** to publish | Diff summary, Publish, history, revert, "12 of 40 publishes used this month" |
| `/admin/analytics` | admin | Astro SSR | owner/manager | Lead and traffic dashboards |
| `/admin/team`, `/admin/settings` | admin | Astro SSR | owner + **step-up** for changes | Invite, roles, deactivate; business hours, escalation, routing, budgets |
| Astro Actions (`/_actions/*`) | admin | SSR function | names allowlisted in middleware; `requireRole()` + object checks in every handler | `leads.{updateStatus,assign,addNote,update,create,markSpam,merge}`, `content.{saveDraft,uploadImage,publish,revert}`, `team.{invite,setRole,deactivate}`, `push.{subscribe,unsubscribe,test}`, `settings.update` |

Pro's 5 code-based rate-limit rules are used by: lead, t, auth, quo-webhook, telegram-webhook.

The public endpoints are separate plain Netlify Functions for three reasons:
- They get their own `rateLimit` rules.
- They have tiny bundles and fast cold starts.
- They still share `src/lib/**`.

**In every non-production context (Deploy Preview, branch deploy), all admin, auth and `/api/admin` routes return 404.** `ADMIN_ENABLED` and every production secret exist only in the production context (§13.6).

---

## 8. Lead intake (the money path)

### 8.1 Flow inside `lead.mts`

1. Check the host is the public host. Parse `formData()`. If the honeypot (`company_website`) is filled, return a fake success and drop the request.
2. **Turnstile:** POST `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `secret`, `response`, `remoteip: context.ip` and an `idempotency_key`.
   - A missing token (no-JS user) **is not rejected**. The lead is flagged `turnstile_ok=false` and gets +2 spam score.
3. Zod validation:
   - phone through `libphonenumber-js` (US, stored as E.164)
   - ZIP matched against `areas.json` (if it isn't there, `in_service_area=false`, but the lead is still accepted)
   - service slug in `services.json`
   - symptoms ≤ 2,000 characters; URLs in them add spam score
4. **Alert level:**
   - `full` if `turnstile_ok && spam_score < 3`.
   - Otherwise `review`: `needs_review=true`, push to first responders only, and no SMS, email or escalation.
   - This keeps bots from draining SMS credit and Resend's 100/day.
5. Duplicate check: if the same `phone_e164` sent a lead in the last 24 h, add a `duplicate` event to the existing lead and notify it as "repeat request".
6. Insert into Postgres with a ULID id.
   - **If the DB fails**, write `lead-outbox/<ulid>` to Blobs (strong consistency, **AES-GCM encrypted** with `DATA_ENC_KEY`). `cron-outbox` re-inserts it later.
   - **A lead is never lost.**
7. Respond immediately: `303 /contact/#request-sent`, or `{ok:true}` for fetch.
8. `context.waitUntil(...)`:
   - **Photos (§8.3).**
   - Notify the first responders.
   - If the level is `full`, write the escalation marker `escalate/<leadId>` = `{dueAt}`, plus the index key `escalate-by-phone/<HMAC(phone)>` → leadId (§9.3).

```ts
// netlify/functions/lead.mts (skeleton)
import type { Config, Context } from '@netlify/functions';
export default async (req: Request, context: Context) => {
  if (!isPublicHost(req)) return new Response(null, { status: 404 });
  const fd = await req.formData();
  if (fd.get('company_website')) return done(req);              // honeypot
  const verdict = await verifyTurnstile(fd.get('cf-turnstile-response'), context.ip);
  const lead = parseLead(fd, { verdict, ipHash: hmac(context.ip) }); // zod + phone + ZIP + spam score + alert level
  const saved = await saveLeadOrOutbox(lead);                    // Postgres, else encrypted Blobs outbox
  const photos = fd.getAll('photos').slice(0, 4);
  context.waitUntil(afterIntake(saved, photos));                 // photos → notify → escalation marker
  return done(req, saved.id);                                    // sets its own security headers
};
export const config: Config = {
  path: '/api/lead',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
```

### 8.2 Keeping the form PSI-neutral

- The form is plain HTML: `<form method="post" action="/api/lead" enctype="multipart/form-data">`, with `autocomplete` attributes (`tel`, `postal-code`, `name`). It works with JS off.
- A ≤ 1 KB bootstrap attaches `focusin`/`pointerdown` listeners to the form.
  - **Only on first interaction** does it `import()` the enhancer chunk (inline validation, multi-step UI, photo resize) and inject the Turnstile script (`render=explicit`, `appearance: 'interaction-only'`).
  - PSI never interacts, so it never downloads any of this.
  - The CSP allows `challenges.cloudflare.com` for script and frame on public pages only. The admin host never loads Turnstile.
- The no-JS success state needs no `/thanks` page: the server redirects to `/contact/#request-sent`, and CSS `:target` shows the success panel.
  - Why: a `noindex` thank-you page fails Lighthouse's SEO audit. This trick keeps every public URL indexable and at SEO 100.
- Attribution: the inline beacon (§11) stores first-touch `{utm_*, gclid/gbraid/wbraid/msclkid, referrer, landing}` in `localStorage` (no cookies, 30-day TTL). The enhancer copies it into hidden fields at submit. Without JS, the lead still gets `referrer`, `submit_page` and `device` from the request headers.

### 8.3 Photos

- **Client side, after interaction:** `createImageBitmap` → canvas → `toBlob('image/jpeg', 0.8)`, max 1,600 px on the long edge, typically 150–400 KB per photo.
  - That keeps 4 photos well under the **6 MB buffered body (about 4.5 MB of binary after base64)** limit.
  - Safari decodes HEIC here, so iPhone photos arrive as JPEG. The canvas step also drops EXIF.
- **Server side, for every photo, whatever path it came by:**
  1. Read the first bytes and detect the type from **magic bytes**. Allow JPEG, PNG and WebP only. The client-supplied `Content-Type` and filename are ignored.
  2. Re-encode with `sharp`: `.rotate()`, resize to ≤ 1,600 px, output JPEG. This strips **all metadata, including GPS**.
     - sharp's prebuilt binaries don't decode HEVC-encoded HEIC [inferred], so HEIC that reaches the no-JS path is rejected.
  3. Anything rejected is dropped, and the lead gets a `photo_rejected` event. The lead itself is always kept.
  4. Encrypt with AES-256-GCM (`DATA_ENC_KEY`, production only) and store it in Blobs `lead-photos/<leadId>/<n>`. The metadata holds the canonical type only.
- **No-JS path:** the field is capped at 4 MB total by server validation, with a friendly error.
- **Serving:** only through `/api/admin/photos/...`, after an object-level check, with sandboxing headers (§13.4).
- If photo or video volume grows, switch to Supabase Storage or Cloudflare R2 with presigned PUT URLs. The interface is isolated in `lib/leads/photos.ts`.

---

## 9. Notifications

### 9.1 Channels

| Channel | Cost | Latency | Role |
|---|---|---|---|
| **Web Push** (VAPID, `web-push` 4.0.0) to the admin PWA on the admin host | $0 | ~1–3 s | **Primary option A.** iOS 16.4+ needs the app installed to the Home Screen, and permission must come from a tap. SW at `/admin/sw.js`, scope `/admin/`. Actions: "Call (Quo)", "Open". |
| **SMS from a dedicated internal Quo number** | $5/mo number + $0.01/segment | ~2–5 s | **Primary option B** and the escalation channel for people who chose SMS. Sent from a number that isn't the customer-facing line, so alerts don't clutter the shared Quo inbox [inferred]. |
| **Email** (Resend) | $0 (3k/mo, 100/day) | ~5–30 s | One **record** per verified lead to a shared mailbox, a daily digest, and developer alerts. Not used for sign-in. |
| **Telegram bot** (optional) | $0 | ~1 s | Only for staff who already live in Telegram. **Direct messages** to linked users, with no group. |
| Twilio (fallback only) | toll-free $2.15/mo + ~$0.0125/SMS | ~2–5 s | Only if Quo's API is unavailable |

### 9.2 Routing rules

- **Recipients come only from active users in the database**, never from env vars.
  - Each user picks **one** primary channel at onboarding (`notify_prefs.primary`) and a role in routing: **first responder** (gets new leads) or **backup** (gets escalations).
  - Techs get pushes only for leads assigned to them.
- **Deactivating a user** does all of this in one transaction: revoke all sessions, delete their push subscriptions, unlink Telegram, and remove them from routing.
- Alert level from §8.1:
  - `review` leads get one push to first responders and nothing else.
  - `full` leads get every first responder's primary channel, plus the email record.
- **Message templates:**
  - SMS is **GSM-7 only, ≤ 160 characters, no emoji**. Customer text is transliterated, or non-GSM characters are dropped, and the symptoms are cut to fit. Example:
    `New lead: Fridge Sub-Zero 92109 La Jolla. "Not cooling, ice maker leaking" 619-555-0134 admin.appliancehvacexperts.com/l/01JF3Q8Z6M`
  - The link opens the lead card, whose **Call** button dials from the business line through Quo.
  - Push carries the same content plus action buttons. Full PII stays in the admin.
- **Quiet hours** per user: SMS is held, push still arrives, and escalations wait until opening time (§9.3).
- **Budget guards:**
  - Lead-record emails stop at 50/day, after which the rest go into the digest. That protects Resend's 100/day.
  - An SMS circuit breaker: above 20 SMS/hour, it switches to push plus one summary SMS.
  - Every send is logged in `notification_log`. Failures alert the developer.
- **Replying to customers:** the **Text** button opens the Quo app on the business number (`openphone://message`). That is 1:1 conversational texting and needs no new A2P campaign.
  - If the owners later want automatic customer confirmations, they need the form's SMS-consent checkbox (already in the prototype), versioned in `sms_consent_text_v`, and a campaign that describes that opt-in.

### 9.3 Escalation without waking the database

- At intake, `lead.mts` writes the Blobs marker `escalate/<leadId>` = `{dueAt}`.
  - `dueAt` = created + 10 min if the lead arrives during business hours (from `settings`, per weekday).
  - Otherwise it is next opening + 10 min. An optional "after-hours urgent" toggle can apply to no-heat or no-cool HVAC leads.
- It also writes `escalate-by-phone/<HMAC(phone)>` → leadId, so Quo events can find the marker without the DB.
- `cron-escalate` (every 5 min) **only lists the `escalate/` prefix in Blobs.** For each marker that is due:
  1. Load the lead (the DB wakes only now).
  2. If it still has no `first_contacted_at`, alert the **backup person** on their primary channel.
  3. Log `escalated` and delete the marker.
- Markers are deleted when:
  - staff tap **Contacted** or change the status
  - the Telegram button is pressed
  - **Quo shows outgoing contact** with that number (§9.4)

### 9.4 Quo webhooks (calls and texts)

- Webhooks are **created through the 2026-03-30 API** (`POST /webhooks`), not in the Quo app, which would create legacy `OpenPhone-Signature` webhooks.
- Subscribed events: `call.missed`, `call.completed`, `message.received`, `message.delivered`.
- `quo-webhook.mts` handles each delivery in this order:
  1. Verify the signature (svix with the `whsec_` key), rejecting timestamps more than 5 min off.
  2. Dedupe by `webhook-id` with a Blobs `onlyIfNew` write.
  3. Store the event in a Blobs buffer.
- Fast path (immediate DB write):
  - **Outgoing** `call.completed` or `message.delivered` to a number with an `escalate-by-phone` marker → set `first_contacted_at`, `first_contact_via`, and status `contacted` (if still `new`), and delete the markers.
    - Staff never tap a status just to silence an alert.
    - An outgoing "answered" call can mean voicemail picked up, so it counts as an attempt; staff can still mark "no answer".
  - `call.missed` with `contacts.lookupStatus = 'none'` (unknown caller) → create a `missed_call` lead and push to first responders immediately.
- Batched by `cron-quo-batch` (3× a day):
  - Incoming answered calls from unknown numbers lasting ≥ 30 s → `phone_call` lead (source `phone`).
  - Inbound texts from unknown numbers → `sms` lead with `needs_review` (spam texts are common).
  - Events from **matched** contacts never create leads. They only attach to an open lead with the same number.
- Limitation: `source = phone` can't tell a Google Business Profile call from a website call.
  - Separate $5/mo Quo tracking numbers could, but they conflict with NAP consistency for local SEO.
  - That decision goes to the local-SEO plan and is not in v1.
- `call.summary.completed` is not used. It needs Quo Business or Scale.

---

## 10. Content editing and the rebuild flow

```
Owner edits (phone)  →  Zod-validated autosave → content_drafts (Postgres)
   "Preview"   → /admin/preview/<page>: the real public templates rendered on demand with the draft (noindex, no-store) — 0 credits
   "Publish"   → step-up passkey check → GitHub App: one commit to verdant-content@main (Git Data API, non-force, retry on race)
               → POST Netlify build hook (trigger_title "Admin publish by <name>", body = content sha)  — a trusted deploy
               → build: fetch-content @sha (read-only deploy key) → Zod validation → astro build (≈1–2 min, 15 credits)
               → deploy webhook (JWS, idempotent by deploy_id) → publishes.state = ready → admin "Live ✓"
   "Revert"    → new commit restoring a previous publish's files → build hook
   Build fails → owner sees "Not published. Your live site is unchanged. We've told the developer." → developer alerted
```

- **Why a separate content repo (least privilege):**
  - The GitHub App's private key lives in the runtime, and the App is **installed only on `verdant-content`** with `contents: read & write`.
  - If the admin function were compromised, the attacker could change copy. The build still validates it with Zod, renders it as escaped text, and uses re-encoded images.
  - The attacker **cannot** push code to the site repo, add a script to the lead form, or change `netlify.toml`.
  - The site repo stays protected by Git membership and 2FA, with no bot write access.
- **Why a build hook:** builds from build hooks are exempt from the Deploy Request Policy, so a publish never waits on whether Netlify recognizes the commit author. The content repo isn't linked to Netlify, so bot commits trigger nothing by themselves.
- **Why an in-admin preview instead of a branch deploy:**
  - Previews are private on credit plans (owner-only on Personal; members-only on Pro). Managers and phone users would hit a Netlify login wall.
  - A preview build also takes a concurrent build slot and 1–2 minutes.
  - The public pages render from `src/templates/*` components that take data as props. `/admin/preview/*` renders the same components with draft data.
- **Git Data API sequence (content repo):** `GET ref` → `POST blobs` (images, base64) → `POST trees {base_tree}` → `POST commits {parents:[head]}` → `PATCH refs/heads/main {force:false}`. The commit author is "Verdant Admin", and the trailer is `Edited-by: <staff name>`.
- **Admin uploads:**
  - The client converts to JPEG (HEIC is decoded on the device).
  - The server checks magic bytes (JPEG/PNG/WebP only, **SVG rejected**) and re-encodes with sharp to ≤ 2,400 px with metadata stripped.
  - Then it commits to `uploads/`, and `astro:assets` makes AVIF/WebP at build.
- **Monthly publish budget** (replaces the daily cap):
  - Default 40 content publishes a month (600 credits), shown in plain English: "12 of 40 publishes used this month".
  - `cron-promo` publishes count against it.
  - Code deploys and the monthly Renovate batch are counted in the credit widget.
  - Publish is disabled while a build is running.
  - The Publish dialog shows a plain-English diff ("Diagnostic fee $89 → $79 · 1 FAQ added · Promo banner on").
- **Promo windows:** a static site can't hide a banner at `endsAt` by itself. `cron-promo` compares the window with the live `/_status.json` (emitted at build) and fires the build hook only when the state changes. It needs no DB. Client-side hiding was rejected because it causes CLS.
- **Alternative** (if two repos are ever unwanted): keep content versions in Postgres (`content_versions`), and let the build read them through a read-only role. The runtime then holds only the build-hook URL. The trade-off is that the build depends on DB uptime, and history lives in SQL instead of Git.
- **Developers** change `services.json`, `brands.json` and area copy by PR on `verdant-content`. A site-repo push builds against content `main`.

---

## 11. Analytics

### 11.1 Leads (SQL over `leads`, America/Los_Angeles)

- Leads per day and week; split by service, city/ZIP, source, channel (web/phone/missed call/SMS) and device.
- Funnel: new → contacted → scheduled → done / lost (with lost reasons).
- **Conversion rate** = (scheduled + done) / non-spam leads. **Win rate** = done / (done + lost).
- **Median time to first contact**, now measured automatically from Quo activity (§9.4).
- Revenue by source when `job_value_cents` is filled in.
- Site conversion = web leads / visitors, by landing page and source.
- Call-click rate = `call_click` events / visitors.
- Charts are server-rendered SVG. Zero client JS is the default even in the admin; `uplot` is an option later.
- If the owners use a field-service app (§16 step 0), "scheduled/done/revenue" come from that app's webhook instead of manual status changes.

### 11.2 Traffic: a first-party cookieless beacon (no third-party JS)

An inline script of about 600 bytes runs in the base layout after `load`, during idle time:

```html
<script is:inline>
(()=>{const s=()=>{try{const u=new URL(location.href),k='vd_ft',p=u.searchParams;
if(!localStorage.getItem(k)&&(p.has('utm_source')||p.has('gclid')||document.referrer))
localStorage.setItem(k,JSON.stringify({q:u.search,r:document.referrer,l:u.pathname,t:Date.now()}));
navigator.sendBeacon('/api/t',JSON.stringify({p:u.pathname,r:document.referrer,q:u.search}))}catch(e){}};
addEventListener('load',()=>('requestIdleCallback'in window?requestIdleCallback(s):setTimeout(s,1)))})()
</script>
```

- `tel:`/`sms:` clicks send `{e:'call_click'}` through one delegated listener in the same script.
- `t.mts`:
  - drops bots by user agent (including `Chrome-Lighthouse`/PageSpeed)
  - computes `visitor = HMAC(daily_salt, ip + ua)`, the Plausible-style daily-rotating hash; neither the IP nor the hash is ever stored long-term
  - derives `source` from UTM, then click IDs, then the referrer domain
  - writes one small JSON blob per hit to `analytics-raw/<yyyy-mm-dd>/<ulid>`
- `cron-rollup` (**twice a day**) reads the hits in batches and upserts `analytics_daily` / `analytics_events_daily` with distinct-visitor counts. Then it deletes the raw blobs, and after midnight the day's salt. The dashboard shows "traffic updated at 13:00".
- **Why not write straight to Postgres:** every pageview would wake Neon, and daytime traffic would keep compute up about 14 h/day. Buffering in Blobs keeps the DB asleep. [inferred]
- No cookies and no cross-site identifiers, so no consent banner is needed for this. The privacy policy still describes it.
- Netlify Pro's built-in analytics (30 days) serves as an independent cross-check.
- Plan B is Umami Cloud Hobby (100k events/mo, no cookies, about a 2 KB third-party script loaded after idle).

---

## 12. Keeping the public site at 100/100/100/100

1. **Isolation:**
   - Admin code lives only in `src/pages/admin/**` and `src/admin/**`, and is served only on `admin.<domain>`. The public host returns 404 for `/admin*` and `/_actions/*`.
   - Public layouts never import from `src/admin`.
   - The admin layout alone links `manifest.webmanifest`.
   - The service worker lives on the admin host with scope `/admin/`, so it never controls public pages.
   - `middlewareMode` stays the default (function), so middleware never runs for static files.
2. **JS budget check** (`scripts/check-public-js.mjs` in CI) scans `dist/**/*.html` (excluding `/admin`). Allowed:
   - the inline beacon (≤ 1 KB) on every page
   - the form bootstrap (≤ 1 KB) on pages with the form

   Anything else fails the build.
3. **Lighthouse CI** (`@lhci/cli` 0.16.1) runs in GitHub Actions against a **local production build** (`netlify build` + `netlify serve`), because Deploy Previews are private.
   - It covers every page template, mobile and desktop, as the median of 3 runs.
   - **After each production deploy**, a PSI API run (mobile and desktop) checks each template's live URL. Any score under 100 alerts the developer.
   - `unlighthouse` 0.20.0 does a periodic full-site scan.
4. **SEO 100 everywhere public:**
   - No `noindex` on public pages (see the `:target` trick in §8.2).
   - `/admin` is excluded from the sitemap. Every admin-host response carries `X-Robots-Tag: noindex, nofollow`, and the admin host 301s every non-admin path to the public host, so there's no duplicate content.
   - The admin login page will not score SEO 100, by design. It isn't a public page.
5. Images: build-time `astro:assets` (sharp) with explicit width/height and AVIF/WebP. Owner-uploaded images go through the same pipeline.
6. **CSP on public pages:** Astro's `security.csp` meta tag adds a few hundred bytes of hashes and doesn't affect Lighthouse scores.
   - Phase 0 must verify that the `is:inline` beacon is hashed. If not, add its hash in `scriptDirective.hashes`.
   - Phase 0 must also verify that Turnstile loads on interaction under the policy. [inferred]

---

## 13. Auth and security design

### 13.1 Authentication: passkeys only, invite only

Sketch (verify option names and endpoint paths against the docs when implementing):

```ts
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { admin } from 'better-auth/plugins';
import { createAccessControl } from 'better-auth/plugins/access';
import { passkey } from '@better-auth/passkey';

const ac = createAccessControl({
  user: ['create', 'list', 'get', 'update', 'set-role', 'ban'],     // deliberately no 'impersonate', no 'set-password'
  session: ['list', 'revoke', 'delete'],
});
const owner = ac.newRole({ user: ['create', 'list', 'get', 'update', 'set-role', 'ban'], session: ['list', 'revoke', 'delete'] });
const manager = ac.newRole({ user: [], session: [] });
const tech = ac.newRole({ user: [], session: [] });

export const auth = betterAuth({
  baseURL: 'https://admin.appliancehvacexperts.com',
  trustedOrigins: ['https://admin.appliancehvacexperts.com'],
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: 'pg' }),
  emailAndPassword: { enabled: false },
  session: {
    expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24,
    freshAge: 60 * 10,
    cookieCache: { enabled: false },              // immediate revocation (GHSA-fvxx-76fc-893x)
  },
  advanced: {
    useSecureCookies: true, cookiePrefix: 'vd',   // host-only cookies on the admin host (no Domain attribute)
    ipAddress: { ipAddressHeaders: ['x-vd-client-ip'] },  // auth.mts overwrites this header from context.ip
  },
  rateLimit: {
    enabled: true, storage: 'database',           // atomic on Postgres since 1.7.7; the Netlify edge rule is the first layer
    customRules: {
      '/passkey/generate-authenticate-options': { window: 60, max: 20 },
      '/passkey/verify-authentication': { window: 60, max: 10 },
      '/passkey/verify-registration': { window: 60, max: 5 },
    },
  },
  plugins: [
    admin({ ac, roles: { owner, manager, tech }, adminRoles: ['owner'], defaultRole: 'tech' }),
    passkey({
      rpID: 'admin.appliancehvacexperts.com', rpName: 'Repair Experts Admin',
      origin: 'https://admin.appliancehvacexperts.com',
      authenticatorSelection: { residentKey: 'required', userVerification: 'required' },
      registration: { requireSession: false, resolveUser: resolveInvite },  // checks hashed, unexpired, unused invite
    }),
  ],
  telemetry: { enabled: false },
});
```

- **Invite (the only way in):**
  1. An owner enters name, email and role, and confirms with step-up.
  2. The server creates an inactive `user` row and an `invites` row (SHA-256 of a 32-byte token, **72-hour** expiry, single use).
  3. The owner sends the link by text or email, or shows it as a QR code.
  4. On the phone they'll use, the new user opens the link. On iPhone they are first guided to **Add to Home Screen**.
  5. The user registers a **discoverable passkey with user verification required** (Face ID or fingerprint). `resolveUser` validates the invite through the opaque `context`. `createSession: true` signs them in, and the invite is marked used.
  6. Owners get a push: "Ana added a passkey on iPhone".
- **Daily sign-in:** one tap on the passkey (conditional UI), inside the installed app.
  - Passkeys are stored by the platform (iCloud Keychain, Google Password Manager), not in Safari's site storage. A passkey created in Safari therefore also works inside the Home Screen app, even though the app's cookies are separate from Safari's (WebKit bug 181849, "by design"). [inferred; test in Phase 0]
  - This is why magic links were a poor fit: the link opens in Mail or Safari and signs in *Safari*, not the installed app.
- **No passwords, no magic links, no email OTP, no TOTP.**
  - Passkeys are phishing-resistant multi-factor on their own: the device, plus biometrics or a PIN.
  - Removing email sign-in means control of someone's inbox no longer grants admin access. Auth also no longer shares Resend's 100/day quota.
- **Recovery:**
  - On a new phone, synced passkeys come back through iCloud Keychain or Google Password Manager.
  - Otherwise an owner re-issues an invite, and the user's old passkeys are revoked.
- **Owners and break-glass:**
  - **Two owner accounts** (both owners, or one owner plus a co-owner or office manager), each with **at least two passkeys**: a synced phone passkey plus a second device or a hardware security key.
  - An **agency break-glass owner account** on a hardware key only. Every sign-in with it pushes an alert to both owners and is audit-logged.
- **Step-up** (a fresh passkey assertion within the last 5 minutes, checked through `session.createdAt`) is required for:
  - CSV export
  - team and role changes
  - notification-routing changes
  - Publish and Revert
- **Sessions:**
  - Stored in the DB, 30 days, sliding renewal, **no cookie cache**.
  - Cookies are `__Secure-` prefixed, host-only on `admin.<domain>`, `HttpOnly`, `Secure`, `SameSite=Lax`.
  - Deactivating a user or changing a role calls `revokeUserSessions` and takes effect on the next request.
- **Auth events** are audit-logged and pushed to owners: new passkey, sign-in from a new device, role change, break-glass sign-in.
- **`auth.mts`** is the only HTTP entry to Better Auth. The admin SSR calls `auth.api.getSession()` in-process, on every request, against the DB.

### 13.2 Authorization

| Role | Leads | Content / publish | Analytics | Team / settings / export |
|---|---|---|---|---|
| owner | all | yes | yes | yes |
| manager (dispatcher) | all | yes | yes | export only |
| tech | assigned only (view, status, notes, photos) | no | no | no |

- `requireRole()` runs in the shared **AdminLayout before any data loads**, and again in **every** action and endpoint.
- **Object-level checks:** one helper, `loadLeadForUser(id, user)`, is used by pages, every `leads.*` action, the photo endpoint and the CSV query. A tech gets 404 for any lead not assigned to them.
- Lead IDs are ULIDs: sortable, and within one millisecond sequential. They are never treated as secret.

### 13.3 Routing guard (middleware)

- **Host split:**
  - The admin host serves only `/admin/*`, `/_actions/*`, `/api/admin/*`, `/api/auth/*` (a separate function) and `/l/*`, and 301s everything else to the public host.
  - On the public host, `/admin*` and `/_actions/*` return 404.
- **Default deny:** every on-demand route needs a valid session, except an explicit allowlist (`/admin/login`, `/admin/accept-invite`).
- **Actions:** middleware allows only an exact allowlist of action names, and every handler still checks role and object access. This follows the lesson of GHSA-3285-4h5r-3q5x.
- Any admin-prefix request whose raw path contains `%` or `..` is rejected with 400.
- When `CONTEXT !== 'production'` (`ADMIN_ENABLED` unset), every admin, auth and `/api/admin` route returns 404.

### 13.4 Headers and CSP

- **Astro `security.csp`** generates the `script-src`/`style-src` hashes as a meta tag. That covers hydration scripts and inlined stylesheets on admin and public pages.
- **Middleware header on admin responses:**
  - `Content-Security-Policy: frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'`
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, `Cache-Control: private, no-store`, `X-Robots-Tag: noindex, nofollow`
  - `Strict-Transport-Security: max-age=31536000`
  - `Permissions-Policy: geolocation=(), microphone=()`
- **Every Netlify Function** (lead, t, auth, webhooks, crons) sets its own headers, because Netlify applies no `_headers` rules to function responses.
- **Photos endpoint:**
  - `Content-Type` comes from the canonical stored type only (`image/jpeg`), never SVG or HTML.
  - `X-Content-Type-Options: nosniff`
  - `Content-Security-Policy: sandbox; default-src 'none'`
  - `Content-Disposition: inline; filename="lead-<id>-<n>.jpg"`
  - `Cache-Control: private, no-store`
- **CSRF:** Astro `checkOrigin` (on by default) for actions and forms, plus Better Auth's own origin checks, with `trustedOrigins` set to the admin host only.

### 13.5 Webhooks

- **Quo:** created through the 2026-03-30 API. Signature verified with svix (`webhook-id`, `webhook-timestamp`, `webhook-signature`, `whsec_` key), 5-minute tolerance, deduped by `webhook-id`.
- **Netlify deploy notifications:** JWS HS256 with `iss=netlify` and a body sha256 check. The token has no `exp`, so the handler is **idempotent by `deploy_id`** and ignores repeats for states that are already final.
- **Telegram (optional):**
  - The `X-Telegram-Bot-Api-Secret-Token` header is checked.
  - Accounts are linked through a one-time `/start <token>` deep link generated in the admin (single use, 15 min).
  - On every button press, `callback_query.from.id` must belong to an **active, linked** staff member.
  - The bot only DMs linked users, and there is no group.
- **Turnstile:** verified server-side only.

### 13.6 PII, secrets and context isolation

- **PII minimization:**
  - No raw IPs, only an HMAC.
  - Photos and outbox entries are encrypted.
  - The CSV export is owner/manager only, with step-up, and is audit-logged. Cells starting with `=`, `+`, `-`, `@`, **tab (0x09) or CR (0x0D)** are prefixed with `'`.
  - Retention cron (§7).
- **Netlify env vars:**
  - Every runtime secret is scoped to **Functions** and to the **production context only**, and marked as a secret where Netlify's Secrets Controller is available. Netlify docs don't say which plans have it.
  - The **Builds** scope holds only `PUBLIC_*` values and the read-only content deploy key. **No database URL exists in the build environment.**
  - Deploy Previews and branch deploys get Turnstile test keys, a different `BETTER_AUTH_SECRET`, and a database URL for the fake-data branch. The admin is 404 there anyway.
- **Blobs:** `DATA_ENC_KEY` (32 random bytes, production only) encrypts `lead-outbox` and `lead-photos` with AES-256-GCM through WebCrypto, with a random 96-bit IV per object.
  - Raw analytics hits hold no PII (no IP, no identifiers), so they stay plain.
  - Escalation markers hold only lead IDs and phone HMACs.
- **Neon:**
  - Production runs on the `main` branch.
  - Previews and CI use a **schema-only branch** (Beta, available on Free) seeded with fake data, so they never see production PII or auth tables.
  - The runtime role `app_rw` has DML only. Migrations run from GitHub Actions with the `migrator` role, using expand/contract steps so code and schema deploy in either order. Backups use `backup_ro`.
- **Quo API key:** a dedicated key named `verdant-admin`, documented in the runbook as **full-workspace, admin-level access**, in production Functions only, and rotated when anyone with access leaves.

### 13.7 Backups, monitoring and availability

- **Backups:**
  - Neon Launch history set to 7 days ($0.20/GB-month; the DB is far below 1 GB).
  - A nightly **GitHub Actions** job runs `pg_dump` with `backup_ro`, encrypts it with **`age`** to a public key whose private key is held offline by the owner and the agency, and uploads it to **Cloudflare R2** with a 35-day lifecycle.
  - So there is one copy outside Netlify and one outside Neon.
  - Restore drill (`scripts/restore-backup.ts`) every quarter.
- **Heartbeat:**
  - `cron-health` sends a synthetic lead through intake → DB → notification to a test recipient every morning and records the result.
  - A GitHub Actions workflow (`heartbeat.yml`, hourly) calls `/api/admin/health` with a token. If the last synthetic run is missing or failed, the outbox is non-empty for over 30 minutes, notifications are failing, or the last publish build failed, the workflow fails, and GitHub emails the agency.
  - Monitoring runs outside Netlify on purpose.
- **Spend checks:** `spend.yml` (weekly) reads Neon consumption and Netlify credit usage and alerts the developer at 60/80% of budget.
- **Owners see one status chip:** "All systems OK", or "We're on it" with no technical detail.
- **Availability:**
  - The encrypted Blobs outbox means intake survives a DB outage.
  - The admin **does not poll**. It refreshes on `visibilitychange` and on push, so it doesn't keep Neon awake.
- **Dependencies:**
  - Renovate batches monthly, but security updates are applied immediately.
  - `npm audit` in CI, lockfile committed, pinned majors.
  - The agency watches GitHub security advisories for `better-auth/better-auth` and `withastro/astro`.

### 13.8 Upstream account security

- 2FA or passkeys are required on:
  - **GitHub**, enforced org-wide with "Require two-factor authentication", which is free
  - **Netlify**, **Neon**, **Cloudflare**, **Resend** and **Quo**
  - **Telegram**: 2-step verification on the account that owns the bot
  - the **domain registrar**, which also gets the transfer/registrar lock
- **No shared logins.** The agency uses its own Netlify Pro seat, GitHub org membership and Neon org membership.
- The registrar and DNS control the domain, the admin host and email deliverability, so they are the top-priority accounts.

---

## 14. Environment variables

Netlify (site `verdant-site`):

| Name | Scope | Contexts | Notes |
|---|---|---|---|
| `ADMIN_ENABLED` | Functions | production only (`true`) | Admin, auth and `/api/admin` return 404 elsewhere |
| `DATABASE_URL` | Functions | production: `main` branch, role `app_rw`; previews: schema-only fake-data branch | Neon pooled URL |
| `BETTER_AUTH_SECRET` | Functions | production (a different value in previews) | ≥ 32 random bytes |
| `BETTER_AUTH_URL` | Functions | production | `https://admin.appliancehvacexperts.com` |
| `DATA_ENC_KEY` | Functions | production only | AES-256-GCM key for Blobs PII (outbox, photos) |
| `PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Builds / Functions | production real; others use test keys `1x00000000000000000000AA` / `1x0000000000000000000000000000000AA` | |
| `RESEND_API_KEY`, `EMAIL_FROM`, `LEAD_RECORD_EMAIL`, `DEV_ALERT_EMAIL` | Functions | production | Sending-only API key. One shared record mailbox, not a recipient list. |
| `PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Builds / Functions | production | `mailto:` subject |
| `QUO_API_KEY`, `QUO_ALERT_NUMBER_ID`, `QUO_BUSINESS_NUMBER`, `QUO_WEBHOOK_SECRET` | Functions | production | `verdant-admin` key (full workspace access). `whsec_` signing key. |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET` | Functions | production | Optional |
| `GITHUB_APP_ID`, `GITHUB_APP_PRIVATE_KEY`, `GITHUB_APP_INSTALLATION_ID`, `CONTENT_REPO` | Functions | production | App installed on `verdant-content` only. Private key as a multiline secret. |
| `NETLIFY_BUILD_HOOK_URL` | Functions | production | Secret. Rotate if leaked. |
| `CONTENT_DEPLOY_KEY` | Builds | all | **Read-only** deploy key for `verdant-content` |
| `NETLIFY_DEPLOY_WEBHOOK_SECRET` | Functions | production | JWS secret on the deploy-notification webhooks |
| `IP_HASH_SECRET`, `ANALYTICS_SECRET`, `HEALTH_TOKEN` | Functions | production | HMAC keys; heartbeat token |
| `SITE_KEY` | Builds / Functions | all | `appliancehvacexperts.com`. **Do not name it `SITE_ID`**: Netlify reserves that name. |

Removed from the first draft:
- `LEAD_ALERT_EMAILS`, `LEAD_ALERT_SMS_TO` and `TELEGRAM_CHAT_ID`. Recipients come from the DB.
- `DATABASE_URL_UNPOOLED`. Migrations moved to GitHub Actions.
- `ADMIN_WRITE_ENABLED`. Replaced by `ADMIN_ENABLED` plus production-only secrets.
- The Twilio variables. Twilio is a fallback only.

GitHub Actions secrets (repo `verdant-site`):
- `DATABASE_URL_MIGRATE` (`migrator` role)
- `DATABASE_URL_BACKUP` (`backup_ro`)
- `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY`, scoped to the backup bucket
- `AGE_RECIPIENT`, a public key and not secret
- `HEALTH_TOKEN`
- `PSI_API_KEY`
- `NEON_API_KEY` (read-only consumption)
- `NETLIFY_AUTH_TOKEN` (usage read)

Netlify provides `URL`, `DEPLOY_URL`, `CONTEXT`, `DEPLOY_ID` and `INCOMING_HOOK_BODY` automatically. Blobs credentials are injected automatically.

---

## 15. Limits and monthly cost

### 15.1 Netlify credit budget (Pro: 3,000 credits/mo) [inferred estimate]

| Item | Assumption | Credits |
|---|---|---|
| Production deploys | 25 content publishes + 10 code releases + 1 Renovate batch + 2 promo boundaries = 38 | 570 |
| Bandwidth | ~10k pageviews × ~120 KB plus admin and photos ≈ 1.8 GB | 36 |
| Web requests | ~200k (HTML + assets + beacons) | 40 |
| Compute: admin SSR, intake, beacons, auth, webhooks | ~1 GB-h | 10 |
| Compute: scheduled functions | `cron-escalate` 8,640 + `cron-outbox` 4,320 + ~200 other runs per month, mostly Blobs-only, ~0.2–0.5 s at 1 GB → 1–2 GB-h, plus occasional runs that wait on a Neon cold start | 10–20 (budget 40) |
| **Total** | | **≈ 690** of 3,000 |

The default monthly publish budget (40 content publishes = 600 credits) plus code deploys stays under half the allowance. **Auto-recharge is on** (Pro: 1,500 credits for $10), so a surprise never pauses the site. `spend.yml` alerts at 60% and 80%.

### 15.2 Neon compute budget [inferred estimate]

Neon bills awake time × CU. A compute suspends 5 minutes after its last query.

Wake sources:
- web leads (~5–10/day)
- staff using the admin (intermittently, ~2–8 h of each business day)
- Quo fast-path events (~5–10/day, mostly overlapping business hours)
- crons that touch the DB: rollup 2/day, health 1/day, backup 1/day, retention weekly, Quo batch 3/day
- sign-ins

`cron-escalate`, `cron-outbox` and `cron-promo` don't wake it.

| Scenario | Awake h/month | CU-h at 0.25 CU | Free (100 CU-h) | Launch ($0.106/CU-h) |
|---|---|---|---|---|
| Quiet | ~90 | ~22 | fits | ~$2.40 |
| Typical | ~180 | ~45 | fits | ~$4.80 |
| Busy dispatcher (admin used all day) | ~300 | ~75 | close to the limit | ~$8 |
| Always on (bug or bot) | ~730 | ~183 | **suspended mid-month** | ~$19.35 |

Add storage (< 1 GB × $0.35/GB-month) and 7-day history ($0.20/GB-month): well under $1.

**Decisions:**
- Production goes on **Launch**, where the always-on worst case is ~$19, not a dead admin.
- Pin autoscaling to **0.25–0.25 CU**. Free and Launch otherwise allow bursts up to 2 CU, 8× the burn rate.
- Phase 0 measures real CU-h on a staging project for 7 days with the crons and Quo webhooks running.
- The first draft's 5-minute `cron-escalate` queried Postgres on every run. That alone would have kept compute awake ~24/7 (~180 CU-h) and suspended a Free project around day 16.

### 15.3 Monthly cost

| Service | Plan | $/mo |
|---|---|---|
| Netlify | **Pro** (auto-recharge on) | **20.00** |
| Neon | Launch, 0.25 CU, scale-to-zero 5 min, 7-day history | ~3–9 (worst case ~20) |
| Quo internal-alert number | Extra number (only if anyone chooses SMS) | 5.00 |
| Quo SMS | ~150 first-responder SMS + ~30 escalations, 1 GSM-7 segment each, $0.01 | ~1–2 |
| Quo A2P registration | Probably already paid if they text customers from Quo. Otherwise ~$19.50 once + $1.50–3/mo. Confirm that the internal number is covered. | 0–3 |
| Resend, Turnstile, Cloudflare R2, GitHub Free org, Web Push, Telegram | Free | 0 |
| **Total** | | **≈ $29–39 typical** (≈ $24–30 if everyone uses push); ≈ $50 worst case |

Not included: the agency maintenance retainer (dependency and security patches, monitoring, publish failures). Astro shipped two majors in about 3.5 months (6.0 on 2026-03-10, 7.0 on 2026-06-22), and Better Auth publishes security releases in batches (June and November 2026), so maintenance is real work.

**Budget fallback (not recommended): Netlify Personal ($9).** It works only if the site repo is **public**, since Git Contributors are free on public repos. The agency would never use the Netlify dashboard and would accept owner-only previews, 1,000 credits, 2 rate-limit rules (so the auth function would have no edge limit), and 1 concurrent build. Auto-recharge must be on.

### 15.4 Limits to watch

- Resend: **100 emails/day**, now used only for lead-record emails (capped at 50/day), digests, invites and developer alerts.
- Neon: CU-h spend and 1 GB storage. Weekly check from the consumption API.
- Netlify:
  - 5 code-based rate-limit rules on Pro, all used (lead, t, auth, quo-webhook, telegram-webhook). If Telegram isn't used, the deploy webhook takes that slot.
  - 3 concurrent builds
  - 6 MB function body
  - 30 s scheduled functions
- GitHub Actions minutes on a Free org's private repos. Estimated CI + LHCI + backup + PSI + heartbeat ≈ 400–900 min/month [inferred]. Check against the org's included minutes.
- Cloudflare R2: 10 GB-month free. 35 encrypted dumps of a small DB is far below that.

### 15.5 Vendor volatility

- **Neon** (Databricks-owned) changed its free tier at least twice in 2025: 10 projects × 50 CU-h in August, 100 CU-h in October, and today 100 projects × 100 CU-h [review-verified]. The design doesn't depend on Free in production.
- **Netlify Blobs** is labelled "(Beta)" on the plans page with no published price. Only encrypted transient data lives there, and backups are elsewhere.
- **Netlify Database** storage is "currently free". It isn't used.
- **Netlify pricing** moved to credits in 2025-09 and changed Pro seats on 2026-04-14. Credit alerts and auto-recharge are on.
- **Better Auth** has been Vercel-owned since 2026-07-07 and is still MIT. It is pinned, and its advisories are watched. The fallback is `@simplewebauthn/server`.
- **Quo** API versioning (2026-03-30) and legacy webhooks: we use the current API only.

---

## 16. What the owners must sign up for (checklist)

0. **Discovery call (30 min) before building:**
   - Do they use Jobber, Housecall Pro, Workiz or another field-service or CRM app?
   - Which Quo plan are they on (Starter, Business or Scale), and is A2P registration done?
   - Who answers phones, and who are the first responder and the backup?
   - Business hours and after-hours policy (no-heat or no-cool emergencies?)
   - Does anyone use Telegram?
   - Who are the two owner accounts?
1. **Netlify:** a team owned by the business (owner email), **Pro $20/mo**.
   - Invite the agency developers as members; never share the owner's login.
   - **Turn on auto-recharge.** Enable 2FA.
   - Add the domain alias `admin.appliancehvacexperts.com`. Keep previews private.
2. **GitHub:** a free organization owned by the business, with **"Require two-factor authentication"** on.
   - Two private repos: `verdant-site` and `verdant-content`. The agency joins as members.
   - Create the "Verdant Content Bot" GitHub App and **install it on `verdant-content` only** (`contents: read & write`).
   - Add a **read-only deploy key** on `verdant-content` for builds.
3. **Neon:** an organization under the business email; invite the agency.
   - The production project goes on **Launch** (card needed), in `us-east-2`, next to Netlify's default Functions and Blobs region.
   - Compute 0.25–0.25 CU, scale-to-zero 5 min, history 7 days.
   - Roles `app_rw`, `migrator` and `backup_ro`. A schema-only `preview` branch seeded with fake data.
4. **Resend** (free): 3 DNS records (SPF, DKIM, return-path) for `notify.appliancehvacexperts.com`, and a sending-only API key.
5. **Cloudflare** (free): a Turnstile widget for the public host only, and an R2 bucket for encrypted backups with a bucket-scoped token. Enable 2FA.
6. **Quo:**
   - An owner or admin creates a **dedicated API key** `verdant-admin`, understanding it has full workspace access.
   - Add API credits.
   - If anyone chooses SMS alerts, buy one **$5/mo internal-alert number** and confirm it is covered by the existing carrier registration.
   - The agency creates the webhooks **through the 2026-03-30 API** (not in the app).
7. **Telegram** (optional): the bot is created under the owner's Telegram account, with 2-step verification on. Staff link their own accounts from the admin.
8. **Registrar/DNS:** 2FA, transfer lock, and a CNAME for `admin` → Netlify.
9. **Each staff phone:**
   - Open the invite link, Add to Home Screen, and open the app.
   - Register a passkey, pick the primary alert channel, and allow notifications.
   - Send a test alert.
10. **Owners:** add a second passkey (second device or hardware key). The agency sets up the break-glass account on a hardware key.
11. Provide the content facts from the audit's launch checklist (BHGS and CSLB numbers, fee policy, hours, reviews with source URLs). They are entered once in the admin.
12. Sign the maintenance retainer, and receive the one-page runbook: who to call, what the status chip means, how to re-invite someone, how to revert a publish.

---

## 17. Implementation plan [inferred effort, one developer]

| Phase | Scope | Days |
|---|---|---|
| 0 | Discovery (§16 step 0). Accounts. Two repos. Neon roles and schema-only branch. Env vars per context. CI (typecheck, vitest, JS budget, LHCI on a local build). Migrate, backup, heartbeat and spend workflows. 7-day Neon CU measurement on staging. CSP and passkey-in-PWA spikes. | 2–3 |
| 1 | Schema + migrations. `lead.mts` (Turnstile, honeypot, encrypted outbox, photo pipeline). Form enhancer. `auth.mts` + Better Auth (invites, passkeys, roles, step-up, auth-event alerts). Host split + default-deny middleware. Inbox list/detail with Quo deep links. Status/notes/assign. CSV. | 7–9 |
| 2 | Notifications (push, Quo SMS, email record, routing, budget guards). Escalation markers with business hours. Quo webhooks (auto-contacted, missed calls, batch). Content editors (quick settings, pricing, areas toggle, promo, reviews, FAQs). In-admin preview. Publish via content repo + build hook. Deploy webhook. Revert. Monthly budget. | 6–8 |
| 3 | Beacon + rollup. Analytics dashboards. Retention. Synthetic lead + status chip + developer alerts. PWA polish. en/ru admin UI. Optional Telegram DMs. Optional FSM webhook. | 4–5 |
| 4 | Security review (auth flows, IDOR tests per role, CSP, photo endpoint, webhook replay). Restore drill. e2e (Playwright on a local production build with Turnstile test keys). Runbook. Owner training (15-min video). | 2–3 |
| | **Total** | **≈ 21–28 days** |

---

## 18. Risks and open questions

| Risk | Mitigation |
|---|---|
| Netlify credits run out and the site pauses (any credit plan) | Pro (3,000 credits); **auto-recharge on**; monthly publish budget; spend alerts at 60/80% |
| Neon spend or suspension | Launch in production (no quota suspension); 0.25 CU cap; no timer-driven DB queries; weekly consumption check |
| Agency commits stuck at "Pending approval" | Pro team membership; admin publishes use build hooks (exempt) |
| Admin function compromise → code pushed to the public site | The GitHub App can write only to the content repo; Zod + escaped text + re-encoded images; build-hook URL rotatable |
| Preview/branch code reading production data | Production-only secrets; schema-only fake-data DB branch; Blobs PII encrypted with a production-only key; admin 404 outside production |
| Stored XSS through uploads | Magic-byte allowlist, sharp re-encode, canonical type only, `sandbox` CSP + `nosniff` on serving, no SVG anywhere |
| Account takeover through email | No email-based sign-in; passkeys with user verification; auth events pushed to owners |
| Owner lockout | Two owners × ≥2 passkeys; agency break-glass on a hardware key; re-invite flow |
| Better Auth advisories (frequent) | Minimal plugin set (passkey + admin); versions pinned together; advisories watched; retainer |
| Astro middleware/auth-bypass advisories | ≥ 7.4.14; authorization in AdminLayout and every handler; action-name allowlist; reject encoded admin paths |
| Netlify Blobs is "Beta" and has no backups | Only encrypted transient data; backups in R2 |
| iOS push only works for installed PWAs | Onboarding installs the app first; SMS as the alternative primary channel |
| Alert fatigue | One primary channel; second-person escalation; business and quiet hours; Quo auto-contacted |
| A2P registration or extra-number delays | Launch with push + email record; add SMS once confirmed |
| Double entry with an existing FSM app | Discovery call; if one exists, statuses hand off by webhook/Zapier |
| Owners editing SEO-critical copy | v1 exposes only quick settings, prices, areas on/off, promo, reviews and FAQs |
| Silent failures | Daily synthetic lead; heartbeat from GitHub Actions; developer alerts; status chip |
| Concurrent dev change vs. admin publish on content | Admin commits non-force with retry; developers change content by PR on `verdant-content` and rebase |
| Open: does Astro's CSP meta hash the `is:inline` beacon? Does Turnstile work under the policy? | Phase 0 spike; fall back to explicit `scriptDirective.hashes` |
| Open: does a Safari-created passkey work inside the Home Screen app on every target iOS version? | Phase 0 test on owners' phones; if not, register inside the installed app |
| Open: is the internal Quo number covered by the existing carrier registration? | Check in the Quo console before buying |
| Open: is the owners' Netlify account Legacy or credit-based? | Check Billing. If Legacy, review its deploy-permission and contributor billing before deciding whether to stay or move to Pro. |
| Closed: Quo webhook signature scheme | Standard-Webhooks style, `whsec_` key, svix-verifiable (§2.9) |
| Closed: A2P fees | On Quo's own pricing page (§2.9) |

---

## 19. Sources (fetched 2026-12-03)

**Netlify**
- Credits and auto-recharge: https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/
- Plans (members, Git Contributors, private projects, analytics, concurrent builds, Netlify Database backups): https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/ · https://www.netlify.com/pricing/
- Deploy Request Policy and deploy permissions: https://docs.netlify.com/deploy/deploy-overview/
- Project and preview visibility: https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/
- Build hooks: https://docs.netlify.com/build/configure-builds/build-hooks/
- Custom headers (not applied to functions/SSR): https://docs.netlify.com/manage/routing/headers/
- Rate limiting: https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/
- Netlify Database: https://docs.netlify.com/build/data-and-storage/netlify-db/ · https://docs.netlify.com/build/data-and-storage/netlify-database/billing-and-usage/ · https://docs.netlify.com/build/data-and-storage/netlify-database/getting-started/
- Database changelog: https://www.netlify.com/changelog/2026-04-28-netlify-database/ · https://www.netlify.com/changelog/2026-04-13-netlify-db-ga-coming-soon/
- Blobs (deploy contexts, encryption): https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- Identity: https://netlify.com/changelog/deprecation-netlify-identity · https://answers.netlify.com/t/netlify-identity-is-staying-feb-2026-reversal-what-changed-whos-affected-and-how-to-proceed/162733 · https://docs.netlify.com/manage/security/secure-access-to-sites/identity/overview/ · https://docs.netlify.com/manage/security/secure-access-to-sites/identity/plans-and-pricing/
- Forms: https://docs.netlify.com/manage/forms/setup/ · https://docs.netlify.com/manage/forms/spam-filters/
- Functions: https://docs.netlify.com/build/functions/usage-and-billing/ · https://docs.netlify.com/build/functions/api/ · https://docs.netlify.com/build/functions/configuration/ · https://docs.netlify.com/build/functions/scheduled-functions/
- Secrets Controller: https://docs.netlify.com/build/environment-variables/secrets-controller/
- Client IP header (`x-nf-client-connection-ip`, staff answer): https://answers.netlify.com/t/is-the-client-ip-header-going-to-be-supported-long-term/11203
- Deploy-notification JWS: https://answers.netlify.com/t/verify-jwt-in-http-post-hook-for-form-notification/126617
- Pro seats change (2026-04-14): https://www.netlify.com/changelog/tag/billing.md

**Astro**
- https://docs.astro.build/en/guides/integrations-guide/netlify/
- https://docs.astro.build/en/guides/on-demand-rendering/
- https://docs.astro.build/en/reference/configuration-reference/ (`security.csp`, `checkOrigin`, `inlineStylesheets`, `dangerouslyProcessSVG`)
- Advisories: https://github.com/withastro/astro/security/advisories · https://github.com/withastro/astro/security/advisories/GHSA-3285-4h5r-3q5x · https://github.com/withastro/astro/security/advisories/GHSA-f4j9-crrj-867q

**Databases and backends**
- Neon: https://neon.com/pricing · https://neon.com/docs/introduction/plans · https://neon.com/docs/guides/branching-schema-only
- Supabase: https://supabase.com/pricing
- Turso: https://turso.tech/pricing
- Cloudflare R2: https://developers.cloudflare.com/r2/pricing/

**Auth**
- Better Auth: https://better-auth.com/docs/plugins/2fa · https://better-auth.com/docs/plugins/passkey · https://better-auth.com/docs/plugins/admin · https://better-auth.com/docs/plugins/email-otp · https://better-auth.com/docs/concepts/session-management · https://better-auth.com/docs/concepts/rate-limit · https://www.better-auth.com/docs/integrations/astro
- Better Auth advisories: https://github.com/better-auth/better-auth/security/advisories (GHSA-qq9h-g4jm-xgf3, GHSA-965c-763c-88jm, GHSA-fvxx-76fc-893x, GHSA-gv75-j3v8-3crm, GHSA-2f9c-7xj7-gh55, GHSA-44jh-23m7-hpcf)
- Better Auth ownership: https://better-auth.com/blog/authjs-joins-better-auth · https://vercel.com/blog/vercel-acquires-better-auth
- iOS Home Screen storage isolation: https://bugs.webkit.org/show_bug.cgi?id=181849
- Clerk: https://clerk.com/pricing

**CMSs**
- Git CMSs: https://sveltiacms.app/docs/additions · https://sveltiacms.app/docs/successor-to-netlify-cms · https://keystatic.com/docs/github-mode · https://tina.io/pricing
- Headless: https://www.sanity.io/pricing · https://strapi.io/pricing-cloud · https://directus.com/pricing · https://payloadcms.com/blog/payload-is-joining-figma

**GitHub**
- Protected branches availability: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

**SMS and phone**
- Quo API: https://www.quo.com/docs/llms.txt · https://www.quo.com/docs/2026-03-30/webhooks-signature-validation.md · https://www.quo.com/docs/2026-03-30/webhooks-migration-guide.md · https://www.quo.com/docs/2026-03-30/webhooks-event-payloads.md · https://www.quo.com/docs/2026-03-30/authentication.md · https://www.quo.com/docs/mdx/api-reference/calls/get-a-summary-for-a-call.md · https://www.quo.com/docs/2026-03-30/rate-limits.md
- Quo pricing and deep links: https://www.quo.com/docs/mdx/pricing-support/pricing-overview.md · https://support.quo.com/core-concepts/administration/billing/pricing · https://support.quo.com/core-concepts/integrations/deep-linking.md · https://www.quo.com/blog/quo-pricing/
- Twilio: https://www.twilio.com/en-us/sms/pricing/us · https://www.twilio.com/docs/messaging/compliance/a2p-10dlc · https://support.twilio.com/hc/en-us/articles/5377174717595 · https://www.twilio.com/en-us/changelog/we-re-adding-business-registration-numbers-to-toll-free-verifica
- AT&T email-to-text shutdown: https://www.att.com/support/article/wireless/KM1061254

**Email, anti-spam, analytics, push**
- https://resend.com/pricing · https://postmarkapp.com/pricing
- https://developers.cloudflare.com/turnstile/plans/
- https://umami.is/pricing
- https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ · https://webkit.org/?p=16535 (Declarative Web Push)
- OWASP CSV injection: https://owasp.org/www-community/attacks/CSV_Injection

**npm and project files**
- npm registry `latest` for every package in §5.1, re-checked on 2026-12-03 (e.g. https://registry.npmjs.org/astro/latest, …/better-auth, …/@better-auth/passkey, …/@better-auth/drizzle-adapter, …/svix, …/sharp, …/lucia [deprecated])
- Prototype facts: `docs/research/01-current-site-audit.md` and https://verdant-sprinkles-6b34bb.netlify.app/

---

## 20. Review outcome (2026-12-03)

Three reviewers (security, cost/free-tier, operations) judged the first draft "not sound". All three kept the core: one Astro project, static public pages, Postgres as the system of record, content in Git, Better Auth and Neon. The flaws were in plan choice, background jobs, auth methods, isolation and operations.

### 20.1 What changed

| # | Change | Prompted by | Evidence |
|---|---|---|---|
| 1 | **Netlify Personal → Pro ($20)**, with the agency as members and no shared owner login | Ops reviewer (blocker), security reviewer | Deploy Request Policy; Git Contributors on private repos N/A on Free/Personal; previews owner-only on Personal [verified] |
| 2 | **Auto-recharge on**, and "pausing" documented for every credit plan | Cost and ops reviewers | "all of your web projects … are paused"; auto-recharge off by default, owner-only [verified] |
| 3 | Daily publish cap → **monthly publish budget** shown in plain English; promo and code deploys counted | Cost and ops reviewers | 5/day × 30 × 15 = 2,250 credits > Personal's 1,000 |
| 4 | **Background jobs no longer wake Neon on a timer.** Escalation and outbox use Blobs markers and lists. Rollup 2×/day. Quo events buffered and batched. Backup moved to GitHub Actions. | Cost reviewer (critical), ops reviewer | 5-minute scale-to-zero fixed on Free; a 5-min DB cron ≈ 180 CU-h [verified] |
| 5 | **Neon Launch in production**, 0.25 CU cap, Phase-0 measurement, consumption alerts | Cost and ops reviewers | Launch $0.106/CU-h, no minimum; Free suspends at quota [verified] |
| 6 | **Passkey-only, invite-only auth.** Removed passwords, magic links, TOTP and the `twoFactor`/`magicLink` plugins. Owner-issued 72-h single-use invites via `requireSession:false` + `resolveUser`. `userVerification: 'required'`. Two owners + hardware-key break-glass. | Security reviewer (high), ops reviewer | Magic link not 2FA-gated; magic-link advisories; passkey pre-auth registration documented [verified] |
| 7 | **Cookie cache off**; immediate revocation; step-up passkey for export, team changes and publish | Security and ops reviewers | Docs warning + GHSA-fvxx-76fc-893x [verified] |
| 8 | Better Auth **client IP from a header we overwrite** from `context.ip`; auth moved to its own function with a **Netlify rate-limit rule**; DB-backed limiter as second layer; roles via `createAccessControl` without impersonation | Security reviewer | Rate-limit and admin docs [verified] |
| 9 | **Middleware rewritten:** host split, default-deny, AdminLayout `requireRole`, action-name allowlist, encoded-path rejection, object-level checks everywhere (photos included) | Security reviewer | `/_actions/*` are public endpoints; GHSA-3285-4h5r-3q5x, GHSA-376h-93r7-7g6f [verified] |
| 10 | **Admin on `admin.<domain>`** with host-only cookies and passkey origin pinned there | Security reviewer (optional item, adopted) | Isolates the admin from public-page scripts such as Turnstile |
| 11 | **CSP via Astro `security.csp`** (hashes) + a small header (`frame-ancestors`, `base-uri`, `form-action`, `object-src`); every function sets its own headers | Security reviewer | Astro config reference; Netlify headers limitation [verified] |
| 12 | **Photo pipeline:** magic-byte allowlist, sharp re-encode (EXIF/GPS stripped), canonical type, sandboxed serving; **no SVG** in admin uploads | Security and ops reviewers | `dangerouslyProcessSVG` default false [verified] |
| 13 | **Context isolation:** production-only secrets; schema-only fake-data Neon branch; app-level AES-GCM for Blobs PII; admin 404 outside production; migrations from CI with a DDL role; no DB URL in builds | Security reviewer | Blobs readable from all deploy contexts; schema-only branches on Free (Beta) [verified] |
| 14 | **Publishing least privilege:** content moved to a **content-only repo**; GitHub App installed only there; **build hook** publishes; **in-admin preview** replaces the `cms-preview` branch deploy | Security reviewer (option 1), ops reviewer (build hooks) | Build hooks exempt from the Deploy Request Policy; previews private [verified] |
| 15 | **Lighthouse CI on a local production build** + post-deploy PSI on production | Security reviewer | Private previews unreachable for unauthenticated tools [verified] |
| 16 | **Notifications simplified:** one primary channel per person, email as a record, second-*person* escalation, business and quiet hours, alert gating on Turnstile/spam score, Resend and SMS budget guards | Ops, security and cost reviewers | Resend 100/day [verified] |
| 17 | **GSM-7 SMS ≤ 160 chars, no emoji**, from a dedicated internal Quo number; SMS cost recomputed per segment | Cost and ops reviewers | Quo per-segment pricing [review-verified]; extra number $5/mo |
| 18 | **Recipients from active DB users only**; deactivation deletes push subscriptions and Telegram links | Security reviewer | — |
| 19 | **Telegram:** optional, per-user DMs, one-time link tokens, `from.id` check on every button | Security and ops reviewers | — |
| 20 | **Quo as the follow-up backbone:** `openphone://dial` and `openphone://message` deep links from the business line; outgoing call/message webhooks auto-set "contacted"; leads only from unknown callers (`lookupStatus`) | Ops reviewer | Quo deep-link and event-payload docs [verified] |
| 21 | **Quo webhooks** created through the 2026-03-30 API, svix verification with 5-min tolerance, dedupe by `webhook-id`; open question closed | Security and cost reviewers | Signature and migration docs [verified] |
| 22 | Quo API key documented as **full workspace access**, dedicated and rotated; `call.summary.completed` not relied on (Business/Scale only) | Ops and cost reviewers | Quo authentication and summary docs [verified] |
| 23 | Deploy webhook **idempotent by `deploy_id`**; CSV escape set adds **tab and CR** | Security reviewer | — |
| 24 | **Ops:** agency as ops owner with retainer, runbook, daily synthetic lead, GitHub Actions heartbeat, developer alerts, owner status chip, friendly failed-build message | Ops reviewer | — |
| 25 | **Discovery step** for Jobber/Housecall Pro/Workiz before building statuses and assignment | Ops reviewer | — |
| 26 | **Content editor scoped** to quick settings, prices, areas on/off, promo, reviews and FAQs, in plain text; SEO copy stays with the developer | Ops reviewer | — |
| 27 | **Backups off Netlify:** encrypted (`age`) nightly dumps to Cloudflare R2; Neon 7-day history | Security and cost reviewers | R2 free tier [verified] |
| 28 | **Upstream account security** checklist (2FA everywhere, org-enforced on GitHub, registrar lock) | Security reviewer | GitHub protected-branch availability [verified] |
| 29 | **Cost section rewritten:** scheduled-function compute added; total ≈ $29–39/mo, not "$9 only"; vendor-volatility section added | Cost and ops reviewers | — |
| 30 | **Corrections:** Supabase re-scored (inactivity pause irrelevant for a daily-active DB); Sveltia CMS Additions (logins without Git-host accounts) re-scored; Netlify Database backup figures conflict between Netlify pages; ULID comment fixed ("not secret") | All reviewers | Sveltia Additions docs; Netlify plans page [verified] |

### 20.2 What was rejected or changed differently, and why

| Suggestion | Decision | Reason |
|---|---|---|
| "Netlify Personal keeps web analytics 7 days" (ops reviewer) | **Rejected** | Netlify's plans page says Personal is "Available for past 24 hours", and the pricing page says "1-day observability" [verified]. Moot on Pro (30 days). |
| Keep an **email magic-link fallback** next to passkeys (ops reviewer) | **Rejected** in favour of the security reviewer's no-email-sign-in design | Magic links aren't 2FA-gated and were the site of a High and a Critical advisory in 2026. On iOS they sign in Safari, not the installed app. Recovery is a re-invite from another owner, plus a hardware-key break-glass account. |
| **Backup codes** for owners (security reviewer) | **Replaced** | Backup codes come from the `twoFactor` plugin, which we no longer use. Two owner accounts × two passkeys each plus a break-glass account cover the same failure. |
| Better Auth **`secondaryStorage` (Blobs/memory) for rate limiting** so bots don't wake the DB (cost reviewer) | **Rejected** | Memory isn't shared across function instances, and Blobs has no atomic increment. The passkey endpoints write challenges to the DB anyway. A Netlify code-based rate-limit rule on the dedicated auth function stops abuse before any DB access. The DB limiter (atomic since 1.7.7) is the second layer. |
| **Turnstile on sign-in** (cost reviewer) | **Rejected** | There are no magic-link or password endpoints left to abuse. WebAuthn ceremonies can't be completed by bots. It would put a third-party script on the isolated admin host. |
| **Upgrade the GitHub org to Team** for rulesets and push path restrictions (security reviewer, option 2) | **Not chosen** | A content-only repo gets stronger isolation for $0 (the bot has no write access to code at all). Kept as an alternative if a single repo is preferred. |
| `[skip netlify]` on bot commits + build hook on the site repo (ops reviewer) | **Superseded** | Bot commits now go to a repo that isn't linked to Netlify, so there is nothing to skip. Publishing still uses build hooks as suggested. |
| Build-hook-triggered **`cms-preview` branch deploys** for Preview (ops reviewer) | **Not chosen** | Previews are private, and a preview build costs a build slot plus 1–2 minutes. The in-admin preview route is instant, free and works for every manager on a phone. |
| **Separate Quo tracking numbers** per source (website, GBP) (ops reviewer) | **Deferred** | Splitting phone numbers conflicts with NAP consistency for local SEO. To be decided with the local-SEO plan, not in v1. |
| Cite **CVE-2026-59731 and CVE-2026-84376** for Astro auth bypasses (security reviewer) | **Replaced with verified IDs** | I could not find these CVE IDs on the Astro advisory pages I read. The document cites the advisories I verified instead (GHSA-3285-4h5r-3q5x, GHSA-376h-93r7-7g6f). The recommendation (never authorize by path matching alone) is adopted in full. |
| Keep **Twilio** as a parallel fallback with its own setup (first draft) | **Dropped** (ops reviewer's vendor consolidation) | Twilio stays documented only as an emergency alternative if Quo's API is unavailable. |
| "Just pay $9 and enable auto-recharge" as the fix for the pause risk (cost reviewer) | **Superseded by Pro** | Auto-recharge is adopted, but Personal still fails the Deploy Request Policy and preview-visibility tests for a private repo. |
