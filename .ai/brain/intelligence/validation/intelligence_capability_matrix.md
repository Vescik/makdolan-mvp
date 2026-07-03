# Intelligence Capability Matrix

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-capability-matrix` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Summarizes Epic 3 Intelligence Layer capabilities, validation evidence, limitations, and next-epic dependencies. |
| domain | AI Brain validation |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Matrix

| Capability | Phase | Status | Command or artifact | Validation evidence | Limitations | Next epic dependency |
| --- | --- | --- | --- | --- | --- | --- |
| Shared metadata contracts | Phase 01 | `certified` | `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.*` | Phase 01 certificate; schema field coverage checks | Contracts define metadata; they do not retrieve or rank by themselves. | none |
| Source-aware retrieval | Phase 02 | `certified` | `npm --silent run brain:search -- "query" --json` | `npm run brain:search:validate` | Generated search results are advisory and keyword recall is local. | Optional query UX hardening in Epic 4/6. |
| Authority-aware ranking | Phase 03 | `certified` | JSON retrieval ranking fields | `npm run brain:search:validate` ranking cases | Ranking reorders local candidates; no semantic model scoring. | Optional scoring tuning in Epic 6. |
| Maker context packets | Phase 04 | `certified` | `npm --silent run brain:context -- "task" --json --mode=maker` | `npm run brain:context:validate` Maker cases | Packets are task-start maps, not implementation approval. | Epic 4 may consume packets after separate approval. |
| Checker context packets | Phase 04 | `certified` | `npm --silent run brain:context -- "task" --json --mode=checker` | `npm run brain:context:validate` Checker cases | Checker packets require human review and direct source inspection. | Epic 4 may consume packets after separate approval. |
| Impact/dependency reports | Phase 05 | `certified` | `npm --silent run brain:impact -- "change" --json` | `npm run brain:impact:validate` | Reports are graph-backed and advisory; local validation is not release readiness. | Epic 4 may route impact reports into agent handoff after approval. |
| Search-evolution policy artifacts | Phase 06 | `certified` | `.ai/brain/intelligence/search_evolution/` | Phase 06 final validation; JSONL parse checks | Runtime logging and automatic feedback capture are deferred. | Epic 6 feedback review loop; Epic 7 scale infrastructure if approved. |
| Failed-query and feedback signal records | Phase 06 | `certified` | `failed_queries.jsonl`, `search_feedback_log.jsonl` | JSONL parse checks; final validation report | Records are advisory improvement signals, not source-of-truth answers. | Epic 6 may promote accepted improvements after source review. |
| Epic 3 final validation reporting | Phase 06 | `certified` | `epic_3_final_validation_report.md` | Phase 06 certificate and full local gate | Local PASS does not prove PR, production, native, or release readiness. | Final release certification after PR merge. |
| Epic 3 local acceptance report | Phase 06 | `certified` | `epic_3_acceptance_report.md` | Phase 06 checker-fix validation | Acceptance is local to Epic 3 artifacts and commands. | PR publication and remote gates. |
| Epic 4 handoff contract | Phase 06 | `ready-for-epic-4-planning` | `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md` | Handoff reviewed against Phase 06 checker criteria | Contract only; no Epic 4 runtime harness or orchestration. | Epic 4 approved prompt/branch/phase. |

## Deferred Capabilities

| Capability | Deferred to | Reason |
| --- | --- | --- |
| Agent Harness orchestration | Epic 4 | Requires separate scope, branch, prompt, and approval. |
| Autonomous SDLC behavior | Epic 5 | High-risk governance boundary. |
| Continuous learning from feedback | Epic 6 | Requires accepted feedback review loop and source inspection. |
| Embeddings | Epic 7 or later explicit approval | Scale infrastructure is out of Epic 3. |
| Vector DB | Epic 7 or later explicit approval | Scale infrastructure is out of Epic 3. |
| MCP | Epic 7 or later explicit approval | Integration infrastructure is out of Epic 3. |
| Remote integrations | Epic 7 or later explicit approval | Requires security/release review. |
| Enterprise workflows | Epic 7 or later explicit approval | Requires governance, privacy, and support review. |

## Release-Readiness Boundary

Local validation passing means the Intelligence Layer artifacts and commands work locally. It does not mean production, public, native, GitHub PR, merge, final release certification, or GitHub Release readiness.
