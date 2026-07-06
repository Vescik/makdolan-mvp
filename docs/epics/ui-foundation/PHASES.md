# Epic Phases

Use this file to track phase planning, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `mvp-design` | Establish MVP-safe Appetite UI foundation and polish existing screens | `docs/design/`, `src/ui/`, `src/screens/`, `app/_layout.tsx` | Tokens, primitives, docs, and MVP screens updated without scope expansion | `typecheck`, `lint`, `test`, `build:web`, `diff-gate`, web smoke | `PASS` | `open: #22` |

## Phase Template

### phase-01-mvp-design

| Field | Value |
| --- | --- |
| Phase number | `phase-01` |
| Phase name | `mvp-design` |
| Goal | `Establish MVP-safe Appetite UI foundation and polish existing screens without delivery/location/provider scope expansion.` |
| Owner | `Design system owner / Codex` |
| Status | `locally-certified` |
| Local certificate path | `certificates/phase-01-certificate.json` |
| GitHub PR URL | `https://github.com/Vescik/makdolan-mvp/pull/22` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `docs/design/MVP_UI_FOUNDATION.md` | Add active UI foundation source | Adapt uploaded Appetite direction to canonical MVP boundaries. |
| `src/ui/tokens.ts` | Add role tokens | Color, spacing, radius, typography, shadows, and layout. |
| `src/ui/Panel.tsx`, `src/ui/Chip.tsx`, `src/ui/BudgetInput.tsx`, `src/ui/RecommendationCard.tsx` | Add shared primitives | Replace duplicated screen-local UI patterns. |
| `src/screens/` | Restyle MVP screens | Preserve route params, scoring, and MVP-safe result-card fields. |
| `app/_layout.tsx` | Align route shell colors | Use shared tokens for background/header. |
| `.ai/brain/scripts/create-repo-index.mjs` | Exclude worktree `.git` marker files | Required because phase work runs in an isolated git worktree and refreshes AI Brain index artifacts. |

#### Acceptance Criteria

- [x] Appetite direction is documented as MVP-safe design guidance.
- [x] Existing route structure and deterministic recommendation flow are preserved.
- [x] Result cards show only restaurant/brand, item name, estimated item price, simple reason chips, and simple preference tags.
- [x] No delivery fee, provider CTA, manual location, distance, sponsored, auth, payment, or production integration UI was added.
- [x] Required local validation passes.
- [x] Phase certificate is created for the exact phase-work `HEAD`.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `npm run typecheck` | yes | `PASS` | `PASS` |
| `npm run lint` | yes | `PASS` | `PASS` |
| `npm test` | yes | `PASS` | `PASS, 4 files / 28 tests` |
| `npm run build:web` | yes | `PASS` | `PASS, Expo web export to dist/` |
| `npm run smoke:web-export` | yes | `PASS` | `PASS` |
| `npm run smoke:a11y-static` | yes | `PASS` | `PASS, token contrast and static a11y checks` |
| `git diff --check` | yes | `PASS` | `PASS` |
| `bash scripts/diff-gate.sh` | yes | `PASS` | `PASS, 9 commands` |
| `npm run brain:index` | yes, memory/index changed | `PASS` | `PASS, indexed 754 files across 120 directories` |
| `npm run brain:health` | yes, memory changed | `PASS` | `PASS, 0 errors / 0 warnings` |
| `node --check .ai/brain/scripts/create-repo-index.mjs` | yes, indexer changed | `PASS` | `PASS` |
| `codex review --uncommitted` | yes | `PASS` | `PASS after fixing P2/P3/index findings` |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `PASS` |
| Certificate path | `certificates/phase-01-certificate.json` |
| Certified HEAD SHA | `See certificates/phase-01-certificate.json head_sha` |
| Verdict | `PASS` |
| Certified at | `See certificates/phase-01-certificate.json created_at` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `https://github.com/Vescik/makdolan-mvp/pull/22` |
| CI status | `pending` |
| Remote Codex review | `pending` |
| Merge status | `blocked until required PR checks and review pass` |

#### Phase Notes

- Product-scope boundary: current canonical docs override future-facing delivery/location/provider concepts in the uploaded handoff.
- Work is isolated in `/Users/dmachowski/Documents/Makdolan-ui-foundation` so the dirty `epic-6` checkout remains untouched.
