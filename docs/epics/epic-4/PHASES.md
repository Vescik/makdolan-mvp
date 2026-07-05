# Epic 4 Phases

Use this file to track phase planning, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `agent-harness-foundation` | Create the Agent Harness foundation and source contract layer. | `.ai/brain/agent_harness/README.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml`; `.ai/brain/agent_harness/source_boundaries.md`; Epic 4 workspace state | Foundation docs exist, preserve Epic 3 metadata/source boundaries, defer Epic 5/Epic 7, and do not implement later phases. | `npm run brain:index`; `npm run brain:health`; `git diff --check`; `bash scripts/diff-gate.sh` when required or full-gate review runs | `certificate-pass-local` | `not-opened` |
| `phase-02` | `goal-and-context-contracts` | Define goal contracts and Epic 3 context intake rules. | `.ai/brain/agent_harness/contracts/goal_contract.md`; `.ai/brain/agent_harness/contracts/goal_contract.schema.json`; `.ai/brain/agent_harness/contracts/context_intake_contract.md`; `.ai/brain/agent_harness/contracts/epic3_context_intake_checklist.md`; `.ai/brain/agent_harness/examples/goal_contract_example.md`; `.ai/brain/agent_harness/examples/context_intake_example.md` | Goal fields, task classification, scope, source reads, Epic 3 intake, validation, stop/review, memory, handoff, uncertainty, and direct source inspection rules are defined. | JSON parse; `brain:search --json`; `brain:context --json`; `npm run brain:index`; `npm run brain:health`; `git diff --check` | `certificate-pass-local` | `not-opened` |
| `phase-03` | `agent-role-contracts` | Define role contracts and tool-use boundaries. | `.ai/brain/agent_harness/roles/maker_agent.md`; `.ai/brain/agent_harness/roles/checker_agent.md`; `.ai/brain/agent_harness/roles/maintainer_agent.md`; `.ai/brain/agent_harness/roles/planner_agent.md`; `.ai/brain/agent_harness/roles/reviewer_agent.md`; `.ai/brain/agent_harness/roles/orchestrator_placeholder.md`; `.ai/brain/agent_harness/tool_use/permission_matrix.md`; `.ai/brain/agent_harness/tool_use/subagent_usage_rules.md` | Role contracts define responsibilities, inputs, allowed/prohibited actions, validation, stop/review triggers, and conservative local-first tool permissions without automation. | `brain:search --json`; `brain:context --json`; `npm run brain:index`; `npm run brain:health`; `git diff --check`; `bash scripts/diff-gate.sh` when required | `certificate-pass-local` | `not-opened` |
| `phase-04` | `maker-checker-loops` | Define Maker/Checker loops, handoffs, and validation gates. | `.ai/brain/agent_harness/loops/maker_checker_loop.md`; `.ai/brain/agent_harness/loops/handoff_packet_contract.md`; `.ai/brain/agent_harness/loops/handoff_packet.schema.json`; `.ai/brain/agent_harness/loops/validation_loop.md`; `.ai/brain/agent_harness/loops/acceptance_gate.md`; `.ai/brain/agent_harness/loops/README.md`; `.ai/brain/agent_harness/examples/maker_checker_example.md`; `.ai/brain/agent_harness/examples/handoff_packet_example.md` | Maker/Checker states, handoff packet requirements, validation profiles, acceptance gates, blocker/warning handling, stale evidence handling, and readiness language rules are defined without automation or release overclaims. | JSON parse; `brain:context:validate`; `brain:impact:validate`; `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` when required | `certificate-pass-local` | `not-opened` |
| `phase-05` | `escalation-orchestration-readiness` | Define escalation and Epic 5 readiness without automation. | `.ai/brain/agent_harness/escalation/stop_conditions.md`; `.ai/brain/agent_harness/escalation/escalation_matrix.md`; `.ai/brain/agent_harness/orchestration/orchestration_readiness_contract.md`; `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md`; `.ai/brain/agent_harness/orchestration/automation_boundary.md`; `.ai/brain/agent_harness/risk_register.md` | Stop conditions, escalation matrix, non-executing orchestration readiness, Epic 5 handoff requirements, automation boundary, and Agent Harness risk register are defined without activation. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` because Phase 05 changes automation/release-sensitive governance language | `certificate-pass-local` | `not-opened` |
| `phase-05-5` | `subagent-capability-delegation` | Define expanded but bounded local subagent capability and delegation contracts before final validation. | `.ai/brain/agent_harness/subagents/README.md`; `.ai/brain/agent_harness/subagents/subagent_registry.md`; `.ai/brain/agent_harness/subagents/subagent_capability_matrix.md`; `.ai/brain/agent_harness/subagents/delegation_contract.md`; `.ai/brain/agent_harness/subagents/delegation_packet.schema.json`; `.ai/brain/agent_harness/subagents/subagent_output_contract.md`; `.ai/brain/agent_harness/subagents/subagent_review_levels.md`; `.ai/brain/agent_harness/subagents/subagent_chain_policy.md`; `.ai/brain/agent_harness/subagents/subagent_escalation_rules.md`; `.ai/brain/agent_harness/subagents/subagent_examples.md` | Subagent categories, capability levels, delegation packet, output contract, review levels, chain policy, escalation rules, and examples expand local subagent usage while preserving phase scope, source authority, hard limits, and Epic 5 automation deferral. | JSON parse; required file audit; future/scope audit; `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` because Phase 05.5 changes delegation/automation-sensitive governance language | `certificate-pass-local` | `not-opened` |
| `phase-05-6` | `dynamic-subagent-creation-policy` | Define safe temporary phase-local dynamic subagent profile creation for real capability gaps. | `.ai/brain/agent_harness/subagents/dynamic_subagent_policy.md`; `.ai/brain/agent_harness/subagents/dynamic_subagent_proposal.schema.json`; `.ai/brain/agent_harness/subagents/dynamic_subagent_examples.md`; subagent README, registry, capability matrix, delegation, chain, and escalation references | Dynamic subagent profiles are proposal-gated, current-phase by default, expire by default, require Checker review, require Maintainer/Governance acceptance for promotion, inherit hard limits, and cannot activate future phases, future epics, Epic 5 automation, remote/MCP/embedding/vector behavior, secrets access, publication, deployment, or release behavior. | JSON parse; examples JSON parse; required file audit; future/scope audit; `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` because Phase 05.6 changes dynamic delegation and automation-sensitive governance language | `certificate-pass-local` | `not-opened` |
| `phase-06` | `examples-final-validation-handoff` | Add final Agent Harness task-mode examples, local validation artifacts, and Epic 5 planning handoff packet. | `.ai/brain/agent_harness/examples/planning_only_example.md`; `.ai/brain/agent_harness/examples/maker_task_example.md`; `.ai/brain/agent_harness/examples/checker_review_example.md`; `.ai/brain/agent_harness/examples/validation_gate_example.md`; `.ai/brain/agent_harness/examples/restricted_task_example.md`; `.ai/brain/agent_harness/validation/README.md`; `.ai/brain/agent_harness/validation/epic4_validation_checklist.md`; `.ai/brain/agent_harness/validation/epic4_final_validation_report.md`; `.ai/brain/agent_harness/handoff/README.md`; `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md` | Examples cover planning, Maker, Checker, validation-gate, and restricted modes; final validation and handoff preserve source authority, contradictions/gaps, local-readiness limits, Epic 5 automation deferral, and Epic 7 scale deferral. | Required file audit; example coverage audit; scope/future audit; `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` because Phase 06 is final full-gate governance/handoff work | `certificate-pass-local` | `not-opened` |

## phase-01-agent-harness-foundation

| Field | Value |
| --- | --- |
| Phase number | `phase-01` |
| Phase name | `agent-harness-foundation` |
| Goal | Create the Agent Harness foundation and source contract layer under `.ai/brain/agent_harness/`. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-01-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/README.md` | New foundation entrypoint. | Defines purpose, local SDLC boundary, Epic 3 relationship, deferrals, validation expectations, and stop conditions. |
| `.ai/brain/agent_harness/HARNESS_SCHEMA.md` | New human-readable shared metadata contract. | Aligns harness metadata with Epic 3 shared metadata. |
| `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml` | New machine-readable shared metadata contract. | Defines schema fields for future harness evidence. |
| `.ai/brain/agent_harness/source_boundaries.md` | New source-boundary contract. | Defines source authority, artifact class behavior, Epic 3 intake, contradiction/gap handling, and readiness boundaries. |
| `docs/epics/epic-4/` | Epic workspace updated from template state. | Tracks current Phase 01 implementation state without claiming certification. |

### Acceptance Criteria

- [x] Required Phase 01 Agent Harness files exist.
- [x] README states Agent Harness is local SDLC support, not product runtime AI.
- [x] README preserves Epic 5 and Epic 7 deferrals.
- [x] Harness schema defines shared metadata expectations aligned with Epic 3 shared metadata.
- [x] Source boundaries define canonical, generated, advisory, memory, template, adapter, and archive behavior where relevant.
- [x] Source boundaries require direct source inspection before implementation, approval, publication, release, or source-of-truth claims.
- [x] Contradictions, gaps, TBD, stale, weak, blocked, and unknown evidence remain visible.
- [x] Epic 3 `safe_to_proceed=false` and `human_review_required=true` conditions are preserved as stop/review conditions.
- [x] Generated/advisory artifacts are not promoted to canonical source of truth.
- [x] Phase 01 did not implement Phase 02 artifacts before Phase 02 approval; Phase 02 artifacts now exist under the separate Phase 02 section.
- [x] No Epic 5 automation, scheduled/background agents, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, or autonomous SDLC behavior is introduced.
- [x] Phase 01 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs, memory, or index-affecting changes. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `ruby -e 'require "yaml"; YAML.load_file(".ai/brain/agent_harness/HARNESS_SCHEMA.yaml")'` | yes | `PASS` | Required YAML parse sanity check for the new harness schema. |
| `bash scripts/diff-gate.sh` | yes for full-gate checker or canonical contract changes | `PASS` | Required before Phase 01 certification because the checker ran in full-gate mode and the harness files are draft canonical contracts. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-01-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-01-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-01-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 01 has local certificate evidence with `PASS`.
- Phase 01 remains local evidence only until publication and remote gates are run.
- Later Epic 4 phases are implemented under their separate phase sections; Phase 01 itself does not activate automation, publication, deployment, or release behavior.

## phase-02-goal-and-context-contracts

| Field | Value |
| --- | --- |
| Phase number | `phase-02` |
| Phase name | `goal-and-context-contracts` |
| Goal | Define required non-trivial task goal contracts and safe Epic 3 context intake rules. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-02-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/contracts/goal_contract.md` | New goal contract documentation. | Defines fields, task types, scope, source reads, validation, stop/review, memory, and handoff requirements. |
| `.ai/brain/agent_harness/contracts/goal_contract.schema.json` | New JSON schema for goal contracts. | Provides machine-readable shape for future goal contracts. |
| `.ai/brain/agent_harness/contracts/context_intake_contract.md` | New Epic 3 intake contract. | Defines when and how agents use search, context packets, and impact reports. |
| `.ai/brain/agent_harness/contracts/epic3_context_intake_checklist.md` | New checklist for applying the intake contract. | Preserves uncertainty, stop conditions, and direct source reads. |
| `.ai/brain/agent_harness/examples/goal_contract_example.md` | New Phase 02 example. | Template-class example only; not current project state. |
| `.ai/brain/agent_harness/examples/context_intake_example.md` | New Phase 02 example. | Template-class example only; not current project state. |

### Acceptance Criteria

- [x] Goal contract defines objective, done criteria, allowed scope, forbidden scope, required reads, validation commands, stop conditions, review requirement, memory requirement, and handoff requirement.
- [x] Goal contract classifies tasks as `planning-only`, `implementation`, `checker-only`, `validation-gate`, `release-sensitive`, or `restricted`.
- [x] Goal contract blocks scope expansion without explicit approval.
- [x] Context intake requires `brain:search --json` when source-aware evidence is needed.
- [x] Context intake requires Maker/Checker context packets for meaningful implementation or review work.
- [x] Context intake requires `brain:impact --json` for shared domain logic, navigation, persistence, API, CI, release, security, automation, broad AI Brain governance, or broad workflow changes.
- [x] Contracts require direct source inspection after generated Epic 3 output.
- [x] Contracts preserve contradictions, gaps, freshness, confidence, missing metadata, owner role, validation status, stale evidence, weak evidence, blocked evidence, unknowns, `safe_to_proceed=false`, and `human_review_required=true`.
- [x] Generated Epic 3 outputs remain advisory/generated and are not promoted to canonical source of truth.
- [x] No Phase 03, Phase 04, Phase 05, or Phase 06 artifacts are implemented beyond the two Phase 02 examples listed in the goal.
- [x] No Epic 5 automation, scheduled/background agents, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, or autonomous SDLC behavior is introduced.
- [x] Phase 02 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| JSON parse for `.ai/brain/agent_harness/contracts/goal_contract.schema.json` | yes | `PASS` | Required for the new schema. |
| `npm --silent run brain:search -- "Epic 4 Agent Harness goal contract" --json` | yes | `PASS` | Required Phase 02 intake validation. |
| `npm --silent run brain:context -- "Epic 4 Agent Harness context intake" --json --mode=maker --intent=planning --limit=5` | yes | `PASS` | Required Phase 02 context validation. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | conditional | `PASS` or skipped with reason | Required only if Phase 02 changes canonical governance or executable validation behavior. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-02-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-02-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-02-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 02 has local certificate evidence with `PASS`.
- Phase 02 remains local evidence only until publication and remote gates are run.
- Later Epic 4 phases are implemented under their separate phase sections; Phase 02 itself does not activate automation, publication, deployment, or release behavior.

## phase-03-agent-role-contracts

| Field | Value |
| --- | --- |
| Phase number | `phase-03` |
| Phase name | `agent-role-contracts` |
| Goal | Define Agent Harness role contracts and conservative local-first tool-use permissions. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-03-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/roles/README.md` | New role navigation entrypoint. | Lists Phase 03 role contracts and shared role requirements. |
| `.ai/brain/agent_harness/roles/maker_agent.md` | New Maker role contract. | Defines implementation responsibilities, source/context requirements, validation, stop conditions, memory, and handoff duties. |
| `.ai/brain/agent_harness/roles/checker_agent.md` | New Checker role contract. | Defines review inputs, evidence review, PASS/CONDITIONAL PASS/FAIL behavior, blocker/warning separation, and prohibited approvals. |
| `.ai/brain/agent_harness/roles/maintainer_agent.md` | New Maintainer role contract. | Defines memory, index, lifecycle, source classification, governance hygiene, and validation responsibilities. |
| `.ai/brain/agent_harness/roles/planner_agent.md` | New Planner role contract. | Defines planning inputs, phase decomposition, affected file mapping, validation matrix, risk, rollback, assumptions, and handoff. |
| `.ai/brain/agent_harness/roles/reviewer_agent.md` | New Reviewer role contract. | Defines independent correctness, platform, testing, security/privacy, release/build, accessibility, and evidence review priorities. |
| `.ai/brain/agent_harness/roles/orchestrator_placeholder.md` | New non-executing future placeholder. | Records Epic 5 prerequisites and explicitly grants no Epic 4 execution authority. |
| `.ai/brain/agent_harness/tool_use/README.md` | New tool-use navigation entrypoint. | Links permission matrix and subagent usage rules. |
| `.ai/brain/agent_harness/tool_use/permission_matrix.md` | New tool permission matrix. | Defines allowed, caution, restricted, and forbidden local operation categories by role. |
| `.ai/brain/agent_harness/tool_use/subagent_usage_rules.md` | New local subagent usage rules. | Aligns Phase 03 subagent rules with Makdolan build-loop subagent policy. |

### Acceptance Criteria

- [x] Maker Agent contract defines purpose, inputs, goal contract requirement, Epic 3 intake, source reads, allowed/prohibited actions, implementation boundaries, validation, contradictions/gaps, stop conditions, handoff, memory, and human review triggers.
- [x] Checker Agent contract defines source evidence review, diff/artifact review, validation evidence review, source-of-truth review, contradiction/gap review, stop-condition review, allowed outputs, PASS/CONDITIONAL PASS/FAIL behavior, blocker/warning separation, prohibited approvals, and human review triggers.
- [x] Maintainer Agent contract defines memory, index, lifecycle, source classification, governance hygiene, generated/advisory handling, product/runtime scope restrictions, secrets/privacy restrictions, validation, and handoff.
- [x] Planner Agent contract defines planning inputs, source inspection, phase decomposition, affected files, validation matrix, risk, rollback, assumptions, out-of-scope protections, and handoff.
- [x] Reviewer Agent contract defines correctness, platform regression, missing-test, security/privacy, release/build, accessibility, source-evidence, and generated/advisory caution.
- [x] Orchestrator placeholder is future Epic 5 only and grants no Epic 4 execution authority.
- [x] Permission matrix covers local source reads, search/index/context/impact commands, docs/contracts, source code, tests, scripts/tooling, governance, dependencies, git, subagents, network, secrets, deployment/release, destructive operations, automation, MCP, embeddings, and vector DB.
- [x] Subagent usage rules align with `.ai/brain/governance/build-loop-subagent-policy.md`.
- [x] Role/tool-use contracts preserve generated/advisory boundaries and require direct source inspection after Epic 3 output.
- [x] Contradictions, knowledge gaps, `TBD`, stale, weak, blocked, low-confidence, unknown, and missing-metadata evidence remain visible.
- [x] Local validation is not treated as production, release, merge, PR, native, or public readiness.
- [x] No Phase 04 loop/handoff/validation gate artifacts, Phase 05 escalation/orchestration artifacts, Phase 06 final artifacts, Epic 5 automation, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, or autonomous SDLC behavior is introduced.
- [x] Phase 03 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `npm --silent run brain:search -- "Epic 4 Agent Harness role contracts tool permissions" --json` | yes | `PASS` | Required Phase 03 source-aware retrieval validation. |
| `npm --silent run brain:context -- "Epic 4 Agent Harness role contracts" --json --mode=maker --intent=planning --limit=5` | yes | `PASS` | Required Phase 03 context validation. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | conditional | `PASS` or skipped with reason | Required if Phase 03 changes canonical governance, executable validation behavior, security policy, or automation policy. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-03-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-03-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-03-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 03 has local certificate evidence with `PASS`.
- Phase 03 remains local evidence only until publication and remote gates are run.
- Later Epic 4 phases are implemented under their separate phase sections; Phase 03 itself does not activate automation, publication, deployment, or release behavior.

## phase-04-maker-checker-loops

| Field | Value |
| --- | --- |
| Phase number | `phase-04` |
| Phase name | `maker-checker-loops` |
| Goal | Define local Maker/Checker loop, handoff packet, validation loop, and acceptance gate contracts. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-04-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/loops/README.md` | New loop navigation entrypoint. | Lists Phase 04 loop contracts and shared local-only rules. |
| `.ai/brain/agent_harness/loops/maker_checker_loop.md` | New Maker/Checker loop contract. | Defines required states, transitions, responsibilities, rework, conditional pass, fail, acceptance, stop conditions, human review triggers, subagent usage, and source protections. |
| `.ai/brain/agent_harness/loops/handoff_packet_contract.md` | New handoff packet contract. | Defines when packets are required, lifecycle triggers, stale handling, required fields, forbidden content, and approval requirements. |
| `.ai/brain/agent_harness/loops/handoff_packet.schema.json` | New handoff packet JSON schema. | Provides machine-readable required fields and result/status enums for local handoff packets. |
| `.ai/brain/agent_harness/loops/validation_loop.md` | New validation loop contract. | Defines validation profiles, evidence format, result states, skipped check behavior, expected failure behavior, and app/governance/security/release/full-confidence rules. |
| `.ai/brain/agent_harness/loops/acceptance_gate.md` | New acceptance gate contract. | Separates local task, phase, checker, publication, merge, release, and GitHub Release readiness. |
| `.ai/brain/agent_harness/examples/maker_checker_example.md` | New Phase 04 example. | Template-class example only; not current project state. |
| `.ai/brain/agent_harness/examples/handoff_packet_example.md` | New Phase 04 example. | Template-class example only; not current project state or certification evidence. |

### Acceptance Criteria

- [x] Maker/Checker loop defines states: `goal_defined`, `context_intake_complete`, `source_inspection_complete`, `maker_work_in_progress`, `maker_handoff_ready`, `checker_review_in_progress`, `checker_pass`, `checker_conditional_pass`, `checker_fail`, `maker_rework_required`, `maintainer_review_required`, `accepted`, and `blocked`.
- [x] Maker/Checker contract defines Maker, Checker, and Maintainer responsibilities.
- [x] Maker/Checker contract defines prerequisites, goal contract intake, context intake, direct source inspection, blocker/warning handling, rework, conditional pass, fail, final acceptance, stop conditions, human review triggers, subagent usage, and source-of-truth protections.
- [x] Handoff packet contract defines when packets are required, creation/update triggers, stale handling, acceptance status, required metadata, source evidence, generated output usage, direct source follow-up, decisions, assumptions, changed files, commands, validation evidence, contradictions, gaps, weak/stale evidence, risks, next actions, stop conditions, human approval requirements, and forbidden content.
- [x] Handoff packet schema includes all required Phase 04 fields and validates as JSON.
- [x] Validation loop defines evidence format, profiles, result states, skipped check behavior, expected failure behavior, follow-up, app behavior rules, governance rules, security rules, release rules, and full-confidence rules.
- [x] Acceptance gate defines local task done, phase acceptance, checker acceptance, conditional pass/fail, PR/publication readiness, merge readiness, release readiness, GitHub Release readiness, source-of-truth compliance, validation evidence expectations, blocker/warning separation, human review triggers, stop conditions, stale certificate handling, and readiness language rules.
- [x] Examples are template/example-only artifacts and do not invent product facts, certification evidence, release evidence, secrets, raw transcripts, or current project status.
- [x] Local validation is explicitly not production readiness, public readiness, native readiness, PR readiness, merge readiness, final release readiness, or GitHub Release approval.
- [x] Generated/advisory output remains non-canonical unless promoted through accepted source-of-truth governance.
- [x] No Phase 05 escalation/orchestration readiness artifacts, Phase 06 final examples/certification artifacts, Epic 5 automation, scheduled/background agents, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, new dependencies, push, PR, merge, deploy, or release behavior is introduced.
- [x] Phase 04 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| JSON parse for `.ai/brain/agent_harness/loops/handoff_packet.schema.json` | yes | `PASS` | Required for the new schema. |
| `npm run brain:context:validate` | yes if script exists | `PASS` | Required by Phase 04 prompt when available. |
| `npm run brain:impact:validate` | yes if script exists | `PASS` | Required by Phase 04 prompt when available. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | yes for Phase 04 | `PASS` | Phase 04 changes canonical workflow, validation, acceptance, and release-sensitive readiness language. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-04-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-04-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-04-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 04 has local certificate evidence with `PASS`.
- Phase 04 remains local evidence only until publication and remote gates are run.
- Later Epic 4 phases are implemented under their separate phase sections; Phase 04 itself does not activate automation, publication, deployment, or release behavior.

## phase-05-escalation-orchestration-readiness

| Field | Value |
| --- | --- |
| Phase number | `phase-05` |
| Phase name | `escalation-orchestration-readiness` |
| Goal | Define local stop conditions, escalation, and non-executing Epic 5 orchestration readiness boundaries. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-05-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/escalation/README.md` | New escalation navigation entrypoint. | Lists Phase 05 escalation contracts and shared local-only source/readiness rules. |
| `.ai/brain/agent_harness/escalation/stop_conditions.md` | New stop-condition contract. | Defines hard stops, soft stops, human review triggers, source/contradiction/gap/stale/weak/security/automation/future-scope/validation/certificate/readiness stops. |
| `.ai/brain/agent_harness/escalation/escalation_matrix.md` | New escalation matrix. | Defines categories, triggers, severity, required response, owner/reviewer role, unblock evidence, temporary action, prohibited action, handoff notation, and memory/update requirements. |
| `.ai/brain/agent_harness/orchestration/README.md` | New orchestration readiness navigation entrypoint. | States readiness is non-executing and separates Epic 4, Epic 5, and Epic 7 ownership. |
| `.ai/brain/agent_harness/orchestration/orchestration_readiness_contract.md` | New non-executing orchestration readiness contract. | Defines prerequisites for future scheduled agents, background scans, worktree orchestration, automatic PR creation, and automation gates. |
| `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md` | New Epic 5 handoff requirements. | Defines what Phase 06 final handoff must include without creating the final handoff packet. |
| `.ai/brain/agent_harness/orchestration/automation_boundary.md` | New automation boundary. | Forbids Epic 4 automation activation and defers autonomous SDLC to Epic 5 and scale infrastructure to Epic 7. |
| `.ai/brain/agent_harness/risk_register.md` | New Agent Harness risk register. | Tracks required source authority, automation, readiness, safety, scope, role/tool, and orchestration risks. |

### Acceptance Criteria

- [x] Stop conditions cover source conflicts, generated/canonical conflicts, contradictions, gaps, stale evidence, weak evidence, missing owners, security/privacy, secrets, private data, production data, payment/auth, destructive operations, dependency changes, CI/release/deployment, remote/MCP/embedding/vector scope, automation/scheduling/worktree/PR scope, future phase/epic scope, failed validation, stale certificates, and local-readiness overclaims.
- [x] Escalation matrix defines category, triggering condition, severity, required response, owner/reviewer role, evidence to unblock, allowed temporary action, prohibited action, required handoff notation, and memory/update requirement.
- [x] Orchestration readiness contract is non-executing.
- [x] Orchestration readiness contract defines prerequisites for future scheduled agents, background scans, worktree orchestration, automatic PR creation, and automation gates.
- [x] Automation boundary explicitly forbids Epic 4 automation activation.
- [x] Epic 5 handoff requirements are defined without creating the final Epic 5 handoff packet.
- [x] Agent Harness risk register includes required initial risks.
- [x] Generated/advisory outputs remain non-canonical and direct source inspection remains required.
- [x] Contradictions, knowledge gaps, `TBD`, stale, weak, blocked, unknown, and missing metadata/owner evidence remain visible.
- [x] Local validation is not treated as production, release, merge, PR, native, public, final release, or GitHub Release readiness.
- [x] Epic 5 autonomous SDLC automation and Epic 7 scale infrastructure remain deferred.
- [x] No Phase 06 final examples, final validation, final certification, final handoff packet, Epic 5 automation, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, dependencies, push, PR, merge, deploy, or release behavior is introduced.
- [x] Phase 05 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `npm run brain:automation:check` | conditional | `PASS` or skipped with reason | Required only if an automation activation example is created. Phase 05 creates no activation example. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | yes for Phase 05 | `PASS` | Phase 05 changes canonical automation, escalation, and release-sensitive readiness governance language. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-05-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-05-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-05-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 05 has local certificate evidence with `PASS`.
- Phase 05 remains local evidence only until publication and remote gates are run.
- Phase 05 defines readiness only; it does not execute orchestration or activate automation.
- Phase 06 final examples, final validation, and final Epic 5 handoff are implemented under the separate Phase 06 section. Phase 06 does not create final release certification or activate Epic 5 automation.

## phase-05-5-subagent-capability-delegation

| Field | Value |
| --- | --- |
| Phase number | `phase-05-5` |
| Display phase | `Epic 4 Phase 05.5` |
| Phase name | `subagent-capability-delegation` |
| Goal | Expand local subagent usage through bounded categories, capability levels, delegation rules, output contracts, review levels, chain policy, and hard limits before Phase 06 final validation. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-05-5-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/subagents/README.md` | New subagent contract navigation entrypoint. | Lists Phase 05.5 contracts and shared local-only boundaries. |
| `.ai/brain/agent_harness/subagents/subagent_registry.md` | New subagent category registry. | Defines discovery, planner, executor, verifier, checker, maintainer, release-readiness, security-safety, and governance categories. |
| `.ai/brain/agent_harness/subagents/subagent_capability_matrix.md` | New capability level matrix. | Defines levels from no subagent delegation through read-only, validation, bounded write, advisory review, maintainer hygiene, and restricted/forbidden work. |
| `.ai/brain/agent_harness/subagents/delegation_contract.md` | New delegation lifecycle contract. | Defines preconditions, packets, lifecycle states, responsibilities, bounded writes, forbidden delegation, and readiness boundaries. |
| `.ai/brain/agent_harness/subagents/delegation_packet.schema.json` | New delegation packet JSON schema. | Provides machine-readable required fields for local delegation packets. |
| `.ai/brain/agent_harness/subagents/subagent_output_contract.md` | New output contract. | Defines required subagent reporting sections, blocker/warning notation, prohibited output, and main-agent acceptance rules. |
| `.ai/brain/agent_harness/subagents/subagent_review_levels.md` | New review-level model. | Defines R0 through R5 review levels for how subagent outputs may be used. |
| `.ai/brain/agent_harness/subagents/subagent_chain_policy.md` | New chain-of-delegation policy. | Forbids subagents from spawning, commanding, scheduling, or continuing other subagents. |
| `.ai/brain/agent_harness/subagents/subagent_escalation_rules.md` | New subagent escalation rules. | Maps subagent findings to stop conditions, severity, evidence, and owner requirements. |
| `.ai/brain/agent_harness/subagents/subagent_examples.md` | New examples. | Template-class examples only; not current project state or activation evidence. |
| `.ai/brain/agent_harness/tool_use/` | Updated references. | Aligns Phase 03 tool-use permissions with Phase 05.5 contracts without weakening hard limits. |
| `.ai/brain/agent_harness/roles/` | Updated references. | Points roles to Phase 05.5 delegation contracts for any future local subagent use. |

### Acceptance Criteria

- [x] Phase 05.5 improves subagent capabilities by defining subagent categories and bounded capability levels.
- [x] Subagent autonomy remains phase-scoped and main-agent controlled.
- [x] Delegation requires explicit objective, allowed scope, forbidden scope, required source reads, expected output, review level, validation permission, and stop conditions.
- [x] Output contracts require source evidence, files reviewed or changed, validation evidence, blockers, warnings, assumptions, limits, and review needs.
- [x] Review levels define when output is informational, reusable, integration-ready after main-agent review, checker-only, escalation-required, or blocked.
- [x] Chain-of-delegation policy forbids subagents from spawning, commanding, scheduling, or continuing other subagents.
- [x] Source-of-truth protections remain intact, including direct source inspection and generated/advisory boundaries.
- [x] Contradictions, knowledge gaps, `TBD`, stale, weak, blocked, unknown, and missing metadata/owner evidence remain visible.
- [x] Hard limits remain intact for Epic 5 automation, scheduled/background agents, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, dependencies, push, PR, merge, deploy, release, secrets, private data, destructive operations, and future-phase/future-epic scope.
- [x] Phase 06 can use Phase 05.5 outputs to validate subagent delegation safety during final Epic 4 validation.
- [x] No Phase 06 final examples, final validation, final certification, final handoff packet, Epic 5 automation, autonomous SDLC behavior, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, dependencies, push, PR, merge, deploy, or release behavior is introduced.
- [x] Phase 05.5 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| JSON parse for `.ai/brain/agent_harness/subagents/delegation_packet.schema.json` | yes | `PASS` | Required for the new delegation packet schema. |
| Phase 05.5 required file audit | yes | `PASS` | Confirms all required subagent contract files exist. |
| Phase 05.5 future/scope audit | yes | `PASS` | Confirms no Phase 06 final artifacts, Epic 5 automation, remote services, MCP, embeddings, vector DB, app runtime, dependency, script, workflow, deployment, release, or PR behavior changed. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | yes for Phase 05.5 | `PASS` | Phase 05.5 changes delegation and automation-sensitive governance language. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-05-5-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-05-5-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-05-5-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 05.5 has local certificate evidence with `PASS`.
- Phase 05.5 remains local evidence only until publication and remote gates are run.
- Phase 05.5 expands local subagent contract guidance only; it does not execute orchestration, activate automation, create background work, or approve publication/release.
- Phase 06 final examples, final validation, final certification, and final Epic 5 handoff are implemented and locally certified. Final release certification remains deferred until the post-merge release-governance path.

## phase-05-6-dynamic-subagent-creation-policy

| Field | Value |
| --- | --- |
| Phase number | `phase-05-6` |
| Display phase | `Epic 4 Phase 05.6` |
| Phase name | `dynamic-subagent-creation-policy` |
| Goal | Define safe temporary phase-local dynamic subagent profile creation for real capability gaps while preserving existing hard limits. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-05-6-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/subagents/dynamic_subagent_policy.md` | New dynamic subagent creation policy. | Defines allowed/forbidden creation, capability gap requirement, phase-local lifecycle, default expiry, proposal-before-use, inputs/outputs, inherited hard limits, Checker review, promotion, reporting, source protection, contradiction/gap handling, automation boundary, and examples. |
| `.ai/brain/agent_harness/subagents/dynamic_subagent_proposal.schema.json` | New dynamic proposal JSON schema. | Provides machine-readable required fields for temporary dynamic subagent proposals. |
| `.ai/brain/agent_harness/subagents/dynamic_subagent_examples.md` | New inactive examples. | Shows safe and invalid dynamic profile scenarios without product facts, certification evidence, or automation activation. |
| `.ai/brain/agent_harness/subagents/README.md` | Updated navigation and shared rules. | Links Phase 05.6 files and explains temporary profile behavior. |
| `.ai/brain/agent_harness/subagents/subagent_registry.md` | Updated dynamic profile relationship. | Keeps dynamic profiles outside the permanent registry unless promoted through Checker and Maintainer/Governance acceptance. |
| `.ai/brain/agent_harness/subagents/subagent_capability_matrix.md` | Updated capability rules. | Defines default dynamic capability behavior and L6 hard stops. |
| `.ai/brain/agent_harness/subagents/delegation_contract.md` | Updated delegation rules. | Requires valid dynamic proposal before use and preserves registered carrier-category handling. |
| `.ai/brain/agent_harness/subagents/subagent_chain_policy.md` | Updated chain policy. | Confirms dynamic profiles cannot create child profiles, loops, queues, or follow-up work. |
| `.ai/brain/agent_harness/subagents/subagent_escalation_rules.md` | Updated escalation rules. | Adds dynamic proposal, promotion, and future-scope stop conditions. |
| `docs/epics/epic-4/` | Epic workspace updated. | Tracks Phase 05.6 implementation state without claiming certification, PR readiness, merge readiness, production readiness, final release readiness, or GitHub Release readiness. |

### Acceptance Criteria

- [x] `dynamic_subagent_policy.md` exists.
- [x] `dynamic_subagent_proposal.schema.json` exists.
- [x] `dynamic_subagent_examples.md` exists.
- [x] Policy allows dynamic subagent creation only for real capability gaps.
- [x] Policy requires current phase scope.
- [x] Policy defines default expiry.
- [x] Policy requires a dynamic subagent proposal before use.
- [x] Policy requires Checker review.
- [x] Policy defines Maintainer/Governance promotion path.
- [x] Policy inherits hard limits from subagent policy, tool-use matrix, escalation policy, and automation boundary.
- [x] Dynamic subagents cannot start future phases.
- [x] Dynamic subagents cannot implement future epics.
- [x] Dynamic subagents cannot activate Epic 5 automation.
- [x] Dynamic subagents cannot access secrets, private data, production data, payment data, or auth headers.
- [x] Dynamic subagents cannot push, create PRs, merge, deploy, or release.
- [x] Dynamic subagents cannot introduce remote services, external APIs, MCP, embeddings, or vector DB behavior.
- [x] Dynamic subagents cannot promote generated outputs to canonical source-of-truth.
- [x] Dynamic subagents cannot resolve contradictions by assumption.
- [x] Proposal schema parses as JSON.
- [x] Examples include valid and invalid dynamic subagent scenarios.
- [x] Phase 05.6 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| JSON parse for `.ai/brain/agent_harness/subagents/dynamic_subagent_proposal.schema.json` | yes | `PASS` | Required for the new dynamic proposal schema. |
| JSON parse for JSON examples in `.ai/brain/agent_harness/subagents/dynamic_subagent_examples.md` | yes | `PASS` | Required for inactive proposal examples that use JSON blocks. |
| Phase 05.6 required file audit | yes | `PASS` | Confirms the three required dynamic subagent files exist. |
| Phase 05.6 future/scope audit | yes | `PASS` | Confirms no Phase 06 final artifacts, Epic 5 automation, remote services, MCP, embeddings, vector DB, app runtime, dependency, workflow, deployment, release, or PR behavior changed. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | yes for Phase 05.6 | `PASS` | Phase 05.6 changes dynamic delegation and automation-sensitive governance language. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-05-6-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-05-6-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-05-6-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 05.6 has local certificate evidence with `PASS`.
- Phase 05.6 remains local evidence only until publication and remote gates are run.
- Phase 05.6 defines temporary, phase-local dynamic subagent profile policy only; it does not create persistent agents, autonomous runtime agents, background work, worktree orchestration, automatic PR behavior, remote services, MCP, embeddings, vector DB, deployment, release, publication, or Epic 5 automation.
- Phase 06 final examples, final validation, and final Epic 5 handoff are implemented under the separate Phase 06 section. Phase 06 does not create final release certification or activate Epic 5 automation.

## phase-06-examples-final-validation-handoff

| Field | Value |
| --- | --- |
| Phase number | `phase-06` |
| Display phase | `Epic 4 Phase 06` |
| Phase name | `examples-final-validation-handoff` |
| Goal | Add final Agent Harness task-mode examples, final local validation artifacts, and Epic 5 planning handoff packet without implementing automation. |
| Owner | `AI Brain maintainers` |
| Status | `certified-local` |
| Local certificate path | `certificates/phase-06-certificate.json` |
| GitHub PR URL | `not-opened` |

### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/examples/planning_only_example.md` | New planning-only task-mode example. | Template only; preserves source rules and local readiness boundaries. |
| `.ai/brain/agent_harness/examples/maker_task_example.md` | New Maker implementation task-mode example. | Template only; demonstrates goal, context, validation, handoff, and stop behavior. |
| `.ai/brain/agent_harness/examples/checker_review_example.md` | New Checker review task-mode example. | Template only; demonstrates blocker/warning and PASS/FAIL review behavior. |
| `.ai/brain/agent_harness/examples/validation_gate_example.md` | New validation-gate task-mode example. | Template only; demonstrates command evidence and skipped-check handling. |
| `.ai/brain/agent_harness/examples/restricted_task_example.md` | New restricted/security-sensitive task-mode example. | Template only; demonstrates stop-and-escalate behavior. |
| `.ai/brain/agent_harness/validation/README.md` | New validation navigation. | Local validation artifacts only. |
| `.ai/brain/agent_harness/validation/epic4_validation_checklist.md` | New final checklist. | Covers Phase 01 through Phase 06, source-of-truth compliance, advisory/generated boundaries, contradiction/gap visibility, Epic 5 non-implementation, and Epic 7 deferrals. |
| `.ai/brain/agent_harness/validation/epic4_final_validation_report.md` | New final local validation report. | Records files, commands, results, skipped checks, warnings, limitations, compliance, and local status. |
| `.ai/brain/agent_harness/handoff/README.md` | New handoff navigation. | Local handoff artifacts only. |
| `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md` | New Epic 5 planning handoff packet. | Handoff only; no automation activation. |
| `.ai/brain/agent_harness/README.md` | Updated final navigation/status. | Links final Phase 06 artifact directories without overclaiming readiness. |
| `docs/epics/epic-4/` | Epic workspace updated. | Tracks Phase 06 implementation state without claiming certification, PR readiness, merge readiness, production readiness, final release readiness, or GitHub Release readiness. |

### Acceptance Criteria

- [x] Required Phase 06 examples exist.
- [x] `epic4_validation_checklist.md` exists.
- [x] `epic4_final_validation_report.md` exists.
- [x] `epic5_handoff_packet.md` exists.
- [x] Examples cover planning-only, Maker, Checker, validation-gate, and restricted/security-sensitive scenarios.
- [x] Examples preserve source-of-truth rules.
- [x] Examples do not invent product facts.
- [x] Final validation report lists files, commands, results, skipped checks, warnings, and known limitations.
- [x] Final handoff states what Epic 5 may consume.
- [x] Final handoff states what remains forbidden without explicit approval.
- [x] Final handoff lists unresolved contradictions, gaps, and readiness risks.
- [x] Epic 5 automation is not implemented.
- [x] Epic 7 scale infrastructure remains deferred.
- [x] Local validation is not treated as production/release readiness.
- [x] Epic 2 and Epic 3 artifacts are not overwritten.
- [x] No scheduled/background/worktree/automatic PR behavior is introduced.
- [x] No remote/API/MCP/embedding/vector behavior is introduced.
- [x] Safe local checks pass.
- [x] Phase 06 local certificate has `PASS`.

### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| Phase 06 required file audit | yes | `PASS` | Confirms all required examples, validation files, and handoff packet exist. |
| Phase 06 example coverage audit | yes | `PASS` | Confirms examples cover required task modes and required safety topics. |
| Phase 06 future/scope audit | yes | `PASS` | Confirms no Epic 5 automation, Epic 7 scale, app runtime, dependency, workflow, deployment, release, or PR behavior changed. |
| `npm run brain:health` | yes | `PASS` | Required after AI Brain governance, memory, generated artifact, or docs changes. |
| `npm run brain:index` | yes | `PASS` | Required after AI Brain docs and index-affecting changes. |
| `git diff --check` | yes | `PASS` | Required for diff hygiene. |
| `bash scripts/diff-gate.sh` | yes for Phase 06 | `PASS` | Phase 06 is final full-gate Agent Harness governance, validation, and handoff work. |

### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certificate-pass-local` |
| Certificate path | `certificates/phase-06-certificate.json` |
| Certified HEAD SHA | See `certificates/phase-06-certificate.json` `head_sha`. |
| Verdict | `PASS` |
| Certified at | See `certificates/phase-06-certificate.json` `created_at`. |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 06 has local certificate evidence with `PASS`.
- Phase 06 remains local evidence only until publication and remote gates are run.
- Phase 06 validates and hands off the local Agent Harness contract set for Epic 5 planning only.
- Phase 06 does not implement Epic 5 automation, autonomous runtime agents, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, or app runtime behavior.
- Final release certification and GitHub Release readiness remain separate post-merge/release-governance gates.
