# Testing Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-source-map` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Maps Testing sources by authority, confidence, and freshness. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

Machine-readable source map: `source_map.json`.

| Source | Class | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `package.json` | config | Runnable local validation scripts. | High | Current |
| `vitest.config.ts` | config | Vitest discovery for `src/**/*.test.ts`. | High | Current |
| `src/**/*.test.ts` | test | Current automated unit coverage. | High | Current |
| `scripts/diff-gate.sh`, `scripts/verify-local.sh` | config | Local validation gates and helper command routing. | High | Current |
| `.github/workflows/*.yml` | config | Checked-in remote gate definitions, not remote pass evidence. | High | Current |
| `.ai/brain/governance/validation-profiles.md` | canonical | Validation profile selection and evidence format. | High | Current |
| `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | canonical | Manual smoke requirements, not completed smoke evidence. | High | Current |
| `project-context/TEST_STRATEGY.md`, `docs/VERIFY_MATRIX.md` | canonical supporting | Broad test levels and verification matrix. | Medium | Current |
| Other domain artifacts | generated | Cross-domain routing and gap discovery only. | Medium | Current |

## Source Rules

- Use tests, package scripts, gate scripts, and workflows for current executable coverage/gate claims.
- Use manual smoke and strategy docs for required or missing coverage, not completed evidence unless a run is recorded.
- Use generated domain artifacts only to route gaps back to original sources.
