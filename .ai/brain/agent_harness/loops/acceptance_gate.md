# Acceptance Gate Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-acceptance-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local task, phase, checker, publication, merge, release, and GitHub Release readiness gates and language rules. |
| prompt | `MIP-E4-PHASE-04-IMPLEMENT` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

The acceptance gate prevents local task completion from being overread as broader readiness. Each readiness claim must name the exact gate passed and the gates not yet satisfied.

## Gate Layers

| Gate | Required evidence | Allows | Does not allow |
| --- | --- | --- | --- |
| Local task done | Goal satisfied, required files changed, direct source inspected, validation evidence current, blockers empty or explicitly out of scope, memory/workspace updated when required. | Mark the scoped local task complete. | Phase certification, push, PR update, merge, release, production/public/native readiness, or GitHub Release. |
| Phase acceptance | Phase acceptance criteria complete, phase docs updated, phase validation evidence present, Checker review passed or conditions accepted. | Prepare local phase certification when requested. | Publication without certificate check, merge, final release, production/public/native readiness, or GitHub Release. |
| Checker acceptance | Checker emits `checker_pass` or acceptable `checker_conditional_pass` with no blockers. | Local acceptance for the reviewed scope. | Certification, publication, merge, deployment, release, or source-of-truth promotion by itself. |
| Conditional pass | Conditions are bounded, non-blocking, recorded, assigned, and accepted by required owner. | Local acceptance with named limitations. | Any readiness claim contradicted by the condition. |
| Fail | Blocking findings exist, required validation failed/missing, source evidence is stale/contradictory, or scope is unsafe. | Rework or blocked status. | Acceptance. |
| PR/publication readiness | Local phase certificate `PASS`, `push_allowed=true`, blocking findings empty, certificate matches current `HEAD` rules, `scripts/check-phase-certificate.sh` passes, required preflight passes when applicable. | Push/update PR only when repository policy allows. | Merge, release, production/public/native readiness, or GitHub Release. |
| Merge readiness | Required GitHub checks, branch protection, remote Codex review, required human review, and PR policy pass. | Merge only under repository protected process. | Final release or GitHub Release by itself. |
| Release readiness | Epic complete, all phases certified, PR merged to `main`, final release certification `PASS`, release notes ready, rollback notes ready, required remote/native/operations evidence satisfied or explicitly not applicable. | Store final release certificate through required process and prepare release workflow when policy allows. | GitHub Release before final certificate exists on `main`. |
| GitHub Release | Final release certificate artifact exists on `main`, release workflow requirements pass, tag is new, release is from `main`, and repository policy allows release. | Create one GitHub Release for the fully certified epic. | Per-phase releases, uncertified releases, releases from feature branches, or inferred certification. |

## Local Task Done

Local task done requires:

- Objective satisfied.
- Allowed scope respected.
- Forbidden scope avoided.
- Required direct source reads completed.
- Generated/advisory output verified against source where used.
- Required validation passed or skipped with acceptable reason.
- Blockers resolved.
- Warnings recorded with follow-up.
- Handoff packet complete when required.
- Memory/index/epic workspace updates complete when required.
- Final answer narrows readiness language to the local task.

## Phase Acceptance

Phase acceptance requires:

- Phase files/components exist and match the accepted phase scope.
- Phase did not implement future phase work.
- Phase docs reflect implementation state without claiming certification unless a certificate exists and passes.
- Required validation evidence is recorded.
- Checker review is complete or the next step is explicitly a checker prompt.
- Local certificate remains `not-certified` until a valid phase certificate is created and checked.

## Checker Acceptance

Checker acceptance may be:

- `checker_pass`: no blocking issues, validation sufficient, source evidence current.
- `checker_conditional_pass`: no blocking issues, but bounded non-blocking conditions remain.
- `checker_fail`: one or more blockers require rework.

Checker acceptance is local review evidence. It does not override the epic branch policy, GitHub branch protection, remote checks, human review, final release certification, or release workflows.

## Source-Of-Truth Compliance

Acceptance requires source compliance:

- Canonical source wins for its own facts.
- Source code and tests win for shipped behavior and executable validation.
- Active epic workspace files win for active epic status until superseded by valid certificate, merge, or release evidence.
- Generated/advisory artifacts route attention but do not decide truth.
- Memory preserves durable context but does not override canonical source.
- Contradictions, gaps, stale evidence, weak evidence, missing metadata, and `TBD` remain visible unless resolved by owner-backed source evidence.

## Blockers And Warnings

Blockers stop acceptance. Warnings may pass only when they are:

- Non-blocking for the scoped done criteria.
- Explicitly recorded.
- Assigned follow-up.
- Not hiding security, source authority, validation, publication, merge, release, production, public, native, or GitHub Release risk.

If a warning affects readiness language, the readiness claim must be narrowed.

## Human Review Triggers

Human or Maintainer review is required when:

- `human_review_required=true` appears in source-aware output and affects the task.
- Security/privacy-sensitive data, secrets, credentials, auth headers, payment data, private user data, or production data may be involved.
- Publication, merge, release, production, public, native, or GitHub Release readiness is claimed.
- Required validation is unavailable and affects acceptance.
- Product, Business, Operations, Architecture, Design, Testing, or UX unresolved gaps would be resolved by assumption.
- Source authority is ambiguous.
- A phase certificate is stale, mismatched, missing, or mixed with source changes.
- Automation, scheduled/background agents, worktree orchestration, automatic PRs, remote services, external APIs, MCP, embeddings, or vector databases are proposed.

## Stop Conditions

Stop before acceptance when:

- The goal is missing or contradictory.
- Scope expands beyond approval.
- Required source cannot be inspected.
- Direct source conflicts with generated output.
- Required validation fails.
- Required validation is skipped and affects done criteria.
- Any blocker remains.
- Forbidden content appears in artifacts.
- A local pass is being used to claim remote, production, public, native, merge, release, or GitHub Release readiness.

## Stale Certificate Handling

A phase certificate is stale when:

- The certificate `head_sha` does not match the certified phase-work commit under repository rules.
- Source files changed after certification.
- The certificate commit contains mixed source changes.
- Required validation evidence is missing, outdated, or contradicted.
- The current `HEAD` does not satisfy `scripts/check-phase-certificate.sh <epic-id> <phase-number>`.

Stale certificates block push/PR update and must be regenerated after rework and validation.

## Readiness Language Rules

Use precise language:

- Say `local task complete` only for the scoped local task.
- Say `implemented-pending-checker` when implementation exists but checker/certificate is not complete.
- Say `not-certified` until a valid local certificate exists and passes.
- Say `publication not-ready` until certificate and publication preflight gates pass.
- Say `merge not-ready` until remote PR, branch protection, remote review, and required checks pass.
- Say `release not-ready` until final release certification passes and the final certificate exists on `main`.
- Say `GitHub Release not allowed` until the release workflow prerequisites are satisfied.

Do not say or imply that local validation equals production readiness, public readiness, native release readiness, PR readiness, merge readiness, final release readiness, or GitHub Release approval.

Generated/advisory artifacts are not canonical truth unless they are explicitly promoted through accepted source-of-truth governance.
