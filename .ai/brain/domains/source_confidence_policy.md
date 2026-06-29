# Source Confidence Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-source-confidence-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines confidence levels for Knowledge Domain claims and sources. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Confidence Levels

| Confidence | Definition | Examples |
| --- | --- | --- |
| `High` | Directly supported by canonical docs, current source code, tests, scripts, or CI config. | `docs/product/PRODUCT_DECISIONS.md`, `src/domain/recommendations/scoring.ts`, `.github/workflows/verify-mobile-web.yml`. |
| `Medium` | Supported by advisory docs, planning reports, reviews, memory, or future-oriented docs that need confirmation before implementation. | `.ai/brain/planning/*.md`, `docs/reviews/*.md`, roadmap/backlog candidate docs. |
| `Low` | Weakly supported, historical, incomplete, or inferred from sparse evidence. | Unvalidated design assumptions, unapproved monetization ideas. |
| `TBD` | Unknown or not found. | Missing user-test results, missing native release path. |

## Authority Preference

1. Current source code and tests for shipped behavior.
2. Canonical product, architecture, data, validation, security, and governance docs.
3. ADRs for architecture decisions.
4. Active epic workspace files for local epic state.
5. Advisory reports, memory, generated artifacts, templates, and historical docs only after classification.

## Required Usage

- Use `High` only when a source path or command directly supports the claim.
- Use `Medium` when a claim is planned or advisory but not yet implemented.
- Use `Low` when evidence is incomplete and should not drive implementation alone.
- Use `TBD` instead of inventing facts.
