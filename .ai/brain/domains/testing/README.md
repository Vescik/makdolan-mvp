# Testing Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Routes validation commands, CI checks, test strategy, manual smoke, and evidence expectations. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns validation profile routing, local test/build/lint command selection, CI validation mapping, smoke checklist routing, and test evidence requirements.

Does not own product acceptance decisions, production release approval, or implementation architecture.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Primary local checks are typecheck, tests, lint, and web build. | `package.json`, `AGENTS.md`, `.ai/brain/knowledge/testing-map.md` | High | Current |
| `bash scripts/diff-gate.sh` is the full local confidence gate. | `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| CI workflow validates mobile/web project with local app checks. | `.github/workflows/verify-mobile-web.yml` | High | Current |
| Manual smoke checklist exists for budget-to-detail flow. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Native production build path is not yet proven. | `.ai/brain/knowledge/testing-map.md`, repo inspection | High | Current |

## Validation And Freshness

Testing domain files use AI Brain Governance validation. Test/config/script changes require Scripts/Tooling or full gate validation. App behavior changes must use the matching app profile.

## Stop Conditions

Stop before marking a task done without validation evidence or a precise skipped-check reason.
