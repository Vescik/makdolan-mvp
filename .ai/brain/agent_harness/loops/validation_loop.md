# Validation Loop Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-validation-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local validation profiles, evidence format, command result states, skipped check behavior, expected failures, and follow-up rules for Agent Harness work. |
| prompt | `MIP-E4-PHASE-04-IMPLEMENT` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

The validation loop ensures local work records enough evidence for Maker/Checker review and local task acceptance. It does not replace GitHub Actions, remote Codex review, branch protection, human review, phase certification, merge gates, final release certification, native production validation, production deployment, or GitHub Release approval.

## Loop Steps

1. Select the smallest validation profile that fully covers the change.
2. Escalate when the selected profile requires broader checks.
3. Run required commands after relevant changes.
4. Record command, result state, key output, covered scope, skipped or expected-failure reason, follow-up, owner, and timestamp.
5. Fix failures when feasible and rerun affected checks.
6. Preserve unresolved failures, skipped checks, weak evidence, stale evidence, blockers, and warnings in the handoff packet.
7. Re-run validation when relevant files, source evidence, branch state, generated artifacts, or acceptance criteria change.

## Evidence Format

| Field | Required? | Description |
| --- | --- | --- |
| `profile` | yes | Selected validation profile. |
| `command` | yes | Exact command or check. |
| `result` | yes | `PASS`, `FAIL`, `SKIPPED`, or `EXPECTED_FAIL`. |
| `key_output` | yes | Short evidence summary, not a full log dump. |
| `scope_covered` | yes | What the command proves and what it does not prove. |
| `skipped_reason` | conditional | Required when result is `SKIPPED`. |
| `expected_failure_reason` | conditional | Required when result is `EXPECTED_FAIL`. |
| `follow_up` | yes | Next action, or `none` when no follow-up is needed. |
| `source_artifact` | conditional | Related source, report, certificate, or workflow artifact. |
| `owner_role` | yes | Role responsible for the evidence. |
| `timestamp` | yes | ISO 8601 timestamp or run date. |

## Validation Profiles

| Profile | Use when | Typical commands or checks | Escalation |
| --- | --- | --- | --- |
| `docs-only` | Documentation changes do not alter canonical governance, executable validation, security, automation, release policy, app behavior, source schemas, or generated artifact contracts. | `git diff --check`; relevant link/path review. | Escalate if docs affect acceptance, source authority, release language, governance, security, automation, or validation behavior. |
| `AI Brain governance` | AI Brain governance, agent harness, source boundaries, memory, retrieval contracts, context/impact contracts, validation policy, or index-affecting docs change. | JSON/YAML parse where applicable; `npm run brain:index`; `npm run brain:health`; `git diff --check`; `bash scripts/diff-gate.sh` when canonical governance or release-sensitive behavior changes. | Escalate to `full confidence` when broad governance, executable validation, security, automation, or release-sensitive policy changes. |
| `domain logic` | Recommendation, scoring, data model, or shared domain logic changes. | `npm run typecheck`; `npm test`; `npm run lint`; targeted tests. | Escalate if UI, navigation, persistence, API, security, or release behavior is affected. |
| `UI/screens` | User-facing screens, components, responsive layout, accessibility, visual behavior, or copy changes. | `npm run typecheck`; `npm test`; `npm run lint`; `npm run build:web`; manual or browser smoke when available. | Escalate for navigation, release-sensitive UI, accessibility claims, or native/platform-specific risk. |
| `navigation/routes` | Expo Router routes, screen flow, deep links, route params, redirects, or app shell navigation changes. | `npm run typecheck`; `npm test`; `npm run lint`; `npm run build:web`; route smoke when available. | Escalate to full confidence when route changes affect core user flow. |
| `scripts/tooling` | Scripts, validation tooling, package scripts, CI helpers, or local automation helpers change. | Parse/lint scripts; targeted script run; `npm run typecheck`; `npm test`; `npm run lint`; `git diff --check`. | Escalate when scripts affect publication, certification, security, release, or full local gate behavior. |
| `security/privacy` | Auth, secrets, personal data, payment data, permissions, provider integrations, telemetry, production data, or security policy is touched. | Security preflight; targeted tests; `npm run lint`; `npm test`; `bash scripts/diff-gate.sh`; secret scan when available. | Human review is required before acceptance when real security/privacy risk exists. |
| `release-sensitive` | Certificates, epic branch policy, publication gates, GitHub workflows, release notes, rollback, deployment, native release, production readiness, or public readiness language changes. | `bash scripts/diff-gate.sh`; `npm run brain:health`; certificate checks where applicable; workflow/static checks where applicable. | Human/release owner review is required before publication, merge, final certification, or release claims. |
| `full confidence` | Broad, high-risk, multi-file, governance/tooling, release-sensitive, or checker/full-gate work needs maximum local confidence. | `bash scripts/diff-gate.sh`; plus any task-specific parse/search/context/impact checks. | Does not replace remote CI, remote review, branch protection, native production build evidence, or final release gates. |

## Command Result States

| Result | Meaning | Acceptance behavior |
| --- | --- | --- |
| `PASS` | Command completed successfully and its scoped evidence supports the task. | May support acceptance if all required checks pass and evidence is current. |
| `FAIL` | Command failed unexpectedly or produced blocking findings. | Blocks acceptance until fixed, rerun, or explicitly reclassified with owner approval. |
| `SKIPPED` | Command did not run. | Requires exact skipped reason, impact, and follow-up. Blocks acceptance when the skipped command is required for the scoped done criteria. |
| `EXPECTED_FAIL` | Command failed for a known, documented, accepted reason. | Requires expected-failure reason, source evidence, owner acceptance when needed, and follow-up. Blocks acceptance if the failure undermines the done criteria or safety. |

## Skipped Checks

A skipped check is acceptable only when:

- The check is irrelevant to the scoped change, or the environment/tooling is unavailable.
- The skipped reason is recorded.
- The risk and follow-up are recorded.
- The skipped check does not affect the local done criteria, certification, publication, merge, release, production, public, or native readiness claim.

Skipped required checks block acceptance unless the right owner explicitly accepts the limitation and the acceptance language is narrowed.

## Expected Failures

An expected failure is acceptable only when:

- The failure is already known or intentionally out of scope.
- Source evidence supports the expected status.
- The failure does not affect the scoped done criteria.
- Follow-up is recorded.
- Human or Maintainer review is recorded when the expected failure touches security, release, production, public, native, publication, merge, source authority, or user-facing correctness.

Expected failures must not hide regressions introduced by the current change.

## App Behavior Rules

When app runtime behavior changes, validation must cover affected TypeScript, lint, tests, and web build at minimum. UI, navigation, accessibility, native, and manual smoke evidence must be added when those surfaces are affected or readiness is claimed.

Documentation-only Agent Harness changes must state explicitly that no product UI, runtime recommendation behavior, persistence, auth, payment, provider, deployment, or native project behavior changed.

## Governance Rules

AI Brain governance changes require source classification checks, direct source inspection, memory/index updates when meaningful, and `npm run brain:health`. Generated and advisory output must remain non-canonical unless explicitly promoted through accepted governance.

## Security Rules

Security/privacy work must run security preflight, avoid copying secrets or private data into artifacts, and require human review when secrets, credentials, auth headers, payment data, private user data, production data, permissions, provider access, or production environments are involved.

## Release Rules

Local validation can support local readiness only. Publication, merge, final release, production, public, native, and GitHub Release readiness require their own gates and evidence. Stale or mismatched phase certificates block publication even if local validation passes.

## Full-Confidence Rules

Full-confidence local validation should include the repository full gate and any task-specific parse, schema, search, context, impact, certificate, or smoke checks required by the goal. A full-confidence local pass is still not remote CI, remote Codex review, branch protection, production readiness, native release readiness, final release certification, or GitHub Release approval.
