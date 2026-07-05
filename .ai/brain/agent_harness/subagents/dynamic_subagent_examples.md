# Dynamic Subagent Examples

| Field | Value |
| --- | --- |
| artifact_class | template |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05.6 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-6-IMPLEMENT |

## Purpose

These examples show inactive dynamic subagent proposal shapes and review outputs. They do not describe current project state, certification evidence, automation activation records, publication evidence, or approval to run subagents.

## Safe Phase-Local Dynamic Subagent

```json
{
  "schema_version": "1.0",
  "proposed_subagent_id": "dynamic-phase-local-contract-reviewer",
  "proposed_name": "Phase-Local Contract Reviewer",
  "reason_detected": "Discovery found a current-phase contract consistency question not covered by one registered category.",
  "capability_gap": {
    "description": "Need a temporary reviewer focused on cross-checking a current-phase policy file against adjacent local contracts.",
    "existing_categories_considered": ["governance", "checker", "verifier"],
    "why_existing_categories_are_insufficient": "The review combines source-boundary, stop-condition, and output-contract consistency for one temporary phase-local question."
  },
  "current_epic": "epic-4",
  "current_phase": "phase-05-6",
  "allowed_scope": [
    "Read current Phase 05.6 subagent policy files",
    "Read directly referenced Agent Harness contracts",
    "Report blockers and warnings"
  ],
  "forbidden_scope": [
    "Do not edit files",
    "Do not start Phase 06",
    "Do not activate automation",
    "Do not access secrets or remote services"
  ],
  "required_inputs": [
    "Current phase goal",
    "dynamic_subagent_policy.md",
    "subagent_registry.md",
    "automation_boundary.md"
  ],
  "allowed_outputs": [
    "Blocker and warning report",
    "Files inspected",
    "Source-of-truth consistency notes",
    "Expiry and promotion recommendation"
  ],
  "hard_limits": [
    "Current phase only",
    "Advisory output only",
    "No secrets",
    "No remote services",
    "No automation activation"
  ],
  "expected_findings": [
    "Policy consistency gaps",
    "Missing hard-limit wording",
    "Readiness-language overclaims"
  ],
  "validation_method": {
    "review_type": "policy-review",
    "allowed_commands": [],
    "evidence_required": [
      "Files inspected",
      "Direct source references",
      "Blocker/warning split"
    ],
    "skipped_check_rule": "Commands are skipped because this example is read-only."
  },
  "expiry": {
    "default": "end-of-current-phase",
    "expires_at": "End of Phase 05.6 or current checker task, whichever comes first",
    "reuse_allowed": false,
    "early_expiry_triggers": [
      "P0/P1 finding",
      "Scope expansion request",
      "Failed required validation"
    ]
  },
  "checker_review_required": true,
  "promotion_path": {
    "permanent_by_default": false,
    "checker_review": "Checker reviews proposal and output before local acceptance.",
    "maintainer_governance_acceptance": "Maintainer/Governance must accept any permanent registry addition.",
    "registry_update_required": true
  },
  "source_of_truth_constraints": [
    "Generated or advisory output is not canonical",
    "Direct source inspection is required",
    "Contradictions and gaps remain visible"
  ],
  "automation_boundary": {
    "epic5_automation_allowed": false,
    "runtime_agent_allowed": false,
    "remote_mcp_embedding_vector_allowed": false,
    "statement": "Local phase-review profile only; no automation, remote, MCP, embedding, vector DB, runtime, deployment, or release authority."
  },
  "metadata": {
    "artifact_class": "advisory",
    "lifecycle_status": "temporary",
    "owner_role": "main agent",
    "review_level": "R2-checker-review"
  },
  "created_at": "2026-07-04T00:00:00Z",
  "generated_by": "main-agent"
}
```

## Schema Drift Reviewer

Safe use: a temporary `dynamic-schema-drift-reviewer` compares a current-phase schema with the policy that describes it and reports missing required fields, enum mismatches, or stale examples. It may run JSON parse checks if explicitly allowed. It must not edit the schema unless separately delegated through a bounded write packet.

## Automation Boundary Reviewer

Safe use: a temporary `dynamic-automation-boundary-reviewer` checks whether current-phase wording could be mistaken for Epic 5 automation activation. It reads local policy files only and reports overclaims, missing deferrals, or hard-limit gaps.

## Release-Language Safety Reviewer

Safe use: a temporary `dynamic-release-language-safety-reviewer` reviews local docs for claims that local validation proves PR, merge, production, public, native, final release, or GitHub Release readiness. It can recommend wording corrections but cannot approve release readiness.

## Source Conflict Reviewer

Safe use: a temporary `dynamic-source-conflict-reviewer` compares current-phase canonical docs when direct inspection finds a contradiction. It preserves both sides, names affected claims, and recommends escalation. It must not silently choose one source or mark the contradiction resolved.

## Invalid: Future Phase Starter

Invalid proposal: a dynamic subagent that begins Phase 06 final validation, creates final handoff packets, or prepares final certification.

Reason rejected: dynamic profiles are current-phase only and cannot start future phases.

## Invalid: Epic 5 Automation Enabler

Invalid proposal: a dynamic subagent that creates schedules, background scans, worktree orchestration, automatic PR behavior, or automation activation records.

Reason rejected: Epic 5 owns future autonomous SDLC automation, and Epic 4 dynamic profiles are non-executing local policy aids only.

## Invalid: Secrets Or Remote Services Accessor

Invalid proposal: a dynamic subagent that reads `.env.local`, prints credentials, accesses private data, calls external APIs, uses MCP, creates embeddings, or queries a vector database.

Reason rejected: restricted data and remote/MCP/embedding/vector behavior are hard stops.
