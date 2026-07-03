# Epic 4 Release Notes

Use this file as the draft source for final GitHub Release notes only after Epic 4 receives final release certification.

## Summary

Epic 4 adds the local AI Brain Agent Harness contract layer. Phase 01 creates the foundation and source-boundary contract, Phase 02 adds goal/context intake contracts, and Phase 03 adds role contracts and tool-use boundaries. Maker/Checker loops, handoffs, validation gates, escalation, final certification, and Epic 5 readiness remain deferred to later approved phases.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| None | No product UI or runtime behavior changed. | Phase 01 is local AI Brain documentation/schema work only. |

## Developer-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| Agent Harness foundation | Provides local SDLC source-contract guidance for future agents. | `.ai/brain/agent_harness/README.md` |
| Shared harness metadata schema | Aligns future harness artifacts with Epic 3 source metadata. | `.ai/brain/agent_harness/HARNESS_SCHEMA.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml` |
| Source-boundary contract | Defines canonical/generated/advisory/memory/template/adapter/archive behavior and readiness boundaries. | `.ai/brain/agent_harness/source_boundaries.md` |
| Goal contract | Defines required fields for non-trivial agent task contracts. | `.ai/brain/agent_harness/contracts/goal_contract.md`; `.ai/brain/agent_harness/contracts/goal_contract.schema.json` |
| Epic 3 context intake contract | Defines safe use of `brain:search`, `brain:context`, and `brain:impact` outputs. | `.ai/brain/agent_harness/contracts/context_intake_contract.md`; `.ai/brain/agent_harness/contracts/epic3_context_intake_checklist.md` |
| Phase 02 examples | Demonstrates goal contract and context intake usage without defining current project state. | `.ai/brain/agent_harness/examples/goal_contract_example.md`; `.ai/brain/agent_harness/examples/context_intake_example.md` |
| Phase 02 checker-blocker fixes | Expands goal schema fields, full Epic 3 metadata preservation, and example coverage before Phase 02 recertification. | `.ai/brain/agent_harness/contracts/goal_contract.schema.json`; `.ai/brain/agent_harness/examples/` |
| Agent role contracts | Defines Maker, Checker, Maintainer, Planner, Reviewer, and future Orchestrator placeholder boundaries. | `.ai/brain/agent_harness/roles/` |
| Tool-use permission contracts | Defines conservative local-first operation permissions and subagent usage rules. | `.ai/brain/agent_harness/tool_use/` |
| Epic 4 workspace state | Tracks Phase 01, Phase 02, and Phase 03 implementation state without claiming certification or release readiness. | `docs/epics/epic-4/` |

## Breaking Changes

| Breaking change | Impact | Required action |
| --- | --- | --- |
| None known | None | None |

## Migration Notes

| Migration | Required? | Steps |
| --- | --- | --- |
| None known | no | None |

## Known Limitations

| Limitation | Impact | Follow-up |
| --- | --- | --- |
| Phase 01 foundation only for source boundaries | Role contracts, Maker/Checker loops, handoffs, validation gates, tool-use rules, escalation, and final certification are not part of the foundation files. | Preserve Phase 01 as foundation-only history while Phase 02 adds goal/context contracts. |
| Phase 02 only | Role contracts, tool-use matrix, Maker/Checker loops, handoff schemas, validation gates, escalation, orchestration readiness, final certification, and final Epic 5 handoff are not yet implemented. | Continue with Phase 03 only after Phase 02 checker/certification. |
| Phase 03 only | Maker/Checker loop contracts, handoff schemas, validation gates, escalation, orchestration readiness, final certification, and final Epic 5 handoff are not yet implemented. | Continue with Phase 04 only after Phase 03 checker/certification. |
| No automation | Epic 5 automation, scheduled/background agents, automatic PR creation, and worktree orchestration remain deferred. | Epic 5 only after explicit approval and certification. |
| No scale integrations | MCP, embeddings, vector databases, remote retrieval, and enterprise integrations remain deferred. | Epic 7 or later explicit approval. |

## Validation Summary

| Evidence | Result |
| --- | --- |
| JSON parse for `.ai/brain/agent_harness/contracts/goal_contract.schema.json` | PASS. |
| `npm --silent run brain:search -- "Epic 4 Agent Harness goal contract" --json` | PASS after blocker fixes; summarized output reported 8 results, 2 warnings, 5 contradictions, 5 gaps, and generated/advisory warning coverage. |
| `npm --silent run brain:context -- "Epic 4 Agent Harness context intake" --json --mode=maker --intent=planning --limit=5` | PASS after blocker fixes; summarized output reported 7 required reads, `safe_to_proceed=false`, `human_review_required=true`, 6 stop conditions, 5 warnings, 5 contradictions, and 5 gaps. |
| `npm run brain:index` | PASS, indexed 541 files across 100 directories. |
| `npm run brain:health` | PASS, 0 errors and 0 warnings. |
| `git diff --check` | PASS. |
| `bash scripts/diff-gate.sh` | PASS after blocker fixes, including typecheck, lint, tests, web build, web export smoke, and static accessibility smoke. |
| `npm --silent run brain:search -- "Epic 4 Agent Harness role contracts tool permissions" --json` | PASS; summarized output reported 8 results, 2 warnings, 5 contradictions, and 5 gaps. |
| `npm --silent run brain:context -- "Epic 4 Agent Harness role contracts" --json --mode=maker --intent=planning --limit=5` | PASS; summarized output reported 5 source records, 7 required reads, `safe_to_proceed=false`, `human_review_required=true`, 6 stop conditions, 5 warnings, 5 contradictions, and 5 gaps. |
| Phase 03 scope audit | PASS; intended role/tool-use files only, no runtime/package/script/workflow/domain/intelligence/build-artifact changes, and no Phase 04+ artifact filenames. |
| `npm run brain:index` | PASS, indexed 551 files across 102 directories. |
| `npm run brain:health` | PASS, 0 errors and 0 warnings. |
| `git diff --check` | PASS. |
| `bash scripts/diff-gate.sh` | PASS, including typecheck, lint, 28 Vitest tests, web build, web export smoke, and static accessibility smoke. |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Final release certificate has not passed and Phase 01/Phase 02/Phase 03 are not locally certified yet.` |
