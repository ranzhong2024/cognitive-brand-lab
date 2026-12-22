# CONTENT_GUIDELINES.md — Editorial, Markdown, SEO & AEO Publishing Standards

> **Scope**: Authoritative rules for all bilingual essays under `src/data/essays/` (ZH default + `en/` mirror), `public/llms.txt`, and editorial SVGs under `public/images/essays/`.

---

## 1. File Paths & Bilingual Parity

Every published article MUST have matching Chinese and English Markdown files sharing the exact same `<slug>`:

| Asset Type | Path Pattern | Resulting Route / Purpose |
| :--- | :--- | :--- |
| **Chinese Essay (Default)** | `src/data/essays/<slug>.md` | `https://ranbrandos.com/essays/<slug>/` |
| **English Essay (Transcreation)** | `src/data/essays/en/<slug>.md` | `https://ranbrandos.com/en/essays/<slug>/` |
| **Cover & Inline Diagrams** | `public/images/essays/<name>-{zh,en}.svg` (or `.jpg`) | Referenced via `/images/essays/...` |
| **LLM Discovery Index** | `public/llms.txt` | Two dense summary lines (ZH + EN) added under `## Featured Case Notes` |

- **Slug Naming**: Lowercase English kebab-case (`a-z0-9-`), e.g. `amazon-dtc-big-box-transaction-cost-economics`.
- **Transcreation, Not Literal Translation**: English essays (`src/data/essays/en/<slug>.md`) must read like crisp, natural American commercial prose while preserving 100% of the author's judgments, metric scopes/denominators, caveats, illustrative unit-economics ledgers, tables, and internal/external references—remapping all internal links to `/en/essays/...` and `/en/modules/...`.

---

## 2. YAML Frontmatter Schema (`src/content.config.ts`)

```yaml
---
title: "Primary editorial H1 title"
description: "Executive brief shown at the top of EssayDetailPage and fallback meta description"
seoTitle: "SERP CTR-tuned <title> tag (within character budgets)"
seoDescription: "SERP CTR-tuned <meta name='description'> (within character budgets)"
module: "M3" # Strictly one of: BrandOS | M1 | M2 | M3 | M4 | M5 | M6 | Dispatch | Growth
moduleName: "价值定价与毛利工程" # Localized display label for badge
pubDate: 2026-12-12
readingTime: "16 分钟深度研读" # EN: "16 min read"
tags:
  - "BrandOS"
  - "Core Topic"
featured: false # Only true for the flagship BrandOS overview pinned/featured on HomePage
author: "钟然" # ZH: "钟然" | EN: "Ran"
lang: "zh" # Strictly "zh" at root or "en" inside src/data/essays/en/
coverImage: "/images/essays/cover-<slug>-zh.svg" # EN uses -en.svg
coverAlt: "Descriptive alt text aligned with language & key concepts"
faqs:
  - question: "High-intent question 1 for AI answer engines"
    answer: "Direct, quantified 40-75 word empirical answer 1."
  - question: "High-intent question 2"
    answer: "Direct answer 2."
  - question: "High-intent question 3"
    answer: "Direct answer 3."
  - question: "High-intent question 4"
    answer: "Direct answer 4."
relatedSlugs:
  - "related-essay-slug-1"
  - "related-essay-slug-2"
  - "related-essay-slug-3"
  - "related-essay-slug-4"
citations: # Optional per-essay primary sources merged with MODULE_AEO_MAP (max 6 emitted)
  - name: "Primary Paper or SEC 10-K Title"
    author: "Author / Organization"
    year: "2026"
    url: "https://doi.org/..."
---
```

### Critical Field Rules
1. **`module` Enum**: NEVER use `M01`–`M06`. Always use `M1`–`M6`, `BrandOS`, `Dispatch`, or `Growth`.
2. **Homepage Coupling**:
   - `featured: true` + `module: "BrandOS"` drives the `FEATURED OBSERVATION` card on `HomePage.astro` and `PINNED_ESSAY_SLUG` (`zero-to-one-brand-framework-architecture`) pins #1 on `EssaysIndexPage.astro`.
   - `module: "Dispatch"` essays automatically replace the single `latestDispatch` spotlight slot on `HomePage.astro` sorted by `pubDate` descending (`id` tie-breaker).
3. **`faqs` Array**: Required for AEO `FAQPage` JSON-LD (`EssayDetailPage.astro` + `audit_site_aeo.mjs`). Target **4–5 concise Q&As** (minimum 3) in matching language (`zh` or `en`). Never duplicate these Q&As inside the visible essay prose.

---

## 3. Three Editorial Tracks & Voice Governance

BrandOS Lab™ publishes across three distinct editorial tracks—never mix their register rules:

### Track A: `BrandOS` & `M1`–`M6` Monographs
- **Voice (`ranwrite` v4.0)**: Grounded practitioner-researcher analysis led by Ran's inquiry order (what triggered the buyer's last purchase, what remains in pocket margin after every fee/return, what share of attributed sales is truly incremental, and what the denominator/period of each number actually measures). Keep vivid business analogies that clarify a mechanism (*"cheap talk carries zero tax"*, *"leaky price waterfall"*, *"handing a 20%-off coupon to a regular at the door"*), distinguish empirical benchmarks (`EcoFlow`, `YETI`, `Patagonia`, `Anker`, `Chewy`, `Warby Parker`) from illustrative unit-economics examples (`算例`), state at least one explicit boundary condition, and let openings and endings fit the material naturally (do NOT force repetitive `"我原来以为……后来我才发现……"` openings or mechanical 4-director Monday 9:30 checklists). Every monograph must stand on its own as rigorous commercial analysis even if the `BrandOS™` label were removed.
- **Target Depth**: ~2,800–4,200+ Chinese characters (structured into sequentially numbered `##` sections).

### Track B: `Dispatch` (`品牌出海 AI 观察` / `Brand × AI Dispatch`)
- **Rule & Case-Selection Lens**: Weekly intelligence synthesis focused on **replicable mid-market, profitable DTC, and unlisted Chinese/global cross-border brands** (avoiding generic mega-cap conglomerates as primary hero case studies), paired with agentic commerce (`ChatGPT Wallet`, `WebMCP`, `Meta Muse`, `Google UCP`) and platform updates (`Amazon`, `Meta Ads`, `Google Ads`, `GA4`, `TikTok Shop`) + Monday operator actions.
- **Financial Metric Precision**: Separate reported GAAP/underlying margins from excluded one-off tariff or tax refunds, and never mislabel revenue-share ratios (e.g., Autoship `%` of net sales) as cohort retention rates.
- **Strictly Forbidden**: Never write `M1`–`M6` or `M01`–`M06` module tags inside `Dispatch` essay body text; weave BrandOS principles implicitly into operational takeaways.

### Track C: `Growth` (`营销增长` / `Marketing & Growth`)
- **Rule**: Plain-spoken commercial fundamentals grounded in verifiable 2025–2026 U.S. corporate filings and empirical experiments (`Nike`, `On Running`, `Costco`, `Duolingo`, `Apple`, `Starbucks`, `SharkNinja`, `Walmart`).
- **Strictly Forbidden**: Never mention business school/course names, never self-promote `BrandOS` or `M1`–`M6` internal codes inside the prose, and avoid academic name-dropping.

### Universal Prose Blacklist (All Tracks)
- **Forbidden Clichés**: `众所周知`, `随着时代的发展`, `综上所述`, `从多个维度来看`, `赋能闭环`, `抓手矩阵`, `在当今竞争激烈的市场`, `遥遥领先`, `情怀无价`, or stiff AI translationese (*"deeply empower"*, *"form a closed loop"*).
- **Zero-Tolerance Privacy & Forbidden Tokens**: `M01`–`M06`, personal employer names (`Roadway Moving`, `GTR`, `Homewerks`), personal salary/visa/family/medical details. For approved public biographies, featured credentials and verification links, follow [AGENTS.md §4.2](./AGENTS.md#4-content-terminology-aeo--privacy-redlines).
- **Fact Integrity**: Cite only verified primary filings (`SEC 10-K/10-Q`), peer-reviewed DOIs, official engineering/regulator disclosures, or verified industry reports. Distinguish hypothetical unit-economics examples explicitly from reported financials.

---

## 4. Markdown & `.prose-custom` Rendering Safety

Because Astro renders essays via Remark/CommonMark into `.prose-custom` without KaTeX or Mermaid JS runtimes, **all 6 rules below are hard build/audit gates**:

1. **CommonMark CJK Bold Delimiter Bug (`）**汉字`)**:
   - In CommonMark, closing `**` preceded by full-width punctuation (`）`, `”`) and immediately followed by a CJK character without whitespace fails to parse, leaving literal `**` visible in HTML!
   - **Fix**: Wrap the entire phrase including punctuation inside `**...**`, place a space after `**`, or restructure phrasing cleanly. Always verify built HTML has zero `**`.
2. **Zero LaTeX (`$ ... $` / `$$ ... $$`)**:
   - No math plugin is installed. Express equations in clean bold text, Unicode symbols (`×`, `÷`, `≥`, `≤`, `→`), or fenced text blocks. Watch out for pairs of `$` on the same line (prefer `USD 100` or single `$100` cleanly tested in `dist/`).
3. **Zero Raw `mermaid` Code Blocks**:
   - Replace every diagram with a responsive hand-authored dark-mode SVG (`/images/essays/*.svg`) or verified raster infographic.
4. **Responsive Markdown Tables**:
   - Maximum **4 columns** per table; concise single-line cell copy; **ZERO `<br>` HTML tags** inside table cells (`<td>`/`<th>`).
5. **Heading Hierarchy (`##` Start & Clean `###`)**:
   - `EssayDetailPage.astro` renders `<h1>`. Markdown body MUST start with `##` (`H2`), progressing cleanly to `###` (`H3`) and `####` (`H4`) without skipping levels.
   - **NEVER put `[links](url)` inside `###` headings** (breaks sidebar TOC clean styling; place links in body paragraphs).
6. **Image Captions**:
   - Follow body images (`![Descriptive alt](/images/essays/...)`) immediately with an italic caption line (`*图 1：...*` / `*Figure 1: ...*`).

---

## 5. SEO, AEO & Internal Linking Topology

### 5.1 Frontend-Backend Separation Mandate

- **Frontend (Visible Page)**: Pure editorial writing (`Stripe Press` discipline). No keyword-stuffed SEO boxes, no "What is X?" boilerplate filler, no visible FAQ blocks inside essay Markdown.
- **Backend (`<head>` JSON-LD + `public/llms.txt`)**: `EssayDetailPage.astro` + `AeoKnowledgeGraph.astro` automatically inject `TechArticle` / `ScholarlyArticle` / `BlogPosting`, `FAQPage`, `BreadcrumbList`, `DefinedTerm` (`about`), `speakable`, and up to 6 `citation` nodes.

### 5.2 SERP Metadata Budgets (`audit_site_aeo.mjs`)

| Language | `seoTitle` Target | `seoDescription` Target | Formula |
| :--- | :--- | :--- | :--- |
| **English (`en`)** | `<= 60` chars (ideal `50–60`) | `<= 160` chars (ideal `135–158`) | Pain/contrast hook + core theory/keyword + quantified outcome |
| **Chinese (`zh`)** | `<= 34` weighted CJK units (ASCII = `0.55u`, CJK = `1u`) | `<= 88` weighted CJK units | Pain/hook + core theory/case + concrete outcome |

*(Note: `seoTitle` powers `<title>` and `alternativeHeadline` while preserving a clean editorial `<h1>` via `title`.)*

### 5.3 Internal & External Link Hygiene & Verified Routes

- **Verified Bilingual Route Matrix** (never guess URLs; confirm target essay slugs under `src/data/essays/` before linking):
  - Home & 6-Step Matrix: `/` / `/#brandos-matrix` (ZH) ↔ `/en/` / `/en/#brandos-matrix` (EN)
  - About Lab V4.0: `/about/` ↔ `/en/about/`
  - Brand Notes Archive & Filters: `/essays/` (`#BrandOS`, `#Dispatch`, `#Growth`) ↔ `/en/essays/`
  - `M1`–`M6` Modules: `/modules/m1-brand-foundations/`, `m2-behavioral-science`, `m3-strategic-pricing`, `m4-algorithmic-resonance`, `m5-conversion-engineering`, `m6-compounding-retention` ↔ `/en/modules/...`
  - Flagship Overview Essay: `/essays/zero-to-one-brand-framework-architecture/` ↔ `/en/essays/zero-to-one-brand-framework-architecture/`
- **Internal Links**: Minimum **2–4 contextual internal Markdown links** (recommend 4–6+) per essay pointing strictly to **same-language routes**:
  - ZH essays link only to `/essays/<slug>/` and `/modules/<module-slug>/`
  - EN essays link only to `/en/essays/<slug>/` and `/en/modules/<module-slug>/`
  - **Cross-language contamination inside essay links causes an audit error.**
- **External Citations**: Minimum **2 verified external authoritative URLs** (`DOI`, `HBR`, `SEC EDGAR`, `FTC eCFR`, `Ehrenberg-Bass`, `Kantar`, `Meta Engineering`, `Baymard`, `Google Search Central`, etc.)—never cite unverified or broken links.
- **Recommended Reading Order**: Populate `relatedSlugs` with 2–4 complementary slugs so `EssayDetailPage.astro`'s recommendation grid highlights high-value topic clusters first.
- **Same-PR Co-Update**: Any schema or enum modification in `src/content.config.ts` or editorial workflow update must update `CONTENT_GUIDELINES.md`, `ARCHITECTURE.md`, and `AeoKnowledgeGraph.astro` in the same PR.

---

## 6. `public/llms.txt` Update Contract

Whenever publishing a new bilingual essay, add two entries under `## Featured Case Notes (Brand Notes & Case Studies)` in `public/llms.txt`:

```markdown
- [<Chinese Title> (ZH)](https://ranbrandos.com/essays/<slug>/): <1 dense English summary sentence naming primary frameworks, verified company cases, BrandOS module scope, and key quantitative anchors>.
- [<English Title> (EN)](https://ranbrandos.com/en/essays/<slug>/): <1 dense English summary sentence mirroring EN route and core takeaways>.
```

*(Never push a new essay without updating `public/llms.txt`—`audit_site_aeo.mjs` enforces 100% URL coverage in both `public/llms.txt` and `dist/sitemap-0.xml`.)*

## Launch guide authoring

Use calculatorType launch for first-batch economics, with one unit per acquired customer. Separate hypothetical assumptions from observed prices and company claims. Keep the bilingual visual labels, example totals, FAQ answers and source links in sync. The guide renders the same FAQ data on the page and in structured markup.
