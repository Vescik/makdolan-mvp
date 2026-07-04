# RAL-3 Autonomous PR Lifecycle Dry-Run Example

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-autonomous-pr-lifecycle-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example output shape only; not current project state and not action authority. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-04-IMPLEMENT` |

## Command

```bash
npm run release:pr-plan -- --epic epic-4 --json
```

## Expected Use

This command builds a local dry-run plan for a future RAL-3 PR lifecycle. It consumes the Release Candidate Packet and produces planned actions only. It does not push, open PRs, call GitHub APIs, monitor live CI, merge, release, deploy, or access secrets.

## Example Result Shape

```json
{
  "plan_id": "ral3-pr-lifecycle-plan-epic-4-0000000000000000000000000000000000000000",
  "generated_at": "2026-07-04T10:00:00.000Z",
  "epic_id": "epic-4",
  "ral": "RAL-3",
  "dry_run": true,
  "source_packet": {
    "packet_id": "release-candidate-packet-epic-4-0000000000000000000000000000000000000000",
    "status": "usable",
    "blocker_count": 0,
    "warning_count": 3,
    "remote_actions_allowed": 0
  },
  "gate_assessment": {
    "verdict": "dry_run_pass",
    "preconditions": [
      {
        "name": "approval_profile",
        "status": "required_before_execution",
        "evidence": "No approval profile is consumed by this dry-run script; future execution requires explicit maintainer approval."
      }
    ]
  },
  "planned_actions": [
    {
      "action": "push_certified_epic_branch",
      "status": "planned",
      "executed": false,
      "minimum_ral": "RAL-3",
      "notes": [
        "Future remote action only after RAL-3 approval profile and PR lifecycle gate pass."
      ]
    },
    {
      "action": "open_or_update_epic_pr",
      "status": "planned",
      "executed": false,
      "minimum_ral": "RAL-3",
      "notes": [
        "Future remote action only; no PR command or GitHub API call is executed by this script."
      ]
    },
    {
      "action": "merge_pr",
      "status": "forbidden",
      "executed": false,
      "minimum_ral": "RAL-4",
      "notes": [
        "Merge exceeds RAL-3 and remains blocked by branch protection and human/remote gates."
      ]
    }
  ],
  "remote_actions_executed": false,
  "secrets_accessed": false
}
```

## Boundary Statement

RAL-3 planning can prepare future push, PR open/update, CI monitoring, and scoped CI repair actions. It cannot approve or execute merge, final certification, final certificate storage, GitHub Release, deployment, native release, production action, branch protection change, or secret access.
