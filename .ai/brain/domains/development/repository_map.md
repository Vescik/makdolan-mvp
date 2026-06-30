# Development Repository Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-repository-map` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Maps repository folders, modules, config, scripts, tests, generated artifacts, ownership, dependencies, consumers, test coverage, source evidence, confidence, and freshness. |
| domain | Development |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Repository Map Table

| Path | Type | Purpose | Owner if known | Related domain | Related product feature | Dependencies | Consumers | Test coverage if known | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `app/` | app routes | Expo Router route layer and route-to-screen handoff for Budget, Preferences, Results, Details, and hidden local preferences. | Engineering lead | Development; Architecture; UX | Budget-first recommendation flow | `expo-router`; `src/screens/` | Expo runtime; users; Testing | Route behavior has unit coverage indirectly through domain/screen utilities; no e2e route tests. | `DEV-SRC-004` | High | Current |
| `app/_layout.tsx` | route shell | Defines route stack, screen titles, status bar, and global navigation styling. | Engineering lead | Development; Architecture; Design | Cross-platform app shell | `expo-router`; `expo-status-bar` | All route files | No direct test. | `DEV-SRC-004`; `DEV-SRC-007` | High | Current |
| `app/index.tsx` | route | Exports `HomeBudgetScreen` for `/`. | Engineering lead | Development; UX; Product | Budget entry | `src/screens/HomeBudgetScreen.tsx` | Expo Router | Screen has budget-validation dependency covered by unit tests; no route smoke evidence. | `DEV-SRC-004`; `DEV-SRC-005` | High | Current |
| `app/preferences.tsx` | route | Exports `PreferencesScreen` for `/preferences`. | Engineering lead | Development; UX; Product | Optional preference selection | `src/screens/PreferencesScreen.tsx` | Expo Router | Tag label/scoring tests cover domain dependencies; no route smoke evidence. | `DEV-SRC-004`; `DEV-SRC-005` | High | Current |
| `app/results.tsx` | route | Exports `RecommendationResultsScreen` for `/results`. | Engineering lead | Development; UX; Product | Ranked recommendations | `src/screens/RecommendationResultsScreen.tsx` | Expo Router | Domain tests cover scoring/tag/reason dependencies; no route smoke evidence. | `DEV-SRC-004`; `DEV-SRC-005`; `DEV-SRC-006` | High | Current |
| `app/recommendations/[id].tsx` | dynamic route | Exports `RecommendationDetailsScreen` for recommendation details. | Engineering lead | Development; UX; Product | Recommendation detail | `src/screens/RecommendationDetailsScreen.tsx` | Expo Router | Scoring tests cover detail data dependencies; no route smoke evidence. | `DEV-SRC-004`; `DEV-SRC-005`; `DEV-SRC-006` | High | Current |
| `app/profile/preferences.tsx` | route | Exports local preference placeholder screen hidden from main flow. | Engineering lead | Development; Product; UX | Local preferences placeholder | `src/screens/ProfilePreferencesScreen.tsx` | Expo Router | No direct test; feature intentionally limited. | `DEV-SRC-004`; `DEV-SRC-005`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `src/screens/` | screen module | Implements shipped screens and budget validation utility. | Engineering lead | Development; UX; Product; Testing | Budget flow, preference flow, results, details, local preferences | `expo-router`; `react`; `react-native`; `src/ui/`; `src/domain/recommendations/` | `app/`; Testing; UX/Design domains | `src/screens/budgetValidation.test.ts` covers budget validation only. | `DEV-SRC-005` | High | Current |
| `src/domain/recommendations/` | domain module | Local deterministic recommendation domain: types, seed data, scoring, reason chips, tag labels, and tests. | Engineering lead | Development; Architecture; Product; Testing; Business | Recommendation ranking and controlled Rzeszow seed data | TypeScript modules under same folder | `src/screens/`; Product/Testing domains | `scoring.test.ts`; `reasonChips.test.ts`; `tagLabels.test.ts` | `DEV-SRC-006` | High | Current |
| `src/ui/` | shared UI module | Shared React Native UI primitives: `AppShell`, `Button`, and screen text components. | Design system owner; Engineering lead | Development; Design; UX | All shipped screens | `react-native`; React props | `src/screens/`; Design domain | No direct tests; covered by manual/UI smoke only when run. | `DEV-SRC-007` | High | Current |
| `assets/` | static assets | App icons, favicon, and splash icon referenced by Expo config. | Design system owner; Engineering lead | Development; Design; Operations | App branding/release assets | `app.json` | Expo build/export | No visual asset rendering test in repo. | `DEV-SRC-002`; repo file list | High | Current |
| `scripts/` | local tooling | Validation, epic startup, phase certificate checking, hooks, workflow linting, context collection, and Codex loop helpers. | Operations owner; Engineering lead | Development; Operations; Testing | Developer workflow and epic publication gates | Bash; Node; git; npm; Codex where invoked | Maintainers; local hooks; CI-adjacent workflows | `diff-gate.sh` and scripts exercised manually; no automated script unit tests. | `DEV-SRC-008` | High | Current |
| `.github/workflows/` | CI/release config | Defines verify-mobile-web, Codex review, epic PR gate, final certification, release, and nightly discovery workflows. | Operations owner | Development; Operations; Testing | Remote validation and publication gates | GitHub Actions; Node 24; npm; Codex action; repo secrets | Pull requests; main pushes; maintainers | Workflow lint command exists; remote runs not available locally. | `DEV-SRC-009` | High | Current |
| `.github/ISSUE_TEMPLATE/` | collaboration config | Bug and feature request templates with platform/security fields. | Operations owner; Product owner | Development; Product; Testing; Operations | Intake quality | GitHub Issues | Maintainers | No local tests. | `DEV-SRC-009` | High | Current |
| `package.json` | package config | npm scripts, dependencies, devDependencies, Expo Router entrypoint. | Engineering lead | Development; Testing; Operations | Local app build/test workflow | npm; package-lock | Developers; CI; scripts | Exercised by validation commands. | `DEV-SRC-001` | High | Current |
| `tsconfig.json` | TypeScript config | Strict TypeScript settings including `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes`. | Engineering lead | Development; Testing | Coding standards | Expo tsconfig base; TypeScript | `npm run typecheck` | Covered by `npm run typecheck`. | `DEV-SRC-003` | High | Current |
| `eslint.config.mjs` | lint config | ESLint recommended rules, TypeScript ESLint recommended rules, React Hooks rules, ignored generated/build folders. | Engineering lead | Development; Testing | Coding standards | ESLint; typescript-eslint; react-hooks plugin | `npm run lint`; CI | Covered by `npm run lint`. | `DEV-SRC-003` | High | Current |
| `vitest.config.ts` | test config | Includes `src/**/*.test.ts` and coverage reporters. | Quality lead; Engineering lead | Development; Testing | Unit-test discovery | Vitest | `npm test`; CI | 4 test files currently discovered by Vitest. | `DEV-SRC-003`; `DEV-SRC-006` | High | Current |
| `docs/` | documentation | Product, architecture, data, testing, epic policy, and review source docs. | Domain owners by topic | All domains | Product and implementation constraints | Markdown source docs | Agents; maintainers | Docs-only validation through AI Brain gates. | `DEV-SRC-011` | High | Current |
| `.ai/brain/` | AI Brain governance/artifacts | AI Brain governance, indexes, domain artifacts, scripts, memory, context packs, and templates. | AI Brain maintainers | All domains | Agent workflow and retrieval preparation | Node scripts; Markdown/YAML/JSON artifacts | Agents; maintainers | `npm run brain:index`; `npm run brain:health` | `DEV-SRC-012`; package scripts | Medium | Current |
| `knowledge-base/` | supporting knowledge | Stable architecture, glossary, and decision index summaries. | AI Brain maintainers | Development; Architecture; Product | Durable context | Markdown | Agents; maintainers | No dedicated tests; AI Brain health checks references. | repo file list; `AGENTS.md` | Medium | Review soon |
| `project-context/` | supporting docs | Product brief, security/privacy, tech stack, and test strategy context. | Makdolan maintainers | Product; Architecture; Testing; Operations; Development | Supporting context | Markdown | Agents; maintainers | No dedicated tests. | `DEV-SRC-011` | Medium | Review soon |
| `.expo/` | generated/local cache | Local Expo cache and development artifacts. | Tool-generated | Development; Operations | Local development only | Expo CLI | Local developer tooling | Not tracked as source. | repo inspection | Medium | Current |
| `dist/` | generated build artifact | Expo web export output generated by `npm run build:web`. | Tool-generated | Development; Operations; Testing | Web build verification | Expo export | Local validation; deploy pipeline if approved later | Generated during validation; should not be committed. | `scripts/diff-gate.sh`; `package.json` | High | Current |
| `ios/`, `android/` | native projects | Native project folders are not present. | TBD | Development; Operations; Testing | Native production build path | TBD | TBD | Native production build validation is missing. | repo inspection; `AGENTS.md` | High | Current |

## Unclear Folder Report

| Finding ID | Path | Status | Risk | Recommendation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-UNCLEAR-001` | `.codex/` | Local Codex state/config; not product source. | May be confused with source artifacts if read without source map. | Treat as local tooling state unless a tracked file is explicitly cited. | repo inspection | Medium | Current |
| `DEV-UNCLEAR-002` | `.expo/` | Tool-generated local Expo cache. | Should not be used as source of truth or committed. | Exclude from implementation claims; use `app.json`, `package.json`, and source files instead. | repo inspection; `eslint.config.mjs` ignores `.expo/` | High | Current |
| `DEV-UNCLEAR-003` | `docs/epics/_template 2/` | Duplicate-looking template folder exists locally. | Could confuse future epic startup source selection. | Prefer `docs/epics/_template/` and inspect before modifying duplicate-looking template folder. | repo inspection | Medium | Current |

## Dead-Code Candidate Report

| Finding ID | Path | Status | Evidence | Recommendation |
| --- | --- | --- | --- | --- |
| `DEV-DEAD-001` | `app/profile/preferences.tsx`; `src/screens/ProfilePreferencesScreen.tsx` | Not confirmed dead code. | Route exists but main flow does not link to it; implementation baseline says simple settings/profile can exist without auth. | Keep documented as hidden/local preferences placeholder until Product changes scope. |
| `DEV-DEAD-002` | `scripts/codex-loop.sh`; `scripts/collect-context.sh` | Not confirmed dead code. | Scripts are not package scripts but are executable developer helpers. | Keep as developer tooling; do not remove without Operations review. |

## Duplicate Module Report

| Finding ID | Paths | Status | Recommendation |
| --- | --- | --- | --- |
| `DEV-DUP-001` | `README.md`, `AGENTS.md`, `.ai/brain/governance/developer-onboarding.md` | Overlapping setup/workflow guidance, not duplicate code. | Use `package.json` for commands, `AGENTS.md` for Codex rules, and AI Brain governance for workflow mode. |
| `DEV-DUP-002` | Legacy dash-case Development files and normalized snake_case files | Compatibility artifacts. | New agents should use normalized files: `domain.yaml`, `index.md`, `source_map.json`, `dependency_map.md`, `open_questions.md`, `validation_report.md`. |

## Missing Ownership Report

| Finding ID | Area | Missing detail | Owner role fallback |
| --- | --- | --- | --- |
| `DEV-OWNER-001` | Source modules under `app/` and `src/` | No per-file CODEOWNERS entry beyond repository-wide owner. | Engineering lead |
| `DEV-OWNER-002` | Scripts and workflows | No team-specific CODEOWNERS entry. | Operations owner; Engineering lead |
| `DEV-OWNER-003` | Future backend/API/database modules | No shipped module or owner assignment exists. | Architecture review board; Engineering lead; Operations owner |

## Missing README Report

| Finding ID | Path | Status | Recommendation |
| --- | --- | --- | --- |
| `DEV-README-001` | `app/` | Missing folder README. | Use this repository map and source files until folder-level docs are added. |
| `DEV-README-002` | `src/`, `src/screens/`, `src/ui/`, `src/domain/recommendations/` | Missing folder READMEs. | Use this repository map, Architecture domain, and tests for module orientation. |
| `DEV-README-003` | `scripts/` | Missing folder README. | Use package scripts, script headers, Operations domain, and this repository map. |
