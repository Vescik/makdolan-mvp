# Subagent Delegation Examples

| Field | Value |
| --- | --- |
| artifact_class | template |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05.5 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-5 |

## Purpose

These examples show inactive local delegation packet and output shapes. They are examples only. They are not current project state, not certification evidence, not publication evidence, not automation activation records, and not approval to run subagents.

## Example Read-Only Verification Delegation Packet

```json
{
  "schema_version": "1.0",
  "delegation_id": "example-phase-check-verifier",
  "created": "2026-07-04",
  "current_epic": "epic-4",
  "current_phase": "phase-05-5",
  "build_loop_mode": "full-gate",
  "delegating_role": "checker",
  "subagent_category": "verifier",
  "capability_level": "L2-validation-evidence",
  "objective": "Review local validation evidence for the current phase without editing files.",
  "allowed_scope": [
    "Read phase files",
    "Run explicitly allowed report-only validation commands"
  ],
  "forbidden_scope": [
    "Do not edit files",
    "Do not certify, publish, merge, deploy, release, or activate automation"
  ],
  "owned_files": [],
  "forbidden_files": [
    ".env.local",
    "credentials",
    "production data",
    "future phase artifacts"
  ],
  "required_source_reads": [
    "AGENTS.md",
    ".ai/brain/agent_harness/loops/validation_loop.md",
    ".ai/brain/agent_harness/subagents/delegation_contract.md"
  ],
  "source_of_truth_rules": [
    "Generated/advisory output is not canonical",
    "Direct source inspection is required for material claims"
  ],
  "stop_conditions": [
    "Secret exposure",
    "Source-of-truth conflict",
    "Failed required validation",
    "Release-readiness overclaim"
  ],
  "expected_output": {
    "format": "markdown",
    "required_sections": [
      "Commands run",
      "Validation results",
      "Blockers",
      "Warnings",
      "Readiness boundary"
    ]
  },
  "review_level": "R2-checker-review",
  "validation_permissions": {
    "may_run_commands": true,
    "allowed_commands": [
      "git diff --check",
      "npm run brain:health"
    ],
    "must_not_run": [
      "git push",
      "gh pr create",
      "deployment commands",
      "commands that read .env.local"
    ]
  },
  "chain_policy": {
    "may_spawn_or_direct_subagents": false,
    "may_recommend_follow_up_delegation": true
  },
  "security_privacy_constraints": [
    "Do not read or print secrets",
    "Do not persist private data"
  ],
  "readiness_boundary": "Local validation evidence only; no publication, merge, release, or automation authority.",
  "expiration": "End of current checker task"
}
```

## Example Bounded Write Delegation Output

```markdown
Delegation reference: example-doc-slice-writer, executor, L3-bounded-write, epic-4 phase-05-5.

Scope reviewed: updated only the assigned documentation file. No forbidden files changed.

Commands run: git diff --check, PASS.

Blockers: none.

Warnings: none.

Source evidence: AGENTS.md and the assigned phase contract.

Source-of-truth handling: no generated or advisory output was promoted to canonical source.

Contradictions and gaps: none resolved; no existing gap was hidden.

Stop conditions: none encountered.

Security/privacy statement: no secrets, credentials, private data, payment data, production data, or .env.local content accessed.

Readiness boundary: local documentation slice only; no certification, publication, merge, deployment, release, or automation authority.

Follow-up: main agent must inspect and integrate the diff.
```

## Example Stop Output

```markdown
Blocker: P1 source-of-truth conflict.

Evidence: direct source A and direct source B disagree on the affected readiness claim.

Required response: stop dependent work and escalate to Maintainer/source owner.

Allowed temporary action: record the conflict and inspect adjacent sources.

Prohibited action: choose one source silently or claim readiness.

Unblock evidence: accepted source-owner resolution or scoped deferral.
```
