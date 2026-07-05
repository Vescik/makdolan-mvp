# Release Artifact Lifecycle Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-artifact-lifecycle-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines how Release Orchestrator classifies missing current and future release artifacts by lifecycle stage. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

Release Orchestrator must keep missing release artifacts visible without treating future-stage artifacts as current blockers too early.

This policy prevents local release-prep, release automation development, and RAL-3 PR lifecycle work from blocking on artifacts that are only supposed to exist after merge, final certification, certificate storage, GitHub Release creation, deployment, or post-release learning.

This policy does not authorize release execution. It does not create, infer, repair, or store missing release evidence.

## Lifecycle Stages

| Stage | Meaning |
| --- | --- |
| `local_development` | Local feature, governance, documentation, script, or evidence work before release prep. |
| `release_automation_development` | Local development of Release Orchestrator policies, gates, schemas, scripts, examples, and reports. |
| `local_release_prep` | Local release candidate preflight, packet generation, release notes/rollback/risk review, and readiness evidence gathering. |
| `ral3_pr_lifecycle` | Approved or dry-run PR lifecycle stage: push source branch, open/update PR, monitor checks, and scoped CI repair only when authorized. |
| `ral4_merge_gate` | Merge eligibility and merge gate stage. Merge remains blocked unless RAL-4 preconditions are proven. |
| `post_merge_final_certification` | Manual final certification workflow dispatch and result review after the epic is merged to `main`. |
| `final_certificate_storage` | Storing the final release certificate on `main` through the approved certificate-only PR path. |
| `github_release` | Git tag and GitHub Release creation after final certificate storage on `main`. |
| `deployment` | Deployment, native release, production release, environment verification, monitoring, and rollback execution stage. |
| `post_release_learning` | Post-release evidence review, memory, lessons learned, and follow-up planning. |

## Classification Values

| Classification | Meaning |
| --- | --- |
| `REQUIRED_NOW` | Artifact must exist or be proven for the current stage to proceed. |
| `EXPECTED_FUTURE_ARTIFACT` | Artifact is expected later and its absence must remain visible, but it is not a blocker for the current stage. |
| `POST_MERGE_GATE_ARTIFACT` | Artifact belongs after merge to `main` or depends on post-merge authority. It is not required before that gate. |
| `NOT_APPLICABLE` | Artifact is outside the current stage. |
| `BLOCKER_FOR_CURRENT_STAGE` | Missing, invalid, stale, or contradictory artifact blocks the current stage. |
| `BLOCKER_FOR_LATER_STAGE` | Artifact is not required now, but the later stage cannot proceed without it. |
| `UNKNOWN_REQUIRES_REVIEW` | Artifact state is ambiguous and requires maintainer/checker review before being used as evidence. |

## Artifact Matrix

| Artifact | local_development | release_automation_development | local_release_prep | ral3_pr_lifecycle | ral4_merge_gate | post_merge_final_certification | final_certificate_storage | github_release | deployment | post_release_learning |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Final certification artifact | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `BLOCKER_FOR_LATER_STAGE` | `EXPECTED_FUTURE_ARTIFACT` until workflow completes, then `REQUIRED_NOW` for result review | `REQUIRED_NOW` | `BLOCKER_FOR_LATER_STAGE` | `NOT_APPLICABLE` | `REQUIRED_NOW` only if reviewing final certification history |
| `certification_run_id` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `BLOCKER_FOR_LATER_STAGE` | `EXPECTED_FUTURE_ARTIFACT` until workflow starts, then `REQUIRED_NOW` | `REQUIRED_NOW` | `BLOCKER_FOR_LATER_STAGE` | `NOT_APPLICABLE` | `REQUIRED_NOW` only if tracing final certification history |
| `final-release-certificate.json` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `BLOCKER_FOR_LATER_STAGE` | `BLOCKER_FOR_LATER_STAGE` until storage | `EXPECTED_FUTURE_ARTIFACT` until storage PR is created, then `REQUIRED_NOW` for storage review | `BLOCKER_FOR_CURRENT_STAGE` if absent from `main` | `BLOCKER_FOR_LATER_STAGE` | `REQUIRED_NOW` only if reviewing release evidence |
| `codex/<epic>-final-certificate` remote branch | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `BLOCKER_FOR_LATER_STAGE` | `BLOCKER_FOR_LATER_STAGE` | `EXPECTED_FUTURE_ARTIFACT` before storage dispatch, then `REQUIRED_NOW` if workflow creates the branch | `NOT_APPLICABLE` after certificate PR merge | `NOT_APPLICABLE` | `REQUIRED_NOW` only if auditing storage workflow |
| Certificate-only PR | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `BLOCKER_FOR_LATER_STAGE` | `BLOCKER_FOR_LATER_STAGE` | `EXPECTED_FUTURE_ARTIFACT` before storage dispatch, then `REQUIRED_NOW` until merged | `NOT_APPLICABLE` after certificate is on `main` | `NOT_APPLICABLE` | `REQUIRED_NOW` only if auditing storage workflow |
| Epic merged to `origin/main` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `POST_MERGE_GATE_ARTIFACT` | `POST_MERGE_GATE_ARTIFACT` | `REQUIRED_NOW` for successful merge completion, absent PR/merge evidence is `BLOCKER_FOR_CURRENT_STAGE` | `BLOCKER_FOR_CURRENT_STAGE` if absent | `BLOCKER_FOR_CURRENT_STAGE` if absent | `BLOCKER_FOR_CURRENT_STAGE` if absent | `BLOCKER_FOR_LATER_STAGE` | `REQUIRED_NOW` only if reviewing completed release history |
| GitHub Release tag | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `EXPECTED_FUTURE_ARTIFACT` | `BLOCKER_FOR_LATER_STAGE` | `BLOCKER_FOR_LATER_STAGE` | `BLOCKER_FOR_LATER_STAGE` | `REQUIRED_NOW`; existing tag may be `BLOCKER_FOR_CURRENT_STAGE` | `BLOCKER_FOR_LATER_STAGE` | `REQUIRED_NOW` only if reviewing release history |
| Deployment evidence | `NOT_APPLICABLE` | `NOT_APPLICABLE` | `EXPECTED_FUTURE_ARTIFACT` | `NOT_APPLICABLE` | `NOT_APPLICABLE` | `NOT_APPLICABLE` | `NOT_APPLICABLE` | `BLOCKER_FOR_LATER_STAGE` | `REQUIRED_NOW` | `REQUIRED_NOW` only if deployment occurred |

## Stage Rules

### Release Automation Development

During `release_automation_development`, absence of final certification artifacts, certification run IDs, final certificates, final-certificate branches, certificate-only PRs, and epic-on-main evidence must be classified as `EXPECTED_FUTURE_ARTIFACT` or `POST_MERGE_GATE_ARTIFACT`, not current blockers.

These artifacts must still be visible in reports so later gates cannot miss them.

### Local Release Prep

During `local_release_prep`, the following absences are warnings or future-stage classifications, not blockers:

- final certification artifact
- `certification_run_id`
- `final-release-certificate.json`
- `codex/<epic>-final-certificate` remote branch
- certificate-only PR
- epic present on `origin/main`

Local release prep may block on local docs, expected phase discovery, phase certificates, local validation, source-of-truth contradictions, or release-readiness overclaims.

### RAL-3 PR Lifecycle

During `ral3_pr_lifecycle`, post-merge/final-release artifacts remain future artifacts. RAL-3 may block on branch, local gate, phase certificate, PR lifecycle, CI, approval profile, remote action logging, or scope-boundary failures. RAL-3 must not block merely because final certification or final certificate storage has not happened yet.

### RAL-4 Merge Gate

During `ral4_merge_gate`, PR identity, target branch, required checks, branch protection, review evidence, and merge authorization are current-stage evidence. Final certification artifacts and final certificate storage remain later-stage blockers, not merge-gate blockers.

### Post-Merge Final Certification

During `post_merge_final_certification`, the epic must be present on `main` and merge/main state must be clear. Missing merge/main state is a current-stage blocker.

The final certification artifact and `certification_run_id` are expected outputs of this stage. They become required for result review after the workflow starts or completes.

### Final Certificate Storage

During `final_certificate_storage`, missing final certification artifact or missing `certification_run_id` is a current-stage blocker. Missing `final-release-certificate.json` on `main` is expected before storage completes and must not be invented locally.

### GitHub Release

During `github_release`, missing `docs/epics/<epic-id>/certificates/final-release-certificate.json` on `main` is a current-stage blocker. Release notes and rollback notes are required. Existing tags/releases for the same version are blockers unless the workflow/policy explicitly supports idempotent review.

### Deployment

During `deployment`, deployment evidence, environment authority, monitoring, rollback, and production/native release approvals are current-stage evidence. GitHub Release alone is not deployment authorization.

## Reporting Contract

Release Orchestrator scripts and reports that inspect release artifacts should include:

- `lifecycle_stage`
- artifact name
- current observed status when known
- lifecycle classification
- whether it is a blocker for the current stage
- later gate where it becomes required
- note explaining why absence is or is not blocking now

Missing future artifacts must not be hidden or dropped from reports. They must be retained as warnings, future blockers, or explicit artifact classification entries.

## Hard Limits

- Do not invent `final-release-certificate.json`.
- Do not invent `certification_run_id`.
- Do not create `codex/<epic>-final-certificate` branches outside the approved storage workflow/path.
- Do not create certificate-only PRs outside the approved storage workflow/path.
- Do not create GitHub Releases before final certificate storage on `main`.
- Do not use local release-prep evidence as final certification, GitHub Release, deployment, production, or native release authority.
