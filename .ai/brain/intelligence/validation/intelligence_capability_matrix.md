# Intelligence Capability Matrix

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-capability-matrix` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Summarizes Epic 3 Intelligence Layer capabilities and boundaries. |
| domain | AI Brain validation |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Matrix

| Capability | Command or artifact | Status | Validation | Notes |
| --- | --- | --- | --- | --- |
| Shared metadata contracts | `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.*` | implemented | Phase 01 certificate | Source metadata is required across outputs. |
| Source-aware retrieval | `npm run brain:search -- --json` | implemented | `npm run brain:search:validate` | Human-readable search remains available. |
| Authority-aware ranking | JSON retrieval ranking fields | implemented | `npm run brain:search:validate` | Ranking is deterministic and advisory. |
| Maker/Checker context packets | `npm run brain:context -- --json --mode=maker|checker` | implemented | `npm run brain:context:validate` | Packets are task-start maps, not source of truth. |
| Impact/dependency reports | `npm run brain:impact -- --json` | implemented | `npm run brain:impact:validate` | Reports are local, graph-backed, and advisory. |
| Search evolution artifacts | `.ai/brain/intelligence/search_evolution/` | implemented as artifacts | Phase 06 final validation | Runtime logging is deferred. |
| Epic 4 handoff | `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md` | implemented as documentation | Phase 06 final validation | No Epic 4 harness behavior is implemented. |

## Deferred Capabilities

| Capability | Deferred to | Reason |
| --- | --- | --- |
| Agent Harness orchestration | Epic 4 | Requires separate scope and approval. |
| Autonomous SDLC behavior | Epic 5 | High-risk governance boundary. |
| Continuous learning from feedback | Epic 6 | Requires accepted feedback review loop. |
| Embeddings | Epic 7 or later explicit approval | Scale infrastructure is out of Epic 3. |
| Vector DB | Epic 7 or later explicit approval | Scale infrastructure is out of Epic 3. |
| MCP | Epic 7 or later explicit approval | Integration infrastructure is out of Epic 3. |
| Remote integrations | Epic 7 or later explicit approval | Requires security/release review. |

## Release-Readiness Boundary

Local validation passing means the Intelligence Layer artifacts and commands work locally. It does not mean production, public, native, GitHub PR, merge, or release readiness.
