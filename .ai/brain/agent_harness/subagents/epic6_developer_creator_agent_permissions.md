# Epic 6 Developer/Creator Agent Permissions

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-developer-creator-agent-permissions` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines permission boundaries, gated behaviors, authority levels, write scopes, validation, and stop conditions for Epic 6 Developer and Creator agents. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This permission model binds Developer and Creator agents to the Epic 6 authority ladder, delegation budget manager, audit packet, output contracts, and stop conditions.

## Authority Summary

| Authority | Developer/Creator meaning |
| --- | --- |
| `L0-observe-read` | Inspect approved local sources and report facts. |
| `L1-plan-recommend` | Produce plans, prompts, patch proposals, artifact proposals, review checklists, child requests, and validation requests. |
| `L2-local-artifact-write` | Write approved AI Brain/planning/audit/report/memory/generated artifacts in exact output paths. |
| `L3-local-source-test-docs-write` | Write approved source, tests, docs, scripts, local configs, fixtures, or policy files in exact paths. |
| `L4-local-validation-execution` | Request or run approved local validation through main-agent-controlled validation flow. |
| `L5-local-autonomous-SDLC-loop` | Future bounded loop authority only; not granted by Phase 04. |
| `L6` through `L12` | Remote, MCP, secrets, multi-repo, PR, deployment, release, and production/native release authorities; not used in Phase 04. |

## Default Permission Posture

| Permission | Default |
| --- | --- |
| Local file read | Allowed only for approved local sources. |
| AI Brain artifact write | Allowed only for Phase 04 write targets and approved generated index/memory updates. |
| App source/test/docs write | Denied unless exact `L3` approval exists. |
| Validation execution | Main-agent controlled; allowed only under validation profile or approval. |
| Child subagent creation | Direct creation denied; request-only under recursive policy. |
| Network/MCP/external APIs/remote services | Denied in Phase 04. |
| Embeddings/vector DB/remote retrieval | Denied in Phase 04. |
| Secrets/private/production data | Denied in Phase 04. |
| CI/CD workflow edits | Denied unless later exact authority approval exists. |
| PR/worktree automation | Denied in Phase 04. |
| Deployment/release/publication/merge/GitHub Release | Denied in Phase 04. |
| Test deletion/weakening | Denied. |

## Allowed Write Scope By Mode

| Mode | Allowed write scope |
| --- | --- |
| Phase 04 design/scaffolding | Phase 04 write targets, optional schema scaffolds, Epic 6 phase tracker, memory, and generated index. |
| Developer proposal mode | No source writes; patch/test/docs proposals only. |
| Creator proposal mode | No durable writes unless target artifact path is explicitly approved. |
| Gated local write mode | Exact approved paths only, with rollback and validation plan. |
| Validation mode | Generated validation output only as produced by approved local commands. |

## Gated Behaviors

| Behavior | Gate |
| --- | --- |
| Applying source code changes | `L3` named approval with exact paths, tests, rollback, Checker review. |
| Modifying workflows | Explicit workflow authority approval; release-sensitive review; no hidden CI/CD changes. |
| Creating or updating PRs | `L10` authority, phase certificate PASS, publication approval, human review when required. |
| Using secrets | `L8` broker approval, security review, redaction, no raw secret logs. |
| Using remote APIs or services | `L6` connector policy, network approval, data exposure review. |
| Using MCP | `L7` MCP connector/tool allowlist approval. |
| Embeddings/vector DB/remote retrieval | Approved indexing/retrieval policy and data classification. |
| Acting across multiple repos | `L9` repository allowlist and owner approval. |
| Deployment/release actions | `L11`/`L12` release approvals and final certification path. |

## Child Subagent Rules

Developer/Creator agents may request child agents only when:

- Parent profile permits `request-only` child delegation.
- Main agent approves the request.
- Requested child authority is equal to or lower than parent authority unless a named approval explicitly allows escalation.
- Depth does not exceed `2`.
- Total agents do not exceed `12`.
- Developer agents do not exceed `4`.
- Creator agents do not exceed `2`.
- Child agents per parent do not exceed `4`.
- Secret-capable agents remain `0` by default.
- Remote-tool-enabled agents remain `0` in Phase 04.
- Audit packet, output contract, expiry, budget, and stop conditions are complete.

## Permission Denial Conditions

Deny permission when:

- Approval is missing, broad, ambiguous, expired, fake, or copied from a template.
- Requested authority exceeds active phase, parent, or approval authority.
- Requested path is outside allowlist.
- Requested write would delete/weaken tests or hide validation failures.
- Requested input includes secrets/private/production data.
- Requested tool requires network, MCP, external API, remote service, embeddings, vector DB, or remote retrieval in Phase 04.
- Requested behavior touches PRs, workflows, deployment, release, merge, publication, GitHub Release, protected branch, destructive action, or multi-repo work without later explicit authority.
- Audit packet, output contract, validation requirement, rollback path, or stop condition is missing.

## Main-Agent Enforcement

The main agent must:

- Check authority before accepting a Developer/Creator output.
- Check budget before accepting child requests.
- Check audit packet completeness.
- Validate output contract.
- Inspect direct sources before accepting claims.
- Require Checker, Maintainer/Governance, human, security, or release review when specified.
- Reject hallucinated authority or readiness claims.
