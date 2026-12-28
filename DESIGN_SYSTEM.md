# DESIGN_SYSTEM.md — BrandOS Lab™ Visual Design System

> **Baseline Authority**: Derived directly from `tailwind.config.mjs`, `src/styles/global.css`, `src/layouts/Layout.astro`, `src/components/*.astro`, `src/components/pages/*.astro`, and `public/**/*.svg` in `cognitive-brand-lab`.
> **Historical Note**: An early Stitch prototype (`academic_editorial/DESIGN.md` using `#f9f9f8` paper background + Playfair Display) is **deprecated** and must NOT be referenced. Production is strictly **Lab Dark Swiss-Grid Editorial**.

---

## 1. Visual Philosophy

**Lab Dark Swiss-Grid Editorial**: High-contrast dark scientific laboratory canvas paired with disciplined editorial typography (`Stripe Press` clarity meets precision engineering telemetry).
- **Canvas Contrast**: Deep obsidian `#09090B` base with `#111622` elevated cards and crisp `1px` `#232B3E` hairline borders.
- **Signal Restraint**: Cyan (`#00F2FE`) marks primary technical anchors and system highlights; module accents (`M1`–`M6`, `BrandOS`, `Dispatch`, `Growth`) remain strictly scoped to badges, borders, status dots, and step accents.
- **Anti-Bloat**: Generous dark whitespace, tight visual baselines, zero neon clutter.

---

## 2. Color System & Design Tokens

### 2.1 Core Canvas, Surface, Border & Text Tokens (`tailwind.config.mjs` & `src/styles/global.css`)

CSS custom properties defined in `src/styles/global.css`:
```css
:root {
  --color-bg-base: #09090B;
  --color-text-primary: #F8FAFC;
  --color-text-secondary: #94A3B8;
  --color-border: #232B3E;
}
```

Tailwind theme color tokens (`tailwind.config.mjs`):

| Token Group | Token / Class | Hex / RGBA Value | Primary Usage |
| :--- | :--- | :--- | :--- |
| **Canvas** | `lab-black-base` (`--color-bg-base`) | `#09090B` | `html`, `body` primary background, recessed inset boxes |
| **Pure Black** | `lab-black-pure` | `#030712` | Text selection foreground (`::selection`), high-contrast ink |
| **Deep Section** | `Footer` / alternating sections | `#0A0D14` | Full-bleed section contrast (`AntithesisMatrix`, `Proof Center`, `Footer`) |
| **Card Surface** | `lab-black-surface` | `#111622` | Primary cards, TOC container, executive brief, header lang toggle |
| **Elevated Surface** | `lab-black-elevated` | `#182030` | Hover states, diagram tags, modal close hover |
| **Notes archive** | Local feature and directory accents | `#101826` / `#a3f1e0` / `#372017` / `#5ce6f5` | BrandOS layers, issue number, growth case, active filter |
| **Subtle Border** | `lab-border-subtle` (`--color-border`) | `#232B3E` | Primary `1px` structural borders, dividers, table cell borders |
| **Strong Border** | `lab-border-strong` | `#3B4866` | Scrollbar hover thumb, emphasized borders |
| **Primary Text** | `lab-white-stark` | `#F8FAFC` | Headings, bold strong copy, primary body text |
| **Prose Text** | `.prose-custom` / Tailwind `slate-200`/`300` | `#E2E8F0` / `#CBD5E1` | Long-form essay body (`#CBD5E1`), card summaries (`#CBD5E1`/`#94A3B8`) |
| **Secondary Text** | `lab-white-muted` | `#94A3B8` | Subtitles, card descriptions, secondary metadata |
| **Dim Text** | `lab-white-dim` | `#64748B` | Telemetry captions, timestamps, watermarks (`#475569`/`#64748B`) |
| **Primary Accent** | `laser-cyan` | `#00F2FE` | Brand monogram reticle, H3 prose headers, blockquotes, table headers, primary CTA hover |
| **Accent Dim / Link** | `laser-cyan-dim` / prose `a` | `#0891B2` / `#22D3EE` (hover `#67E8F9`) | Inline essay links (`underline-offset: 4px`, `rgba(34, 211, 238, 0.35)`) |
| **Success / Profit** | `quantum-emerald` | `#10B981` (`dim: #059669`) | Profit metrics, positive outcomes, benchmark badges |
| **Contrast / Risk** | Tailwind `rose-400` / `rose-500` / `rose-900` | `#FB7185` / `#F43F5E` | Pain points, "Traffic Treadmill" contrast card, buyer friction callouts |

### 2.2 Module & Category Semantic Palette

`tailwind.config.mjs` defines module palette keys (`m1`–`m6`), while `EssayCard.astro` and `EssayDetailPage.astro` also map `BrandOS`, `Dispatch`, and `Growth` badges:

| Key | Tailwind Token (`tailwind.config.mjs`) | Component Accent Hex (`EssayCard` / `EssayDetailPage` / `BrandOSPipeline`) | Badge Classes |
| :--- | :--- | :--- | :--- |
| **`BrandOS`** | *(uses Tailwind `sky`)* | `#38BDF8` | `text-sky-300 bg-sky-950/70 border-sky-500/50` |
| **`M1`** | `#38BDF8` (`surface: rgba(56,189,248,0.08)`, `border: rgba(56,189,248,0.25)`) | `#00F2FE` | `text-cyan-400 bg-cyan-950/60 border-cyan-800/60` |
| **`M2`** | `#818CF8` (`surface: rgba(129,140,248,0.08)`, `border: rgba(129,140,248,0.25)`) | `#818CF8` | `text-indigo-400 bg-indigo-950/60 border-indigo-800/60` |
| **`M3`** | `#34D399` (`surface: rgba(52,211,153,0.08)`, `border: rgba(52,211,153,0.25)`) | `#10B981` | `text-emerald-400 bg-emerald-950/60 border-emerald-800/60` |
| **`M4`** | `#FBBF24` (`surface: rgba(251,191,36,0.08)`, `border: rgba(251,191,36,0.25)`) | `#F59E0B` | `text-amber-400 bg-amber-950/60 border-amber-800/60` |
| **`M5`** | `#FB7185` (`surface: rgba(251,113,133,0.08)`, `border: rgba(251,113,133,0.25)`) | `#F43F5E` | `text-rose-400 bg-rose-950/60 border-rose-800/60` |
| **`M6`** | `#C084FC` (`surface: rgba(192,132,252,0.08)`, `border: rgba(192,132,252,0.25)`) | `#A855F7` | `text-purple-400 bg-purple-950/60 border-purple-800/60` |
| **`Dispatch`** | *(uses Tailwind `teal`)* | `#2DD4BF` | `text-teal-300 bg-teal-950/60 border-teal-500/50` |
| **`Growth`** | *(uses Tailwind `orange`)* | `#FB923C` | `text-orange-300 bg-orange-950/60 border-orange-500/50` |

> **Rule**: Never invent new module colors. Any `M1`–`M6`, `BrandOS`, `Dispatch`, or `Growth` badge or card accent must map directly to the table above.

---

## 3. Typography System

### 3.1 Self-Hosted Font Families (No External CDN Fonts)

Fonts are bundled locally via `@fontsource-variable/*` in `src/layouts/Layout.astro` (avoiding Google Fonts latency in Mainland China), with `plus-jakarta-sans-latin-wght-normal.woff2` preloaded in `<head>`:

| Family Role | Tailwind Class | Font Stack (`tailwind.config.mjs` & `global.css`) | Usage |
| :--- | :--- | :--- | :--- |
| **Sans (Primary UI & Headings)** | `font-sans` | `'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', 'PingFang SC', 'HarmonyOS Sans SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans CJK SC', system-ui, sans-serif` | Page headings, navigation, cards, body copy, prose |
| **Serif (Editorial Quote)** | `font-serif` | `'Newsreader Variable', 'Newsreader', 'Songti SC', 'Noto Serif CJK SC', serif` | Academic mentor quotes (`HomePage.astro`), `ModuleSectionCard.astro` headings |
| **Mono (Telemetry & Labels)** | `font-mono` | `'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace` | Eyebrow tags, module codes, dates, buttons, metrics, inline code |

### 3.2 Type Scale & Hierarchy

Custom scale tokens in `tailwind.config.mjs`:
- `display-hero`: `4.5rem` (`72px`), line-height `1.05`, tracking `-0.04em`
- `display-hero-mobile`: `2.75rem` (`44px`), line-height `1.1`, tracking `-0.035em`
- `h1-desktop`: `3.25rem` (`52px`), line-height `1.15`, tracking `-0.03em`
- `h1-mobile`: `2.25rem` (`36px`), line-height `1.2`, tracking `-0.025em`
- `h2-desktop`: `2.5rem` (`40px`), line-height `1.2`, tracking `-0.025em`
- `h2-mobile`: `1.875rem` (`30px`), line-height `1.25`, tracking `-0.02em`
- `h3-desktop`: `1.625rem` (`26px`), line-height `1.3`, tracking `-0.02em`
- `h3-mobile`: `1.375rem` (`22px`), line-height `1.35`, tracking `-0.015em`
- `body-editorial`: `1.0625rem` (`17px`), line-height `1.8`, tracking `-0.01em`
- `maxWidth['reading-prose']`: `72ch` (note: `EssayDetailPage.astro` `<article>` uses `max-w-[76ch]`)

Actual utility typography patterns implemented across pages:
- **Home Hero `h1`**: `text-[30px] sm:text-[46px] md:text-[58px] tracking-[-0.03em] leading-[1.18]`
- **About V4 Hero `h1`**: `font-black text-[30px] sm:text-[44px] md:text-[54px] tracking-tight leading-[1.15]`
- **Essays Index `h1`**: `font-black text-[34px] sm:text-[46px] tracking-[-0.03em] leading-[1.12]`
- **Essay Detail `h1`**: `font-black text-2xl sm:text-4xl md:text-5xl leading-tight tracking-tight`
- **Section Eyebrow Pills**: `font-mono text-[11px] font-bold uppercase tracking-[0.2em]`
- **CTA Buttons**: `font-mono text-[12px]–[14px] font-extrabold uppercase tracking-wider`

### 3.3 Long-Form Editorial Prose (`.prose-custom` in `src/styles/global.css`)

Rendered inside `<article class="... min-w-0 max-w-[76ch] mx-auto w-full"><div class="prose-custom">`:
- **Base body**: `font-size: 1.0625rem` (`17px`), `line-height: 1.85`, `letter-spacing: 0.01em`, `color: #CBD5E1`
- **`h1`**: `2.25rem`, `font-weight: 800`, `#F8FAFC`, `mt: 3.5rem`, `mb: 1.5rem`, `lh: 1.25` (reserved; Markdown essays must start at `##`)
- **`h2`**: `1.75rem`, `font-weight: 700`, `#F8FAFC`, `mt: 4rem`, `mb: 1.5rem`, `border-bottom: 1px solid #232B3E`, `pb: 0.75rem`, `lh: 1.35`
- **`h3`**: `1.375rem`, `font-weight: 600`, `#00F2FE`, `mt: 3rem`, `mb: 1.125rem`, `lh: 1.4`
- **`h4`**: `1.15rem`, `font-weight: 700`, `#F1F5F9`, `mt: 2.25rem`, `mb: 0.875rem`, `lh: 1.45`
- **`p`**: `margin-bottom: 1.75rem`; `strong` `#F8FAFC` (`700`); `em` `#E2E8F0`
- **`a`**: `#22D3EE`, underline with `rgba(34, 211, 238, 0.35)` and `text-underline-offset: 4px`, hover `#67E8F9`
- **`blockquote`**: `border-left: 3px solid #00F2FE`, `padding: 1.25rem 1.5rem`, `background: rgba(0, 242, 254, 0.04)`, `border-radius: 0 0.75rem 0.75rem 0`, `margin: 2.25rem 0`
- **`ul` / `ol`**: `padding-left: 1.625rem`, `li` `mb: 0.75rem`, `line-height: 1.85`
- **`img`**: `width: 100%; height: auto; margin: 2.25rem 0; border-radius: 0.75rem; border: 1px solid #232B3E; background: #09090B;`
- **`table`**: `display: block; overflow-x: auto; max-width: 100%; width: 100%; font-size: 0.95rem; line-height: 1.75; margin: 2.5rem 0;` — `th` has `#111622` bg, `#00F2FE` bold text, `1px solid #232B3E`; `td` has `1rem 1.25rem` padding, `vertical-align: top`.
- **`code` / `pre`**: inline `code` `#111622` bg, `1px solid #232B3E`, `#00F2FE` text, `0.875em`; `pre` `#0B0F19` bg, `border-radius: 0.75rem`, `padding: 1.25rem 1.5rem`.

---

## 4. Layout, Spacing, Grid & Responsive Governance

### 4.1 Container & Breakpoint Standards

- **Tailwind Breakpoints**: `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`).
- **Standard Content Containers**:
  - `HomePage`, `AboutPage`, `EssayDetailPage`, `ModuleDetailPage`, `Header`, `Footer`: `max-w-6xl mx-auto px-5 md:px-8` (`Header`: `px-4 sm:px-5 md:px-10 py-3`)
  - `EssaysIndexPage`: `width: min(1136px, 90%)`. The lead spans two rows beside the latest weekly and one growth case (1.62:1 columns, 16px gap). At ≤900px place the lead above two smaller cards. At ≤635px stack all three. Keep the blue layered model, mint issue number and orange running lanes distinct. Use the site's typefaces and a single H1. Let titles wrap.
  - Below the highlights, show date, category with module or issue, concise title and reading time, separated by fine rules. Use one full-row link per note. On narrow screens put metadata above the title. Keep the detailed diagrams in article views.
- **Vertical Section Rhythm**: `py-16 sm:py-24` or `py-20 sm:py-28`; `AboutPage` uses `flex flex-col gap-16 sm:gap-24` with `border-t border-[#232B3E] pt-16`.

### 4.2 Background Swiss Grid Overlays

Two subtle grid layers exist without obstructing interaction (`pointer-events-none z-0`):
1. `Layout.astro` global fixed grid: `bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem]` with radial fade mask.
2. `.bg-lab-grid` (`HomePage.astro`): `32px × 32px` subtle `rgba(255, 255, 255, 0.03)` lines at `opacity-40`.

### 4.3 Responsive & Anti-Overflow Rules (Mandatory)

1. **Zero Horizontal Overflow**: `body` uses `overflow-x-hidden`. All grid children containing text, code, or tables MUST include `min-w-0` (e.g., `EssayDetailPage.astro` `<article class="... min-w-0">`, `AboutPage.astro` cards `min-w-0`).
2. **Table Mobile Containment**: `.prose-custom table` uses `display: block; max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;`. Keep Markdown tables `<= 4` columns with concise cells.
3. **Touch Targets**: Mobile interactive elements (`MobileDrawer` close button, `AboutPage` buttons/credential rows) enforce `min-h-[44px]` (`w-11 h-11` / `w-10 h-10` hamburger).
4. **No Accidental Line Wraps on KPIs**: Short KPI headlines (`AntithesisMatrix` Chinese stats, header labels, pills) use `whitespace-nowrap` where appropriate so numbers stay on a single punchy line.
5. **Card Baseline Alignment**: Multi-column cards (`ModuleCard.astro`, `EssayCard.astro`, `HomePage` mentor cards) use `flex flex-col justify-between h-full` with pinned bottom CTA (`mt-auto`) and consistent line clamping (`line-clamp-2`, `line-clamp-3`) or fixed tier heights (`ModuleCard.astro`: `h-8`, `h-[102px]`, `h-[126px]`, `h-[46px]`, `h-[72px]`, `h-[44px]`).

---

## 5. Border Radius, Elevation, Shadows & Motion

- **Radius Scale (`tailwind.config.mjs`)**: `xs: 2px`, `sm: 4px`, `md: 6px`, `lg: 8px`, `xl: 12px`, `full: 9999px` (plus Tailwind `rounded-2xl` `16px` for cards/articles and `rounded-3xl` `24px` for flagship CTA & pipeline containers).
- **Elevation & Glows**: Instead of heavy drop shadows, depth uses surface contrast (`#09090B` -> `#111622`) + `1px` border (`#232B3E`) + subtle cyan ambient glows:
  - Subtle hover card glow: `hover:shadow-[0_0_35px_rgba(0,242,254,0.08)]` or `shadow-[0_0_30px_rgba(0,242,254,0.08)]`
  - Hero / CTA spotlight glow: `shadow-[0_0_50px_rgba(0,242,254,0.12)]` + radial blurred `bg-cyan-500/15 blur-3xl` orb
  - Backdrop blur: Header `backdrop-blur-md`, Sticky Filter Bar `backdrop-blur-xl`, Modals/Drawers `backdrop-blur-md` / `backdrop-blur-sm`.
- **Transitions & Micro-Animations**:
  - Standard hover timing: `transition-all duration-200` / `duration-300`; image zoom `group-hover:scale-105` / `scale-[1.03]` at `duration-500`.
  - Arrow nudge: `group-hover:translate-x-1` or `translate-x-1.5`.
  - Live telemetry dots: `animate-pulse` / `animate-ping` on hero badge and section indicators.
  - Reading progress bar (`EssayDetailPage.astro`): fixed `top-0 h-[3px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 z-[100]`.
- **Custom Scrollbar (`global.css`)**: `6px` width/height, `#09090B` track, `#232B3E` thumb (`3px` radius), `#3B4866` hover.

---

## 6. Iconography & Custom SVG Standards

### 6.1 UI Icons (Zero External Icon Dependencies)

No icon library (`lucide-react`, FontAwesome, Heroicons) is installed. UI uses:
- **Brand Monogram**: Inline 48×48 SVG geometric `B` with cyan reticle (`Header.astro`, `/favicon.svg`, `/brandos-logo.svg`, `/brandos-lockup.svg`).
- **Inline Functional SVGs**: Minimal 16×16 (`w-4 h-4`) inline `<svg>` for email envelope (`HomePage.astro`) and LinkedIn glyph (`AboutPage.astro`).
- **Typography & Glyphs**: Monospace directional symbols (`→`, `↗`, `↓`, `☰`, `✕`, `⌕`) and restrained semantic emojis (`⏱`, `💡`, `📑`, `📚`, `📐`, `📈`, `📊`, `🤔`, `⚡`, `🎯`, `💰`).

### 6.2 Editorial Diagrams & Cover SVGs (`public/images/diagrams/*.svg`, `public/images/essays/*.svg`)

To support sharp scaling, dark-mode harmony, tiny payloads (<10 KB), and safe UTF-8 GitHub MCP commits, diagrams and covers are authored as pure UTF-8 SVGs:
- **Root SVG Attributes**: `xmlns="http://www.w3.org/2000/svg"`, responsive `width="100%" height="100%"` (essay diagrams typically `viewBox="0 0 800 500"`; pipeline diagrams use `viewBox="0 0 760 520"`), `role="img"`, descriptive `aria-label`.
- **Canvas & Grid**: Rounded dark container (`fill="#09090B"` or `#0B0F17`, `stroke="#232B3E"`), overlaid with a `30×30` SVG `<pattern>` of `rgba(255, 255, 255, 0.03)` grid lines.
- **Anti-Theft Watermark**: Every diagram embeds a subtle watermark (e.g., `BRANDOS LAB™ // 品牌科学实验室` at `fill="rgba(255, 255, 255, 0.03)"` or `opacity="0.35"`).
- **Safe Margins & Typography**: Maintain `>= 28px` edge padding so text never clips on mobile/desktop; use CJK-safe font stacks (`'Plus Jakarta Sans', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif` and `'JetBrains Mono', monospace`).
- **Language Separation**: Always create distinct `-zh.svg` and `-en.svg` assets (no Chinese characters inside EN assets; no stray unlocalized strings inside ZH assets).
- **UTF-8 SVG Preference & Same-PR Baseline Co-Update**: Prefer hand-authored UTF-8 `.svg` visuals over binary `.jpg`/`.png` where diagrams apply (see `WORKFLOW.md` for binary upload constraints). Any approved UI/token/layout change MUST update `DESIGN_SYSTEM.md`, refresh affected `reference-screenshots/` baselines, and record the decision in `CHANGELOG.md` in the same PR.

---

## 7. Interactive Patterns & Protection Rules

1. **Anti-Copy & Asset Protection (`src/styles/global.css` & `src/layouts/Layout.astro`)**:
   - `body` sets `user-select: none` across prefixes.
   - `img` sets `pointer-events: none` and `user-drag: none` globally.
   - `Layout.astro` blocks `contextmenu` and `Ctrl/Cmd + C / U / S / P / A`.
   - *(Note: Always preserve these protections unless the user explicitly asks to change them.)*
2. **Bilingual Switcher Persistence (`Header.astro`, `MobileDrawer.astro`, `Layout.astro`)**:
   - Language switcher links include `data-set-lang="zh"` or `data-set-lang="en"`.
   - Clicking sets cookie `ranbrandos_lang=zh|en; Path=/; Max-Age=31536000; SameSite=Lax` so `src/worker.ts` respects explicit choice on `/` over `Accept-Language` and Geo-IP country detection.
3. **Smart Same-Origin Prefetch (`Layout.astro`)**:
   - On `pointerenter` / `touchstart`, injects `<link rel="prefetch" as="document">` once per same-origin path (skipping `saveData`, `2g`, `data-set-lang`, `_blank`, anchors, `mailto:`).
4. **Interactive Widgets**:
   - `MobileDrawer.astro`: Slide-over right drawer (`w-[85%] max-w-[360px]`, `z-[100]`) with backdrop (`z-[90]`) locking `document.body.style.overflow = 'hidden'`.
   - `EssaysIndexPage.astro`: Sticky directory controls at 68px. Use an underline and `aria-pressed` for the active filter. Search the full and short titles, feature text, topics, category, description, tags and module. Filtering affects the directory only.
   - `AboutPage.astro`: `#credentials` external badge verification cards (`IIBA® CBAP` + `Google Credly`) + `AbortController`-guarded delegated GA4 event listeners + `requestAnimationFrame` scroll-depth milestones (`25/50/75/90%`).