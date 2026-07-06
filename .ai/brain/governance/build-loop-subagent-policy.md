# Build-Loop Subagent Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-build-loop-subagent-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines when local subagents may be used during Makdolan build-loop, checker-gate, validation-gate, and full-gate tasks. |
| domain | AI Brain governance |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

Makdolan build-loop work often needs discovery, planning, execution, verification, and release-readiness review in one phase-scoped task. This policy grants standing, phase-scoped authorization for the main agent to invoke relevant local subagents when the user has already started a build-loop, checker-gate, validation-gate, full-gate, phase implementation, phase checker, or local certification task.

Epic 6 promotes autonomous subagent reasoning to the default project-wide posture. This policy now works with the project-wide activation profile and capability-lane approval profile. Subagents do not approve scope expansion, start future phases, publish branches, create releases, alter credentials, or override source-of-truth policy.

## Build-Loop Modes

| Mode | Meaning | Subagent authorization |
| --- | --- | --- |
| `manual` | Small, direct, docs-only, or explicitly user-controlled work. | D2P decision is still required for non-trivial work; do not invoke subagents unless useful or requested. |
| `phase-autonomous` | Active when the user starts an epic phase implementation/checker/certification task, invokes build-loop, or asks Codex to proceed through a phase-scoped goal. | The main agent may autonomously invoke relevant local subagents for discovery, planning, execution, verification, checker review, and release-readiness analysis within the approved phase scope. |
| `full-gate` | Active when running or preparing full local validation, checker-gate, validation-gate, diff-gate, release-readiness gate, or publication-readiness evidence. | The main agent may autonomously invoke verifier/checker/release-readiness subagents to parallelize local evidence gathering and review, while preserving all publication and release approvals. |
| `restricted-capability-lane` | Active when work touches secrets, credentials, auth, payment, production/private data, destructive operations, deployment, release execution, remote services, MCP, APIs, databases, embeddings, vector DB, CI credentials, or user says not to delegate. | Subagents and tools may be used only when the matching capability lane approves exact scope, tool identity, data posture, audit path, rollback path, and stop conditions. |

Default mode recommendations:

- Use `manual` for minor edits, narrow documentation corrections, direct answers, or user-controlled work.
- Use `phase-autonomous` for phase implementation, phase-scoped maker work, and phase-local certification preparation.
- Use `full-gate` for checker work, acceptance-gate review, validation-gate review, diff-gate evidence, release-readiness review, and publication-readiness evidence.
- Use `restricted-capability-lane` for high-risk work, narrow fixes touching sensitive areas, or any task involving secrets, credentials, access control, deployment, production policy, remote services, MCP, APIs, databases, embeddings, vector DB, or explicit no-delegation instructions.

## When Subagents May Be Used

In `phase-autonomous` or `full-gate` mode, local subagents may be used without repeated per-task permission when all conditions below are true:

1. The user has already authorized a phase-scoped build-loop, checker, validation, full-gate, or local certification task.
2. The delegated work stays inside the current approved phase, goal, or gate.
3. The delegated work is local-only or uses an approved capability lane for required MCP, API, database, retrieval, secrets-broker, multi-repo, PR, deployment, or release behavior.
4. The delegated role is relevant to the task, such as discovery, mapping, planning, bounded implementation in a disjoint file set, implementation review, schema validation, scripts/tooling validation, AI Brain governance validation, source-of-truth validation, checker validation, acceptance-gate validation, local test/check review, verification, or release-readiness analysis.
5. The main agent remains accountable for reading required policy, integrating results, validating the final diff, and reporting subagent usage.

Appropriate examples:

- Use a discovery subagent to map affected files while the main agent inspects canonical policy.
- Use a planner subagent to propose a verification matrix after discovery.
- Use an executor subagent for a bounded, disjoint implementation slice after the plan is clear.
- Use a verifier subagent to run or inspect local validation evidence while the main agent fixes issues.
- Use a schema or scripts/tooling validator to inspect local contracts, generated indexes, certificates, or command output.
- Use an AI Brain governance or source-of-truth validator to compare a diff with canonical governance before the main agent accepts it.
- Use a checker or acceptance-gate validator to identify blockers and warnings before publication readiness is claimed.
- Use a release-readiness subagent to review local gate evidence without publishing or releasing.

## Hard Limits

Subagents must not:

- Implement a future phase, Epic 4, or out-of-scope feature without explicit user approval.
- Change product runtime behavior during governance-only, checker-only, planning-only, or certification-only tasks.
- Use remote services, MCP, embeddings, vector databases, external APIs, databases, secrets, multi-repo writes, PR behavior, deployment, or release behavior without a matching capability-lane approval.
- Read, print, summarize, or persist `.env.local`, credentials, tokens, authorization headers, private user data, payment data, or production secrets.
- Push, create or update PRs, merge, deploy, create releases, change branch protection, rotate credentials, run migrations, or perform destructive operations without explicit approval and the applicable repository gates.
- Overwrite canonical source-of-truth artifacts with generated, advisory, or memory output.
- Treat context packs, impact reports, search results, review reports, or subagent summaries as source of truth.
- Make production, release, store, merge, or publication-readiness claims from local checks alone. Local checks may support readiness evidence, but remote gates, branch protection, release certification, and required human review remain authoritative where applicable.
- Bypass maker-checker review, phase certificates, `check-phase-certificate.sh`, GitHub checks, branch protection, remote Codex review, or required human review.
- Continue delegation when a subagent finds a P0/P1 issue, secret exposure, unsafe migration, release blocker, stale certificate, or source-of-truth conflict.

## Escalation Requirements

Escalate to the user before delegating or continuing when:

- The task would leave the current phase, goal, gate, or allowed file set.
- The delegation would modify governance beyond the current task or change source-of-truth ownership.
- The delegation would change canonical roadmap, product, architecture, release, security, or validation decisions.
- The delegation needs restricted data, secrets, `.env.local`, credentials, private user data, payment data, production data, or remote access.
- A subagent recommends new infrastructure, runtime dependencies, dependency changes, CI/release setting changes, deployment, publication, credential work, database migration, auth/payment implementation, MCP, embeddings, vector DB, external APIs, or future phase work.
- A subagent proposes marking unresolved contradictions as resolved, changing canonical status, or promoting generated summaries, generated indexes, context packs, memory, search results, or review reports to canonical source-of-truth status.
- A subagent result conflicts with canonical governance, product, architecture, validation, security, release, or active epic workspace sources.
- The user explicitly requests manual mode, no subagents, no delegation, or review before proceeding.

Escalation should state the requested expansion, why it is needed, the files or systems affected, validation impact, and the safe fallback if approval is not granted.

## Reporting Requirements

When subagents are used, the final response or phase/checker report must include:

- Mode used: `phase-autonomous` or `full-gate`.
- Subagent roles used and why each was relevant.
- Inputs reviewed by each subagent.
- Delegated scope and owned files or questions.
- Summary of useful findings, patches, blockers, and warnings created by each subagent.
- How the main agent verified or integrated the results.
- Impact on implementation, documentation, validation, or acceptance-gate outcome.
- Any rejected, ignored, or superseded subagent recommendations.
- Confirmation that hard limits were preserved.
- Capability lanes used, blocked, or deferred.

If subagents were available but not used during a major build-loop or full-gate task, report the reason, such as a tiny scope, no disjoint work, tool/runtime restriction, or restricted mode.

## Prompt Envelope Compatibility

Makdolan prompt-envelope fields remain the expected format for phase and governance prompts: `PROMPT ID`, `PROMPT NAME`, `ROLE`, `MISSION`, `CONTEXT`, `INPUTS`, `OPERATING RULES`, `TASKS`, `OUTPUT CONTRACT`, and `ACCEPTANCE GATE`.

A canonical standalone prompt convention document is still `TBD`. Until one exists, this policy does not invent additional prompt-envelope fields.

## Validation

Changes to this policy are AI Brain governance changes. Validate with:

```bash
npm run brain:index
npm run brain:health
git diff --check
```

Run the full local gate for meaningful build-loop, validation, release, security, automation, or source-of-truth policy changes:

```bash
bash scripts/diff-gate.sh
```
