# SDLC Flow

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-sdlc-flow` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the AI Brain SDLC loop and phase expectations. |
| domain | SDLC workflow |
| created | 2026-06-26 |
| last_reviewed | 2026-06-28 |
| review_after | 2026-07-26 |

Makdolan uses this loop for every non-trivial task:

```text
DISCOVER -> PLAN -> EXECUTE -> VERIFY -> ITERATE
```

## Discover

Read the relevant product brief, architecture notes, issue or prompt, acceptance criteria, and existing code. Identify stack, affected files, tests, build targets, platform risks, and unknowns before proposing changes.

## Plan

Create a concise plan before editing. Include affected files, implementation steps, validation commands, platform impact, security/privacy notes, rollback path, and definition of done.

For Codex `/goal` work or multi-step manual loops, create a goal contract from `.ai/brain/loop-harness/goal-contract-template.md`. Use one of the specialized templates under `.ai/brain/templates/` when the work is a feature, refactor, bug fix, docs update, or test hardening task.

A valid goal contract must include:

- Objective.
- Done when criteria.
- Validation commands.
- Allowed scope.
- Forbidden scope.
- Stop conditions.
- Review requirement.
- Memory update requirement.

## Execute

Make focused changes only. Preserve existing naming and style. Do not change dependencies, CI, release settings, or architecture unless the plan explicitly requires it.

## Verify

Run the most relevant available checks. For app code, expect typecheck, tests, lint, and web build unless there is a clear reason to narrow the set. For docs-only changes, run file presence/content checks and whitespace validation, and explain skipped app checks.

Record validation evidence as command, result, key output or skipped reason, and follow-up. A task is not done until the evidence matches the goal contract.

For epic branch work, verification has two layers:

- Local phase certification controls whether Codex may push or update the GitHub PR. Use `docs/local-phase-certification.md` and `./scripts/check-phase-certificate.sh`.
- Remote GitHub checks control whether the PR may merge. Epic PRs targeting `main` must pass the `epic_pr_codex_gate` workflow check, which combines CI and deterministic phase certificate validation without OpenAI Codex PR review.
- Final release certification controls whether a maintainer may create a GitHub Release. Run the manual `final-epic-certification` workflow and require `final_epic_certification_gate` to pass.
- GitHub Release creation is a separate manual workflow. Run `create-github-release` only after final certification `PASS`; it must release from `main`, verify the final certificate is present on `main`, and refuse existing tags.

Local certificates are advisory publication gates. GitHub Actions, branch protection, and the remote Codex gate remain authoritative merge gates. Final certification is a release-readiness gate; it does not create the GitHub Release by itself.

## Iterate

Fix validation failures when feasible. Update tests and docs when behavior changes. Update AI Brain memory after meaningful changes, and update `knowledge-base/` only for durable product or architecture facts.

Before final response, review the goal contract:

- Done criteria satisfied.
- Allowed/forbidden scope respected.
- Stop conditions did not trigger or were resolved with user approval.
- Validation evidence recorded.
- Memory update completed or explicitly not needed.
