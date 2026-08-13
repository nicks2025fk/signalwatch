# SignalWatch MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a synthetic-data pharmaceutical policy and supply-chain action radar that proves the signal-to-evidence-to-action workflow.

**Architecture:** A static React + Vite application keeps business behavior in pure TypeScript domain modules and UI state in focused React components. There is no backend or external data fetch; future ingestion and cache adapters are documented boundaries rather than fake production services.

**Tech Stack:** React, TypeScript, Vite, Vitest, Testing Library, CSS, inline SVG, Playwright for browser capture.

## Global Constraints

- Operate only inside the provided World Monitor snapshot and SignalWatch product directory.
- Do not copy upstream `.git`, caches, weights, secrets, environment files, credentials, or source datasets.
- All displayed events and organizations are fictional synthetic examples.
- License the repository as `AGPL-3.0-only` and preserve upstream attribution and network-source obligations.
- Any license or security uncertainty blocks public publishing.

---

### Task 0: Test and build harness

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `tests/setup.ts`
- Create: `.gitignore`

**Interfaces:**
- Produces: `npm test`, `npm run typecheck`, and `npm run build` commands used by every later task.

- [ ] Add only toolchain configuration; do not add production behavior.
- [ ] Run `npm install` to create a locked dependency graph.
- [ ] Run `npm test -- --passWithNoTests` to verify the harness starts.
- [ ] Inspect `npm ls --depth=0` and the generated lockfile for unexpected packages.

### Task 1: Domain contracts and ranking

**Files:**
- Create: `src/domain/types.ts`
- Create: `src/domain/risk.ts`
- Test: `tests/risk.test.ts`

**Interfaces:**
- Produces: `Signal`, `RadarFilters`, `deriveRiskScore(signal)`, `filterSignals(signals, filters)`, and `riskBand(score)`.

- [ ] Write tests with hand-derived scores, severity boundaries, and combined filters.
- [ ] Run `npm test -- tests/risk.test.ts` and confirm missing-module failure.
- [ ] Add the minimal domain implementation.
- [ ] Run the focused test and confirm it passes.

### Task 2: Actions and decision briefs

**Files:**
- Create: `src/domain/actions.ts`
- Test: `tests/actions.test.ts`

**Interfaces:**
- Consumes: `Signal`.
- Produces: `createAction(signal, owner)` and `buildDecisionBrief(signal, action?)`.

- [ ] Write tests for owner normalization, unknown/blank owner rejection, action identity, and synthetic disclosure in exports.
- [ ] Run the focused test and confirm missing-module failure.
- [ ] Implement the minimal action and brief functions.
- [ ] Run the focused test and confirm it passes.

### Task 3: Synthetic product surface

**Files:**
- Create: `src/data/synthetic-signals.ts`
- Create: `src/components/FilterRail.tsx`
- Create: `src/components/RadarMap.tsx`
- Create: `src/components/EvidenceDrawer.tsx`
- Create: `src/components/SignalTimeline.tsx`
- Create: `src/App.tsx`
- Test: `tests/app.test.tsx`

**Interfaces:**
- Consumes: domain contracts and a fixed `syntheticSignals` fixture.
- Produces: shared selection, filtering, action creation, and accessible map/list behavior.

- [ ] Write component tests for disclosure, filtering, signal selection, and action creation.
- [ ] Run the focused test and confirm component/module failures.
- [ ] Implement the smallest accessible UI that passes those flows.
- [ ] Run the focused test and confirm it passes.

### Task 4: Design system, responsive layout, and export

**Files:**
- Create: `src/styles.css`
- Create: `src/main.tsx`
- Create: `index.html`

**Interfaces:**
- Produces: desktop and mobile layouts plus a client-side Markdown brief download.

- [ ] Wire the application entry point and downloadable brief export.
- [ ] Add the written design tokens and responsive rules without new product behavior.
- [ ] Run `npm run typecheck`, `npm test`, and `npm run build`.
- [ ] Start the built app and capture desktop and mobile browser evidence.

### Task 5: Audit, attribution, deployment, and publication gates

**Files:**
- Create: `README.md`
- Create: `ARCHITECTURE.md`
- Create: `BOUNDARIES.md`
- Create: `UPSTREAM_AUDIT.md`
- Create: `NOTICE.md`
- Create: `LICENSE`
- Create: `Dockerfile`
- Create: `nginx.conf`
- Create: `.github/workflows/ci.yml`
- Create: `.gitignore`

**Interfaces:**
- Produces: a deployable static image, transparent product claims, AGPL compliance notes, and reproducible verification commands.

- [ ] Document the upstream source/map/alert/aggregation/cache/deploy/license audit with file-level evidence.
- [ ] Copy the unmodified AGPL-3.0 license text and add separate attribution/modification notices.
- [ ] Add deterministic static-host deployment and CI checks.
- [ ] Run dependency, secret, filename, symlink, file-inventory, and staged-diff scans.
- [ ] Initialize a fresh repository, verify the authenticated GitHub account and remote, create the public repository, push, and verify the public URL.
