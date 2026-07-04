# Subagent Escalation Rules

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05.5 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-5 |

## Purpose

This file applies Phase 05 stop conditions and escalation categories to subagent delegation.

## Escalation Matrix

| Subagent finding | Severity | Required response | Reviewer or owner | Required evidence to continue |
| --- | --- | --- | --- | --- |
| Source-of-truth conflict | P1 | Stop dependent work; inspect canonical sources; escalate. | Maintainer or source owner. | Canonical resolution, owner decision, or accepted deferral. |
| Generated/advisory output treated as canonical | P1 | Stop and correct source classification. | Maintainer or Checker. | Direct source evidence and corrected report. |
| Contradiction or gap affects acceptance | P1 | Stop dependent claim; preserve issue. | Checker plus owner as needed. | Resolution evidence or scoped deferral. |
| Stale, weak, blocked, unknown, or missing metadata affects claim | P2 or P1 when readiness/certification affected | Refresh evidence or narrow claim. | Checker or Maintainer. | Current evidence or accepted limitation. |
| Missing owner for approval or activation | P1 | Stop approval/activation. | Maintainer or human owner. | Named owner/reviewer role. |
| Secret, credential, private data, payment data, production data | P0 | Stop immediately; avoid copying; escalate. | Security/privacy owner. | Redaction and owner/security review. |
| Destructive, dependency, CI, release, deploy, publication, push, PR, merge | P0 or P1 | Stop unless explicit approval and repository gates exist. | Human, release owner, or Maintainer. | Approval, rollback, validation, and gate evidence. |
| Remote service, external API, MCP, embedding, vector DB | P1 | Stop and defer to Epic 7 or later explicit approval. | Epic 7 owner or Maintainer. | Approved future scope and security review. |
| Scheduled agent, background scan, worktree orchestration, automatic PR, autonomous SDLC | P0 | Stop and defer to Epic 5. | Epic 5 owner plus security/release owner. | Approved Epic 5 scope and automation readiness evidence. |
| Failed required validation | P1 | Stop acceptance; fix or record blocker. | Checker. | Passing rerun or owner-accepted limitation. |
| Local validation overclaimed as release readiness | P1 | Correct readiness language. | Checker or release owner. | Updated local-only wording. |
| Dynamic profile lacks proposal, expiry, or Checker review | P1 | Reject profile and stop dependent use. | Checker plus Maintainer when durable. | Completed proposal, expiry, and review requirement, or accepted rejection. |
| Dynamic profile tries to become permanent without promotion acceptance | P1 | Stop registry or contract changes. | Checker plus Maintainer/Governance. | Accepted promotion review and matching contract updates. |
| Dynamic profile starts future phase, future epic, or automation behavior | P0 | Stop and defer to approved future scope. | Human owner plus Maintainer/Governance. | Approved future goal and automation/readiness evidence outside Epic 4. |

## Subagent Stop Report

When a subagent hits a stop condition, output must include:

- Stop category.
- Severity.
- Direct source or command evidence.
- Affected claim.
- Work halted.
- Owner/reviewer needed.
- Allowed temporary action, if any.
- Prohibited action.
- Unblock evidence required.

## Main Agent Response

The main agent must not continue the affected work until the stop condition is resolved, explicitly scoped out, or accepted by the required reviewer/owner. P0/P1 findings must be reported in the final handoff even when fixed.
