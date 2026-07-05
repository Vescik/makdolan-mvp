# Epic 4 Release Notes

Use this file as the draft source for final GitHub Release notes only after Epic 4 receives final release certification.

## Summary

Epic 4 adds the local AI Brain Agent Harness contract layer. Phase 01 creates the foundation and source-boundary contract, Phase 02 adds goal/context intake contracts, Phase 03 adds role contracts and tool-use boundaries, Phase 04 adds Maker/Checker loops, handoff packet contracts, validation loop rules, acceptance gates, and examples, Phase 05 adds stop conditions, escalation, non-executing orchestration readiness, Epic 5 handoff requirements, automation boundaries, and an Agent Harness risk register, Phase 05.5 adds expanded but bounded local subagent capability and delegation contracts, Phase 05.6 adds temporary phase-local dynamic subagent creation policy, and Phase 06 adds final task-mode examples, local validation artifacts, and an Epic 5 planning handoff packet. Local Agent Harness certification is complete; release execution remains a separate post-merge gate.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| None | No product UI or runtime behavior changed. | Phase 01 through Phase 06 are local AI Brain documentation/schema/contract work only. |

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
| Maker/Checker loop contract | Defines local Maker/Checker states, responsibilities, handoff, rework, conditional pass, fail, acceptance, stop conditions, human review triggers, and source protections. | `.ai/brain/agent_harness/loops/maker_checker_loop.md` |
| Handoff packet contract and schema | Defines local handoff packet fields, stale handling, validation evidence, blocker/warning evidence, approval requirements, and forbidden content. | `.ai/brain/agent_harness/loops/handoff_packet_contract.md`; `.ai/brain/agent_harness/loops/handoff_packet.schema.json` |
| Validation loop contract | Defines validation profiles, result states, skipped check handling, expected failure handling, and governance/security/release/full-confidence rules. | `.ai/brain/agent_harness/loops/validation_loop.md` |
| Acceptance gate contract | Separates local task, phase, checker, publication, merge, release, and GitHub Release readiness language. | `.ai/brain/agent_harness/loops/acceptance_gate.md` |
| Phase 04 examples | Demonstrates Maker/Checker and handoff packet usage without defining current project state. | `.ai/brain/agent_harness/examples/maker_checker_example.md`; `.ai/brain/agent_harness/examples/handoff_packet_example.md` |
| Stop-condition contract | Defines hard stops, soft stops, human review triggers, source/contradiction/gap/stale/weak/security/automation/future-scope/validation/certificate/readiness stops. | `.ai/brain/agent_harness/escalation/stop_conditions.md` |
| Escalation matrix | Defines escalation trigger, severity, response, owner/reviewer role, unblock evidence, temporary action, prohibited action, handoff notation, and memory/update requirements. | `.ai/brain/agent_harness/escalation/escalation_matrix.md` |
| Orchestration readiness contract | Defines non-executing prerequisites for future scheduled agents, background scans, worktree orchestration, automatic PR creation, and automation gates. | `.ai/brain/agent_harness/orchestration/orchestration_readiness_contract.md` |
| Epic 5 handoff requirements | Defines what Phase 06 final handoff must include without creating the final handoff packet or activating automation. | `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md` |
| Automation boundary | Defines what Epic 4 may document, what Epic 4 must not execute, what Epic 5 owns, what Epic 7 owns, and escalation required before future activation. | `.ai/brain/agent_harness/orchestration/automation_boundary.md` |
| Agent Harness risk register | Tracks required risks around source authority, automation, readiness language, safety, scope creep, role/tool ambiguity, and future orchestration activation. | `.ai/brain/agent_harness/risk_register.md` |
| Subagent capability registry | Defines local subagent categories and default bounded capability levels. | `.ai/brain/agent_harness/subagents/subagent_registry.md`; `.ai/brain/agent_harness/subagents/subagent_capability_matrix.md` |
| Delegation contract and packet schema | Defines main-agent owned delegation packet requirements, lifecycle, source rules, validation permissions, and local-only readiness boundaries. | `.ai/brain/agent_harness/subagents/delegation_contract.md`; `.ai/brain/agent_harness/subagents/delegation_packet.schema.json` |
| Subagent output, review, chain, and escalation contracts | Defines required subagent output sections, R0-R5 review levels, no chain delegation, and subagent-specific escalation rules. | `.ai/brain/agent_harness/subagents/subagent_output_contract.md`; `.ai/brain/agent_harness/subagents/subagent_review_levels.md`; `.ai/brain/agent_harness/subagents/subagent_chain_policy.md`; `.ai/brain/agent_harness/subagents/subagent_escalation_rules.md` |
| Phase 05.5 examples | Demonstrates local delegation packet, bounded-write output, and stop output shapes without defining current project state or activation evidence. | `.ai/brain/agent_harness/subagents/subagent_examples.md` |
| Dynamic subagent creation policy | Defines proposal-gated, temporary, phase-local dynamic subagent profiles for real capability gaps, including expiry, Checker review, promotion path, source protections, and automation hard limits. | `.ai/brain/agent_harness/subagents/dynamic_subagent_policy.md` |
| Dynamic subagent proposal schema | Defines required machine-readable fields for dynamic profile proposals. | `.ai/brain/agent_harness/subagents/dynamic_subagent_proposal.schema.json` |
| Dynamic subagent examples | Demonstrates safe and invalid dynamic profile scenarios without defining current project state or activation evidence. | `.ai/brain/agent_harness/subagents/dynamic_subagent_examples.md` |
| Final task-mode examples | Demonstrates planning-only, Maker, Checker, validation-gate, and restricted task behavior without defining current project state or approval evidence. | `.ai/brain/agent_harness/examples/planning_only_example.md`; `.ai/brain/agent_harness/examples/maker_task_example.md`; `.ai/brain/agent_harness/examples/checker_review_example.md`; `.ai/brain/agent_harness/examples/validation_gate_example.md`; `.ai/brain/agent_harness/examples/restricted_task_example.md` |
| Final Agent Harness validation artifacts | Defines final local checklist and validation report for Epic 4 Agent Harness. | `.ai/brain/agent_harness/validation/` |
| Epic 5 planning handoff | Provides the final local handoff packet for Epic 5 planning without activating automation. | `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md` |
| Fractional and bundled phase certificate support | Allows local phase certificate tooling and the optional pre-push hook to recognize approved fractional phase slugs such as `phase-05-5`; allows a certificate-only evidence commit to contain multiple phase certificate JSON files for the same epic when fixing several certificate gates together. | `scripts/check-phase-certificate.sh`; `scripts/hooks/pre-push`; `docs/local-phase-certification.md` |
| Release-readiness aggregation | Adds local pre-release evidence aggregation that discovers expected phases from `PHASES.md`, supports fractional phase certificates, maps every phase to certificate evidence or blockers, and writes a release-readiness aggregation report without performing release actions. | `scripts/aggregate-epic-release-readiness.mjs`; `docs/epics/epic-4/certificates/release-readiness-aggregation-report.md`; `.github/workflows/final-epic-certification.yml` |
| Epic 4 workspace state | Tracks Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 local certification state without claiming publication, merge, final release, or GitHub Release readiness. | `docs/epics/epic-4/` |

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
| Phase 06 implementation scope | Phase 06 defines final examples, local validation artifacts, and an Epic 5 planning handoff only. It does not include final release certification, persistent agents, runtime agents, Epic 5 automation activation, or GitHub Release readiness. | Treat final local certification as Epic 5 planning readiness only, not automation or release authority. |
| Publication and release remain gated | Local phase certificates certify the Agent Harness contract package only. They do not approve publication, merge, final release, or GitHub Release creation. | Run the relevant local, remote, branch-protection, final-certification, and release gates before publication or release. |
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
| JSON parse for `.ai/brain/agent_harness/loops/handoff_packet.schema.json` | PASS. |
| Phase 04 required state audit | PASS; Maker/Checker loop contains all required state names. |
| Phase 04 handoff schema required-field audit | PASS; schema requires all prompt-required fields. |
| Phase 04 handoff example JSON parse | PASS. |
| `npm run brain:context:validate` | PASS; 5 context packet validation cases passed. |
| `npm run brain:impact:validate` | PASS; 10 impact analysis validation cases passed. |
| `npm run brain:health` | PASS after Phase 04 changes, 0 errors and 0 warnings. |
| `npm run brain:index` | PASS, indexed 560 files across 103 directories. |
| `git diff --check` | PASS after Phase 04 changes. |
| `bash scripts/diff-gate.sh` | PASS after Phase 04 changes, including typecheck, lint, 28 Vitest tests, web build, web export smoke, and static accessibility smoke. |
| Phase 04 scope audit | PASS; intended loop/example/workspace/memory/index files only, no runtime/package/dependency/script/workflow/domain/intelligence changes, and Phase 05/06/Epic 5 automation remains deferred. |
| Phase 05 required file audit | PASS; all required escalation, orchestration, and Agent Harness risk register files exist. |
| Phase 05 future artifact audit | PASS; no Phase 06 final handoff, final validation, final certification, or final example artifacts were created. |
| Phase 05 scope audit | PASS; no app runtime, package/dependency, script/tooling, workflow, domain, intelligence, deployment, release, remote, MCP, embedding, vector DB, scheduled/background, worktree orchestration, or automatic PR behavior changed. |
| `npm run brain:health` | PASS after Phase 05 changes, 0 errors and 0 warnings. |
| `npm run brain:index` | PASS after Phase 05 changes, indexed 568 files across 105 directories. |
| `git diff --check` | PASS after Phase 05 changes. |
| `bash scripts/diff-gate.sh` | PASS after Phase 05 changes, including typecheck, lint, 28 Vitest tests, web build, web export smoke, and static accessibility smoke. |
| `npm run brain:automation:check` | Skipped; Phase 05 created no automation activation record or activation example. |
| JSON parse for `.ai/brain/agent_harness/subagents/delegation_packet.schema.json` | PASS after Phase 05.5 changes. |
| Phase 05.5 required file audit | PASS; all ten required subagent contract files exist. |
| Phase 05.5 future/scope audit | PASS; no Phase 06 final artifacts, Epic 5 automation, remote services, MCP, embeddings, vector DB, app runtime, dependency, script, workflow, deployment, release, or PR behavior changed. |
| `npm run brain:health` | PASS after Phase 05.5 changes, 0 errors and 0 warnings. |
| `npm run brain:index` | PASS after Phase 05.5 changes, indexed 578 files across 106 directories. |
| `git diff --check` | PASS after Phase 05.5 changes. |
| `bash scripts/diff-gate.sh` | PASS after Phase 05.5 changes, including typecheck, lint, 28 Vitest tests, web build, web export smoke, and static accessibility smoke. |
| `bash -n scripts/check-phase-certificate.sh && bash -n scripts/hooks/pre-push && node --check scripts/check-epic-publication-readiness.mjs` | PASS after Phase 05.5 checker-finding fixes. |
| Temporary clean git fixture for `phase-05-5` certificate support | PASS; direct certificate checker accepted `05-5`, and the pre-push hook selected `phase-05-5-certificate.json` as later than `phase-05-certificate.json`. |
| JSON parse for `.ai/brain/agent_harness/subagents/dynamic_subagent_proposal.schema.json` | PASS after Phase 05.6 changes. |
| JSON parse for JSON examples in `.ai/brain/agent_harness/subagents/dynamic_subagent_examples.md` | PASS after Phase 05.6 changes; one JSON example block parsed. |
| Phase 05.6 required file audit | PASS; all three required dynamic subagent files exist. |
| Phase 05.6 future/scope audit | PASS; no Phase 06 final artifacts, Epic 5 automation, remote services, MCP, embeddings, vector DB, app runtime, dependency, workflow, deployment, release, or PR behavior changed. |
| `npm run brain:health` | PASS after Phase 05.6 changes, 0 errors and 0 warnings. |
| `npm run brain:index` | PASS after Phase 05.6 changes. |
| `git diff --check` | PASS after Phase 05.6 changes. |
| `bash scripts/diff-gate.sh` | PASS after Phase 05.6 changes, including typecheck, lint, tests, web build, web export smoke, and static accessibility smoke. |
| Phase 06 required file audit | PASS; required examples, validation files, and handoff packet exist. |
| Phase 06 example coverage audit | PASS; all five examples cover required task modes and safety topics without product/domain facts. |
| Phase 06 future/scope audit | PASS; no forbidden app runtime, package, script, workflow, native, Epic 2, or Epic 3 source-of-truth changes detected. |
| `npm run brain:health` | PASS after Phase 06 changes, 0 errors and 0 warnings. |
| `npm run brain:index` | PASS after Phase 06 changes. |
| `git diff --check` | PASS after Phase 06 changes. |
| `bash scripts/diff-gate.sh` | PASS after Phase 06 changes, including typecheck, lint, tests, web build, web export smoke, and static accessibility smoke. |
| `./scripts/check-phase-certificate.sh epic-4 phase-05-5` | PASS after bundled certificate evidence fixes. |
| `./scripts/check-phase-certificate.sh epic-4 phase-05-6` | PASS after bundled certificate evidence fixes. |
| `./scripts/check-phase-certificate.sh epic-4 phase-06` | PASS after bundled certificate evidence fixes. |
| `npm run epic:release-readiness -- --epic-id epic-4` | PASS; discovered 8 expected phases, mapped 8 certificates, detected fractional phases `phase-05-5` and `phase-05-6`, and wrote the aggregation report. |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Local Agent Harness certification is complete, but final release certification has not run on main after merge. Remote PR, merge, and release gates have not run.` |
