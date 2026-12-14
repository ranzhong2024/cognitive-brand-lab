# Reference Screenshots Baseline (`reference-screenshots/`)

> **Captured**: 2026-12-14 against `npm.cmd run build` (`64 page(s) built`, commit `5f374a9` baseline) using headless Chromium (`1440×900` desktop `1x`, `390×844` mobile full-page `1x` to keep pixel height under 32,768px viewer limits, and `2x` on `mobile-drawer-open.png`).
> **Purpose**: Visual regression ground truth for OpenAI Codex, Google Antigravity, and human reviewers. Do NOT regenerate or overwrite these baselines unless an authorized UI change has been approved and verified.

| Screenshot File | Route | Viewport | Coverage |
| :--- | :--- | :--- | :--- |
| `home-zh-desktop-above-fold.png` | `/` | `1440×900` (viewport) | Header, Hero Manifesto, traffic-rent diagnosis card, dual CTAs |
| `home-zh-desktop-full.png` | `/` | `1440×9808` (full) | Complete ZH homepage (Hero, AntithesisMatrix, 6-step BrandOSPipeline, Mentors, CTA, Section 6 Brand Notes, Footer) |
| `home-zh-mobile-full.png` | `/` | `390×15421` (full, 1x) | Complete ZH homepage mobile layout (`0` horizontal overflow) |
| `home-en-desktop-full.png` | `/en/` | `1440×10679` (full) | Complete EN homepage parity |
| `home-en-mobile-full.png` | `/en/` | `390×17143` (full, 1x) | Complete EN homepage parity |
| `about-zh-desktop-full.png` | `/about/` | `1440×10135` (full) | About V4.0 ZH (Hero, 4 Journey Chapters, BrandOS System, 6-Card Portfolio, Reading Paths, Credentials, Dual Hub) |
| `about-zh-mobile-full.png` | `/about/` | `390×18739` (full, 1x) | About V4.0 ZH mobile layout |
| `about-en-desktop-full.png` | `/en/about/` | `1440×11177` (full) | About V4.0 EN desktop parity |
| `essays-zh-desktop-full.png` | `/essays/` | `1440×7313` (full) | Editorial Archive (Sticky Filter/Search, Pinned Feature, 21-item horizontal magazine stream) |
| `essays-zh-mobile-full.png` | `/essays/` | `390×12605` (full, 1x) | Editorial Archive mobile layout (`22/22` covers loaded) |
| `essay-detail-zh-desktop-full.png` | `/essays/amazon-dtc-big-box-transaction-cost-economics/` | `1440×16171` (full) | Essay Detail ZH (progress bar, Brief, sticky TOC, `.prose-custom`, SVG diagrams, tables, Author, CTA, Related) |
| `essay-detail-zh-mobile-full.png` | `/essays/amazon-dtc-big-box-transaction-cost-economics/` | `390×28105` (full, 1x) | Essay Detail ZH mobile (verifies responsive table scroll & SVG scaling) |
| `essay-detail-en-desktop-full.png` | `/en/essays/amazon-dtc-big-box-transaction-cost-economics/` | `1440×19562` (full) | Essay Detail EN desktop parity |
| `module-m1-zh-desktop-full.png` | `/modules/m1-brand-foundations/` | `1440×2068` (full) | Module M1 Detail ZH (3 Engineering Pillars + `EssayCard` 2-col grid + prev/next footer) |
| `module-m1-zh-mobile-full.png` | `/modules/m1-brand-foundations/` | `390×3099` (full, 1x) | Module M1 Detail ZH mobile layout |
| `mobile-drawer-open.png` | `/` | `390×844` (viewport, 2x) | `MobileDrawer.astro` open state (lang toggle, main nav, M1–M6 grid, CTA) |
