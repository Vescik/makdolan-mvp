# Epic 5 Rollback Plan

## Rollback Strategy

Epic 5 currently changes planning, governance, validation, and workspace documentation only. No product runtime behavior, database schema, feature flag, deployment, workflow, automation activation, subagent runtime invocation, or release behavior is changed.

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Warning analysis report is inaccurate. | Patch or remove `.ai/brain/agent_harness/validation/epic5_warning_analysis_report.md`; rerun AI Brain health and diff checks. | AI Brain Maintainers | Less than 30 minutes |
| Planning-start artifact introduces a contradiction. | Patch or remove `.ai/brain/agent_harness/orchestration/epic5_planning_start.md`; preserve historical checker reports. | AI Brain Maintainers | Less than 30 minutes |
| Epic workspace content conflicts with AI Brain artifacts. | Patch `docs/epics/epic-5/*` to align with canonical sources; do not alter approval blockers. | AI Brain Maintainers | Less than 30 minutes |
| Unexpected source/runtime file changes appear. | Stop, inspect `git status` and diffs, and revert only unintended own changes. | AI Brain Maintainers | Depends on diff size |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | Epic 5 warning cleanup does not add migrations or touch data stores. |
| Data repair or backfill reversal | no | No product data is changed. |
| Data backup needed | no | No database or production data access is used. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| None | no | Not applicable | No feature flags are added or changed. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | Not applicable | No web runtime or deployment change. |
| iOS | Not applicable | No native runtime change. |
| Android | Not applicable | No native runtime change. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Review all warning classifications before accepting future implementation work. | AI Brain Maintainers | `.ai/brain/agent_harness/validation/epic5_warning_analysis_report.md` |
| Preserve missing approval and disabled delegation blockers. | AI Brain Maintainers | `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md`; `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` |
| Re-run AI Brain validation after any planning artifact rollback. | AI Brain Maintainers | `npm run brain:health`; `git diff --check` |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | This document. |
| Data safety reviewed | yes | No database, production, private, or secret data is accessed. |
| Release notes align with rollback notes | yes | `RELEASE_NOTES.md` and this file both state no runtime/release behavior changed. |
