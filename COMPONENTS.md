# COMPONENTS.md — UI Component & Page Template Inventory

> **Governance Rule**: Always reuse existing components before creating new ones. New components must match `DESIGN_SYSTEM.md` tokens, support `lang: 'zh' | 'en'`, preserve responsive `min-w-0` / `min-h-[44px]` guarantees, and update `COMPONENTS.md` + `CHANGELOG.md` in the same PR whenever props, slots, or component usage change.

---

## 1. Base Layout & Global Chrome (`src/layouts/` & `src/components/`)

### 1.1 `Layout.astro`
- **Path**: `src/layouts/Layout.astro`
- **Purpose**: Master HTML document shell for every route. Renders `<head>` (Fontsource preloads, canonical + `hreflang` alternates, SEO/OG/Twitter meta, `AeoKnowledgeGraph`), deferred GA4/Clarity scripts (`PROD` only), global Swiss grid background, `<Header />`, `<MobileDrawer />`, `<main id="main-content"><slot /></main>`, `<Footer />`, anti-copy listeners, `ranbrandos_lang` cookie persistence script, and hover/touch same-origin `<link rel="prefetch">`.
- **Props**:
  - `lang?: Lang` (`'zh'`)
  - `title?: string`
  - `description?: string`
  - `ogTitle?: string` / `ogDescription?: string`
  - `image?: string` (`'/images/brandos-flywheel.jpg'`)
  - `type?: 'website' | 'article'` (`'website'`)
  - `publishDate?: string`
  - `currentPath?: string` (`Astro.url.pathname`)
  - `customSchema?: Record<string, any>`
  - `noindex?: boolean` (`false`; when `true`, renders `<meta name="robots" content="noindex, nofollow" />`)
- **Reuse Rule**: Mandatory wrapper for **100% of pages**. Never duplicate `<html>` / `<head>` outside `Layout.astro`. Preserves anti-copy listeners on editorial copy while permitting normal selection/shortcuts inside `input`, `textarea`, `select`, and `[contenteditable="true"]`.

### 1.2 `Header.astro`
- **Path**: `src/components/Header.astro`
- **Purpose**: Sticky top bar (`z-50`, `bg-[#09090B]/90 backdrop-blur-md border-b border-[#232B3E]`) containing the SVG `B` monogram + `BrandOS Lab` wordmark, desktop navigation (`BrandOS™`, `品牌笔记` / `BRAND NOTES`, `关于实验室` / `ABOUT LAB`), `中文 | EN` toggle (`data-set-lang`), desktop `READ NOTES ↗` CTA (`lg:inline-flex`), and mobile `#open-drawer-btn` hamburger (`md:hidden`, `40×40px`).
- **Props**: `currentPath?: string`, `lang?: Lang`
- **Reuse Rule**: Loaded exclusively by `Layout.astro`. Do NOT alter top-level navigation items without explicit user approval.

### 1.3 `MobileDrawer.astro`
- **Path**: `src/components/MobileDrawer.astro`
- **Purpose**: Off-canvas mobile navigation drawer (`w-[85%] max-w-[360px] z-[100]`) toggled by `#open-drawer-btn` and closed by `#close-drawer-btn`, backdrop click, or `.drawer-link` click. Includes language switcher, 3 main nav links, `M1`–`M6` quick-jump grid, and `Consult Founder` CTA routing to `/about/#connect-ran` (or `/en/about/#connect-ran`).
- **Props**: `lang?: Lang`, `currentPath?: string`
- **Reuse Rule**: Loaded exclusively by `Layout.astro`. Keep close button `w-11 h-11` (`44×44px`).

### 1.4 `Footer.astro`
- **Path**: `src/components/Footer.astro`
- **Purpose**: Global 12-column dark footer (`bg-[#0A0D14] border-t border-[#232B3E] py-16`) with BrandOS manifesto, `POWERED BY BrandOS™ ARCHITECTURE` tag, quick links (`/essays/`, `/about/`, `/about/#connect-ran` consultation link, `mailto:contact@ranbrandos.com`), copyright, and telemetry strip (`LATENCY: 0.04ms • CLS: 0.000 • AEO SEMANTIC INDEXED`).
- **Props**: `lang?: Lang`
- **Reuse Rule**: Loaded exclusively by `Layout.astro`.

### 1.5 `AeoKnowledgeGraph.astro`
- **Path**: `src/components/AeoKnowledgeGraph.astro`
- **Purpose**: Headless JSON-LD engine injecting `#organization`, `#founder`, `#brandos-ontology` (`19` `DefinedTerm` nodes), `#website`, `#webpage`, plus optional `customSchema` `@graph` nodes.
- **Props**: `type?: 'website' | 'article' | 'module' | 'faq'`, `title?: string`, `description?: string`, `publishDate?: string`, `customSchema?: Record<string, any>`, `lang?: Lang`
- **Reuse Rule**: Rendered inside `Layout.astro`'s `<head>`. When adding new pages, supply page-specific Schema via `Layout`'s `customSchema` prop instead of writing raw `<script type="application/ld+json">` tags inside page bodies.

---

## 2. Homepage & Module Reusable Blocks (`src/components/`)

### 2.1 `AntithesisMatrix.astro`
- **Path**: `src/components/AntithesisMatrix.astro`
- **Purpose**: Home Section 2 (`bg-[#0A0D14]`). Two-column side-by-side comparison (`TRAFFIC TREADMILL` rose card vs. `BrandOS™ ENGINE` cyan glow card) followed by a 3-column KPI hook strip (`3.5x–5.0x Profit Lift`, `-61.9% Cart Drop-Off`, `2.4x Customer LTV`).
- **Props**: `lang?: Lang`
- **Where Used**: `HomePage.astro`

### 2.2 `BrandOSPipeline.astro`
- **Path**: `src/components/BrandOSPipeline.astro`
- **Purpose**: Home Section 3 (`#brandos-pipeline`). Vertical 6-step pipeline (`01/M1` through `06/M6`) with continuous gradient spine (`lg:block`), glowing numbered nodes, 50/50 split cards (buyer inner friction, architectural intervention, benchmark case, deliverable & outcome pills, direct guide link) paired with dark-mode SVG system diagrams (`/images/diagrams/diagram-m*-*.svg`).
- **Props**: `lang?: Lang`
- **Where Used**: `HomePage.astro`

### 2.3 `EssayCard.astro`
- **Path**: `src/components/EssayCard.astro`
- **Purpose**: Vertical card (`bg-[#111622] border-[#232B3E] rounded-2xl`) displaying 16:10 cover image (or gradient fallback header), module/category badge (`BrandOS`, `M1`–`M6`, `Dispatch`, `Growth`), date, reading time, clamped 2-line title (`min-h-[56px]`), clamped 3-line description (`min-h-[64px]`), and bottom CTA. Exposes `data-module`, `data-title`, `data-desc`, `data-tags`.
- **Props**: `essay: { id?, slug?, data: { title, description, module, moduleName, pubDate, readingTime, tags?, featured?, author?, coverImage?, coverAlt? } }`, `lang?: Lang`
- **Where Used**: `ModuleDetailPage.astro`. The notes archive renders its own highlights and compact directory.

### 2.4 `ModuleSectionCard.astro`
- **Path**: `src/components/ModuleSectionCard.astro`
- **Purpose**: Compact dark pillar card (`bg-slate-900 border border-slate-800 p-6 rounded-lg`) showing `SECTION <number>`, serif title, and description.
- **Props**: `number: string`, `title: string`, `desc: string`
- **Where Used**: `ModuleDetailPage.astro`

### 2.5 `ContactForm.astro`
- **Path**: `src/components/ContactForm.astro`
- **Purpose**: Bilingual Lab Dark lead-capture form (`advisory` vs `career` track toggle, name, email, optional brand/team, message, hidden honeypot) posting JSON to `POST /api/contact`, firing GA4 `contact_form_start` / `contact_form_submit_attempt` / `contact_form_submit_error`, storing `sessionStorage.brandos_lead_pending`, and redirecting to `/thank-you/` or `/en/thank-you/`.
- **Props**: `lang?: Lang`, `sourcePage?: string`
- **Where Used**: `AboutPage.astro` (`#connect-ran`)

### 2.5 Standby / Legacy Components (Implemented but Currently Unmounted)

Do NOT delete these unless authorized, and verify whether they fit before mounting:
- **`BrandOSExplorer.astro`** (`src/components/BrandOSExplorer.astro`): Interactive 6-tab stepper (`data-tab="m1".."m6"`) with inline SVG concept illustrations and case summaries. Currently replaced on `HomePage.astro` by `BrandOSPipeline.astro`.
- **`ModuleCard.astro`** (`src/components/ModuleCard.astro`): Fixed-height 6-tier baseline-aligned module summary card (`h-8`, `h-[102px]`, `h-[126px]`, `h-[46px]`, `h-[72px]`, `h-[44px]`) for 3-column grids. Currently unmounted; `AboutPage.astro` renders compact 3-column module navigator links instead.

---

## 3. Shared Bilingual Page Templates (`src/components/pages/`)

All route files under `src/pages/` are thin language wrappers passing `lang="zh"` or `lang="en"` (plus `essay` or `module` props) into one of these 5 templates:

### 3.1 `HomePage.astro`
- **Path**: `src/components/pages/HomePage.astro`
- **Routes**: `/`, `/en/`
- **Structure**:
  1. Hero Manifesto (live status pill, gradient headline, traffic-rent diagnosis card, dual CTAs)
  2. `<AntithesisMatrix />`
  3. `#brandos-matrix` anchor + `<BrandOSPipeline />`
  4. Unfakeable Empirical Foundations (3-column mentor grid: Michael Spence, Byron Sharp, Donald Rubin)
  5. High-Impact Call to Action (`/about/#connect-ran` or `/en/about/#connect-ran`)
  6. Section 6 `Brand Notes & Case Studies`: Featured Observation horizontal card (`featuredEssay`) + single newest `Dispatch` spotlight card (`latestDispatch = dispatchEssays[0]`).
- **Standard CTA Copy Conventions**: Preserve established editorial button labels—`HomePage` (`查阅品牌笔记与实例观察 ↗` / `Read Brand Notes & Case Studies ↗`, `马上咨询` / `Consult Founder`, `阅读完整实例观察` / `Read Full Case Note`, `阅读最新一期 →` / `Read Latest Issue →`), `EssayCard` (`阅读全文` / `Read Full Case Note`), and `Footer` (`马上咨询 →` / `Consult Founder →` plus `contact@ranbrandos.com`). Primary consultation CTAs route to `/about/#connect-ran` (or `/en/about/#connect-ran`), while `#connect-ran` retains `mailto:ranzhongus@icloud.com` and `mailto:contact@ranbrandos.com` fallbacks.
- **Critical Constraint**: Section 6 must NEVER render a 6-card `M1`–`M6` essay grid or stack multiple weekly dispatch issues.

### 3.2 `AboutPage.astro` (V4.0)
- **Path**: `src/components/pages/AboutPage.astro`
- **Routes**: `/about/`, `/en/about/`
- **Structure**:
  1. `#about-hero`: Positioning statement, 3 hero CTAs, 4 Quick Proof Metric cards
  2. `#career-journey`: Chapters 01–04 documentary cards (2-column myth vs. incrementality insight boxes + Chapter 04 inline verification links)
  3. `#brandos-system`: Chapter 05 narrative + `BrandOS` overview link + 6-card `M1`–`M6` navigator grid
  4. `#featured-work`: Chapter 06 — 4 provocative diagnostic question links + 6-card proof-of-work portfolio grid (`FOR BRAND BUILDERS` & `FOR HIRING TEAMS` scopes)
  5. `#learning-in-public`: Chapter 07 — open research essay + 3 lab guardrails
  6. `#reading-paths`: Chapter 08 — 4 role-based 4-step reading path cards
  7. `#credentials`: Chapter 09 — official IIBA® CBAP badge link (`badges.iiba.org/...`), 2 Credly external links, LinkedIn button, static degrees & industry certs
  8. `#connect-ran`: Chapter 10 — 4 collaboration pillars + `<ContactForm />` (Cloudflare `POST /api/contact` -> `/thank-you/` or `/en/thank-you/`) + dual `mailto:` fallback links (Advisory vs. Career) + `contact@ranbrandos.com` + bookmark prompt
- **Analytics & DOM ID Lock**: Dispatches all 9 GA4 custom events via delegated `[data-ga-event]` listener + passive scroll depth tracker with `AbortController` cleanup. Do NOT rename `#about-page-root` (`data-lang`), `#featured-work` links, or the 8 tracked `data-section-id` anchors (`about-hero`, `career-journey`, `brandos-system`, `featured-work`, `learning-in-public`, `reading-paths`, `credentials`, `connect-ran`). Avoid clunky `"点击查看证书"` micro-copy on credential cards and keep non-Credly/non-IIBA certifications non-clickable without dead links.

### 3.3 `EssaysIndexPage.astro`
- **Path**: `src/components/pages/EssaysIndexPage.astro`
- **Routes**: `/essays/`, `/en/essays/`
- **Highlights**: Use the existing pinned introduction, newest localized Dispatch and `FEATURED_GROWTH_SLUG` (fallback to newest Growth). Use `public/images/essays/brand-framework-layers.svg`, a title-derived issue number and CSS track lines. For an unnumbered Dispatch, show the latest-issue label.
- **Copy**: `src/data/essayArchive.ts` is keyed by locale-independent slug. Localize `title` for directory rows and optionally `headline` and `topic` for featured cards. Missing copy falls back to the original title. Keep full titles in search, link titles and JSON-LD.
- **Directory**: Render every localized article once, including highlights. Keep sticky controls, empty state, reset, both guide destinations and the consultation link. Preserve hash aliases and browser navigation. Use module order in BrandOS and newest first elsewhere.

### 3.4 `EssayDetailPage.astro`
- **Path**: `src/components/pages/EssayDetailPage.astro`
- **Routes**: `/essays/<slug>/`, `/en/essays/<slug>/`
- **Structure**:
  1. Fixed top reading progress bar (`#reading-progress`)
  2. Breadcrumb (`BRANDOS LAB™ / BRAND NOTES / <module-or-category>`)
  3. Header (module/category badge, reading time, date, author, `<h1>`, `#data-aeo-brief` Executive Brief box)
  4. 12-column content grid: sticky 3-column `TOC` (`aside`, `lg:block`, depth `2/3/4` indentation) + 9-column `<article class="... min-w-0 max-w-[76ch] mx-auto w-full">` wrapping `<div class="prose-custom"><Content /></div>`
  5. Author Dossier Card (`Ran` / `钟然`)
  6. Bottom Consultation CTA Box (`/about/#connect-ran` or `/en/about/#connect-ran`)
  7. Recommended Reading (`slice(0, 4)` scored by `relatedSlugs` -> same `module` -> `complementaryModules` -> shared tags) + parent module link + `Back to All Brand Notes` button.
- **JSON-LD**: Emits `["TechArticle", "ScholarlyArticle", "BlogPosting"]`, merged `citations` (up to 6), `about` ontology + theory entities, `BreadcrumbList`, and `FAQPage` (when `essay.data.faqs` is non-empty).

### 3.5 `ModuleDetailPage.astro`
- **Path**: `src/components/pages/ModuleDetailPage.astro`
- **Routes**: `/modules/<slug>/`, `/en/modules/<slug>/`
- **Structure**: Breadcrumb, module header (`systemContext`, `<h1>`, description), 3-column `ENGINEERING PILLARS` grid using `<ModuleSectionCard />`, 2-column `RELATED BRAND NOTES` grid using `<EssayCard />` (filtered by `essay.data.module === id`), and `prevModule` / `nextModule` footer links.
- **JSON-LD**: Emits `Course` (with `syllabusSections`, `hasPart`, `DefinedTerm` theories, `citations`), `BreadcrumbList`, and `FAQPage`.

### 3.6 `ThankYouPage.astro`
- **Path**: `src/components/pages/ThankYouPage.astro`
- **Routes**: `/thank-you/`, `/en/thank-you/` (both `noindex={true}` and excluded from sitemap)
- **Purpose**: Lead confirmation landing page for Google Ads URL conversion tracking (`URL contains thank-you`). Fires GA4 `generate_lead` once per submitted session (`sessionStorage.brandos_lead_pending`), displays expected reply timing + `contact@ranbrandos.com` follow-up option, and guides visitors back to Brand Notes, About, or Home.

---

## 4. Temporary ZH Homepage A/B Experiment Components (`src/components/home-experiment/`)

Scoped strictly to the active Q4 2026 ZH homepage 50/50 experiment (`HOME_AB_ENABLED` in `wrangler.json`; see [`HOMEPAGE_EXPERIMENT.md`](./HOMEPAGE_EXPERIMENT.md)):
- **`HomeVariantB.astro`**: Self-contained dark/slate/teal Variant B layout served from `/qa/home-b/` on `/` when assigned to group `B` (preserves original `HomePage.astro` as Variant `A` and `/en/` untouched). Language switch link includes `data-set-lang="en"`.
- **`GrowthCheck.astro`**: Interactive 6-question BrandOS diagnostic form mounted inside `HomeVariantB.astro`.
- **`CrackingZero.astro`**: Hero visual zero-split motif component inside `HomeVariantB.astro`.
- **`HomeExperimentTracking.astro`**: Mounted by `Layout.astro` only when `canonicalPath === '/'` and `data-home-experiment-variant` (`A` | `B`) is injected by `src/worker.ts`. Sets GA4 User Properties (`home_exp_id`, `home_exp_variant`), fires `experiment_impression`, tracks conversion clicks with `time_to_convert_sec`, `home_scroll_depth`, and delta-flushed `home_dwell_summary`. Remove cleanly alongside `/qa/home-b/` once the experiment concludes.

## Guide 02 · LaunchPlaybook

LaunchPlaybook.astro takes lang (zh or en). FlagshipGuidePage mounts it for the ai-brand-building slug at #launch-playbook. Eight native disclosures expose stage-specific briefs even without JS. Copy uses the clipboard only on a user click, with manual selection fallback. No user data is submitted.

## Guide 03 · GeoGuide

GeoGuide.astro renders the localized guide slot with seven chapter links, three tables and GeoTools.astro inserts. Preserve the HISTORY, FILES, CALC, QUIZ and COUNT markers in sequence. The build checks chapter, marker and table counts. Keep the three UK charger rows and port limits aligned with the mode control in geo-interactions.ts.

The #matrix selector, #calc inputs and #quiz navigation work locally. Money inputs are rounded to cents before multiplication. Never count a shifted order as a new sale. Copy requires a user click. Static HTML includes the comparison, worked example, full prompt list and worksheet link. See reference-screenshots/geo-{zh,en}-{desktop,mobile}.jpg.
