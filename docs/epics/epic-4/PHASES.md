# Epic 4 Phases

Use this file to track phase planning, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `agent-harness-foundation` | Create the Agent Harness foundation and source contract layer. | `.ai/brain/agent_harness/README.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml`; `.ai/brain/agent_harness/source_boundaries.md`; Epic 4 workspace state | Foundation docs exist, preserve Epic 3 metadata/source boundaries, defer Epic 5/Epic 7, and do not implement later phases. | `npm run brain:index`; `npm run brain:health`; `git diff --check`; `bash scripts/diff-gate.sh` when required or full-gate review runs | `not-certified` | `not-opened` |
| `phase-02` | `goal-and-context-contracts` | Define goal contracts and Epic 3 context intake rules. | `.ai/brain/agent_harness/contracts/goal_contract.md`; `.ai/brain/agent_harness/contracts/goal_contract.schema.json`; `.ai/brain/agent_harness/contracts/context_intake_contract.md`; `.ai/brain/agent_harness/contracts/epic3_context_intake_checklist.md`; `.ai/brain/agent_harness/examples/goal_contract_example.md`; `.ai/brain/agent_harness/examples/context_intake_example.md` | Goal fields, task classification, scope, source reads, Epic 3 intake, validation, stop/review, memory, handoff, uncertainty, and direct source inspection rules are defined. | JSON parse; `brain:search --json`; `brain:context --json`; `npm run brain:index`; `npm run brain:health`; `git diff --check` | `not-certified` | `not-opened` |
| `phase-03` | `agent-role-contracts` | Define role contracts and tool-use boundaries. | `.ai/brain/agent_harness/roles/maker_agent.md`; `.ai/brain/agent_harness/roles/checker_agent.md`; `.ai/brain/agent_harness/roles/maintainer_agent.md`; `.ai/brain/agent_harness/roles/planner_agent.md`; `.ai/brain/agent_harness/roles/reviewer_agent.md`; `.ai/brain/agent_harness/roles/orchestrator_placeholder.md`; `.ai/brain/agent_harness/tool_use/permission_matrix.md`; `.ai/brain/agent_harness/tool_use/subagent_usage_rules.md` | Role contracts define responsibilities, inputs, allowed/prohibited actions, validation, stop/review triggers, and conservative local-first tool permissions without automation. | `brain:search --json`; `brain:context --json`; `npm run brain:index`; `npm run brain:health`; `git diff --check`; `bash scripts/diff-gate.sh` when required | `not-certified` | `not-opened` |
| `phase-04` | `maker-checker-loops` | Define Maker/Checker loops, handoffs, and validation gates. | TBD | TBD | TBD | `not-started` | `not-opened` |
| `phase-05` | `escalation-orchestration-readiness` | Define escalation and Epic 5 readiness without automation. | TBD | TBD | TBD | `not-started` | `not-opened` |
| `phase-06` | `examples-final-certification` | Add examples and final Epic 4 certification readiness artifacts. | TBD | TBD | TBD | `not-started` | `not-opened` |

## phase-01-agent-harness-foundation

| Field | Value |
| --- | --- |
| Phase number | `phase-01` |
| Phase name | `agent-harness-foundation` |
| Goal | Create the Agent Harness foundation and source contract layer under `.ai/brain/agent_harness/`. |
| Owner | `AI Brain maintainers` |
| Status | `implemented-pending-checker` |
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
- [ ] Phase 01 local certificate has `PASS`.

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
| Status | `not-certified` |
| Certificate path | `certificates/phase-01-certificate.json` |
| Certified HEAD SHA | `none` |
| Verdict | `not-certified` |
| Certified at | `none` |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 01 has local implementation and checker-blocker remediation in progress.
- Phase 01 is not certified until a certificate is created, checked, and matched to the certified phase-work commit.
- Later Epic 4 phases remain planned and must not be implemented as part of Phase 01.

## phase-02-goal-and-context-contracts

| Field | Value |
| --- | --- |
| Phase number | `phase-02` |
| Phase name | `goal-and-context-contracts` |
| Goal | Define required non-trivial task goal contracts and safe Epic 3 context intake rules. |
| Owner | `AI Brain maintainers` |
| Status | `implemented-pending-checker` |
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
- [ ] Phase 02 local certificate has `PASS`.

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
| Status | `not-certified` |
| Certificate path | `certificates/phase-02-certificate.json` |
| Certified HEAD SHA | `none` |
| Verdict | `not-certified` |
| Certified at | `none` |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 02 has local implementation in progress and needs checker review.
- Phase 02 is not certified until a certificate is created, checked, and matched to the certified phase-work commit.
- Later Epic 4 phases remain planned and must not be implemented as part of Phase 02.

## phase-03-agent-role-contracts

| Field | Value |
| --- | --- |
| Phase number | `phase-03` |
| Phase name | `agent-role-contracts` |
| Goal | Define Agent Harness role contracts and conservative local-first tool-use permissions. |
| Owner | `AI Brain maintainers` |
| Status | `implemented-pending-checker` |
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
- [ ] Phase 03 local certificate has `PASS`.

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
| Status | `not-certified` |
| Certificate path | `certificates/phase-03-certificate.json` |
| Certified HEAD SHA | `none` |
| Verdict | `not-certified` |
| Certified at | `none` |

### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

### Phase Notes

- Phase 03 has local implementation in progress and needs checker review.
- Phase 03 is not certified until a certificate is created, checked, and matched to the certified phase-work commit.
- Later Epic 4 phases remain planned and must not be implemented as part of Phase 03.
