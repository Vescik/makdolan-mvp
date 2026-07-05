# Release Orchestrator

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-release-orchestrator-readme` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the local Release Orchestrator contract surface, boundaries, and navigation. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-01-IMPLEMENT` |

## Purpose

Release Orchestrator is the local AI Brain contract layer for future policy-bounded release work. It defines the goal contracts, autonomy profiles, action policies, gates, loops, evidence schemas, and validation checklists required before any future agent may perform release-related actions.

This directory is contracts-only. It does not execute releases, push branches, open pull requests, merge, deploy, create tags, create GitHub Releases, run GitHub workflows, access secrets, schedule agents, create background scans, create worktrees, call remote services, use MCP, generate embeddings, or use vector databases.

## Structure

| Path | Purpose |
| --- | --- |
| `RELEASE_ORCHESTRATOR_SCHEMA.md` | Human-readable shared schema and source protections. |
| `RELEASE_ORCHESTRATOR_SCHEMA.yaml` | Machine-readable schema companion for release orchestrator artifacts. |
| `contracts/` | Release goal, remote action, and deployment contracts. |
| `policies/` | Autonomy levels, remote action, approval profile, emergency stop, and rollback policies. |
| `gates/` | Release gate matrix and individual PR, merge, final certification, GitHub Release, and deployment gates. |
| `loops/` | Future autonomous release, CI repair, rollback, and post-release learning loops. |
| `evidence/` | JSON schemas for release candidate packets, local preflight reports, remote action logs, and release audit logs. |
| `activation/` | Epic-specific activation setup artifacts, including release goals, autonomy profiles, stop conditions, approval records, and local release-prep evidence. |
| `examples/` | Safe and blocked examples; examples are templates, not current project state. |
| `validation/` | Implementation and safety checklists for future phases. |

## Current Scope

Phase 01 creates local policy and schema artifacts only. Phase 02 adds local-only release candidate preflight validation. Phase 03 adds local-only release candidate packet generation. Phase 04 adds RAL-3 Autonomous PR Lifecycle policy and a local dry-run plan generator. Phase 05 adds final local certification and Epic 4 release-prep handoff evidence. These artifacts prepare for a future Release Orchestrator but do not activate remote release behavior.

The first recommended target is **Release Autonomy Level 3: Autonomous PR lifecycle**. Level 3 is a future capability and must remain bounded to branch publication, PR creation/update, CI monitoring, and scoped CI repair only when a release goal contract and autonomy profile explicitly allow those actions and all gates pass.

Epic-specific activation setup lives under `activation/`. For Epic 4, `epic4_ral3_release_goal.md`, `epic4_ral3_autonomy_profile.md`, `epic4_ral3_stop_conditions.md`, and `epic4_ral3_approval_record.md` prepare the RAL-3 PR lifecycle profile only. They do not activate push, PR creation/update, merge, final certification, GitHub Release, deployment, native release, production release, branch protection changes, workflow dispatch, or secret access.

## Canonical Inputs

Use these sources before applying or changing Release Orchestrator contracts:

- `AGENTS.md`
- `docs/epic-branch-policy.md`
- `docs/local-phase-certification.md`
- `docs/epics/README.md`
- Active epic workspace files under `docs/epics/<epic-id>/`
- `scripts/check-phase-certificate.sh`
- `scripts/check-epic-publication-readiness.mjs`
- `scripts/aggregate-epic-release-readiness.mjs`
- `scripts/check-release-candidate-preflight.mjs`
- `scripts/build-release-candidate-packet.mjs`
- `scripts/plan-ral3-pr-lifecycle.mjs`
- `.github/workflows/epic-pr-review.yml`
- `.github/workflows/final-epic-certification.yml`
- `.github/workflows/store-final-release-certificate.yml`
- `.github/workflows/create-github-release.yml`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/security-preflight.md`
- `.ai/brain/governance/validation-profiles.md`
- `.ai/brain/agent_harness/loops/acceptance_gate.md`
- `.ai/brain/agent_harness/orchestration/automation_boundary.md`
- `.ai/brain/agent_harness/orchestration/orchestration_readiness_contract.md`
- `.ai/brain/agent_harness/escalation/stop_conditions.md`

## Source Boundary

Release Orchestrator contracts must preserve the AI Brain source model:

- Canonical files remain source of truth for policy and project state.
- Active epic workspace files remain source of truth for active epic local state.
- Generated reports, release candidate packets, action logs, audit logs, context packs, and memory entries are evidence or navigation aids only.
- Direct source inspection is required before implementation, approval, publication, merge, final certification, GitHub Release, deployment, or source-of-truth claims.
- Contradictions, gaps, stale evidence, weak evidence, blocked evidence, unknowns, missing owners, and missing metadata must remain visible.

## Release Boundary

Local validation can support local evidence only. It does not prove PR, merge, final release, GitHub Release, native, production, public, or deployment readiness.

Merge, final certification, GitHub Release, deployment, native release, branch protection, and secrets access remain disabled unless a later approved release autonomy profile explicitly allows the action and all required gates pass.

## Deferrals

Deferred until separately approved:

- Autonomous merge.
- Final certification workflow dispatch.
- Final certificate storage PR creation or merge.
- GitHub Release creation.
- Web deployment.
- Native iOS or Android release.
- Production release.
- Secrets, credentials, signing, or store access.
- Scheduled agents, background scans, worktrees, remote services, external APIs, MCP, embeddings, or vector databases.

## Validation

Validate Release Orchestrator contract changes with:

```bash
node -e 'const fs=require("fs"); for (const f of fs.readdirSync(".ai/brain/release_orchestrator/contracts").filter(n=>n.endsWith(".schema.json"))) JSON.parse(fs.readFileSync(`.ai/brain/release_orchestrator/contracts/${f}`,"utf8")); for (const f of fs.readdirSync(".ai/brain/release_orchestrator/evidence").filter(n=>n.endsWith(".schema.json"))) JSON.parse(fs.readFileSync(`.ai/brain/release_orchestrator/evidence/${f}`,"utf8")); console.log("release orchestrator schemas parse")'
node -e 'const fs=require("fs"); const Ajv=require("ajv"); const ajv=new Ajv({allErrors:true}); for (const d of [".ai/brain/release_orchestrator/contracts",".ai/brain/release_orchestrator/evidence"]) for (const f of fs.readdirSync(d).filter(n=>n.endsWith(".schema.json"))) ajv.compile(JSON.parse(fs.readFileSync(`${d}/${f}`,"utf8"))); console.log("release orchestrator schemas compile")'
ruby -e 'require "yaml"; YAML.load_file(".ai/brain/release_orchestrator/RELEASE_ORCHESTRATOR_SCHEMA.yaml")'
node --check scripts/check-release-candidate-preflight.mjs
npm run release:preflight -- --epic epic-4 --json
node --check scripts/build-release-candidate-packet.mjs
npm run release:candidate -- --epic epic-4 --json
node --check scripts/plan-ral3-pr-lifecycle.mjs
npm run release:pr-plan -- --epic epic-4 --json
npm run brain:health
npm run brain:index
git diff --check
bash scripts/diff-gate.sh
```

Run `bash scripts/diff-gate.sh` for checker/full-gate review or future executable release-tooling changes.
