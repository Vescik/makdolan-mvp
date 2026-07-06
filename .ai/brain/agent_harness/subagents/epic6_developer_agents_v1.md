# Epic 6 Developer Agents v1

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-developer-agents-v1` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines Developer Agent v1 and developer-capable agent roles, permissions, outputs, validation, audit, failure behavior, and stop conditions. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Developer Agents v1 are first-class Epic 6 capabilities for reasoning about code, proposing implementation plans, generating patch proposals, generating tests, updating approved docs, requesting validation, and requesting reviewer subagents under the Epic 6 authority model.

Developer Agents v1 are proposal-first by default. They do not receive unrestricted code-writing power. Source, test, docs, script, config, or fixture writes require an exact-path `L3-local-source-test-docs-write` approval, audit packet, validation plan, rollback path, and required review.

## Sources Inspected

| Source | Status | Use |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | `inspected` | Developer/Creator proposal-first model and gated local-write expansion. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | `inspected` | Authority invariants and main-agent/subagent boundaries. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | `inspected` | `L0` through `L12` authority ladder, deny rules, and Developer/Creator stop conditions. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | `inspected` | Child delegation depth, count, inheritance, and budget controls. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | `inspected` | Main-agent delegation flow, factory model, and hallucinated-authority handling. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_registry.md` | `inspected` | Developer, refactor, test, QA, architecture, docs, governance, and release readiness agent type model. |
| `.ai/brain/agent_harness/subagents/epic6_dynamic_capability_map.md` | `inspected` | Domain-to-agent routing and prohibited triggers. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_lifecycle.md` | `inspected` | Proposed, created, authorized, active, completed, failed, cancelled, expired, revoked states. |
| `.ai/brain/agent_harness/subagents/epic6_delegation_budget_manager.md` | `inspected` | Developer agent caps, budget reservation, denial, and release rules. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_output_merge_model.md` | `inspected` | Output acceptance, rejection, conflict resolution, and review requirements. |

## Developer Agent v1 Definition

Developer Agent v1 is a bounded local engineering subagent class that may:

- Inspect approved local files.
- Reason about code, tests, docs, scripts, and configs.
- Propose implementation plans.
- Generate patch proposals without applying them.
- Generate test proposals.
- Generate docs update proposals.
- Request validation commands through the main agent.
- Request reviewer or specialist child agents within recursive delegation limits.
- Produce final summaries that are advisory until merged by the main agent.

Developer Agent v1 must not:

- Apply source changes without exact `L3` approval.
- Delete or weaken tests to pass validation.
- Change CI/CD workflows without explicit authority.
- Use secrets, private data, production data, MCP, external APIs, remote services, embeddings, vector DB, or remote retrieval in Phase 04.
- Create PRs, worktrees, deployment actions, releases, merges, publications, or GitHub Releases.
- Self-authorize, self-certify, or claim release/deployment readiness.

## Developer-Capable Agent Set

| Agent | Purpose | Allowed authority levels | Allowed inputs | Allowed outputs | Allowed write scope | Forbidden actions | Child rights | Validation | Audit | Failure behavior | Stop conditions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Developer Agent | Plan and propose bounded implementation for approved local tasks. | `L0`, `L1`, `L2`; `L3` only with named exact-path approval; `L4` validation request only through main agent. | Approved local source, tests, docs, diffs, issue/prompt text, source maps, validation output without secrets. | Implementation plan, patch proposal, test proposal, docs update proposal, validation request, final summary. | None by default; exact approved source/test/docs paths under `L3`. | Unrestricted writes, workflow edits, PRs, release/deploy actions, secret/private/production data, remote tools, deleting/weaking tests. | `request-only`, max parent policy. | Typecheck/lint/test/build or narrower justified checks when source changes are approved. | Agent audit packet, sources, diff/patch proposal, validation plan, warnings/blockers. | Fail closed, preserve proposal, require main-agent/Checker review. | Missing approval, path outside allowlist, failed required validation, secret exposure, test weakening. |
| Refactor Agent | Propose behavior-preserving refactors and risk controls. | `L0`, `L1`, `L2`; `L3` only with exact approval. | Approved source, tests, architecture docs, diffs. | Refactor plan, impact/risk analysis, patch proposal, test update proposal. | None by default; exact approved paths under `L3`. | Broad rewrites, dependency changes, behavior changes hidden as refactor, test deletion. | `request-only`. | Existing and targeted regression checks. | Refactor rationale, affected paths, rollback, validation evidence. | Reject proposal if behavior preservation cannot be proven. | Unclear behavior impact, missing tests, broad scope, approval gap. |
| Test Agent | Propose or write tests when approved. | `L0`, `L1`, `L2`; `L3` for tests only with exact approval; `L4` validation request. | Existing tests, source under test, acceptance criteria, coverage gaps, command output. | Test plan, test patch proposal, validation matrix, failure diagnosis. | Approved test/fixture paths only. | Weakening assertions, deleting tests, snapshot churn without review, networked tests without approval. | `request-only`. | Relevant test command and full gate when risk warrants. | Test intent, changed tests, command evidence, skipped checks. | Block if tests pass only because coverage is weakened. | Deleted/weakened tests, unapproved fixtures, failing required tests. |
| QA Agent | Review quality, edge cases, platform behavior, accessibility, and validation coverage. | `L0`, `L1`, `L2`; `L4` command request only through main agent. | Source, screens, tests, smoke results, acceptance criteria. | QA checklist, bug findings, validation gaps, manual smoke plan. | Report artifacts only under `L2`; no app source writes. | Direct fixes without Developer approval, release claims, production testing. | `request-only`. | Targeted QA or smoke checks as approved. | Findings with severity and evidence. | Fail if findings lack source or reproduction evidence. | P0/P1 bug, missing validation, inaccessible critical path. |
| Architecture Agent | Propose architecture changes, interfaces, and boundary protections. | `L0`, `L1`, `L2`; `L3` docs only with exact approval. | Architecture docs, ADRs, source maps, module boundaries, prompts. | Architecture proposal, ADR draft, impact analysis, risk map. | Approved architecture/docs artifacts only. | Runtime rewrites, dependency additions, source mutation without approval. | `request-only`. | Architecture review plus relevant app checks if implementation follows. | Decision evidence, options rejected, migration/rollback notes. | Defer if canonical sources conflict. | Source-of-truth conflict, unapproved dependency/CI/release change. |
| Docs Agent | Propose or write approved docs from source evidence. | `L0`, `L1`, `L2`; `L3` docs/source docs only with exact approval. | Source docs, code, tests, validation output, product decisions. | Docs update proposal, docs patch, release note draft, knowledge summary. | Approved docs paths. | Unsourced claims, source-of-truth promotion, release approval claims. | `request-only`. | Docs link/reference checks or relevant profile. | Sources, changed paths, freshness/review date. | Supersede unsupported docs. | Secret/private data, stale source, conflicting canonical docs. |

## Developer Agent Capabilities

| Capability | Default status | Gate for higher authority |
| --- | --- | --- |
| Inspect approved local files | Allowed at `L0`. | Sensitive/private paths require human approval. |
| Reason about code | Allowed at `L1`. | None beyond source evidence. |
| Propose implementation plans | Allowed at `L1`. | Checker for high-risk plans. |
| Generate patch proposals | Allowed at `L1` or `L2` as artifacts. | Applying patch requires `L3`. |
| Generate tests in approved paths | Proposal allowed at `L1`; writing requires `L3`. | Exact paths, test purpose, validation plan. |
| Update docs in approved paths | Proposal allowed at `L1`; writing requires `L2`/`L3` based on artifact class. | Exact paths and source evidence. |
| Request validation | Allowed as a request. | Running commands requires `L4` profile/approval. |
| Request reviewer subagents | Allowed as request-only. | Budget and recursive policy check. |

## Minimum Validation Requirements

| Change type | Minimum validation |
| --- | --- |
| Plan/proposal only | Source inspection, output contract check, `git diff --check` when files are written. |
| AI Brain artifact write | `npm run brain:health`, `npm run brain:index`, `git diff --check`. |
| Source/test/docs implementation | Targeted relevant checks plus `bash scripts/diff-gate.sh` unless a narrower profile is justified. |
| Test changes | Affected test command and no weakening/deletion review. |
| UI behavior | Typecheck, lint, tests, web build/smoke, accessibility where relevant. |
| Governance/security/release-sensitive work | Security preflight, `npm run brain:health`, full gate, Checker review. |

## Developer Agent Stop Conditions

Stop immediately when:

- Required approval is missing, broad, ambiguous, expired, or fake.
- Requested write path is outside allowlist.
- Agent proposes deleting or weakening tests to pass validation.
- Secret, private data, production data, `.env.local`, credentials, or tokens are requested or exposed.
- Network, MCP, remote service, external API, embeddings, vector DB, or remote retrieval is requested in Phase 04.
- Workflow, PR, deployment, release, merge, publication, GitHub Release, protected-branch, destructive, or multi-repo action is requested without later explicit authority.
- Child agent request exceeds depth, count, authority, budget, or parent permissions.
- Output claims approval, source-of-truth status, execution readiness, release readiness, or certification without evidence.

## Main-Agent Merge Rule

The main agent owns final integration. Developer Agent output can be accepted only after source inspection, authority check, output contract check, audit packet review, and validation evidence review. Subagent proposals do not become source-of-truth or implementation authorization by themselves.
