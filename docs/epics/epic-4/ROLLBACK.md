# Epic 4 Rollback Plan

## Rollback Strategy

Epic 4 Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 are local AI Brain documentation/schema/contract work. Rollback means reverting the affected Agent Harness files and Epic 4 workspace updates before publication, then regenerating AI Brain indexes and rerunning local checks.

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Phase 01 checker rejects the source contract | Revert or patch `.ai/brain/agent_harness/` files, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 02 checker rejects goal or context intake contracts | Revert or patch `.ai/brain/agent_harness/contracts/` and Phase 02 examples, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 03 checker rejects role or tool-use contracts | Revert or patch `.ai/brain/agent_harness/roles/` and `.ai/brain/agent_harness/tool_use/`, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 04 checker rejects loop, handoff, validation, or acceptance gate contracts | Revert or patch `.ai/brain/agent_harness/loops/` and Phase 04 examples, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 05 checker rejects escalation, orchestration readiness, automation boundary, or Agent Harness risk contracts | Revert or patch `.ai/brain/agent_harness/escalation/`, `.ai/brain/agent_harness/orchestration/`, and `.ai/brain/agent_harness/risk_register.md`, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 05.5 checker rejects subagent category, capability, delegation, output, review, chain, or escalation contracts | Revert or patch `.ai/brain/agent_harness/subagents/` and related tool-use references, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 05.6 checker rejects dynamic subagent policy, proposal schema, examples, expiry, promotion, source protection, or automation boundary language | Revert or patch `.ai/brain/agent_harness/subagents/dynamic_subagent_*` and related subagent references, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Phase 06 checker rejects examples, validation artifacts, or Epic 5 handoff packet | Revert or patch `.ai/brain/agent_harness/examples/`, `.ai/brain/agent_harness/validation/`, `.ai/brain/agent_harness/handoff/`, and related navigation/workspace files, update memory/index, and rerun local validation. | AI Brain maintainers | Less than 1 hour |
| Epic workspace state is inaccurate | Patch `docs/epics/epic-4/` to the last accepted local state and rerun AI Brain checks. | AI Brain maintainers | Less than 1 hour |
| Publication gate fails after certification | Do not push/update PR; fix the source commit, recertify the affected phase, and rerun `scripts/check-phase-certificate.sh`. | AI Brain maintainers | Depends on finding |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 do not change database schema, seed data, persistence, or migrations. |
| Data repair or backfill reversal | no | Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 do not change product data or user data. |
| Data backup needed | no | Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 are local documentation/schema/contract work only. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| None | no | None | Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 introduce no app feature flags. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | Not applicable for Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, or Phase 06. | No web runtime behavior changed. |
| iOS | Not applicable for Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, or Phase 06. | No native runtime behavior changed and no native project folders are present. |
| Android | Not applicable for Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, or Phase 06. | No native runtime behavior changed and no native project folders are present. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Restore accepted source-contract docs if a bad edit lands locally. | AI Brain maintainers | Git diff, Phase 01 checker report, and local validation output. |
| Restore accepted role/tool-use contract docs if Phase 03 checker rejects the implementation. | AI Brain maintainers | Git diff, Phase 03 checker report, and local validation output. |
| Restore accepted loop/handoff/validation/acceptance contract docs if Phase 04 checker rejects the implementation. | AI Brain maintainers | Git diff, Phase 04 checker report, and local validation output. |
| Restore accepted escalation/orchestration readiness docs if Phase 05 checker rejects the implementation. | AI Brain maintainers | Git diff, Phase 05 checker report, and local validation output. |
| Restore accepted subagent delegation contract docs if Phase 05.5 checker rejects the implementation. | AI Brain maintainers | Git diff, Phase 05.5 checker report, and local validation output. |
| Restore accepted dynamic subagent policy docs if Phase 05.6 checker rejects the implementation. | AI Brain maintainers | Git diff, Phase 05.6 checker report, and local validation output. |
| Restore accepted final examples, validation, and handoff docs if Phase 06 checker rejects the implementation. | AI Brain maintainers | Git diff, Phase 06 checker report, and local validation output. |
| Regenerate AI Brain indexes after rollback. | AI Brain maintainers | `npm run brain:index`. |
| Recheck AI Brain health and diff hygiene. | AI Brain maintainers | `npm run brain:health`; `git diff --check`. |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | This document. |
| Data safety reviewed | no | No product data, persistence, database, auth, payment, or production data changes. |
| Release notes align with rollback notes | yes | `RELEASE_NOTES.md` documents no user-facing/runtime change and no current release readiness. |
