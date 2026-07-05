# RAL-4 Merge Eligibility Example

## Purpose

This example shows the expected dry-run shape for RAL-4 merge eligibility assessment.

The checker must not merge, push, update PRs, dispatch workflows, create releases, deploy, access secrets, or change branch protection.

## Example Command

```bash
node scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --json
```

When a PR is known:

```bash
node scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --pr 123 --json
```

## Example Result Shape

```json
{
  "epic_id": "epic-4",
  "ral": "RAL-4",
  "dry_run": true,
  "source_branch": "epic/epic-4-agent-harness",
  "target_branch": "main",
  "pr": {
    "status": "present",
    "number": 123,
    "source_branch": "epic/epic-4-agent-harness",
    "target_branch": "main",
    "state": "OPEN",
    "is_draft": false
  },
  "branch_protection": {
    "status": "verified",
    "required_contexts": ["verify", "epic_pr_codex_gate"]
  },
  "eligibility": {
    "status": "not_proven",
    "merge_eligible": false,
    "reason": "Merge eligibility cannot be proven unless PR identity, branch protection, required checks, remote Codex gate, reviews, and local evidence are all verified."
  },
  "remote_actions_performed": false,
  "secrets_accessed": false
}
```

## Expected Blocked States

Merge eligibility is not proven when:

- No PR exists.
- Branch protection cannot be fetched.
- Required checks are missing, pending, failed, cancelled, skipped, or stale.
- `epic_pr_codex_gate` is missing or not successful when required.
- Required review evidence is missing or not approved.
- Local release evidence has blockers.

## Boundary

An `eligible` dry-run result is not a merge command and is not merge authorization by itself. A future RAL-4 execution phase and checker must pass before any merge action can be considered.
