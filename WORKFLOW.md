# WORKFLOW.md — Local Development, Verification, GitHub Sync, Deploy & Rollback

> **Production Domain**: `https://ranbrandos.com`
> **Website Repository**: `ranzhong2024/cognitive-brand-lab` (`main` branch)
> **Edge Hosting**: Cloudflare Workers Static Assets (`wrangler.json` + `src/worker.ts`)

---

## 1. Local Development & Preview Commands

Run all commands from the repository root (`cognitive-brand-lab/`):

```powershell
# Install dependencies (first setup or lockfile update)
npm.cmd install

# Start Astro local dev server (default http://localhost:4321)
npm.cmd run dev

# Strict TypeScript check (must exit 0)
npx.cmd tsc --noEmit

# Production static build -> dist/ (must exit 0 with zero Zod/Astro errors)
npm.cmd run build

# Serve built dist/ locally for verification (http://localhost:4321)
npx.cmd astro preview --port 4321 --host 127.0.0.1
```

---

## 2. Mandatory Pre-Commit Verification Gates

No edit is complete until all relevant checks pass against a fresh `dist/` build:

### 2.1 Typecheck & Build
```powershell
npx.cmd tsc --noEmit
npm.cmd run build
```

### 2.2 Full-Site AEO & Hygiene Audit (If Available in Parent Workspace)
In the full `RANBRAND OS` workspace, run the deterministic site-wide audit script:
```powershell
node "..\.agents\skills\ranaeo\scripts\audit_site_aeo.mjs"
```
This verifies across **100% of built HTML pages**, `public/llms.txt`, and `dist/sitemap-0.xml`:
- `Errors: 0` and `Warnings: 0` target
- Zero broken internal `href`s in `dist/`
- Zero ZH/EN cross-route leaks
- Zero leaked `**`, `$$`, `mermaid`, `<br>` inside tables, `<a>` inside `<h3>`, `M01`–`M06`, `PMP`, or `Yeshiva`
- `Organization`, `Person`, `DefinedTermSet`, `ScholarlyArticle`/`TechArticle`, and `FAQPage` JSON-LD integrity.

For newly added/edited bilingual essays, also run (when available in `~/.gemini/config/skills/ranblog/`):
```powershell
node "$env:USERPROFILE\.gemini\config\skills\ranblog\scripts\verify_blog_post.mjs" --slug <slug>
```

### 2.3 Visual & Responsive Browser QA
Inspect modified pages locally at **Desktop (`1440×900`)** and **Mobile (`390×844`)**:
- Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`)
- All `<img>` / `.svg` assets loaded (`complete && naturalWidth > 0`) with zero clipped text
- Interactive controls tested (mobile drawer open/close, filter tabs, CBAP modal, language switcher).
- Compare against baselines in `reference-screenshots/`.

---

## 3. GitHub Commit & Dual-Repository Sync Rules

### 3.1 Critical Binary vs. UTF-8 MCP Constraint

> **⚠️ NEVER upload binary files (`.jpg`, `.png`, `.webp`, `.ico`, `.woff2`) through UTF-8 GitHub MCP tools (`push_files` / `create_or_update_file`)!**
> Encoding binary bytes as UTF-8 strings corrupts assets on `main`, causing broken images on live `https://ranbrandos.com`.

Choose the appropriate GitHub sync path based on environment & changed file types:

| Scenario | Safe Sync Path |
| :--- | :--- |
| **Pure UTF-8 edits only** (`.astro`, `.ts`, `.css`, `.md`, `.svg`, `public/llms.txt`, `AGENTS.md`, etc.) | Either standard `git push origin main` OR GitHub MCP `push_files` (after comparing against remote `main` so nothing is overwritten). |
| **Includes binary assets** (`.jpg`, `.png`, `reference-screenshots/*.png`) **AND local `git` CLI is installed** | Standard atomic Git CLI commit & push (`git add` -> `git commit` -> `git push origin main`). |
| **Includes binary assets AND no local `git` CLI is available** | **Staging PR Protocol (Safe Fallback)**: `create_branch` (`feat/...`) -> `push_files` for UTF-8 files -> `create_pull_request` -> upload binaries via GitHub Web UI or GitHub Desktop -> merge PR only after visual verification. Never push `.md` referencing un-uploaded `.jpg` directly to `main`. |

### 3.2 Local Environment Setup (When `.git` / `git` CLI Is Missing)

At the time of this documentation baseline, the local workstation copy had no `.git` directory and `git` was not in `PATH`. To bind this local directory to `ranzhong2024/cognitive-brand-lab`:
```powershell
# Install Git for Windows if not present:
# winget install --id Git.Git -e --source winget

Set-Location "c:\Users\zr447\Desktop\RANBRAND OS\cognitive-brand-lab"
git init -b main
git remote add origin https://github.com/ranzhong2024/cognitive-brand-lab.git
git fetch origin main
git reset --mixed origin/main
git status
```

Routine commits once bound:
```powershell
git add <verified-files>
git commit -m "<type>(<scope>): <concise description>"
git push origin main
```

### 3.3 Dual-Repo Separation (`cognitive-brand-lab` vs `Antigravity`)

- **`ranzhong2024/cognitive-brand-lab`**: Public website source repository (Astro, CSS, Worker, `public/`, `src/data/essays/`, governance `.md` files, `reference-screenshots/`).
- **`ranzhong2024/Antigravity`** (parent workspace): Private cognitive brain repo (`skills/`, `rules/`, `memory/`, `docs/brand_notes/<slug>/`, `SYNC_LOG.md`). Never push private `memory/`, `node_modules/`, `.astro/`, or large `.jpg` backups into the `Antigravity` brain repo.

---

## 4. Production Deployment (Cloudflare Workers Static Assets)

### 4.1 Architecture & Automatic CI/CD
- Pushing to `ranzhong2024/cognitive-brand-lab` `main` triggers Cloudflare's automated build & deployment pipeline.
- **Build command**: `npm run build`
- **Static assets output**: `./dist` (`wrangler.json`: `"assets": { "directory": "./dist", "binding": "ASSETS", "run_worker_first": true }`)
- **Edge Worker entrypoint**: `./src/worker.ts` (handles Geo-IP language redirects, `ranbrandos_lang` cookie, crawler pass-through, and cache headers).

### 4.2 Production Safety Gate
- **NEVER push major structural, design, navigation, or deployment changes to `main` without explicit user confirmation.**
- After an authorized push to `main`, wait ~1–2 minutes for Cloudflare deployment completion, then verify live URLs (`https://ranbrandos.com/`, `/en/`, `/about/`, `/essays/`, changed routes) with hard reload (`Ctrl+Shift+R`) and check `<head>` JSON-LD + `Cache-Control` headers.

---

## 5. Rollback Procedure

If a production push introduces regressions or broken assets:

### Option A: Git Revert (Recommended Clean Rollback)
```powershell
# Identify the last known good commit or bad commit SHA
git log -n 10 --oneline

# Create a clean revert commit without rewriting history
git revert <bad-commit-sha>
git push origin main
```
Cloudflare CI/CD automatically rebuilds and redeploys the reverted state within ~1–2 minutes.

### Option B: Cloudflare Dashboard Instant Rollback (Emergency)
1. Open Cloudflare Dashboard -> **Workers & Pages** -> `cognitive-brand-lab` -> **Deployments**.
2. Locate the previous healthy deployment version and trigger **Rollback to this deployment** to restore live traffic immediately while preparing a clean Git revert commit on `main`.
3. Never leave GitHub `main` diverged from the rolled-back production version—follow up with a Git revert PR/commit so local, GitHub, and Cloudflare stay synchronized.
