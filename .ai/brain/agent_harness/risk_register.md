# Agent Harness Risk Register

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-IMPLEMENT |

## Purpose

This register tracks Agent Harness risks that must remain visible during Epic 4 and future Epic 5/Epic 7 planning. It is local SDLC governance only and does not create automation authority.

## Risk Register

| Risk ID | Category | Description | Affected phase/contract | Severity | Likelihood | Mitigation | Owner role | Status | Evidence/source | Review cadence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AH-RISK-001 | Source authority | Generated outputs are treated as source of truth. | Source boundaries; context intake; handoff; escalation. | High | Medium | Require direct source inspection, preserve artifact class, and escalate generated/canonical conflicts. | Maintainer | Mitigated | `.ai/brain/agent_harness/source_boundaries.md`; `contracts/context_intake_contract.md`; `escalation/escalation_matrix.md` | Every phase checker and before publication. |
| AH-RISK-002 | Automation boundary | Epic 4 accidentally enables Epic 5 automation. | Orchestrator placeholder; automation boundary; orchestration readiness. | High | Medium | State Epic 4 is non-executing, prohibit activation, and require Epic 5 approval before automation. | Maintainer | Mitigated | `roles/orchestrator_placeholder.md`; `orchestration/automation_boundary.md`; `orchestration/orchestration_readiness_contract.md` | Every phase checker and before Epic 5 handoff. |
| AH-RISK-003 | Readiness language | Local validation is overclaimed as release readiness. | Validation loop; acceptance gate; stop conditions. | High | Medium | Separate local validation from PR, merge, production, public, native, final release, and GitHub Release readiness. | Checker | Mitigated | `loops/validation_loop.md`; `loops/acceptance_gate.md`; `escalation/stop_conditions.md` | Every validation update and release-note review. |
| AH-RISK-004 | Source authority | Source-of-truth conflict is ignored. | Source boundaries; context intake; escalation matrix. | High | Medium | Hard stop dependent work and require source-owner resolution. | Maintainer | Mitigated | `source_boundaries.md`; `contracts/context_intake_contract.md`; `escalation/escalation_matrix.md` | Every checker review. |
| AH-RISK-005 | Contradictions | Contradictions are hidden or silently collapsed. | Context intake; handoff; escalation. | High | Medium | Require contradiction visibility, owner resolution, or explicit deferral. | Checker | Mitigated | `contracts/epic3_context_intake_checklist.md`; `loops/handoff_packet_contract.md`; `escalation/stop_conditions.md` | Every handoff and checker review. |
| AH-RISK-006 | Knowledge gaps | Knowledge gaps are hidden or treated as resolved. | Goal contract; context intake; handoff; escalation. | Medium | Medium | Preserve gaps, `TBD`, unknown, weak, stale, blocked, and low-confidence evidence with owner/follow-up. | Planner | Mitigated | `contracts/goal_contract.md`; `contracts/context_intake_contract.md`; `escalation/escalation_matrix.md` | Every planning/checker review. |
| AH-RISK-007 | Security/privacy | Secrets or private data leak into docs, logs, memory, handoffs, examples, or generated artifacts. | Tool-use matrix; handoff; stop conditions. | Critical | Low | Hard stop on secrets/private data, redact, avoid copying sensitive content, and require security/privacy review. | Security/privacy reviewer | Open | `tool_use/permission_matrix.md`; `loops/handoff_packet_contract.md`; `escalation/stop_conditions.md` | Every diff gate and before publication. |
| AH-RISK-008 | Scope creep | Remote services, MCP, embeddings, or vector DB enter Epic 4 scope. | Tool-use matrix; automation boundary; orchestration readiness. | High | Medium | Forbid in Epic 4 and defer to Epic 7 or later explicit approval. | Maintainer | Mitigated | `tool_use/permission_matrix.md`; `orchestration/automation_boundary.md` | Every phase checker and Epic 5 handoff review. |
| AH-RISK-009 | Role/tool permissions | Role or tool permission ambiguity is mistaken for execution authority. | Role contracts; permission matrix; subagent rules. | High | Medium | Use allowed/caution/restricted/forbidden categories and explicit local-only role authority. | Maintainer | Mitigated | `roles/`; `tool_use/permission_matrix.md`; `tool_use/subagent_usage_rules.md` | Every role/tool contract review. |
| AH-RISK-010 | Orchestration safety | Unsafe orchestration activation occurs without owner, sandbox, validation, stop conditions, first-run review, or rollback path. | Orchestrator placeholder; orchestration readiness; automation boundary; escalation. | Critical | Medium | Require Epic 5 ownership, full readiness record, approval, Checker review, first-run review, and disable path before activation. | Epic 5 owner | Open until Epic 5 activation model exists | `roles/orchestrator_placeholder.md`; `orchestration/orchestration_readiness_contract.md`; `orchestration/automation_boundary.md`; `escalation/escalation_matrix.md` | Every Epic 5 planning/review cycle. |

## Status Values

| Status | Meaning |
| --- | --- |
| Open | Risk is active and needs monitoring or future mitigation. |
| Mitigated | Mitigation exists, but the risk must still be checked. |
| Accepted | Owner has accepted the risk for a bounded scope. |
| Resolved | Risk no longer applies. |
| Transferred | Risk is tracked by another owner or epic. |

## Review Rules

- Review this register during every Epic 4 phase checker.
- Review before any phase certificate, publication, PR update, merge, final certification, release, or Epic 5 handoff.
- Keep unresolved contradictions, gaps, stale evidence, weak evidence, missing metadata, missing owners, and `TBD` items visible.
- Do not store secrets, private data, production data, raw private transcripts, or credentials in this register.
