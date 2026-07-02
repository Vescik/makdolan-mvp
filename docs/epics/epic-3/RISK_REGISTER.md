# Risk Register

Track active epic risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Generated intelligence output could be mistaken for source-of-truth | High | Future agents may overwrite or outrank canonical sources incorrectly. | Contracts require source class, authority, confidence, freshness, validation status, contradictions, and gaps; source-of-truth docs still win. | mitigated |
| Phase 01 contracts could accidentally imply implemented retrieval/ranking behavior | Medium | Future work could overclaim readiness. | Docs explicitly state Phase 02-05 implementation boundaries and that Phase 01 is contract-only. | mitigated |
| Remote services or embeddings could enter scope prematurely | High | Local-first deterministic AI Brain scope could expand without approval. | Non-goals and validation checklist forbid remote services, embeddings, vector DB, MCP, external APIs, and autonomous SDLC behavior. | mitigated |
| Epic 3 branch/workspace started after initial implementation draft | Medium | Local evidence could be split across branch contexts. | WIP was moved to `epic/epic-3-intelligence-layer`, workspace was created with `scripts/start-epic.sh`, and Phase 01 must be certified before publication. | mitigated |

## Risk Status Values

| Status | Meaning |
| --- | --- |
| `open` | Risk is active and needs monitoring. |
| `mitigated` | Mitigation is in place, but the risk remains worth tracking. |
| `accepted` | Risk is understood and accepted by the owner. |
| `resolved` | Risk no longer applies. |
| `transferred` | Risk is tracked elsewhere with an owner. |

## Review Cadence

| Field | Value |
| --- | --- |
| Review cadence | `Every phase certification` |
| Last reviewed | `2026-07-02` |
| Next review | `Before Phase 01 certification` |
| Owner | `AI Brain maintainers` |

## Notes

- Add security, release, data, migration, and operational risks early.
- Update this register before local phase certification.
- Link mitigations to source files, docs, tests, or owner decisions when possible.
