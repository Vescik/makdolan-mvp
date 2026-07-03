# Risk Register

Track active epic risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Generated intelligence output could be mistaken for source-of-truth | High | Future agents may overwrite or outrank canonical sources incorrectly. | Contracts require source class, authority, confidence, freshness, validation status, contradictions, and gaps; source-of-truth docs still win. | mitigated |
| Phase 01 contracts could accidentally imply implemented retrieval/ranking behavior | Medium | Future work could overclaim readiness. | Docs explicitly state Phase 02-05 implementation boundaries and that Phase 01 is contract-only. | mitigated |
| Remote services or embeddings could enter scope prematurely | High | Local-first deterministic AI Brain scope could expand without approval. | Non-goals and validation checklist forbid remote services, embeddings, vector DB, MCP, external APIs, and autonomous SDLC behavior. | mitigated |
| Epic 3 branch/workspace started after initial implementation draft | Medium | Local evidence could be split across branch contexts. | WIP was moved to `epic/epic-3-intelligence-layer`, workspace was created with `scripts/start-epic.sh`, and Phase 01 must be certified before publication. | mitigated |
| Phase 02 JSON output could be treated as a final answer instead of retrieval evidence | High | Agents may skip direct source inspection or promote generated output over canonical sources. | JSON response warnings, validation flags, search quality report, and source-of-truth rules state that output is advisory and generated. | mitigated |
| Phase 03 ranking could be mistaken for source-of-truth decision making | High | Consumers may treat ranking score as approval to implement, release, or ignore blockers. | Ranking output remains advisory, includes gaps/contradictions, and keeps source inspection warnings. | mitigated |
| Phase 03 keyword prefilter could hide a relevant source before ranking | Medium | Ranking only reorders returned candidates, so recall still depends on local keyword search. | Ranking validation report documents the prefilter limit; future phases can improve retrieval recall without adding remote services. | accepted |
| Markdown contradiction/gap parsing could miss nuanced report context | Medium | JSON output may surface a related row without all surrounding remediation notes. | Results include source paths and suggested next files; agents must inspect source reports before decisions. | mitigated |
| Phase 04 context packets could be mistaken for complete task authority | High | Agents may skip direct source inspection or treat generated packet summaries as approval. | Packets include source-of-truth warnings, assumptions not allowed, stop conditions, human-review flags, and source paths. | mitigated |
| Phase 04 dependency references could be confused with Phase 05 traversal | Medium | Consumers may overread metadata-derived dependency hints as graph-backed impact analysis. | Context packet docs and validation flags state Phase 05 traversal is false; dependencies are derived only from retrieved metadata. | mitigated |
| Phase 05 impact reports could be mistaken for source-of-truth or release approval | High | Consumers may treat generated impact output as implementation approval or production-readiness evidence. | Reports use `generated_advisory` lifecycle, advisory warnings, source records, stop conditions, human-review flags, and local/integration/staging/production readiness separation. | mitigated |
| Phase 05 graph traversal could overclaim dependency completeness | Medium | Bounded local graph traversal can miss relationships absent from Epic 2 maps or query matches. | Reports expose graph inputs, traversal depth, weak evidence, missing owners, gaps, contradictions, and suggested next files; direct source inspection remains required. | accepted |
| Phase 05 could accidentally drift into runtime search evolution or Epic 4 orchestration | High | Scope could expand into new retrieval infrastructure or agent harness behavior before approval. | Impact analyzer guardrails forbid runtime search evolution and Epic 4 behavior; no embeddings, vector DB, MCP, remote services, or external APIs are introduced. | mitigated |
| Phase 06 search-evolution artifacts could be mistaken for runtime learning state | High | Future agents may assume failed-query logs, feedback logs, or synonym maps automatically change search/ranking behavior. | Phase 06 policy marks artifacts advisory, manual, and non-runtime; runtime logging, automatic learning, and automatic synonym application require later explicit approval. | mitigated |
| Local final validation could be mistaken for final release readiness | High | Agents may skip PR checks, remote review, merge gates, or final release certification. | Acceptance and final validation reports distinguish local PASS from GitHub PR, merge, final certificate, production, native, public, and GitHub Release readiness. | mitigated |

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
| Last reviewed | `2026-07-03` |
| Next review | `Before final release certification` |
| Owner | `AI Brain maintainers` |

## Notes

- Add security, release, data, migration, and operational risks early.
- Update this register before local phase certification.
- Link mitigations to source files, docs, tests, or owner decisions when possible.
