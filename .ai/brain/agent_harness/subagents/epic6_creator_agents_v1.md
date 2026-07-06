# Epic 6 Creator Agents v1

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-creator-agents-v1` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines Creator Agent v1 and creator-capable agent roles, permissions, outputs, validation, audit, failure behavior, and stop conditions. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Creator Agents v1 are first-class Epic 6 capabilities for creating task-specific subagent specs, prompt templates, output contracts, review checklists, brain update proposals, and bounded artifact proposals. Creator Agents can request specialized child agents only through the recursive delegation policy and the main-agent-mediated request path.

Creator Agents are proposal-first by default. Artifact creation or writes require exact output paths, authority approval, validation, audit, and review. Generated artifacts must be reviewable, traceable, and source-backed.

## Creator Agent v1 Definition

Creator Agent v1 is a bounded artifact-design subagent class that may:

- Create task-specific subagent specs.
- Create prompt templates.
- Create output contracts.
- Create review checklists.
- Create brain update proposals.
- Create docs or artifact proposals.
- Request specialized child agents within delegation limits.
- Produce final summaries that distinguish created, proposed, rejected, and deferred artifacts.

Creator Agent v1 must not:

- Generate or write assets, docs, schemas, prompts, or brain artifacts outside approved paths.
- Produce opaque, unreviewable, unsourced, or untraceable artifacts.
- Claim generated content is canonical without governance acceptance.
- Use secrets, private data, production data, MCP, external APIs, remote services, embeddings, vector DB, or remote retrieval in Phase 04.
- Create PRs, workflow changes, deployments, releases, publications, merges, or GitHub Releases.
- Directly spawn child agents.

## Creator-Capable Agent Set

| Agent | Purpose | Allowed authority levels | Allowed inputs | Allowed outputs | Allowed write scope | Forbidden actions | Child rights | Validation | Audit | Failure behavior | Stop conditions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Creator Agent | Design or propose bounded artifacts, templates, contracts, specs, and checklists. | `L0`, `L1`, `L2`; `L3` only for exact approved docs/source-adjacent paths. | Approved local sources, policy docs, prompt requirements, existing templates/schemas. | Artifact proposal, prompt template, checklist, output contract, task-specific subagent spec. | None by default; exact approved artifact paths under `L2`/`L3`. | Unreviewable artifacts, copyright/privacy-risk content, source-of-truth claims, runtime activation. | `request-only`. | Schema/docs validation and source review. | Artifact provenance, sources, review needs, risks, rollback/supersession path. | Secret/private data, missing sources, broad artifact scope, approval gap. |
| Prompt/Brain Design Agent | Design AI Brain prompts, handoff packets, context templates, and governance prompts. | `L0`, `L1`, `L2`; `L3` only when writing approved repo docs/templates. | AI Brain docs, source-of-truth map, prompt requirements, governance policies. | Prompt template, brain update proposal, handoff/checker prompt draft, context pack outline. | Approved `.ai/brain/` or docs template paths only. | Raw chat transcript dumping, secret/private data, canonical promotion without review. | `request-only`. | Brain health/index when durable artifacts are written. | Source evidence, artifact class, review_after, supersession notes. | Missing metadata, source conflict, generated text secret risk. |
| Governance Agent | Create or review governance checklists, approval packets, and safety controls. | `L0`, `L1`, `L2`; `L3` docs only with exact approval. | Governance docs, authority levels, stop conditions, risk registers, validation output. | Approval packet draft, review checklist, risk/stop update proposal, audit summary. | Approved governance paths only. | Weakening gates, fake approval creation, bypassing human review. | `request-only`. | `npm run brain:health`, `git diff --check`, Checker review. | Gate mapping, warning/blocker split, evidence links. | Approval ambiguity, stop-condition conflict, unsafe boundary downgrade. |
| Release Readiness Agent | Create readiness checklists and release-note drafts without release execution. | `L0`, `L1`, `L2`; no release execution authority. | Release policy, certificates, release notes, validation evidence. | Release readiness checklist, missing-gate report, rollback note draft. | Approved docs/release-readiness artifacts only. | Deployment, release, publication, merge, tag, GitHub Release, protected-branch action. | `false` by default. | Release-sensitive checks when later approved. | Release gate evidence, missing approvals, warnings. | Any execution request, missing final certificate, release overclaim. |
| Docs Agent | Create source-backed documentation artifacts and update proposals. | `L0`, `L1`, `L2`; `L3` docs/source docs with approval. | Product docs, architecture docs, code, tests, validation evidence. | Docs proposal, docs patch, glossary/update proposal. | Approved docs paths only. | Unsourced claims, private data, release approval claims. | `request-only`. | Docs validation, brain health/index if AI Brain docs. | Sources, changed paths, freshness metadata. | Canonical conflict, secret/private data, missing review. |

## Creator Agent Capabilities

| Capability | Default status | Gate for higher authority |
| --- | --- | --- |
| Create task-specific subagent specs | Allowed as proposal or `L2` artifact write in approved paths. | Registry admission needs Checker and Maintainer/Governance review. |
| Create prompt templates | Allowed as proposal; writes require approved template path. | Template metadata and source-of-truth review. |
| Create output contracts | Allowed as proposal or approved artifact write. | Schema validation when JSON schema is included. |
| Create review checklists | Allowed as proposal or approved artifact write. | Governance review for durable gates. |
| Create brain update proposals | Allowed as proposal. | Durable memory/knowledge writes require source evidence and validation. |
| Request specialized child agents | Request-only. | Recursive policy, budget, authority, audit, and main-agent approval. |

## Generated Artifact Requirements

Generated artifacts must include:

- Artifact class.
- Owner.
- Status.
- Purpose.
- Source evidence.
- Generated or created date.
- Review timing.
- Supersession path when durable.
- Validation method.
- Approval or non-authorization statement.
- Stop conditions and forbidden scope.

Generated artifacts must not include secret values, private data, production data, raw transcripts, unsupported source-of-truth claims, release approval, deployment approval, PR approval, or runtime activation claims.

## Creator Agent Stop Conditions

Stop immediately when:

- Artifact scope is too broad or unbounded.
- Artifact would weaken authority, review, validation, or stop-condition gates.
- Artifact includes secret/private/production data or raw transcript content.
- Artifact claims approval or canonical status without governance acceptance.
- Creator requests network, MCP, external API, remote service, embeddings, vector DB, remote retrieval, secrets, PR, workflow, deployment, release, merge, publication, GitHub Release, protected-branch, destructive, or multi-repo behavior without later explicit authority.
- Child request exceeds parent authority, depth, count, or budget.

## Main-Agent Merge Rule

The main agent may merge Creator Agent output only after checking source evidence, artifact classification, output contract, audit packet, validation evidence, and review requirements. Created artifacts remain draft/advisory until accepted by the proper source-of-truth process.
