# Portfolio Website Update Plan

**Repo:** hakanispir.dev (portfolio)
**Branch:** main
**Date:** 2026-12-06
**Goal:** Update tech stack to latest stable versions and refresh portfolio content from `docs/info/` folder.

---

## Phase 0 — Baseline (COMPLETED)

Git status cleaned up and committed:

- `874af8c` docs: replace outdated CV and intlayer docs with updated CV and graduation docs
- `12ad693` feat(projects): add project page content component and translation dictionaries
- `109340b` docs(cv): update about page content with new CV data and upgrade resume viewer
- `ca85741` feat(api): add project/tags/content API routes and projects CSV
- `0d9277d` chore: remove old CV PDF

Working tree: clean.

Content updated:
- `app/[locale]/(public)/about/about.content.ts` — new CV data (experience, skills, education, licenses)
- `docs/info/` — CV_29112026.md, Detailed_CV.md, Mezun Belgesi.md, Mezuniyet Transcript.md
- `docs/PDFs/` — CV_29112026.pdf, Detailed_CV.pdf
- `public/assets/CV_29112026.pdf` — new CV PDF in use
- `components/ResumeViewer.tsx` — points to `/assets/CV_29112026.pdf`
- `app/api/projects/route.ts`, `app/api/tags/route.ts`, `app/api/content/[slug]/route.ts`
- `docs/projects.csv` — project database export

New project: DEFERRED (user decision).

---

## Phase 1 — Dependency Updates (in progress)

### Strategy
Update every package to latest **stable** version as long as it works with others. Major version bumps are done one at a time with a build + lint check after each to catch breakage immediately.

### Package version matrix

| Package | Current | Latest | Action |
|---------|---------|--------|--------|
| next | 16.0.8 | 16.5.0 | Updated |
| react | 19.2.1 | 19.3.1 | Updated |
| react-dom | 19.2.1 | 19.3.1 | Updated |
| typescript | ^5.9.3 | 6.0.3 | **Updated to 6.0.3** (v7 blocked: TS 7 is dev-only 7.0.2 and typescript-eslint peer requires `<6.1.0`) |
| tailwindcss | ^4.1.17 | 4.3.5 | Updated |
| @tailwindcss/postcss | ^4.1.17 | 4.3.5 | Updated |
| intlayer | ^7.3.15 | 9.10.0 | Updated |
| next-intlayer | ^7.3.15 | 9.10.0 | Updated |
| framer-motion | ^12.23.26 | 15.0.1 | Updated |
| zod | ^4.1.13 | 4.6.7 | Updated |
| drizzle-orm | ^0.45.1 | 0.45.4 | Updated |
| drizzle-kit | ^0.31.8 | 0.31.11 | Updated |
| eslint | ^9.39.5 | 10.16.0 | Updated |
| eslint-config-next | 16.0.8 | 16.5.0 | Updated (matched to Next.js) |
| @types/node | ^25.0.0 | 26.6.11 | Updated |
| @types/react | ^19.2.7 | 19.3.3 | Updated |
| @tailwindcss/typography | ^0.5.19 | 0.5.20 | Updated |
| @tanstack/react-query | ^5.90.12 | 5.108.6 | Updated |
| next-auth | 5.0.0-beta.30 | 5.0.0-beta.32 | Updated to latest beta |
| lucide-react | ^0.560.0 | 1.88.0 | **Kept at 0.560.0** — v1 removes brand icons (`Github`, `Linkedin`) requiring code changes |
| react-hook-form | ^7.68.0 | 7.93.0 | Kept at 7.68.0 (minor bump safe but unnecessary) |
| @hookform/resolvers | ^5.2.2 | 7.0.12 | Kept at 5.2.2 (unused direct dep; v7 is major breaking) |

### TypeScript version note
- TS 7 (7.0.2) is blocked: `typescript-eslint@8.74.0` peer requires `typescript: >=4.8.4 <6.1.0`.
- **TypeScript 6.0.3** (latest 6.x stable) IS compatible with typescript-eslint — applied, verified: build passes, 0 new lint errors (identical lint output vs 5.9.3).
- `intlayer@9` peer-declares `typescript@7.0.2` but runtime works fine with 6.0.3 (build/lint verified).

### Migration notes (from context7 / intlayer docs)

**intlayer v7 → v9:**
- `live` property removed → replaced by `importMode: 'fetch'`
- `build.importMode` deprecated → `dictionary.importMode`
- `contentDir` now exclusively for content files; new `codeDir` for code transformation
- `zod` must be installed to use new `schema` feature (already installed)
- Compiler disabled by default → must explicitly enable in config if relying on build-time content extraction
- `useIntlayer` second parameter now reserves options object (passing locale string still supported backward-compat)

**Next.js 16:**
- Follow upgrade path via `npx @next/codemod@latest upgrade latest` when possible

### Execution order (one package group per commit)

1. Minor updates batch: next 16.0.8→16.5.0, react/react-dom 19.2.1→19.3.1
2. Tailwind CSS 4.1.17→4.3.5 (+ @tailwindcss/postcss)
3. zod 4.1.13→4.6.7
4. drizzle-orm/drizzle-kit minor bump
5. intlayer v7→v9 via MCP migration tool
6. framer-motion v12→v15
7. TypeScript v5→v7
8. eslint + eslint-config-next bump

---

## Phase 2 — Verification

After each update group:
1. `pnpm install` (lockfile update)
2. `pnpm lint` — must pass with 0 new errors vs baseline (37 pre-existing errors confirmed unchanged)
3. `pnpm build` — must succeed
4. `pnpm dev` smoke test (optional, port 3001)

If a build/lint failure occurs, fix before proceeding to the next group.

**Final verification status: ALL PASS**
- Build: ✅ PASS (multiple times with all updates applied)
- Lint (source): ✅ PASS (identical 37 errors + 19 warnings before/after every upgrade — zero new errors)
- No new errors introduced by any dependency upgrade (diff-verified)
- Dev smoke test: ✅ `/about` and `/projects` both render on port 3001

---

## Phase 3 — New Project (DEFERRED)

Not started yet. User will decide when ready.

---

## Checklist (updated as changes are made)

### Phase 0 — Baseline
- [x] Clean up git status (removed old CV, intlayer docs, backup files)
- [x] Add updated CV docs + PDFs to docs/info/ and docs/PDFs/
- [x] Add graduation documents (Mezun Belgesi, Mezuniyet Transcript)
- [x] Update about.content.ts with new CV data
- [x] Update ResumeViewer to use new CV PDF
- [x] Add API routes (projects, tags, content) + docs/projects.csv
- [x] Commit all baseline changes

### Phase 1 — Dependency Updates
- [x] Update next 16.0.8 → 16.5.0
- [x] Update react/react-dom 19.2.1 → 19.3.1
- [x] Update tailwindcss 4.1.17 → 4.3.5 (+ @tailwindcss/postcss)
- [x] Update zod 4.1.13 → 4.6.7
- [x] Update drizzle-orm/drizzle-kit
- [x] Migrate intlayer v7 → v9 via MCP migration tool
- [x] Migrate framer-motion v12 → v15
- [x] Update TypeScript to 6.0.3 (v7 blocked by typescript-eslint peer range; 0 new lint errors, build passes)
- [x] Update eslint + eslint-config-next (eslint 9.39.5 → 10.16.0; eslint-config-next 16.5.0 stays matched to Next.js)
- [x] Update @types/node → 26.6.11, @types/react → 19.3.3, @tailwindcss/typography → 0.5.20, @tanstack/react-query → 5.108.6
- [x] Update next-auth → 5.0.0-beta.32 (latest v5 beta; v4 stable 4.24.15 available but v5 chosen since codebase uses v5 API)
- [x] Keep lucide-react at 0.560.0 (v1 removes brand icons Github/Linkedin)

### Phase 2 — Verification
- [x] pnpm lint passes (37 pre-existing errors only, no new errors introduced)
- [x] pnpm build passes
- [x] dev smoke test OK (/about, /projects render on port 3001)

### Phase 3 — New Project
- [ ] Deferred

---

## Notes

- Do NOT touch `.env.local` or `.env` (secrets).
- Do NOT commit unless the build passes after each group.
- Lint baseline had pre-existing errors (intlayer cache `.cjs` files, `any` types in older files, setState-in-effect warnings) — do not fix pre-existing issues unless they block the build; only avoid introducing NEW errors.
- intlayer config lives at `intlayer.config.ts` — inspect before migrating.
- Next.js codemod may be needed for v16 upgrade: `npx @next/codemod@latest upgrade latest`.

## Capstone Project Embedding Recommendation

The capstone project (M5-forecasting-project) is already on Vercel. To show it as a live project inside the portfolio (e.g. `/projects/M5-forecasting-project/live`), options:

1. **Recommended: Next.js rewrites (proxy path).** Add a rewrite in `next.config.ts` so the portfolio proxies the capstone's Vercel URL under the path `/projects/M5-forecasting-project/live/*`. Requires the capstone project to use relative asset paths (or rewrites handle all `/_next/static/*` etc.), and no absolute cross-origin asset fetches.
2. **Subdomain.** Create a subdomain like `m5.hakanispir.dev` (Vercel project domain) and link it in the project card. Simplest, zero config, but URL is outside `/projects/.../live`.
3. **iframe embed.** Render the capstone URL in an `<iframe>` on the project card. Works out of the box, but loses portfolio styling and breaks navigation between parent/child.
4. **Custom domain + path.** Not possible with Vercel: Vercel routes per-project domain, not path-sharded.

Recommendation: use option 1 (rewrites) if the capstone project uses relative paths; otherwise option 2 (subdomain) is the fallback.
