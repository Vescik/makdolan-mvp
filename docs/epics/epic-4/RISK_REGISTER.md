# Epic 4 Risk Register

Track active epic risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Generated or advisory artifacts are overread as source of truth. | High | Future agents could implement or approve work from summaries instead of canonical sources. | Phase 01 source boundaries and Phase 02 context intake require direct source inspection and preserve source classification. | `mitigated` |
| Epic 3 safety flags are ignored. | High | Future agents could proceed despite `safe_to_proceed=false` or `human_review_required=true`. | Phase 01 source boundaries and Phase 02 goal/context contracts preserve those flags as stop/review conditions. | `mitigated` |
| Later Epic 4 phases are implemented prematurely. | Medium | Goal, role, loop, handoff, escalation, or examples work could bypass Phase 01 acceptance. | Phase 01 docs list later phases as deferred and stop conditions block scope expansion. | `mitigated` |
| Epic 5 automation is introduced early. | High | Scheduled/background/autonomous behavior could run without approval, security review, or certification. | Phase 01 docs defer Epic 5 and forbid automation, worktree orchestration, and automatic PR creation. | `mitigated` |
| Release readiness is overstated from local validation. | High | Branch publication, merge, native, public, production, or GitHub Release claims could be made without required gates. | Source boundaries distinguish local validation from PR, merge, production, public, native, and release readiness. | `mitigated` |
| Remote retrieval or scale infrastructure is introduced without approval. | High | MCP, embeddings, vector DB, external APIs, or remote services could add security/release risk. | Phase 01 defers these capabilities to Epic 7 or later explicit approval. | `mitigated` |
| Role or tool permissions are overread as execution authority. | High | Future agents could treat Phase 03 contracts as approval to automate, publish, deploy, access secrets, or run future-phase behavior. | Phase 03 role contracts and permission matrix define local SDLC boundaries, restricted/forbidden categories, and Orchestrator as a non-executing Epic 5 placeholder. | `mitigated` |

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
| Next review | `2026-08-03` |
| Owner | `AI Brain maintainers` |

## Notes

- Phase 01 mitigates risks through local documentation and schema contracts only.
- Phase 03 role and tool-use contracts remain local SDLC guidance and do not activate automation or publication behavior.
- Mitigated risks must still be checked during later Epic 4 phases and before any publication or release claim.
