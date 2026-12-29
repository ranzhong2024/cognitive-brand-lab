# ARCHITECTURE.md — Technical Stack, Directory Structure & Edge Runtime

> **Baseline Authority**: Derived directly from `package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`, `wrangler.json`, `src/worker.ts`, `src/content.config.ts`, `src/utils/i18n.ts`, `src/data/*.ts`, and `src/pages/**`.

---

## 1. Technology Stack & Pinned Dependencies

From `package.json` (`"name": "cbl-web"`, `"type": "module"`, `"version": "1.0.0"`):

| Layer | Technology / Package | Version | Role |
| :--- | :--- | :--- | :--- |
| **Core Framework** | `astro` | `^5.3.0` | Static Site Generation (SSG), zero client framework hydration |
| **Content Engine** | `@astrojs/mdx` + Astro Content Layer (`glob`) | `^4.0.8` | Zod-validated Markdown/MDX essay collections |
| **Styling** | `tailwindcss` + `@astrojs/tailwind` | `^3.4.17` / `^5.1.5` | Utility CSS (`applyBaseStyles: false`, custom `@tailwind` layers in `global.css`) |
| **SEO / Discovery** | `@astrojs/sitemap` | `^3.2.1` | Generates `dist/sitemap-index.xml` and `dist/sitemap-0.xml` for `https://ranbrandos.com` |
| **Self-Hosted Fonts** | `@fontsource-variable/plus-jakarta-sans` | `^5.3.0` | Variable Sans font bundled into `/_astro/` |
| **Self-Hosted Fonts** | `@fontsource-variable/newsreader` | `^5.3.0` | Variable Serif + Italic font bundled into `/_astro/` |
| **Self-Hosted Fonts** | `@fontsource-variable/jetbrains-mono` | `^5.3.0` | Variable Monospace font bundled into `/_astro/` |
| **Type Checking** | `typescript` (`astro/tsconfigs/strict`) | `^5.7.3` | Strict TS config with `@/* -> src/*` path alias |
| **Edge Runtime** | Cloudflare Workers Static Assets (`wrangler.json` + `src/worker.ts`) | `compatibility_date: 2024-09-23` | Geo-IP bilingual routing, cookie persistence, crawler pass-through, edge caching |

> **Stack Lock**: Do NOT introduce React, Vue, Svelte, Lucide, KaTeX, Mermaid JS, jQuery, or CSS-in-JS. Interactive UI relies purely on lightweight native inline/bundled TypeScript DOM scripts inside Astro components.

---

## 2. Repository Directory Layout

```text
cognitive-brand-lab/
├── AGENTS.md                         # Cross-AI master engineering & governance instructions
├── ARCHITECTURE.md                   # This file: stack, routes, schemas, edge Worker architecture
├── CHANGELOG.md                      # Milestone & design-decision history
├── HOMEPAGE_EXPERIMENT.md            # ZH Homepage 50/50 A/B experiment handover & GA4 specs
├── COMPONENTS.md                     # Complete UI component inventory, props, and reuse rules
├── CONTENT_GUIDELINES.md             # Essay schemas, Markdown safety, SEO/AEO & publishing rules
├── DESIGN_SYSTEM.md                  # Visual tokens, typography, layout, SVGs & interaction specs
├── WORKFLOW.md                       # Dev, build, AEO verification, GitHub sync, deploy & rollback
├── README.md                         # Project quick overview
├── SYNC_WORKFLOW.md                  # Legacy local -> GitHub -> Cloudflare operational notes
├── astro.config.mjs                  # site: 'https://ranbrandos.com', tailwind/mdx/sitemap
├── tailwind.config.mjs               # Lab Dark theme tokens, font families, radii, type scale
├── tsconfig.json                     # Strict Astro TypeScript config (`@/*` -> `src/*`)
├── wrangler.json                     # Cloudflare Workers Static Assets (`./dist` + `./src/worker.ts`)
├── package.json                      # `dev`, `start`, `build`, `preview`, `astro` scripts
├── reference-screenshots/            # Desktop (1440px) & Mobile (390px) visual regression baselines
├── public/                           # Static assets copied verbatim to `dist/`
│   ├── _headers                      # Static asset Cache-Control rules
│   ├── llms.txt                      # Curated LLM / AI Search Engine manifest
│   ├── robots.txt                    # Explicit Allow rules for GPTBot, ClaudeBot, PerplexityBot, etc.
│   ├── brandos-logo.svg              # Horizontal BrandOS Lab lockup SVG (480x64)
│   ├── brandos-lockup.svg            # Identical horizontal lockup SVG (480x64)
│   ├── favicon.svg / .ico / .png     # Brand favicon set & apple-touch-icon.png
│   ├── logo/                         # Favicon copies + 4 BrandOS SVG watermarks
│   └── images/
│       ├── cbap_certificate.jpg      # Legacy CBAP certificate image archive (superseded on About by official IIBA badge URL)
│       ├── brandos-flywheel.jpg      # Default OG / social preview image
│       ├── brand-notes-banner*.{jpg,svg}
│       ├── diagrams/                 # M1–M6 system & pipeline SVG diagrams (ZH + EN)
│       └── essays/                   # Essay covers & diagrams (`.svg` and `.jpg`)
├── src/
│   ├── content.config.ts             # Zod schema for `essays` collection (`./src/data/essays`)
│   ├── worker.ts                     # Cloudflare Worker handling Geo-IP i18n, crawlers & Cache-Control
│   ├── styles/
│   │   └── global.css                # CSS variables, base anti-copy rules, `.bg-lab-grid`, `.prose-custom`
│   ├── layouts/
│   │   └── Layout.astro              # Base HTML shell, Fontsource preloads, hreflang, SEO/OG, JSON-LD, GA4/Clarity
│   ├── utils/
│   │   ├── i18n.ts                   # `Lang`, `MODULE_ORDER`, sorting, pinning, `getLocalizedPath`, `getAlternateUrls`
│   │   └── homeExperiment.ts         # ZH Homepage A/B IDs, 30-day cookie & crypto 50/50 allocator
│   ├── data/
│   │   ├── modules.ts                # M1–M6 bilingual metadata, syllabus sections & module FAQs
│   │   ├── aeoTheoryMap.ts           # Canonical academic `THEORY_ENTITIES`, `PRIMARY_CITATIONS`, `MODULE_AEO_MAP`
│   │   └── essays/                   # 22 Chinese `.md` essays at root + 22 English `.md` essays under `en/`
│   ├── components/
│   │   ├── Header.astro              # Sticky top bar with Monogram, nav, ZH/EN switcher, mobile menu trigger
│   │   ├── MobileDrawer.astro        # Slide-over mobile navigation + quick M1–M6 links
│   │   ├── Footer.astro              # 2-column dark footer with BrandOS manifesto, quick links & mailto
│   │   ├── AeoKnowledgeGraph.astro   # Global Schema.org `@graph` (`ResearchOrganization`, `Person`, `DefinedTermSet`, `WebSite`, `WebPage`)
│   │   ├── AntithesisMatrix.astro    # Home Section 2: Commodity vs BrandOS comparison + 3 KPI cards
│   │   ├── BrandOSPipeline.astro     # Home Section 3: Vertical 6-step pipeline + SVG diagrams
│   │   ├── home-experiment/          # ZH Homepage 50/50 A/B Variant B, GrowthCheck, CrackingZero & GA4 tracker
│   │   ├── BrandOSExplorer.astro     # Legacy/standby 6-tab interactive console (currently unused on HomePage)
│   │   ├── EssayCard.astro           # Reusable essay card (used on `ModuleDetailPage.astro`)
│   │   ├── ModuleCard.astro          # Legacy/standby fixed-height module card (currently unused on pages)
│   │   ├── ModuleSectionCard.astro   # Engineering pillar card (used on `ModuleDetailPage.astro`)
│   │   └── pages/                    # Shared bilingual page templates
│   │       ├── HomePage.astro
│   │       ├── AboutPage.astro
│   │       ├── EssaysIndexPage.astro
│   │       ├── EssayDetailPage.astro
│   │       └── ModuleDetailPage.astro
│   └── pages/                        # Thin Astro file routes delegating to `src/components/pages/*`
│       ├── index.astro               # `/` (ZH)
│       ├── qa/home-b.astro           # `/qa/home-b/` (noindex Variant B source asset for Worker A/B)
│       ├── about.astro               # `/about/` (ZH)
│       ├── essays/index.astro        # `/essays/` (ZH)
│       ├── essays/[slug].astro       # `/essays/<slug>/` (ZH)
│       ├── modules/index.astro       # `/modules/` (ZH redirect -> `/#brandos-matrix`)
│       ├── modules/[slug].astro      # `/modules/<slug>/` (ZH)
│       └── en/                       # Exact English mirror routes under `/en/...`
└── dist/                             # Generated static build output (git-ignored)
```

*(Note: Parent workspace may also contain a historical `cbl-web/` folder and an empty `cognitive-brand-lab/src` directory in the remote GitHub repo tree from an earlier restructure—ignore both and edit strictly inside this `cognitive-brand-lab/` root.)*

---

## 3. Routing & Bilingual Parity Mechanism

### 3.1 Static File Routes (`src/pages/`)

Every user-facing page exists in symmetrical Chinese (`lang="zh"`, default `/`) and English (`lang="en"`, `/en/`) routes (currently **65 built static pages** across 22 ZH + 22 EN essays, 6 ZH + 6 EN module pages, 4 + 4 top-level/index routes, plus `/qa/home-b/` which is excluded from sitemap and marked `noindex`).

| Page Type | ZH Route | EN Route | Backing Component |
| :--- | :--- | :--- | :--- |
| **Homepage** | `/` | `/en/` | `HomePage.astro` |
| **About & Portfolio V4.0** | `/about/` | `/en/about/` | `AboutPage.astro` |
| **Brand Notes Archive** | `/essays/` | `/en/essays/` | `EssaysIndexPage.astro` |
| **Essay Detail** | `/essays/<slug>/` | `/en/essays/<slug>/` | `EssayDetailPage.astro` |
| **Modules Index (Redirect)** | `/modules/` (JS redirects to `/#brandos-matrix`) | `/en/modules/` (JS redirects to `/en/#brandos-matrix`) | Inline `index.astro` + `Layout.astro` |
| **Module Detail (M1–M6)** | `/modules/<module-slug>/` | `/en/modules/<module-slug>/` | `ModuleDetailPage.astro` |

Verified `M1`–`M6` module slugs (`src/data/modules.ts`):
1. `m1-brand-foundations`
2. `m2-behavioral-science`
3. `m3-strategic-pricing`
4. `m4-algorithmic-resonance`
5. `m5-conversion-engineering`
6. `m6-compounding-retention`

### 3.2 Path Localization & Sorting (`src/utils/i18n.ts`)

- **`getLocalizedPath(path, lang)`**: Normalizes trailing slashes, preserves `#hash` fragments, maps `/` <-> `/en/`, and prepends/strips `/en` symmetrically.
- **`getAlternateUrls(pathname, siteUrl)`**: Generates `zhUrl` and `enUrl` used in `Layout.astro` for `<link rel="alternate" hreflang="zh-CN" | "en" | "x-default">`.
- **`MODULE_ORDER`**: `{ BrandOS: 0, M1: 1, M2: 2, M3: 3, M4: 4, M5: 5, M6: 6, Dispatch: 7, Growth: 8 }`.
- **`sortEssaysByModule(essays)`**: Sorts by `MODULE_ORDER`, then `pubDate` descending, then `id` descending. Used on `HomePage.astro` (`latestDispatch = dispatchEssays[0]`) and `ModuleDetailPage.astro`.
- **`sortEssaysForIndex(essays)`**: Pins `PINNED_ESSAY_SLUG` first and orders the remaining essays by descending date and id. `EssaysIndexPage.astro` uses this for feature selection and the structured list. The visible directory includes the introduction at its publication date. The BrandOS filter uses `getModuleRank` and preserves newest-first order within each module.
- **`getEssaySlug(essay)`**: Strips leading `en/` from collection `id` (`essay.id.replace(/^en\//, '')`) so ZH and EN counterparts share the exact same URL slug.

---

## 4. Data Architecture & Content Schema

### 4.1 `essays` Content Collection (`src/content.config.ts`)

Loaded via Astro 5's `glob({ pattern: '**/*.md', base: './src/data/essays' })`:
- **Required fields**: `title` (string), `description` (string), `module` (`'BrandOS' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'Dispatch' | 'Growth'`), `moduleName` (string), `pubDate` (coerced Date).
- **Defaulted fields**: `readingTime` (`'12 min read'`), `tags` (`[]`), `featured` (`false`), `author` (`'Ran'`), `lang` (`'zh'`).
- **Optional SEO / AEO fields**: `seoTitle`, `seoDescription`, `coverImage`, `coverAlt`, `relatedSlugs` (`string[]`), `citations` (`{ name, author?, year?, url }[]`), `faqs` (`{ question, answer }[]`).

### 4.2 Structured Knowledge & Module Maps

- **`src/data/modules.ts` (`MODULES_DATA`)**: Bilingual data dictionary (`zh` and `en`) for `M1`–`M6` containing `slug`, `id`, `title`, `description`, `seoTitle`, `seoDescription`, `systemContext`, `prevModule`/`nextModule`, 3 `sections`, and 3 `faqs` per module.
- **`src/data/aeoTheoryMap.ts`**:
  - `THEORY_ENTITIES`: 14 canonical academic/economic theory entities (`cbbe`, `ceps`, `dbas`, `jtbd`, `costlySignaling`, `lemons`, `priceWaterfall`, `tce`, `prospectTheory`, `andromeda`, `meclabs`, `causalLift`, `bgnbd`, `aeo`) with Wikidata/Wikipedia/HBR/DOI `sameAs` links.
  - `PRIMARY_CITATIONS`: 17 verified primary literature/filing citations (`keller1993`, `ailawadi2003`, `sharp2010`, `christensen2016`, `spence1973`, `akerlof1970`, `kantarBrandZ`, `marn1992`, `coase1937`, `metaAndromeda`, `baymardCart`, `ftcReviewsRule`, `blake2015`, `fader2005`, `metaGeoLift`, `reichheld2003`, `sparktoroZeroClick`).
  - `MODULE_AEO_MAP`: Maps every `module` enum (`BrandOS`..`Growth`) to `theories`, `citations`, and `complementaryModules` used by `EssayDetailPage.astro` (recommended reading scoring + Schema `about`/`citation`) and `ModuleDetailPage.astro` (`Course` JSON-LD).
  - `MODULE_ROUTE_META`: Maps `M1`–`M6` to module slugs and localized titles for `EssayDetailPage.astro`'s parent-module link.

---

## 5. SEO, AEO & Analytics Infrastructure

### 5.1 `<head>` Metadata & JSON-LD Graph (`Layout.astro` + `AeoKnowledgeGraph.astro`)

Every page injects a unified `@graph` containing:
1. `ResearchOrganization` / `Organization` (`https://ranbrandos.com/#organization`) + embedded `Person` founder (`https://ranbrandos.com/#founder`, `hasCredential` array, `knowsAbout` array, `sameAs` LinkedIn, IIBA CBAP badge, & Credly URLs).
2. `DefinedTermSet` (`https://ranbrandos.com/#brandos-ontology`) with 19 `DefinedTerm` nodes covering `BrandOS`, `M1`–`M6`, `Dispatch`, `Growth`, and flagship essay ontologies.
3. `WebSite` (`https://ranbrandos.com/#website`).
4. Current `WebPage` or `TechArticle` node + `BreadcrumbList`.
5. Page-specific `customSchema` merged into `@graph`:
   - **HomePage**: `FAQPage` (`#faq-brandos`, 5 Q&As).
   - **AboutPage V4.0**: `["ProfilePage", "AboutPage"]` (`#profile`), `ItemList` (`#featured-work`, 6 portfolio works), `BreadcrumbList`, `SpeakableSpecification`.
   - **EssaysIndexPage**: `CollectionPage` (`#collection`) with full `ItemList`, `BreadcrumbList`.
   - **ModuleDetailPage**: `Course` (`#course`) with `syllabusSections`, `hasPart`, `DefinedTerm`, `citation`, plus `FAQPage` (`#faq`).
   - **EssayDetailPage**: `["TechArticle", "ScholarlyArticle", "BlogPosting"]` (`#article`) with `wordCount`, `speakable`, merged `citations` (max 6), `about`, `BreadcrumbList`, plus `FAQPage` (`#faq`) when `faqs` exist.

### 5.2 AI Engine Manifest & Discovery

- `public/robots.txt`: Explicitly permits `*`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Bingbot`, `CCBot`, pointing to `https://ranbrandos.com/sitemap-index.xml`.
- `public/llms.txt`: Human/LLM-readable manifest listing BrandOS positioning, founder credentials, `M1`–`M6` modules, all bilingual essays with dense empirical summaries, foundational academic citations, and site routes. *(Note: `public/llms.txt` lists `https://ranbrandos.com/rss.xml`, though no `rss.xml` endpoint is currently implemented in `src/pages/`.)*
- **Co-Update Rule**: Whenever introducing a new foundational framework, theory entity, or essay pair, update `src/data/aeoTheoryMap.ts`, `src/components/AeoKnowledgeGraph.astro`, and `public/llms.txt` in sync—using strictly verified `DOI`, `SEC`, `FTC`, or official publisher URLs (`200 OK`) and never adding unverified credential links.

### 5.3 Analytics (`Layout.astro` + `AboutPage.astro`)

- **Production-only telemetry** (`import.meta.env.PROD`):
  - **GA4**: Measurement ID `G-5GBCJV3K49` (overrideable via `PUBLIC_GA_ID`), initialized with `transport_type: 'beacon'`.
  - **Microsoft Clarity**: Project ID `zeeav4f77v` (overrideable via `PUBLIC_CLARITY_ID`).
  - **Performance**: Both external analytics scripts are deferred post-`load` via `requestIdleCallback` (`timeout: 1500ms`) or `setTimeout(150ms)` to preserve sub-second LCP.
- **About Page V4.0 Telemetry Contract (9 Delegated GA4 Events)**:
  - Dispatched via `emitAboutEvent()` in `AboutPage.astro` using a delegated `[data-ga-event]` click listener on `#about-page-root[data-lang]`, plus a `requestAnimationFrame`-throttled passive `scroll` observer guarded by `AbortController` and `initializedRoot`.
  - Every event auto-attaches `page_language` (`'zh' | 'en'`), `page_path`, and `transport_type: 'beacon'`. Preserve these event names & custom parameter keys when editing `AboutPage.astro`:
    1. `about_hero_cta_click`: `cta_id` (`hero_featured_work` | `hero_brandos_framework` | `hero_connect`), `target_section`, `cta_label`, `link_url`
    2. `about_featured_work_click`: `essay_slug`, `module_id`, `competency_pillar`, `card_position`, `placement`, `link_url`
    3. `about_module_click`: `module_id` (`M1`..`M6`), `module_slug`, `card_position`, `link_url`
    4. `about_reading_path_click`: `path_id` (`dtc_founders` | `growth_operators` | `system_learners` | `hiring_managers`), `essay_slug`, `step_order`, `link_url`
    5. `about_credential_click`: `credential_id` (`cbap_iiba_badge` | `google_dm_credly` | `google_da_credly`), `verification_type` (`external_iiba_badge` | `external_credly`), `link_url`
    6. `about_linkedin_click`: `placement` (`credentials_header` | `conversion_hub`), `link_url`
    7. `about_project_contact_click`: `placement: 'conversion_hub'`, `contact_method: 'mailto'`, `intent: 'brand_advisory'`, `link_url`
    8. `about_career_contact_click`: `placement: 'conversion_hub'`, `contact_method: 'mailto'`, `intent: 'career_leadership'`, `link_url`
    9. `about_scroll_depth`: `percent_scrolled` (`25 | 50 | 75 | 90`), `max_section_seen` (`about-hero` | `career-journey` | `brandos-system` | `featured-work` | `learning-in-public` | `reading-paths` | `credentials` | `connect-ran`)
- **ZH Homepage A/B Experiment Telemetry (`HomeExperimentTracking.astro`)**:
  - Mounts on `canonicalPath === '/'` when `Worker` sets `<html data-home-experiment-variant="A|B">` (skipped on `/qa/*`, GPC `1`, or DNT `1`).
  - Sets GA4 User Properties (`home_exp_id`, `home_exp_variant`) on exposure, emits `experiment_impression`, adds `time_to_convert_sec` / `wall_time_to_convert_sec` / `is_first_conversion` / `target_path` / `cta_surface` to all CTA clicks (`module_click`, `essay_click`, `knowledge_explore`, `home_primary_cta`, `about_click`, `linkedin_click`, `consult_click`, `growth_check_start`, `growth_check_complete`), and reports `home_scroll_depth` + delta-flushed `home_dwell_summary` (`active_dwell_sec`, `wall_dwell_sec`, `max_scroll_pct`, `dwell_bucket`, `had_conversion`, `conversion_count`, `first_conversion_sec`, `exit_reason`) on `visibilitychange` / `pagehide` (see [`HOMEPAGE_EXPERIMENT.md`](./HOMEPAGE_EXPERIMENT.md)).

---

## 6. Cloudflare Workers Deployment & Edge Routing (`wrangler.json` + `src/worker.ts`)

Production runs on **Cloudflare Workers with Static Assets** (`run_worker_first: true` serving `./dist`):

1. **Static Asset Caching**:
   - `/_astro/*` -> `public, max-age=31536000, immutable`
   - `/images/*`, `/logo/*`, `/favicon*`, `/apple-touch-icon.png`, `/brandos-*.svg` -> `public, max-age=604800, stale-while-revalidate=86400`
   - HTML pages -> `private, max-age=120, stale-while-revalidate=600` (`Vary: Cookie`)
2. **Crawler / AI Bot Pass-Through**:
   - Requests matching `CRAWLER_UA_PATTERN` (`googlebot`, `gptbot`, `oai-searchbot`, `chatgpt-user`, `claudebot`, `perplexitybot`, `bingbot`, `bytespider`, `baiduspider`, `lighthouse`, etc.) receive `200 OK` directly from `env.ASSETS.fetch(request)` with zero Geo-IP redirect so both `/` and `/en/` remain independently indexed.
3. **Human Visitor Language Negotiation (`handleGeoLanguageRequest`)**:
   - **Priority 1 (`?lang=zh|en`, all HTML routes)**: Strips query param, sets `ranbrandos_lang` cookie (`Max-Age=31536000; SameSite=Lax; Secure`), and issues `302` redirect to localized route (if route exists in `env.ASSETS`).
   - **Deep / Localized Route Pass-Through (`normalizedPath !== '/'`)**: Direct links to `/essays/*`, `/modules/*`, `/about/`, and `/en/*` **never** trigger Geo-IP, `Accept-Language`, or cookie redirects—ensuring shared Chinese URLs always open in Chinese even for overseas or VPN-routed visitors (and vice versa for `/en/*`).
   - **Root `/` Negotiation (`normalizedPath === '/')**: Evaluates in order via `resolvePreferredLang()` -> (1) `ranbrandos_lang` cookie; (2) browser `Accept-Language` containing `zh` with `q > 0` (`hasChineseAcceptLanguage()`, defaulting VPN/overseas Chinese browsers to `/`); (3) `request.cf.country` (`CN` -> `zh`, valid non-`CN` -> `en` `302` to `/en/`, missing/`XX` -> `/`). Redirects only when `/en/` exists in `ASSETS`, with `Cache-Control: private, no-store, max-age=0` and `Vary: Accept-Language, CF-IPCountry, Cookie`. Root `/` Chinese visitors proceed through `serveHomeExperiment()`.

## 中文首页实验

现有 Worker 在中文根路径加入可关闭的 50/50 首页实验，A 与 B 共享 canonical。B 静态产物经资产绑定内部读取，QA 路由与线上测量隔离。实现、缓存与回退参见 [中文首页实验交接](./HOMEPAGE_EXPERIMENT.md)。

## Guide 02 · Product development and GTM

The /guides/ai-brand-building/ and /en/guides/ai-brand-building/ articles use calculatorType none. Their launch playbook is editorial content. FlagshipGuidePage supplies a TechArticle with #guide, a breadcrumb and visible questions mirrored in FAQPage. AeoKnowledgeGraph links the WebPage to the explicit article. Current images live under /images/guides/packing/ and bilingual CSV exercises under /guides/fieldwork/.

## Guide 03 · GEO and brand recommendations

The /guides/geo-brand-recommendations/ and /en/guides/geo-brand-recommendations/ routes select GeoGuide through calculatorType geo. Both are statically rendered. The WebPage links to the TechArticle at #guide with eight citations, a visible summary and three WebPageElement parts. Test prompts have no FAQPage schema. Localized SVG and JPEG assets live under /images/guides/geo-brand-recommendations/. The 72-row CSV templates in /guides/fieldwork/ separate six core prompts, three budget cases and three verification prompts per assistant and day.
