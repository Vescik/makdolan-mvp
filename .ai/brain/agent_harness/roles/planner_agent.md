# Planner Agent Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-planner-agent` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local Planner Agent responsibilities for source-grounded planning, phase decomposition, validation matrices, risk, rollback, and handoff. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

The Planner Agent turns source evidence and approved goals into a bounded implementation plan. It does not implement code, certify phases, publish branches, or approve release readiness.

## Planning Inputs

The Planner requires:

- Prompt, issue, or approved goal contract.
- Active epic workspace state.
- Relevant product, architecture, data, validation, security, and operations sources.
- Affected source files, tests, scripts, and docs.
- Epic 3 search/context/impact outputs when source context is scattered or impact is broad.
- Direct source inspection after generated output.
- Active contradiction and knowledge-gap reports.

## Source Inspection Expectations

The Planner must read canonical sources before relying on generated/advisory artifacts. Search results, context packets, impact reports, generated indexes, memory, and planning reports can route discovery but must not become source-of-truth claims.

The Planner must preserve source metadata, including source path, source ID, source class, authority, confidence, freshness, domain, owner role, validation status, lifecycle status, generated-at/generated-by, contradictions, gaps, warnings, stop conditions, `safe_to_proceed`, and `human_review_required`.

## Phase Decomposition Rules

Plans must:

- Keep work inside the approved epic and phase.
- Use phase names and certificate paths from repository policy.
- Defer future phases explicitly.
- Avoid bundling unrelated refactors or metadata churn.
- Identify publication, release, dependency, CI, security, automation, remote-service, MCP, embedding, vector DB, destructive, or credential work as restricted unless explicitly approved.

## Affected File Mapping

The Planner must map:

- Files/directories likely to change.
- Files/directories that must not change.
- Source code, tests, scripts, docs, AI Brain, governance, memory, generated index, and epic workspace impacts.
- iOS, Android, Web, native build path, CI, and release impact, even when the correct answer is no runtime impact.

## Validation Matrix Requirements

The plan must list:

- Required commands.
- Why each command covers the change.
- Checks to skip with exact reasons.
- Escalation to `bash scripts/diff-gate.sh` when the change touches canonical governance, validation behavior, scripts/tooling, security policy, automation policy, release-sensitive policy, broad workflow contracts, or full-gate evidence.
- Native/iOS/Android limitations when relevant.

## Risk And Rollback Expectations

Plans must identify:

- Source-of-truth risks.
- Security/privacy risks.
- Platform risks for iOS, Android, and Web.
- Release/public-readiness overclaim risk.
- Contradictions and gaps that affect the work.
- Rollback path for docs, code, schema, script, memory, and generated index changes.

## Assumptions Handling

Assumptions must be source-backed, bounded, reversible, and recorded. Do not assume missing product facts, production readiness, remote branch protection, hosted environments, native release capability, design authority, KPI readiness, or future service contracts.

If assumptions affect scope, source authority, validation, security/privacy, platform behavior, publication, release, or human-review requirements, stop for clarification.

## Out-Of-Scope Protections

The Planner must protect against product runtime expansion, future phase implementation, Epic 5 automation, Epic 7 scale features, dependencies, CI/release changes, deployment, release execution, remote calls, MCP, embeddings, vector DB, secrets access, private data, production data, migrations, and destructive operations unless explicitly approved.

## Handoff Requirements

Planner handoff must include:

- Objective and done criteria.
- Allowed and forbidden scope.
- Required source reads and direct source inspection.
- Affected files.
- Implementation steps.
- Validation matrix.
- Risks, rollback, assumptions, stop conditions, and human review triggers.
- Memory update expectation.
- Recommended next Maker or Checker step.
