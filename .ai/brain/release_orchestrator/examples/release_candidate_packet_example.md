# Release Candidate Packet Example

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-candidate-packet-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example output shape only; not current project state. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-03-IMPLEMENT` |

## Command

```bash
npm run release:candidate -- --epic epic-4 --json
```

## Expected Use

This command builds a local Release Candidate Packet from Phase 02 preflight evidence. It prepares structured evidence for future approved PR lifecycle planning, but it remains `RAL-1` and does not perform remote actions.

## Example Result Shape

```json
{
  "packet_id": "release-candidate-packet-epic-4-0000000000000000000000000000000000000000",
  "generated_at": "2026-07-04T10:00:00.000Z",
  "epic_id": "epic-4",
  "source_branch": "epic/epic-4-agent-harness",
  "target_branch": "main",
  "target_version": "v0.1.0",
  "ral": "RAL-1",
  "preflight_summary": {
    "status": "pass_with_warnings",
    "expected_phase_count": 8,
    "certificate_count": 8,
    "blocker_count": 0,
    "warning_count": 2,
    "remote_actions_performed": false,
    "final_certificate_status": "not_created_expected_post_merge_final_gate"
  },
  "readiness_boundaries": {
    "local_readiness": {
      "status": "ready_with_warnings",
      "authority": "Local Release Orchestrator preflight only.",
      "notes": [
        "This bucket covers local docs, expected phase discovery, and local phase certificate evidence only."
      ]
    },
    "pr_readiness": {
      "status": "not_ready",
      "authority": "docs/epic-branch-policy.md and PR gate policy.",
      "notes": [
        "Requires explicit approval, applicable RAL profile, local publication preflight, branch publication, and remote PR gates."
      ]
    },
    "merge_readiness": {
      "status": "not_assessed",
      "authority": "GitHub branch protection, required checks, remote Codex review, and required human review.",
      "notes": [
        "Local preflight cannot approve merge."
      ]
    },
    "final_certification_readiness": {
      "status": "not_ready",
      "authority": ".github/workflows/final-epic-certification.yml after merge to main.",
      "notes": [
        "The final certification gate is separate from local preflight and is not run here."
      ]
    },
    "github_release_readiness": {
      "status": "not_ready",
      "authority": ".github/workflows/create-github-release.yml and final certificate on main.",
      "notes": [
        "GitHub Release creation is not allowed by this local packet."
      ]
    },
    "deployment_readiness": {
      "status": "not_ready",
      "authority": "Deployment contract, environment approvals, smoke checks, rollback path, and explicit release/deployment authorization.",
      "notes": [
        "Deployment and native release are out of scope for this script."
      ]
    }
  },
  "blockers": [],
  "warnings": [
    "Working tree has uncommitted changes. This is allowed for dry-run reporting but must be resolved before publication or PR lifecycle actions.",
    "final-release-certificate.json is not created yet; this is expected before the post-merge final certification/storage gate."
  ],
  "remote_actions_allowed": [],
  "remote_actions_forbidden": [
    "git push",
    "open or update pull request",
    "merge",
    "dispatch final certification workflow",
    "create GitHub Release",
    "deploy web",
    "native release",
    "production action",
    "read or use secrets"
  ]
}
```

## Safety Notes

- `RAL-1` means local preparation only.
- `remote_actions_allowed` must remain empty.
- This packet does not authorize push, PR update, merge, final certification, GitHub Release, deployment, native release, production release, or public release.
- Missing `final-release-certificate.json` remains an expected post-merge/final-gate state before final certification.
