# Epic 5 Acceptance

## Definition Of Done

The epic is done only when every applicable item below is complete and supported by evidence.

- [ ] All approved scope in `EPIC.md` is complete.
- [ ] All phases in `PHASES.md` are complete.
- [ ] Every required phase has a local certificate with `PASS`.
- [ ] Required GitHub PR checks passed, if a PR is opened.
- [ ] Required remote Codex review passed, if configured for the PR.
- [ ] Required human review passed.
- [ ] Documentation is updated.
- [ ] Release notes are ready.
- [ ] Rollback notes are ready.
- [ ] Final release certificate has `PASS`.

## Epic 5 Planning Acceptance

| Requirement | Current status | Evidence |
| --- | --- | --- |
| Candidate planning completed | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md`; `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` |
| Safest first candidate recommended | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` |
| Readiness contract created | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` |
| Risk register and stop conditions created | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md`; `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` |
| Dry-run design created without implementation | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md` |
| First-run review model created | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_first_run_review_model.md` |
| Activation gate and approval template created | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md`; `.ai/brain/agent_harness/orchestration/epic5_approval_record_template.md` |
| Dynamic subagent delegation planned only | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` |
| Subagent runtime reliability planned only | `complete-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` |
| Warning analysis completed | `complete-for-planning` | `.ai/brain/agent_harness/validation/epic5_warning_analysis_report.md` |
| Final checker certification completed | `certified-with-warnings-for-planning` | `.ai/brain/agent_harness/validation/epic5_certification_report.md` |

## Required CI Checks

| Check | Required? | Current evidence |
| --- | --- | --- |
| `npm run typecheck` | before app/runtime source certification | Not run for planning-only docs in current warning analysis. |
| `npm run lint` | before app/runtime source certification | Not run for planning-only docs in current warning analysis. |
| `npm run test` | before app/runtime source certification | Not run for planning-only docs in current warning analysis. |
| `npm run build:web` | yes for web/app changes | Not applicable to current planning-only docs; no app behavior changed. |
| `npm run brain:health` | when AI Brain, governance, memory, or generated artifacts changed | Required for current warning analysis. |
| `npm run brain:index` | when AI Brain files are added or changed | Required for current warning analysis. |
| `git diff --check` | yes | Required for current warning analysis. |
| GitHub Actions required checks | before merge | Not run; no PR opened. |
| Remote Codex review | when configured | Not run; no PR opened. |

## Required Security Checks

| Check | Required? | Current evidence |
| --- | --- | --- |
| Security preflight reviewed | yes | `.ai/brain/governance/security-preflight.md` inspected during warning analysis. |
| No secrets committed | yes | Validate with `npm run brain:health` generated text secret scan. |
| Generated text secret scan | when AI Brain/docs/generated artifacts changed | Required for current warning analysis. |
| Auth/payment/database/release risk reviewed | when applicable | Not applicable; Epic 5 warning cleanup does not change product runtime, auth, payment, database, deployment, or release behavior. |
| Rollback/recovery reviewed | yes | `ROLLBACK.md` documents planning-artifact rollback boundaries. |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `active-draft` | Populated for Epic 5 planning. |
| `PHASES.md` | yes | `active-draft` | Tracks phases, gates, and blockers. |
| `ACCEPTANCE.md` | yes | `active-draft` | Tracks planning and certification criteria. |
| `RELEASE_NOTES.md` | yes | `active-draft` | Draft notes only; not release-ready. |
| `ROLLBACK.md` | yes | `active-draft` | Documents planning rollback. |
| `RISK_REGISTER.md` | yes | `active-draft` | Tracks active Epic 5 risks. |
| AI Brain memory update | when meaningful durable context changed | `pending-finalization` | Add after warning analysis is validated and stable. |

## Expected Blocking Warnings

These warnings are expected until later explicit approval exists:

- Missing dry-run implementation approval.
- Missing one-time dry-run execution approval.
- Missing autonomous activation approval.
- Missing first-run output.
- Dynamic subagent delegation remains incomplete and planning-only.
- Initial delegation mode remains disabled.
- No approved subagent registry exists.
- No approved capability map exists.
- No runtime permission enforcement exists.
- No routing or reliability fixture pack exists.
- Implementation subagents are deferred.
- Release/deployment subagents are forbidden/deferred.
- Automatic invocation remains future-only.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `planning-certified-with-warnings`; release not certified |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `not-decided` |
| Decision owner | AI Brain Maintainers |
