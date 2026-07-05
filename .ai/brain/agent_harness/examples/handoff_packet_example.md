# Handoff Packet Example

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-handoff-packet-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example-only handoff packet. It is not current project state, certification evidence, publication evidence, merge evidence, release evidence, or automation authority. |
| prompt | `MIP-E4-PHASE-04-IMPLEMENT` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Example Packet

```json
{
  "id": "example-agent-harness-docs-handoff",
  "class": "handoff_packet",
  "status": "draft",
  "authority": "Example-only local handoff packet. Does not certify a phase, approve publication, approve merge, approve deployment, approve release, or authorize automation.",
  "owner_role": "Maker Agent",
  "created_at": "2026-07-03",
  "updated_at": "2026-07-03",
  "prompt_id": "EXAMPLE-PROMPT",
  "task_id": "example-docs-task",
  "objective": "Document a local Agent Harness contract without changing product runtime behavior.",
  "epic": "example-epic",
  "phase": "example-phase",
  "task_type": "implementation",
  "current_state": "maker_handoff_ready",
  "source_files_read": [
    {
      "path": ".ai/brain/agent_harness/README.md",
      "authority": "canonical",
      "reason": "Understand harness scope and local-only boundaries.",
      "evidence_summary": "Harness is local SDLC guidance and does not create product runtime AI or automation authority.",
      "last_read_at": "2026-07-03"
    }
  ],
  "generated_outputs_used": [
    {
      "path_or_command": "none",
      "class": "unknown",
      "used_for": "No generated output used in this example.",
      "limits": "Not applicable.",
      "direct_source_follow_up_required": false
    }
  ],
  "direct_source_inspection_follow_up": [
    {
      "source": ".ai/brain/governance/source-of-truth-map.md",
      "required": true,
      "status": "complete",
      "reason": "Confirm generated/advisory artifacts do not override canonical source."
    }
  ],
  "decisions_made": [
    {
      "decision": "Keep the example documentation-only and local.",
      "owner_role": "AI Brain maintainers",
      "source_evidence": [".ai/brain/agent_harness/README.md"],
      "status": "accepted_for_task"
    }
  ],
  "assumptions": [
    {
      "assumption": "No app runtime validation is needed for a documentation-only example.",
      "evidence": "No product source files are changed in this example.",
      "risk": "Could be overread if the changed files later include app runtime code.",
      "review_required": false
    }
  ],
  "assumptions_not_allowed": [
    {
      "assumption": "Local docs validation proves release readiness.",
      "reason": "Release readiness requires separate certification, remote, and policy gates.",
      "owner_role": "Release manager"
    }
  ],
  "files_changed": [
    {
      "path": ".ai/brain/agent_harness/example.md",
      "change_type": "added",
      "reason": "Example documentation for local Agent Harness usage.",
      "scope": "Documentation-only local harness example."
    }
  ],
  "commands_run": [
    {
      "command": "git diff --check",
      "result": "PASS",
      "key_output": "No whitespace errors.",
      "scope_covered": "Diff hygiene only.",
      "follow_up": "none",
      "timestamp": "2026-07-03"
    }
  ],
  "validation_evidence": [
    {
      "profile": "AI Brain governance",
      "command": "npm run brain:health",
      "result": "PASS",
      "key_output": "Example assumes health check passed after docs changes.",
      "scope_covered": "AI Brain text and governance health only; not product runtime or release readiness.",
      "follow_up": "none",
      "source_artifact": ".ai/brain/agent_harness/example.md",
      "owner_role": "Maker Agent",
      "timestamp": "2026-07-03"
    }
  ],
  "blockers": [],
  "warnings": [
    {
      "id": "example-warning-local-only",
      "severity": "info",
      "summary": "Local validation does not prove publication, merge, production, native, public, release, or GitHub Release readiness.",
      "source_evidence": [".ai/brain/agent_harness/loops/acceptance_gate.md"],
      "status": "open",
      "follow_up": "Use precise readiness language in final output."
    }
  ],
  "unresolved_contradictions": [],
  "unresolved_gaps": [],
  "weak_evidence": [],
  "stale_evidence": [],
  "risks": [
    {
      "id": "example-risk-overclaim",
      "summary": "Example evidence could be overread as current certification evidence.",
      "severity": "medium",
      "mitigation": "Metadata marks this file as template/example only.",
      "status": "mitigated"
    }
  ],
  "next_action": {
    "action": "Checker reviews the scoped local documentation task.",
    "owner_role": "Checker Agent",
    "status": "pending"
  },
  "stop_conditions": [
    {
      "condition": "A future phase, runtime behavior, automation, publication, merge, deployment, or release change is requested without approval.",
      "triggered": false,
      "required_action": "Stop and request explicit approval or a new goal."
    }
  ],
  "human_review_required": {
    "required": false,
    "reason": "Example is documentation-only and contains no secrets, private data, production data, release action, or automation.",
    "owner_role": "AI Brain maintainers"
  },
  "approval_requirements": [
    {
      "approval": "Release approval",
      "owner_role": "Release manager",
      "required_before": "Any release-readiness or GitHub Release claim.",
      "status": "not_required"
    }
  ],
  "handoff_acceptance_status": "not_reviewed",
  "metadata_missing": [],
  "forbidden_content_notice": "Do not include secrets, credentials, authorization headers, private user data, payment data, production data, raw transcripts without approval, or unnecessary full source dumps."
}
```

## Notes

- This example is intentionally generic and does not assert current project status.
- The example warning keeps local validation separate from certification, publication, merge, release, production, public, native, and GitHub Release readiness.
- Real packets must replace example values with actual source evidence, commands, validation results, blockers, warnings, and next action.
