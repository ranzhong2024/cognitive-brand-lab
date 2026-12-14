# AGENTS.md — Cross-AI Engineering & Governance Instructions

> **Repository**: `ranzhong2024/cognitive-brand-lab` (Production Domain: `https://ranbrandos.com`)
> **Project Identity**: **BrandOS Lab™ / 品牌科学实验室™** (`BrandOS™ by Ran`)
> **Compatibility**: Shared master directive for **OpenAI Codex**, **Google Antigravity**, and any other AI coding tool working in this repository without prior chat history.

---

## 1. Mission & Source of Truth

This repository implements the bilingual (**Simplified Chinese default `/` + English `/en/`**) static website and edge worker for **BrandOS Lab™**, an applied brand-science research platform and portfolio built on **Astro 5 (static output)**, **Tailwind CSS 3**, **TypeScript**, and **Cloudflare Workers Static Assets**.

**Single Source of Truth (SSOT)**:
- The currently implemented source code, theme tokens, layout components, routes, and `reference-screenshots/` are the **sole authoritative baseline**.
- Historical Antigravity prototype docs (such as the light-mode Stitch `academic_editorial/DESIGN.md` or earlier `ranweb` notes mentioning Lucide, KaTeX, or `cbl-web/`) are **superseded** wherever they conflict with the files inside this repository.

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
2. **Founder Identity & Strict Privacy Boundary**:
   - Public naming: `Ran` / `Ran Zhong` (EN) and `Ran (然)` / `钟然 (Ran)` / `钟然 (Ran Zhong)` (ZH), matching the context of each template (`AboutPage.astro`, `EssayDetailPage.astro`, `AeoKnowledgeGraph.astro`).
   - **Zero-Tolerance Forbidden Strings**: NEVER mention `PMP`, `Yeshiva`, personal employer names (`Roadway Moving`, `GTR`, `Homewerks`), personal compensation, immigration/visa details, or family/medical details anywhere in code, essays, metadata, alt text, or JSON-LD.
   - Only cite verified public profile/credential URLs present in `AboutPage.astro` and `AeoKnowledgeGraph.astro` (`linkedin.com/in/zhongran/`, `/images/cbap_certificate.jpg`, and the two official Credly links).
3. **Frontend-Backend AEO Separation**:
   - Keep reader-facing prose clean, high-signal, and editorial (`Stripe Press` register). NEVER dump keyword-stuffed SEO blocks or visible FAQ accordions inside essay bodies.
   - Machine-readable authority (`Organization`, `Person`, `DefinedTermSet`, `ScholarlyArticle`/`TechArticle`, `Course`, `FAQPage`, `citations`, `speakable`) belongs strictly in `<head>` JSON-LD (`AeoKnowledgeGraph.astro` + page `customSchema`) and `public/llms.txt`.
4. **Markdown & Rendering Safety**:
   - This site has **NO KaTeX/remark-math** and **NO Mermaid JS runtime**. Never leave `$ ... $`, `$$ ... $$`, or ` ```mermaid ` blocks in Markdown.
   - Never use `<br>` inside Markdown tables, never put `[links](url)` inside `###` headings, and avoid CommonMark CJK punctuation boundary failures like `）**汉字` that render literal `**`.
5. **Factual Rigor**:
   - Never fabricate metrics, percentages, quotes, dates, or citation URLs. Distinguish clearly between primary verified filings/research and illustrative calculations.

---

## 5. Mandatory Verification & Production Safety Gates

Before reporting any task complete:

1. **Typecheck & Static Build**:
   ```powershell
   npx.cmd tsc --noEmit
   npm.cmd run build
   ```
   Both MUST exit `0` with zero Zod schema or Astro build errors.
2. **AEO / Hygiene Audit**:
   - If the workspace has `audit_site_aeo.mjs` (or `verify_blog_post.mjs` for new essays), run it against `dist/` and verify `Errors: 0` (see [`WORKFLOW.md`](./WORKFLOW.md)).
   - Manually verify in built `dist/` HTML that there are zero leaked `**`, `$$`, `mermaid`, `M01`–`M06`, `PMP`, or `Yeshiva` tokens and zero broken internal links.
3. **Visual & Responsive Regression Check**:
   - Inspect changed routes in headless/live browser at desktop (`1440×900`) and mobile (`390×844`): verify `scrollWidth <= innerWidth` (no horizontal overflow), all images/SVGs load (`complete && naturalWidth > 0`) without clipped text, and typography/cards match `reference-screenshots/`.
4. **Production Push Hold**:
   - Pushing to GitHub `main` (`ranzhong2024/cognitive-brand-lab`) triggers automatic Cloudflare build & live deployment to `https://ranbrandos.com`.
   - **NEVER** push major code/design changes or binary assets directly to production `main` without explicit user confirmation.
   - Note: GitHub MCP UTF-8 APIs (`push_files` / `create_or_update_file`) corrupt binary files (`.jpg`, `.png`, `.ico`, `.woff2`)—always use native `git`, GitHub Desktop, or Staging PR + Web Upload for binary assets (see [`WORKFLOW.md`](./WORKFLOW.md)).
