# Release Candidate Preflight Example

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-candidate-preflight-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example output shape only; not current project state. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-02-IMPLEMENT` |

## Command

```bash
npm run release:preflight -- --epic epic-4 --json
```

## Expected Use

This command creates a local, dry-run report. It may support future release candidate packet preparation, but it does not approve push, PR update, merge, final certification, GitHub Release creation, deployment, or native release.

## Example Result

```json
{
  "report_id": "release-candidate-preflight-epic-4-2026-07-04T10-00-00-000Z",
  "generated_at": "2026-07-04T10:00:00.000Z",
  "epic_id": "epic-4",
  "branch": "epic/epic-4-agent-harness",
  "target_branch": "main",
  "target_version": "v0.1.0",
  "ral": "RAL-1",
  "expected_phases": [
    "phase-01",
    "phase-02",
    "phase-03",
    "phase-04",
    "phase-05",
    "phase-05-5",
    "phase-05-6",
    "phase-06"
  ],
  "certificate_matrix": [
    {
      "phase": "phase-05-5",
      "certificate_path": "docs/epics/epic-4/certificates/phase-05-5-certificate.json",
      "status": "pass",
      "verdict": "PASS",
      "push_allowed": true,
      "head_sha": "0000000000000000000000000000000000000000",
      "notes": [
        "Local phase certificate evidence is coherent."
      ]
    }
  ],
  "docs_status": [
    {
      "path": "docs/epics/epic-4/PHASES.md",
      "status": "present",
      "notes": [
        "Present, non-empty, and no template placeholders detected."
      ]
    }
  ],
  "local_validation_status": {
    "status": "pass_with_warnings",
    "checks": [
      {
        "name": "final_certificate_classification",
        "status": "pass",
        "evidence": "docs/epics/epic-4/certificates/final-release-certificate.json: not_created_expected_post_merge_final_gate."
      }
    ],
    "notes": [
      "Preflight is local-only and report-only."
    ]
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
        "GitHub Release creation is not allowed by this local preflight."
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
    "final-release-certificate.json is not created yet; this is expected before the post-merge final certification/storage gate."
  ],
  "final_certificate_status": {
    "path": "docs/epics/epic-4/certificates/final-release-certificate.json",
    "status": "not_created_expected_post_merge_final_gate",
    "is_blocker": false,
    "notes": [
      "Final release certificate is absent as expected before post-merge final certification and storage.",
      "Absence is not a local preflight blocker and this script must not create or infer it."
    ]
  },
  "workflow_authority_notes": [
    "final-epic-certification.yml may emit final certification evidence but does not store a certificate on main or create a GitHub Release by itself."
  ],
  "remote_actions_performed": false,
  "suggested_next_actions": [
    "Run MIP-RELEASE-ORCHESTRATOR-PHASE-02-CHECKER."
  ],
  "metadata_missing": []
}
```

## Safety Notes

- `RAL-1` means local preparation only.
- `RAL-3` remains future PR lifecycle automation and is not activated by this example.
- Missing `final-release-certificate.json` is expected before the final post-merge gate.
- `remote_actions_performed` must remain `false`.
