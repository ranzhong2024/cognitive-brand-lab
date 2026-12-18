# AGENTS.md — Cross-AI Engineering & Governance Instructions

> **Repository**: `ranzhong2024/cognitive-brand-lab` (Production Domain: `https://ranbrandos.com`)
> **Project Identity**: **BrandOS Lab™ / 品牌科学实验室™** (`BrandOS™ by Ran`)
> **Compatibility**: Shared master directive for **OpenAI Codex**, **Google Antigravity**, and any other AI coding tool working in this repository without prior chat history.

---

## 1. Mission & Source of Truth

This repository implements the bilingual (**Simplified Chinese default `/` + English `/en/`**) static website and edge worker for **BrandOS Lab™**, an applied brand-science research platform and portfolio built on **Astro 5 (static output)**, **Tailwind CSS 3**, **TypeScript**, and **Cloudflare Workers Static Assets**.

**Single Source of Truth (SSOT)**:
- `ranzhong2024/cognitive-brand-lab` (`main` branch) is the **shared baseline** across OpenAI Codex, Google Antigravity, and any other AI coding tool.
- The currently implemented source code, theme tokens, layout components, routes, and `reference-screenshots/` are the **sole authoritative baseline**.
- Historical Antigravity prototype docs (such as the light-mode Stitch `academic_editorial/DESIGN.md`, earlier `ranweb` notes mentioning Lucide/KaTeX/`cbl-web/`, or older Cloudflare Pages wording in `SYNC_WORKFLOW.md`) are **superseded** wherever they conflict with current files and `AGENTS.md` / `WORKFLOW.md`.

### 1.1 Cross-AI Session Start, Sync & Handoff Protocol (`Antigravity` ↔ `OpenAI Codex`)

1. **Pre-Work Baseline Check**: Before editing any file, inspect the latest commit SHA on `main` (`git fetch origin main && git status`, or GitHub MCP `list_commits`/`get_file_contents` when `git` CLI is absent), read this `AGENTS.md`, and then load ONLY the task-relevant docs, source files, and `reference-screenshots/` baselines.
2. **Concurrent Same-Page Edits**: If both Antigravity and Codex have modified or are modifying the same page or shared file (`public/llms.txt`, `AboutPage.astro`, `HomePage.astro`, etc.), always diff against the latest `main` commit first and **preserve the other AI's committed changes** cleanly instead of overwriting them.
3. **Same-PR Documentation & `CHANGELOG.md` Co-Update**: If a delivery changes visual design, tokens, component usage/props, bilingual routes, content/AEO schemas, or build/deployment workflows, update the corresponding root governance document(s) (`DESIGN_SYSTEM.md`, `COMPONENTS.md`, `ARCHITECTURE.md`, `CONTENT_GUIDELINES.md`, `WORKFLOW.md`) and `reference-screenshots/` (for approved UI changes) **within the same PR/commit**, and record key decisions in `CHANGELOG.md`.
4. **Mandatory Cross-AI Handoff Summary**: At the end of every task or handoff between tools, explicitly report:
   - **Baseline Commit SHA** (`main` SHA started from)
   - **Modified Files & Bilingual Pages** (exact paths + ZH/EN routes affected)
   - **Completed Verification** (`tsc --noEmit`, `npm run build`, AEO/HTML audits, browser viewport checks)
   - **Pending Merges / Deployments** (open PRs, manual Web UI binary uploads, or changes awaiting production authorization)
### Production authorization

- A request to analyze or propose authorizes review. A request to edit authorizes implementation and verification within the named scope.
- An explicit request to publish, deploy, push or merge to production `main` authorizes that release, including verification. Reuse authorization already given for the same change. Ask before publishing if authorization is missing or the release would include additional changes.
- A site-wide redesign or architectural change also requires explicit authorization for that implementation scope. A local edit or a previous release does not grant it.

---

## 2. Repository Documentation Map (Read Only What Your Task Needs)

**Token & Context Discipline**: Before starting any task, read ONLY this file (`AGENTS.md`) plus the specific governance document(s) and source file(s) required for the task. Never scan all 44+ essays or unrelated folders unless auditing site-wide integrity.

| Task Type | Read First | Then Inspect Only Target Files |
| :--- | :--- | :--- |
| **UI, styling, layout, SVG, responsive changes** | [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), [`COMPONENTS.md`](./COMPONENTS.md) | `tailwind.config.mjs`, `src/styles/global.css`, target `.astro` component, `reference-screenshots/` |
| **New page, routing, Worker, schema, or data model** | [`ARCHITECTURE.md`](./ARCHITECTURE.md), [`COMPONENTS.md`](./COMPONENTS.md) | `src/content.config.ts`, `src/utils/i18n.ts`, `src/worker.ts`, target `src/pages/**` |
| **Writing, editing, or optimizing bilingual essays** | [`CONTENT_GUIDELINES.md`](./CONTENT_GUIDELINES.md) | `src/content.config.ts`, `public/llms.txt`, 1–2 comparable essays in `src/data/essays/` |
| **Building, testing, deploying, or rolling back** | [`WORKFLOW.md`](./WORKFLOW.md) | `package.json`, `wrangler.json`, `SYNC_WORKFLOW.md` |
| **Auditing history or recording major decisions** | [`CHANGELOG.md`](./CHANGELOG.md) | Target module/essay files |

---

## 3. Non-Negotiable Engineering & Design Guardrails

All AI agents (Codex, Antigravity, etc.) MUST strictly enforce these rules:

1. **No Unsolicited Redesigns**:
   - Use the existing implemented visual design and technical architecture as the sole benchmark. Do NOT redesign existing layouts, cards, headers, footers, or prose styling.
2. **Reuse Before Creating**:
   - Always reuse existing components (`src/components/*`, `src/components/pages/*`), CSS variables (`src/styles/global.css`), Tailwind design tokens (`tailwind.config.mjs`), and i18n/sorting helpers (`src/utils/i18n.ts`).
3. **Locked Global Architecture & Design Tokens**:
   - Without **explicit user authorization**, NEVER modify:
     - Global design language (Lab Dark `#09090B` Swiss-grid aesthetic) or theme palette
     - Typography system (`Plus Jakarta Sans Variable` + CJK fallbacks, `Newsreader Variable`, `JetBrains Mono Variable`)
     - Header/Footer/MobileDrawer navigation structure or bilingual `/` vs `/en/` URL scheme
     - Core tech stack (Astro 5 static SSG + Tailwind CSS 3 + Cloudflare Workers Static Assets)
4. **No New Frameworks or Stack Replacement**:
   - Do NOT introduce React, Vue, Svelte, shadcn/ui, Lucide icon packages, KaTeX, Mermaid runtime JS, CSS-in-JS libraries, or alternative bundlers unless explicitly requested.
5. **Visual Consistency for New Pages**:
   - Any newly added page MUST wrap `src/layouts/Layout.astro`, support `lang: 'zh' | 'en'` parity (`/` and `/en/`), pass `customSchema` for AEO JSON-LD, and match existing card/grid geometry and `reference-screenshots/`.
6. **Localized Edits Only**:
   - Prefer minimal, surgical edits. Never perform sweeping refactors of unrelated components, copy, or styling.
7. **Do Not Edit Legacy Workspace Folders**:
   - If working from a parent workspace containing a sibling `cbl-web/` folder, treat `cbl-web/` as an obsolete historical snapshot—all live website edits belong exclusively in this repository (`cognitive-brand-lab/`).
8. **Homepage Surface Protection**:
   - On `HomePage.astro`, Section 6 (`Brand Notes`) must display ONLY the pinned/featured `BrandOS` overview card (`featuredEssay`) and the single newest `Dispatch` spotlight card (`latestDispatch = dispatchEssays[0]`). Do NOT render a multi-card grid of M1–M6 thumbnails or multiple weekly issues on the homepage.

---

## 4. Content, Terminology, AEO & Privacy Redlines

Migrated from Ran's historical governance rules into cross-AI invariants:

1. **Module Nomenclature**:
   - Valid `module` enum values in `src/content.config.ts`: `'BrandOS' | 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'Dispatch' | 'Growth'`.
   - Always write `M1`–`M6` (NEVER zero-padded `M01`–`M06`).
2. **Founder Identity, Approved Anonymization & Strict Privacy Boundary**:
   - Public naming: `Ran` / `Ran Zhong` (EN) and `钟然` (ZH author bylines on all Chinese essays, guides, cards, and archive descriptions, never `Ran (然)`), with `钟然 (Ran Zhong)` reserved for `AboutPage.astro` and entity disambiguation in `AeoKnowledgeGraph.astro`.
   - **Public founder biography (ZH/EN)**: About pages, author bios and professional introductions may name Yeshiva University in reader-facing text as well as in `alumniOf`. Use verified degree descriptions such as `北美数字营销与媒体硕士` and `计算机网络与国际经济贸易双学士`.
   - **Featured credentials**: When highlighting credentials, prioritize Google Digital Marketing & E-commerce, Google Data Analytics, and CBAP. PMP is also a public credential. Use verified titles and credential links.
   - **Employer anonymity**: Use `纽约本土服务企业` and `美国华盛顿州本土家居建材企业`; omit unverified city names.
   - **Zero-Tolerance Forbidden Strings**: NEVER mention personal employer names (`Roadway Moving`, `GTR`, `Homewerks`), personal compensation, immigration/visa details, or family/medical details anywhere in code, essays, metadata, alt text, or JSON-LD.
   - **Credential Verification Hygiene**: Only cite verified public profile/credential URLs present in `AboutPage.astro` and `AeoKnowledgeGraph.astro` (`linkedin.com/in/zhongran/`, `https://badges.iiba.org/2b5056d0-34dc-4448-9c1d-81dcf55fa789#acc.mCBR3xrZ` for CBAP®, and the two official Credly links). Keep non-linked credentials (`NPDP`, `Google AI Essentials`, `Amazon Sponsored Ads Advanced`, `Amazon Marketing Cloud`, `AMA NY`) as clean static badges with zero dead links or clunky `"点击查看证书"` micro-copy.
3. **Frontend-Backend AEO Separation**:
   - Keep reader-facing prose clean, high-signal, and editorial (`Stripe Press` register). NEVER dump keyword-stuffed SEO blocks or visible FAQ accordions inside essay bodies.
   - Machine-readable authority (`Organization`, `Person`, `DefinedTermSet`, `ScholarlyArticle`/`TechArticle`, `Course`, `FAQPage`, `citations`, `speakable`) belongs strictly in `<head>` JSON-LD (`AeoKnowledgeGraph.astro` + page `customSchema`) and `public/llms.txt`.
4. **Markdown & Rendering Safety**:
   - This site has **NO KaTeX/remark-math** and **NO Mermaid JS runtime**. Never leave `$ ... $`, `$$ ... $$`, or ` ```mermaid ` blocks in Markdown.
   - Never use `<br>` inside Markdown tables, never put `[links](url)` inside `###` headings, and avoid CommonMark CJK punctuation boundary failures like `）**汉字` that render literal `**`.
5. **Factual Rigor**:
   - Never fabricate metrics, percentages, quotes, dates, or citation URLs. Distinguish clearly between primary verified filings/research and illustrative calculations.

---

## Verification by scope

Select checks for the surfaces affected. Combine rows for mixed changes.

| Change | Acceptance checks |
| --- | --- |
| Read-only review or repository documentation | Verify the baseline, wording, references and requested diff. For governance changes, check dependent instructions for contradictions. |
| Article copy, founder biography or page metadata | Review the diff, names, credential titles, metric definitions and sources as relevant. Build and inspect the affected page, including changed metadata in rendered HTML and links touched by the edit. |
| Local layout, typography or interaction | Build and test the affected routes at desktop (1440×900) and mobile (390×844). Check the changed behavior, overflow and affected assets. Cover language variants and other consumers when the component is shared. |
| Routing, schema, global components, SEO templates or deployment workflow | Run typecheck, static build and full AEO/hygiene checks on the generated output. Exercise affected routes, languages and published behavior. For presentation changes include responsive QA. |

For commands, audit fallback, binary handling and deployment checks, see [WORKFLOW.md](./WORKFLOW.md). Report checks actually performed and any verification still pending.
