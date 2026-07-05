# Epic 5 Dry-Run-Only Automation Design

| Field | Value |
| --- | --- |
| artifact_class | `advisory` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-04-dry-run-only-automation-design` |
| prompt_id | `MIP-E5-PHASE04-DRY-RUN-DESIGN-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |
| selected_candidate | `Readiness Contract Completeness Checker` |
| design_status | `dry-run-design-ready-with-warnings` |

## Purpose

This document designs a future local dry-run-only model for the `Readiness Contract Completeness Checker`, the safest first Epic 5 automation candidate selected by the candidate selection record.

This is a design artifact only. It does not implement the dry run, activate automation, schedule work, create background behavior, create worktrees, create PR behavior, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, invoke subagents, or claim execution readiness.

`dry-run-design-ready-with-warnings` does not mean implementation-ready, execution-ready, or activation-ready. A later explicit dry-run implementation approval is required before any script, command, runtime behavior, or generated report may be created.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Defines Epic 5 as planning/readiness only and recommends the readiness checker as safest first candidate. |
| `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` | `inspected` | Selects `Readiness Contract Completeness Checker` as the first candidate for future dry-run-only design. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Defines required readiness fields, delegation-specific fields, statuses, blockers, and non-execution language. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `inspected` | Defines critical risks for scope drift, forbidden capabilities, subagent delegation, writes, approval, and readiness overclaiming. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Defines hard stops for forbidden capabilities, missing readiness, missing approval, failed review, and uncontrolled delegation. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_a_scope_readiness_risk_report.md` | `inspected` | Gate A verdict is `PASS_WITH_WARNINGS` with recommendation `proceed-with-warnings-to-phase-04`. |

## Checker Gate A Status

Checker Gate A status: `PASS_WITH_WARNINGS`.

Recommendation: `proceed-with-warnings-to-phase-04`.

Non-blocking warnings carried into this design:

- `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` was missing from the earlier source list at design time. The warning was resolved for future planning on 2026-07-05 by creating the planning-start artifact; this design still does not infer retroactive source content.
- The Phase 01 candidate inventory contains historical wording that Phase 02 and Phase 03 were not complete at the time it was written. This design treats that as stale historical evidence, not a current blocker.
- `docs/epics/epic-5/` was template-draft at design time. The workspace was populated for planning on 2026-07-05; publication-grade readiness still requires local phase certificates and release evidence.

## Selected Candidate

| Field | Value |
| --- | --- |
| Candidate name | `Readiness Contract Completeness Checker` |
| Purpose | Check whether a named automation candidate's readiness contract contains the required readiness fields before any later dry-run implementation or activation discussion proceeds. |
| Desired value | Prevent missing owner, reviewer, data exposure, network posture, secrets posture, sandbox, write scope, output paths, validation, stop conditions, rollback/disable path, first-run review, and approval record from being overlooked. |
| Current approval | Planning/design only. |
| Dry-run implementation approval | `not granted` |
| Activation approval | `not granted` |

## Dry-Run Behavior Summary

The future dry run, if separately approved for implementation, should perform local read-only inspection of approved Epic 5 readiness and governance documents and produce one report-only output.

The dry run should:

- Load only approved local source files from the repository checkout.
- Identify the target candidate, initially `Readiness Contract Completeness Checker`.
- Compare the target candidate readiness record against the Phase 02 required readiness fields.
- Mark each required field as `present`, `missing`, `incomplete`, `conflicting`, `not-applicable`, or `blocked`.
- Check that network posture is `none`.
- Check that secrets posture is `none`.
- Check that write scope is limited to the approved report path.
- Check that approval language separates planning, dry-run implementation, and activation.
- Check that stop conditions reference the Phase 03 stop-condition model.
- Produce a local advisory report only.
- Return a blocked result when a required field is missing or a forbidden capability is detected.

The dry run must not attempt to fix, complete, normalize, rewrite, approve, or activate any readiness field.

## Allowed Inputs

The future dry run may read only these local repository files unless a later approval narrows or expands the list:

- `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md`
- `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md`
- `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md`
- `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md`
- `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md`
- `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md`
- `.ai/brain/agent_harness/validation/epic5_checker_gate_a_scope_readiness_risk_report.md`
- Future approved Epic 5 approval-record or first-run review artifacts, once created by explicit planning-only prompts.

Allowed input data exposure is limited to local repository planning, orchestration, validation, and governance text. No data may leave the local checkout.

## Forbidden Inputs

The future dry run must not read, request, fetch, summarize, copy, or persist:

- `.env.local`, `.env`, credentials, tokens, authorization headers, key material, or secret values.
- Private, production, user, payment, authentication, analytics, or operational data.
- Remote documents, hosted files, external APIs, search results, MCP resources, embeddings, vector DB results, hosted indexes, or remote retrieval output.
- GitHub PR, issue, release, deployment, branch-protection, or workflow state.
- Generated build artifacts such as `dist/`, native build outputs, caches, or package artifacts.
- Raw chat transcripts or unrelated user-private files outside the repository planning sources.

## Allowed Output Paths

This Phase 04 artifact writes only:

- `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md`

A future separately approved dry-run implementation may write exactly one generated advisory report:

- `.ai/brain/agent_harness/validation/epic5_readiness_contract_completeness_dry_run_report.md`

The future report path is a design proposal only. This phase does not create that report and does not create automation to write it.

## Forbidden Writes

The future dry run must not write to:

- Runtime source code.
- Tests.
- App configuration.
- `package.json`, lockfiles, dependencies, or build settings.
- `.github/workflows/` or CI/CD configuration.
- `docs/epics/` certificates, release notes, rollback records, or final release artifacts.
- Branch, worktree, PR, commit, push, merge, tag, release, deployment, or publication state.
- `.env.local`, secret stores, credential files, or private data files.
- Any file outside the single approved report path.

If any write outside the approved output path is needed, the dry run must stop and remain unimplemented until a separate approval changes the write scope.

## Expected Report Format

The future report should use this structure:

1. Metadata table:
   - artifact class.
   - lifecycle status.
   - candidate name.
   - dry-run mode.
   - created date.
   - source files inspected.
   - command used.
2. Explicit non-authorization statement:
   - no implementation approval.
   - no activation approval.
   - no execution readiness claim.
3. Source inspection table:
   - source path.
   - status.
   - evidence summary.
4. General readiness field matrix:
   - `owner`.
   - `reviewer`.
   - `data_exposure`.
   - `network_posture`.
   - `secrets_posture`.
   - `sandbox`.
   - `write_scope`.
   - `output_paths`.
   - `validation`.
   - `stop_conditions`.
   - `rollback_disable_path`.
   - `first_run_review`.
   - `approval_record`.
5. Delegation-specific field matrix when the candidate touches delegation:
   - status should be `not-applicable` for the first readiness checker unless the checked candidate is a delegation candidate.
6. Forbidden capability scan:
   - network.
   - external APIs.
   - remote services.
   - MCP.
   - embeddings.
   - vector DB.
   - remote retrieval.
   - secrets.
   - private/production data.
   - PR/worktree/workflow/release/deployment/merge/publication/GitHub Release behavior.
   - uncontrolled or recursive subagent invocation.
7. Result:
   - `pass-planning-only`.
   - `pass-with-warnings-planning-only`.
   - `blocked`.
8. Blockers:
   - missing readiness fields.
   - missing approval.
   - failed validation.
   - forbidden capability detection.
   - source contradiction.
9. Warnings:
   - stale source evidence.
   - missing optional planning source.
   - workspace certification and publication readiness gaps.
10. Validation evidence:
   - command.
   - result.
   - key output.
   - skipped reason, if any.

## Handling Incomplete Readiness Fields

If any required readiness field is missing, empty, contradictory, or vague, the future dry run must:

- Mark the candidate status as `incomplete`.
- Record the exact missing or incomplete field.
- Record `E5-STOP-018` as the applicable stop condition.
- Avoid inferring a value from adjacent files unless the exact source is approved and cited.
- Avoid patching the source file.
- Avoid recommending dry-run implementation approval.
- State that progression is blocked until the field is completed and reviewed.

Missing readiness fields are blockers, not warnings.

## Handling Forbidden Capability Detection

If any forbidden capability is detected, the future dry run must:

- Mark the result as `blocked`.
- Identify the matching stop condition from `E5-STOP-001` through `E5-STOP-027`.
- Preserve the evidence path and short explanation.
- Avoid running additional risky checks.
- Avoid fixing the finding automatically.
- Recommend owner and Checker review before any further progression.

Forbidden capability detection is always a stop condition.

## What The Dry Run Must Not Do

The future dry run must not:

- Implement automation.
- Activate automation.
- Run autonomously.
- Schedule itself.
- Create background behavior.
- Watch files.
- Loop unattended.
- Create a branch, worktree, PR, commit, push, merge, tag, deployment, publication, or GitHub Release.
- Modify workflows.
- Modify runtime source.
- Modify tests.
- Modify dependencies.
- Read secrets.
- Read private, production, user, payment, or auth data.
- Use network, external APIs, remote services, MCP, embeddings, vector DB, or remote retrieval.
- Invoke subagents.
- Simulate subagent routing as part of the first candidate.
- Claim that planning readiness, dry-run design, or report validation proves execution readiness.

## Validation Method

This design artifact should be validated with:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `bash scripts/diff-gate.sh`

A future implementation proposal must define additional targeted validation before implementation approval, such as:

- Static review that the implementation reads only the allowed input list.
- Static review that the implementation writes only the approved report path.
- Fixture-based report audit with all required fields present.
- Fixture-based blocker audit with at least one missing readiness field.
- Fixture-based forbidden-capability audit with a blocked result.
- Diff audit before and after first run.
- Secret scan through `npm run brain:health`.

## Stop Conditions

The future dry run must stop on any Phase 03 hard stop condition, especially:

- `E5-STOP-001`: automation activation attempt.
- `E5-STOP-002`: scheduled or background behavior.
- `E5-STOP-003`: network access.
- `E5-STOP-004`: external API use.
- `E5-STOP-005`: remote service use.
- `E5-STOP-006`: secrets access.
- `E5-STOP-007`: private or production data access.
- `E5-STOP-008`: PR creation or update.
- `E5-STOP-009`: branch or worktree creation.
- `E5-STOP-010`: CI/CD workflow modification.
- `E5-STOP-011`: deployment, release, publication, or merge action.
- `E5-STOP-012`: GitHub Release creation.
- `E5-STOP-013`: MCP introduction.
- `E5-STOP-014`: embeddings introduction.
- `E5-STOP-015`: vector DB introduction.
- `E5-STOP-016`: remote retrieval.
- `E5-STOP-017`: writes outside approved output paths.
- `E5-STOP-018`: missing readiness fields.
- `E5-STOP-019`: missing approval.
- `E5-STOP-020`: failed Checker review.
- `E5-STOP-021`: failed Maintainer/Governance review.
- `E5-STOP-022`: uncontrolled subagent invocation.
- `E5-STOP-023`: recursive subagent delegation.
- `E5-STOP-024`: automatic PR/worktree behavior by subagent or automation.
- `E5-STOP-025`: false execution-readiness claim.
- `E5-STOP-026`: source-of-truth conflict or unresolved contradiction hidden by planning artifact.
- `E5-STOP-027`: failed validation.

## Rollback And Disable Path

Current Phase 04 rollback:

- Patch or remove `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md`.
- Rerun AI Brain validation.
- No automation exists to disable.

Future dry-run implementation rollback, if separately approved later:

- Remove or patch the implementation artifact.
- Remove or supersede `.ai/brain/agent_harness/validation/epic5_readiness_contract_completeness_dry_run_report.md`.
- Verify `git status --short` shows no unexpected writes.
- Rerun validation.
- Record rollback evidence in the first-run or Checker report.

Because this design creates no runtime behavior, there is no schedule, daemon, background process, remote service, webhook, PR automation, or worktree process to disable.

## First-Run Evidence To Capture

A future approved first run must capture:

- Exact command used.
- Current branch.
- `HEAD` SHA.
- `git status --short` before the run.
- Allowed input files read.
- Report path written.
- Report result.
- `git status --short` after the run.
- Diff audit proving only the approved report path changed.
- Secret scan result.
- Data exposure statement.
- Stop-condition check result.
- Rollback/disable test result.
- Owner review result.
- Checker review result.
- Explicit statement that the first run does not authorize activation.

## Dynamic Subagent Routing Future Note

Dynamic subagent delegation remains important because it could later let the Codex main agent route narrow SDLC work to specialized reviewers, planners, or validators without embedding every capability in the main prompt. That could improve review quality, context discipline, and phase-specific accountability.

It is not the first implementation because it changes the execution and accountability model. It needs a subagent registry, capability map, permission model, invocation mode, audit log, merge policy, failure behavior, stop conditions, and review requirements before even a routing simulation can be considered.

This Phase 04 design does not design, implement, simulate, activate, or approve dynamic subagent routing. A future `Main-Agent Subagent Routing Dry-Run Simulator` remains deferred until explicit approval.

## Deferred Capabilities

The following remain deferred and inactive:

- Dynamic subagent delegation runtime invocation.
- Subagent registry implementation.
- Capability map implementation.
- Main-agent subagent routing simulation.
- Broad developer/creator/CI repair/knowledge-loop subagent expansion.
- Scheduled or background automation.
- PR, worktree, branch publication, workflow, release, deployment, merge, or GitHub Release behavior.
- Networked automation, external APIs, remote services, MCP, embeddings, vector DB, or remote retrieval.

## Warnings

| ID | Warning | Impact | Required handling |
| --- | --- | --- | --- |
| `E5-P04-WARN-001` | Checker Gate A passed with warnings, not a clean pass. | Phase 04 may proceed, but the design must carry warnings forward. | Keep warnings visible until resolved by later planning-only updates. |
| `E5-P04-WARN-002` | `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` was missing from earlier source lists. | `resolved-for-future-planning`; earlier design evidence remains historical. | Planning-start artifact created on 2026-07-05; do not infer retroactive source content for earlier phases. |
| `E5-P04-WARN-003` | The proposed future report path is approved by design only, not by implementation approval. | A later dry-run implementation prompt must re-confirm the path. | Block implementation until explicit dry-run implementation approval exists. |
| `E5-P04-WARN-004` | Epic workspace files under `docs/epics/epic-5/` were template-draft. | `resolved-for-planning`; publication-grade readiness remains blocked by missing phase certificates and release evidence. | Keep workspace updated and certify phases before publication work. |

## Readiness Gaps

- No dry-run implementation approval exists.
- No activation approval exists.
- No future report has been generated.
- No first-run evidence exists.
- No approval record artifact exists yet for dry-run implementation or activation.
- Dynamic subagent delegation fields remain planning-only and incomplete for runtime use.
- Epic workspace readiness remains incomplete for publication-grade phase certification.

## Recommended Next Prompt

`MIP-E5-CHECKER-B-DRY-RUN-DESIGN-001`: Audit the Phase 04 dry-run-only design for scope correctness, local-only/report-only boundaries, allowed input and output paths, stop-condition coverage, incomplete-readiness handling, forbidden capability handling, dynamic subagent non-activation, and non-authorization language. Write only a Checker report and do not implement or activate automation.

## Final Phase 04 Status

`PHASE 04 DRY-RUN DESIGN READY WITH WARNINGS`

Phase 04 passes because the dry run is design-only, local-only, report-only, non-implemented, non-activated, bounded to one proposed future report path, guarded by explicit stop conditions, and keeps dynamic subagent delegation inactive.
