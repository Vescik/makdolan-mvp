# Epic 6 GitHub Release Direction Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-github-release-direction-report` |
| class | `advisory` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Provides local direction toward eventual GitHub Release readiness for Epic 6. This artifact does not authorize PR, merge, deployment, or release execution. |
| domain | Release orchestration |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This report moves Epic 6 in the GitHub release direction by mapping the required gates and remaining blockers after Phase 08 Secrets Broker and Checker Gate B were added locally.

It is planning and readiness evidence only. It does not push, create a PR, merge, deploy, dispatch workflows, create a tag, or create a GitHub Release.

## Current Local Direction

| Area | Status | Release implication |
| --- | --- | --- |
| Phase 05 knowledge loop | `complete-local` | Source-backed memory and knowledge updates are available for release evidence. |
| Phase 06 retrieval memory | `complete-local` | Retrieval/indexing remains gated; no live retrieval activation yet. |
| Phase 07 MCP/API gateway | `complete-local` | Connectors are governed but not approved for live use. |
| Phase 08 secrets broker | `complete-local` | Broker governance exists; no secret runtime grant exists. |
| Checker Gate B | `passed-with-warnings` | Later phases may reference Gate B controls; activation still needs named lane approvals. |
| Phase 09 multi-repo | `complete-local-with-warnings` | Multi-repo write coordination remains `L9` gated. |
| Phase 10 SDLC loop | `complete-local-with-warnings` | Local loop can prepare packets; no automatic PR/release behavior. |
| GitHub Release execution | `blocked` | Requires final certification, merge to `main`, release-owner approval, and workflow gates. |

## Required Release Path

Before any GitHub Release may be created:

1. Complete remaining Epic 6 phases and Checker gates.
2. Create current local phase certificates for required phases.
3. Push only after certificate checks pass.
4. Open or update PR only under `L10` approval and publication preflight.
5. Pass GitHub Actions, remote Codex gate, branch protection, and required human review.
6. Merge to `main` under protected process.
7. Run final release certification and receive `PASS`.
8. Store final release certificate on `main`.
9. Obtain release-owner approval and matching release autonomy profile.
10. Run GitHub Release creation workflow only from `main` and only after required evidence exists.

## Current Blockers

| Blocker | Required resolution |
| --- | --- |
| Phase certificates missing | Certify phases before publication. |
| No PR/update lane approval | Create exact `L10` approval before PR actions. |
| No deployment/release lane approval | Create exact `L11-L12` approval before release execution. |
| No final release certificate | Complete final certification after merge to `main`. |
| No release-owner approval | Obtain explicit release owner approval. |
| No remote branch/PR evidence | Publish only after local certificate gates pass. |

## Safe Next Prompts

Recommended next prompt:

```text
MIP-E6-CHECKER-C-MULTI-REPO-SDLC-DEPLOYMENT-RELEASE-AUDIT-001
```

Purpose: audit Phases 09-11 and produce Gate C evidence before any release-readiness claims.

Follow-up release prompt after all phases/checkers pass:

```text
MIP-E6-FINAL-CERTIFICATION-EPIC-7-HANDOFF-001
```

Purpose: prepare final certification and handoff evidence. This still must not create a GitHub Release.

## Non-Authorization

This report does not approve or perform GitHub Release creation, workflow dispatch, tag creation, deployment, merge, PR creation/update, push, branch protection changes, secret use, MCP/API use, or multi-repo writes.
