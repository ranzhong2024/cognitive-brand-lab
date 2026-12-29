# CHANGELOG.md — BrandOS Lab™ Website Architecture & Design Decisions

> **Purpose**: Chronological ledger of major architectural, visual, SEO/AEO, and structural milestones for `ranzhong2024/cognitive-brand-lab` (`https://ranbrandos.com`).
> **Maintenance Rule**: Every authorized structural, design-system, Worker, schema, or major feature change MUST add a dated entry at the top of this file before deployment.

---

## [2026-12-28] Guide 03 · GEO for ecommerce

- Published Chinese and English editions of the GEO field guide with a charger comparison, an incremental profit calculator and 12 test prompts. Each language includes a 72-row recording sheet.
- Added localized guide cards, share images, llms.txt links and TechArticle references to the three tools. The prompt bank contains test inputs and has no FAQPage markup.
- Added desktop and mobile reference captures. The content and downloads remain available without client scripting.

## [2026-12-28] Bilingual Brand Notes archive

- Replaced the repeated thumbnail stream on `/essays/` and `/en/essays/` with a framework introduction, latest weekly and selected growth case above a searchable directory.
- Added bilingual archive copy keyed by slug, a shared layered illustration and responsive category controls. Search retains original titles, descriptions, tags and modules. The directory includes every featured essay.

## [2026-12-28] Fix Search Console `ProfilePage` Unrecognized `mainEntityOfPage` Warning

- **Trigger**: Google Search Console non-critical `ProfilePage` structured data notice (`Unrecognized field "mainEntityOfPage"` on `ranbrandos.com`).
- **Changes**:
  - Removed the redundant/inverted `"mainEntityOfPage": { "@id": \`${aboutUrl}#webpage\` }` property from `aboutSchema`'s `["ProfilePage", "AboutPage"]` (`#profile`) node in `src/components/pages/AboutPage.astro` (affecting `/about/` and `/en/about/`), preserving `"mainEntity": { "@id": \`${siteUrl}/#founder\` }` and all article `mainEntityOfPage` references elsewhere.

## [2026-12-22] Guide 02 · Product development and US GTM revision

- Preserved the bilingual routes and eight chapters. Replaced the scale example and batch calculator with a packing cube case, two datasets per language, six diagrams plus cover, and eight reusable AI briefs. The Shopify CRO calculator is unchanged.
- Updated guide cards, article and FAQ metadata, llms.txt and guide configuration. Public review summaries and synthetic ratings are labeled separately.

## [2026-12-22] Flagship Guide 02 · Cross-border brand launch

- Added Chinese and English /guides/ai-brand-building/ pages, six original visuals per language and a browser-only first-batch calculator. K15 assumptions are illustrative.
- Added launch-specific guide CTA, accessible answers and article, calculator and breadcrumb markup. Updated the guide index and llms.txt. Guide 01 retains its funnel workflow.

## Governance update — founder profile, production authorization and verification

- AGENTS.md documents approved public education and featured credentials, centralizes release authorization, and scopes checks to the affected surface. Editorial and deployment guides reference those rules.

## [2026-12-17] Batch 1 Chinese SEO Keyword Alignment (`seoTitle` / `seoDescription` / Surgical `H2` Refresh)

- **Baseline Reference**: Built atop remote `main` commit `239ed3e93cdb10e9c970341a0a35c9234485866f` (P0 anti-302 Worker routing fix).
- **Motivation**: Live Google Chinese SERP research revealed severe semantic hijacking (`CEPs` -> German compression socks, `DBA` -> US Doing Business As filing, `选择架构` -> IT microservices architecture) and near-zero coverage of real Chinese cross-border buyer search terms (`出海品牌定位`, `出海品牌顾问`, `独立站定价策略`, `独立站转化率优化`, `独立站复购率提升`, `Shopify 降低弃购率`, `Meta 红人白标广告`, `ROAS 虚高排查`).
- **Changes**:
  - Aligned `<title>` and `<meta name="description">` across 4 core ZH routes (`HomePage.astro` & `HomeVariantB.astro` unified `<head>` while locking both visual `<h1>` variants, `AboutPage.astro`, `EssaysIndexPage.astro` with dynamic `${essays.length}` replacing hardcoded `21`, and `src/pages/modules/index.astro`), all 6 ZH engineering modules (`src/data/modules.ts`), and 10 high-consulting-intent flagship ZH essays (`zero-to-one`, `amazon-dtc-big-box`, `strategic-value-pricing`, `information-asymmetry`, `behavioral-economics`, `algorithmic-resonance`, `compounding-retention`, `roas-illusion`, `demand-radar`, `brand-differentiation`).
  - Applied surgical Chinese `H2` subheading search-intent refinements across the 10 flagship essays while fixing skipped/duplicated section numbering and normalizing `readingTime` in `strategic-value-pricing`.
  - Kept all visible editorial `<h1>` headlines, core prose voice, and AEO JSON-LD structure intact (`seoTitle` <= 29u, `seoDescription` <= 79u; `0` errors / `0` warnings).

---

## [2026-12-17] Disable Deep-Route Geo-IP Redirects & Add Root `Accept-Language: zh` Priority (`src/worker.ts`)

- **Baseline Reference**: Built directly atop remote `main` commit `6c19205fbc55498d2f8fd3174f9cbce20a48be54` (2026-12-15).
- **Motivation (GA4 Audit `properties/564295260`)**: Primary consulting audience is China cross-border founders and operators who routinely browse via overseas VPN nodes (US/SG/HK/EU). Previously, any non-`CN` browser without a `ranbrandos_lang` cookie hitting `/` or Chinese `/essays/*`, `/modules/*`, and `/about/` routes was 302-redirected to `/en/*`, breaking shared Chinese links, hurting Chinese SEO/probe UX, and bypassing the `/` ZH homepage A/B experiment (`homepage_brand_story_2026q4`).
- **Changes**:
  - Added `hasChineseAcceptLanguage()` and extended `resolvePreferredLang(cookieLang, countryCode, acceptLanguage)` in `src/worker.ts` so any `Accept-Language` header containing an active `zh` language tag (`zh`, `zh-CN`, `zh-TW`, `zh-HK`, `zh-Hans`, etc. with `q > 0`) keeps `/` on Simplified Chinese (`zh`) regardless of Cloudflare IP country.
  - Restricted automatic language redirection (`cookie` / `Accept-Language` / `CF-IPCountry`) strictly to `normalizedPath === '/'`; all non-root routes (`/essays/*`, `/modules/*`, `/about/`, `/en/*`) now serve `200 OK` directly (`Vary: Cookie`) without Geo-IP or cookie redirects (explicit `?lang=zh|en` overrides remain active across all routes).
  - Updated `Vary` headers on root redirect and experiment responses to `Accept-Language, CF-IPCountry, Cookie`.
  - Co-updated `ARCHITECTURE.md` (Section 6.3) and `DESIGN_SYSTEM.md` (Section 7.2).

---

## [2026-12-14] ZH Homepage A/B Timing & Dwell Telemetry Upgrade, Variant B Fixes, GA4 Admin Setup & Branch Cleanup (`#23`)

- **Baseline Reference**: Built on `6ac3ba6d39c0636627658329e9e8bd93462345c6` (`main` after PR #22 merge) and `b412a17d7113797211e92160291bc048d316a09b`.
- **Changes**:
  - Upgraded `src/components/home-experiment/HomeExperimentTracking.astro` to track GA4 **User Properties** (`home_exp_id`, `home_exp_variant` for downstream `/about/`, essay depth, and 7/30-day retention attribution), **time-to-conversion** (`time_to_convert_sec` / `wall_time_to_convert_sec` / `is_first_conversion` / `target_path` / `cta_surface` on all conversion clicks + `#project-contact` in `GrowthCheck`), **`home_scroll_depth`** (`25/50/75/90%`), and delta-flushed active visitor dwell time (**`home_dwell_summary`** with `active_dwell_sec`, `wall_dwell_sec`, `max_scroll_pct`, `dwell_bucket`, `had_conversion`, `conversion_count`, `first_conversion_sec`) without double counting across tab switches or `pagehide`.
  - Fixed `HomeVariantB.astro` footer `English →` link to include `data-set-lang="en"` so Mainland China (`CN`) visitors on Variant B can switch to `/en/` without Geo-IP redirect bounce.
  - Configured GA4 property `564295260` (`G-5GBCJV3K49`): registered 2 User-scoped Custom Dimensions (`home_exp_id`, `home_exp_variant`), 8 Event-scoped Custom Dimensions (`experiment_id`, `variant_id`, `target_path`, `cta_surface`, `dwell_bucket`, `percent_scrolled`, `is_first_conversion`, `had_conversion`), 3 Custom Metrics (`time_to_convert_sec`, `active_dwell_sec`, `max_scroll_pct`), and 6 Key Events (`consult_click`, `knowledge_explore`, `essay_click`, `module_click`, `about_project_contact_click`, `about_career_contact_click`).
  - Co-updated `HOMEPAGE_EXPERIMENT.md`, `AGENTS.md`, `ARCHITECTURE.md`, `COMPONENTS.md`, `DESIGN_SYSTEM.md`, and `WORKFLOW.md` in the same PR.
  - Closed superseded staging **PR #21** (`assets/reference-screenshots`) and deprecated merged branch `feat/zh-homepage-ab-2026q4` per user cleanup confirmation.
  - *Follow-up pending on `main`*: `src/components/pages/AboutPage.astro` uses the official IIBA CBAP badge URL (`@b412a17`), while `src/components/AeoKnowledgeGraph.astro` lines 73 & 102 (`#founder.sameAs` and CBAP `hasCredential.url`) still require the 2-line update from `/images/cbap_certificate.jpg` to `https://badges.iiba.org/2b5056d0-34dc-4448-9c1d-81dcf55fa789#acc.mCBR3xrZ` via native `git` / GitHub Web UI.

---

## [2026-12-14] 中文首页 50/50 A/B 实验 (`#22` / `@6ac3ba6`)

- 以基线 `b412a17` 保留 A 首页组件，加入 B 版暗色故事、碎裂数字、平面中枢图及六题自查。英文首页维持现有实现。
- 中文访客共享 `/`，Cloudflare Worker 按浏览器 50/50 固定分流。两个 QA 地址用于 Codex 与 Antigravity 对照。
- 主指标为有效知识探索率，咨询意向与 7/30 日回访为次指标。部署开关、GA4 事件、验收及回退请见 [实验交接手册](./HOMEPAGE_EXPERIMENT.md)。

---

## [2026-12-14] Replace CBAP Certificate Modal with Official IIBA Digital Badge Link (`@b412a17`)

- **Baseline Reference**: Built on `a3a0efebd4a45be46bc292149d41cebb1a297d4c` (`main`).
- **Changes**:
  - Updated `src/components/pages/AboutPage.astro` (`/about/` and `/en/about/`) to replace the `#open-cbap-modal` button and `#cbap-modal` image popup with a direct external badge link (`https://badges.iiba.org/2b5056d0-34dc-4448-9c1d-81dcf55fa789#acc.mCBR3xrZ`), unifying UX with the two Google Credly verified cards and tracking `about_credential_click` with `credential_id: 'cbap_iiba_badge'` & `verification_type: 'external_iiba_badge'`.
  - Co-updated shared docs (`AGENTS.md`, `ARCHITECTURE.md`, `COMPONENTS.md`, `DESIGN_SYSTEM.md`, `WORKFLOW.md`) (`src/components/AeoKnowledgeGraph.astro` lines 73 & 102 still pending 2-line sync on `main`).

---

## [2026-12-14] Cross-AI Shared `main` Baseline Protocol & Memory-to-Repo Sync

- **Baseline Reference**: Built on `e20da2d49d2f59fbce9fcc0e9b70ebc3ac89c93c` (`main`).
- **Documentation Updated**:
  - `AGENTS.md` & `WORKFLOW.md`: Codified shared `main` baseline across OpenAI Codex & Google Antigravity, pre-work latest-commit verification, concurrent same-page diff preservation, same-PR shared-doc/`CHANGELOG.md` co-update mandate, 4-part handoff reporting format, and Codex Cloud vs. local AEO verification scope.
  - `AGENTS.md`, `ARCHITECTURE.md`, `COMPONENTS.md`, `CONTENT_GUIDELINES.md`, `DESIGN_SYSTEM.md`: Migrated remaining Antigravity private memory & skill requirements into public cross-AI specs—specifically the 9-event GA4 telemetry contract & DOM ID lock (`AboutPage.astro`), approved institution/employer anonymization phrases & clickable/static credential rules, `Dispatch` mid-market export case-selection & financial-metric hygiene, verified bilingual internal route matrix, and standard UI CTA labels.
  - `SYNC_WORKFLOW.md`: Aligned top header with `AGENTS.md` / `WORKFLOW.md` and corrected Step 4 hosting note from Cloudflare Pages to Cloudflare Workers Static Assets (`wrangler.json` + `src/worker.ts`).

---

## [2026-12-14] Cross-AI Governance, Design System & Visual Baselines Added

- **Scope**: Documentation & reference baseline only (zero changes to website visual design, components, or business logic).
- **Files Added**:
  - `AGENTS.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `COMPONENTS.md`, `CONTENT_GUIDELINES.md`, `WORKFLOW.md`, `CHANGELOG.md`
  - `reference-screenshots/` (16 verified desktop `1440×900` and mobile `390×844` full-page/viewport PNG baselines + `reference-screenshots/README.md`)
- **Audit Findings Recorded**:
  - Confirmed live stack is **Astro 5.3.0 (SSG) + Tailwind CSS 3.4.17 + self-hosted `@fontsource-variable/*` + Cloudflare Workers Static Assets (`wrangler.json` / `src/worker.ts`)**, superseding older `ranweb` notes (Lucide/KaTeX) and the deprecated light-mode Stitch prototype (`academic_editorial/DESIGN.md`).
  - Baseline check: `tsc --noEmit` (0 errors), `npm.cmd run build` (64 pages built), `audit_site_aeo.mjs` (44 essays / 64 HTML pages, 0 errors, 0 warnings), 16/16 screenshots verified with zero overflow and zero broken images.

---

## [2026-12-14] About Page V4.0 Bilingual Rebuild & GA4 Event Instrumentation (`@5f374a9`)

- **Commit**: `5f374a9acd65fa3728d78360f2688e52188d95f2`
- **Changes**:
  - Rebuilt `src/components/pages/AboutPage.astro` (`/about/` and `/en/about/`) into a 10-chapter documentary narrative + 6-card **Featured Work Portfolio** + 4 **Role-Based Reading Paths** + 3-tier **Credentials Matrix** (interactive `#cbap-modal`, Credly links, LinkedIn, static degrees/certifications) + dual-track Advisory/Career `mailto:` hub.
  - Extended `src/layouts/Layout.astro` with optional `ogTitle` / `ogDescription` overrides and refined `src/components/AeoKnowledgeGraph.astro` (`#founder` entity, credentials, `knowsAbout`) alongside `["ProfilePage", "AboutPage"]` + `ItemList` (`#featured-work`) JSON-LD.
  - Instrumented 9 delegated GA4 events (`about_hero_cta_click`, `about_featured_work_click`, `about_module_click`, `about_reading_path_click`, `about_credential_click`, `about_linkedin_click`, `about_project_contact_click`, `about_career_contact_click`, `about_scroll_depth`).
  - Preserved strict privacy boundaries (no `PMP`, `Yeshiva`, or private employer names) and left `HomePage.astro` untouched.

---

## [2026-12-14] Brand × AI Weekly Dispatch Issue #05 (`@7190b7c`)

- **Commit**: `7190b7cac2bb4e162ab4d7fd9d4500c47429221d`
- **Changes**:
  - Published bilingual Issue #05 (`weekly-dispatch-2026-12-w2-ai-decision-retention-illusions`) with 4 responsive `800×500` dark Swiss-grid SVGs and updated `public/llms.txt`.
  - Automatically rotated Issue #05 into the single homepage `latestDispatch` spotlight slot while archiving Issues #01–#05 under `/essays/#Dispatch` and `/en/essays/#Dispatch`.

---

## [2026-12-12] Site-Wide SEO CTR & AEO Authority Upgrade (`#20` / `@0a3753a`)

- **Commit**: `0a3753a90381ae897ec212dd50d4f52da8f85b82`
- **Changes**:
  - Upgraded `src/content.config.ts` (`seoTitle`, `seoDescription`, `relatedSlugs`, `citations`), `src/data/aeoTheoryMap.ts` (`THEORY_ENTITIES`, `PRIMARY_CITATIONS`, `MODULE_AEO_MAP`, `MODULE_ROUTE_META`), `src/data/modules.ts`, `AeoKnowledgeGraph.astro`, `EssayDetailPage.astro`, and `ModuleDetailPage.astro`.
  - Added SERP CTR-budgeted `seoTitle`/`seoDescription` across 42 essays (at the time) and module pages while preserving clean `<h1>` editorial headlines and full topic-cluster internal/external linking (`0` AEO errors/warnings).

---

## [2026-12-01] Performance & China-Speed Optimization (`@2f42b19`)

- **Commit**: `2f42b19ba0bd0d4d78a278cf6b688963d8394c64`
- **Changes**:
  - Replaced external font CDNs with self-hosted `@fontsource-variable/*` (`Plus Jakarta Sans`, `Newsreader`, `JetBrains Mono`) and `<link rel="preload">` for Latin body weight.
  - Deferred GA4 (`G-5GBCJV3K49`) and Microsoft Clarity (`zeeav4f77v`) initialization post-`load` via `requestIdleCallback`.
  - Added edge `Cache-Control` rules in `src/worker.ts` and `public/_headers`, plus smart hover/touch same-origin document `<link rel="prefetch">` in `Layout.astro`.

---

## [2026-11-24 to 2026-11-26] "Marketing & Growth" Category & Single-Column Editorial Stream (`@1d594ae`, `@2e95bd5`)

- **Changes**:
  - Added standalone `Growth` (`营销增长` / `Marketing & Growth`) category across `content.config.ts`, `i18n.ts`, `EssayCard.astro`, `EssayDetailPage.astro`, `EssaysIndexPage.astro`, and `AeoKnowledgeGraph.astro`, completing the 6-part foundational business series.
  - Redesigned `EssaysIndexPage.astro` from a 3-column card grid into a single-column horizontal editorial magazine stream with `zero-to-one-brand-framework-architecture` pinned #1, URL `#hash`-synced category tabs (`ALL`, `BrandOS`, `Dispatch`, `Growth`), and dynamic `M1 → M6` ordering when `BrandOS` is selected.

---

## [2026-11-16] BrandOS Overview Decoupling, Homepage De-Crowding, Weekly Dispatch & Mobile Table Hardening

- **Changes**:
  - Decoupled `zero-to-one-brand-framework-architecture` from `M1` into top-level `module: "BrandOS"` (`MODULE_ORDER` rank `0`), completing the `BrandOS → M1..M6` core architecture series.
  - Removed the 6-card `M1`–`M6` thumbnail grid from `HomePage.astro` Section 6, locking Section 6 to `featuredEssay` + a single auto-replacing `latestDispatch` (`Dispatch` rank `7`).
  - Hardened mobile overflow containment (`min-w-0` on `EssayDetailPage.astro` `<article>` and `max-width: 100%; display: block; overflow-x: auto;` on `.prose-custom table`).

---

## [2026-11-13 to 2026-11-15] `FAQPage` JSON-LD Injection & M1–M6 Sequence Standardization

- **Changes**:
  - Added optional `faqs` schema to `src/content.config.ts` and automated `FAQPage` JSON-LD rendering in `EssayDetailPage.astro`, enforcing strict frontend-backend AEO separation.
  - Standardized all SVG diagrams to `width="100%" height="100%"` responsive scaling and enforced strict `M1`–`M6` ordering across `src/utils/i18n.ts` and `public/llms.txt`.
