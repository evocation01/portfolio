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
| next | 16.0.8 | 16.5.0 | Update |
| react | 19.2.1 | 19.3.1 | Update |
| react-dom | 19.2.1 | 19.3.1 | Update |
| typescript | ^5.9.3 | 7.0.2 | **Major: v5→v7** |
| tailwindcss | ^4.1.17 | 4.3.5 | Update |
| @tailwindcss/postcss | ^4.1.17 | latest | Update |
| intlayer | ^7.3.15 | 9.10.0 | **Major: v7→v9 (MCP migration)** |
| next-intlayer | ^7.3.15 | 9.10.0 | **Major: v7→v9 (MCP migration)** |
| framer-motion | ^12.23.26 | 15.0.1 | **Major: v12→v15** |
| zod | ^4.1.13 | 4.6.7 | Update |
| drizzle-orm | ^0.45.1 | 0.45.4 | Update |
| drizzle-kit | ^0.31.8 | latest | Update |
| next-auth | 5.0.0-beta.30 | — | Keep beta (stable enough, production in use) |
| @vercel/postgres | ^0.10.0 | latest | Check |
| eslint | ^9.39.1 | latest | Check |
| eslint-config-next | 16.0.8 | latest | Check |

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
2. `pnpm lint` — must pass with 0 new errors vs baseline
3. `pnpm build` — must succeed
4. `pnpm dev` smoke test (optional, port 3001)

If a build/lint failure occurs, fix before proceeding to the next group.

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
- [ ] Update next 16.0.8 → 16.5.0
- [ ] Update react/react-dom 19.2.1 → 19.3.1
- [ ] Update tailwindcss 4.1.17 → 4.3.5 (+ @tailwindcss/postcss)
- [ ] Update zod 4.1.13 → 4.6.7
- [ ] Update drizzle-orm/drizzle-kit
- [ ] Migrate intlayer v7 → v9 via MCP (config + content)
- [ ] Migrate framer-motion v12 → v15
- [ ] Migrate TypeScript v5 → v7
- [ ] Update eslint + eslint-config-next

### Phase 2 — Verification
- [ ] pnpm lint passes
- [ ] pnpm build passes
- [ ] dev smoke test OK

### Phase 3 — New Project
- [ ] Deferred

---

## Notes

- Do NOT touch `.env.local` or `.env` (secrets).
- Do NOT commit unless the build passes after each group.
- Lint baseline had pre-existing errors (intlayer cache `.cjs` files, `any` types in older files, setState-in-effect warnings) — do not fix pre-existing issues unless they block the build; only avoid introducing NEW errors.
- intlayer config lives at `intlayer.config.ts` — inspect before migrating.
- Next.js codemod may be needed for v16 upgrade: `npx @next/codemod@latest upgrade latest`.
