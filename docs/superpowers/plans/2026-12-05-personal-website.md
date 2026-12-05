# Personal Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A one-page, status-page styled personal site built with Astro and deployable to GitHub Pages.

**Architecture:** Typed data files feed small Astro components into a single static page. Tests inspect the built `dist/`.

**Tech Stack:** Node 22.23.5, Astro 7, TypeScript 6, `node:test`, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-05-personal-website-design.md`

## Global Constraints

- Current role: only "Senior Site Reliability Engineer, confidential company". No highlights, tags or start date.
- No phone number, no certifications, no invented metrics.
- No client-side JavaScript, no third-party requests (system fonts, local assets).
- No routes named `macos-homebrew-plugin` or `notekeeper`.
- Experience dates are years only.
- Works from 360px wide; WCAG AA contrast; keyboard accessible.
- No push and no Pages setting change without Hasan's confirmation.

## Review Focus

- The confidential role gaining details anywhere in the output: its entry has no tags or list (tested).
- Phone number or certification text leaking into `dist/` (tested).
- Long `brew install` commands overflowing a 360px screen (checked in browser).
- Project docs links broken: hrefs are exactly `/macos-homebrew-plugin/` and `/notekeeper/` and no such directory is built (tested).
- Third-party requests or scripts slipping in (tested).

---

### Task 1: Site

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.tool-versions`, `.gitignore`, `tests/site.test.mjs`
- Create: `src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts`
- Create: `src/layouts/Base.astro`, `src/components/{Section,ProjectCard,DeployLog}.astro`, `src/pages/index.astro`, `src/styles/global.css`, `public/favicon.svg`
- Delete: `index.html`

**Interfaces:**
- `profile: { name; role; location; email; linkedin; github; about: string[]; languages: string[] }`
- `Project { name; description; tech: string[]; repo: string; docs?: string; install?: string }`
- `Role { when: string; title: string; company: string; highlights?: string[]; tags?: string[]; confidential?: true }`; confidential entries render `data-confidential`.

- [ ] **Step 1:** Add `package.json` (scripts `dev`, `build` = `astro check && astro build`, `test` = `node --test tests/*.test.mjs`), config (`site: 'https://volaka.github.io'`), `.tool-versions` (`nodejs 22.23.5`), `.gitignore` (`node_modules/ dist/ .astro/ .superpowers/`); `npm install`.
- [ ] **Step 2:** Write `tests/site.test.mjs` against `dist/index.html`:

```js
test('shows identity and contact', () => { for (const s of ['Hasan Can Volaka','Senior Site Reliability Engineer','mailto:hasancanvolaka@gmail.com','https://www.linkedin.com/in/hasancanvolaka','https://github.com/volaka']) assert.ok(html.includes(s), s) })
test('leaks no phone or certification', () => { assert.doesNotMatch(all, /\+34|687\s?16|tel:|certifi|CKAD|calendly/i) })
test('confidential role has no detail', () => { const li = html.match(/<li[^>]*data-confidential[^>]*>([\s\S]*?)<\/li>/)[1]; assert.match(li, /confidential company/); assert.doesNotMatch(li, /<ul|class="tags/) })
test('links project docs without shadowing them', () => { for (const p of ['macos-homebrew-plugin','notekeeper']) { assert.ok(html.includes(`href="/${p}/"`)); assert.ok(!existsSync(`dist/${p}`)) } })
test('no scripts or third-party assets', () => { assert.doesNotMatch(html, /<script|@import|<(img|iframe|source)[^>]+src="https?:|<link[^>]+rel="(stylesheet|preconnect|preload)"[^>]+href="https?:/i) })
```

- [ ] **Step 3:** Run `npm test`; expected FAIL (no `dist/`).
- [ ] **Step 4:** Implement data (content verbatim from the spec's "The page"), components and styles per the spec's "Look".
- [ ] **Step 5:** `npm run build && npm test`; expected 0 errors, 5 passing.
- [ ] **Step 6:** Commit.

### Task 2: Deploy workflow and README

**Files:** Create `.github/workflows/deploy.yml`, `README.md`

- [ ] **Step 1:** Workflow on push to `master` and `workflow_dispatch`; permissions `contents: read`, `pages: write`, `id-token: write`; build job (checkout, setup-node with `node-version-file: .tool-versions`, `npm ci`, `npm run build`, `npm test`, upload-pages-artifact `dist`), deploy job (deploy-pages).
- [ ] **Step 2:** README: run, edit content, publish (Pages source = GitHub Actions).
- [ ] **Step 3:** Clean-checkout check: `git clone` to a temp dir, `npm ci && npm run build && npm test` passes.
- [ ] **Step 4:** Check the page at 360px and 1280px: no horizontal scroll.
- [ ] **Step 5:** Commit.
