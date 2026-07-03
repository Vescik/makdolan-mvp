# Goal Contract Example

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-goal-contract-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example only; demonstrates Phase 02 goal contract use and does not define current project state. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Example Scope

This example shows the shape of a Phase 02 goal contract for a local AI Brain documentation/schema task. It is not an approval to implement the example task.

## Contract

| Field | Example value |
| --- | --- |
| `id` | `example-ai-brain-docs-update-contract` |
| `class` | `template` |
| `status` | `draft` |
| `authority` | Example only; does not approve current work. |
| `owner_role` | `AI Brain maintainers` |
| `created_at` | `2026-07-03` |
| `updated_at` | `2026-07-03` |
| `schema_version` | `1.0` |
| `goal_id` | `example-ai-brain-docs-update` |
| `prompt_id` | `EXAMPLE-ONLY` |
| `objective` | Update a local AI Brain documentation page to clarify validation evidence wording. |
| `task_type` | `implementation` |
| `epic` | `epic-4` |
| `phase` | `phase-02-goal-and-context-contracts` |
| `done_when` | The target document states the clarified wording, memory is updated if durable, and required checks pass. |
| `done_criteria` | Same criteria as `done_when`, recorded for schema consumers that require this field name. |
| `allowed_scope` | The named documentation page, AI Brain memory if durable context changed, and generated index refresh. |
| `forbidden_scope` | Product runtime behavior, source code, tests, CI, release settings, future phases, automation, remote services, MCP, embeddings, vector DB, credentials, and publication actions. |
| `required_source_reads` | `AGENTS.md`; active epic workspace files; target documentation page; source-of-truth map; validation profiles; relevant source docs cited by the target page. |
| `epic3_context_intake` | Run `brain:search --json` if source ownership is unclear. Run Maker context for broad docs/governance updates. Run impact for validation, release, security, automation, or broad AI Brain governance changes. |
| `required_context_intake` | Same Epic 3 intake record as `epic3_context_intake`, including commands used, skipped reasons, preserved metadata, and unsafe-context resolution. |
| `direct_source_inspection` | Read every canonical source path used to support the wording change after any generated output is consulted. |
| `validation_commands` | `npm run brain:index`; `npm run brain:health`; `git diff --check`; escalate to `bash scripts/diff-gate.sh` if validation behavior or governance policy changes. |
| `required_validation` | Same validation list as `validation_commands`, recorded for schema consumers that require this field name. |
| `stop_conditions` | Stop for canonical conflicts, missing source evidence, `safe_to_proceed=false`, `human_review_required=true`, blocking gaps, unresolved contradictions, or scope expansion. |
| `human_review_triggers` | Checker review for governance, validation, release, security, automation, or broad AI Brain workflow changes. |
| `memory_update_requirement` | Required when the change creates durable implementation, workflow, validation, architecture, automation, release, or AI Brain context. |
| `memory_update_required` | Same memory update requirement, recorded for schema consumers that require this field name. |
| `handoff_requirement` | Include changed files, source files inspected, Epic 3 outputs used, validation results, skipped checks, unresolved risks, and next checker step. |
| `handoff_required` | Same handoff requirement, recorded for schema consumers that require this field name. |
| `approval_requirements` | Explicit approval required for scope expansion, restricted work, publication, release, dependency changes, CI changes, or future-phase artifacts. |
| `assumptions` | Empty unless the assumption is source-backed and safe. |
| `assumptions_not_allowed` | Do not assume generated output is canonical; do not assume local checks prove PR, merge, native, production, public, or release readiness; do not infer missing product facts. |
| `security_privacy_constraints` | Do not read, print, summarize, copy, or persist secrets, `.env.local`, credentials, authorization headers, private user data, payment data, or production data. |
| `platform_impact` | iOS: no runtime impact; Android: no runtime impact; Web: no runtime impact; native build path: not changed. |
| `tbd_or_unknowns` | Preserve missing metadata, stale evidence, weak evidence, blocked evidence, contradictions, gaps, and `TBD` values. |
| `source_metadata` | Preserve `source_path`, `source_id`, `source_class`, `authority`, `confidence`, `freshness`, `domain`, `owner_role`, `validation_status`, `metadata_missing`, `lifecycle_status`, `generated_at`, and `generated_by` for every Epic 3 output used. |
| `contradictions` | Carry forward unresolved contradictions from Epic 3 or direct source inspection; use an empty array only when checked and none apply. |
| `gaps` | Carry forward unresolved knowledge gaps from Epic 3 or direct source inspection; use an empty array only when checked and none apply. |
| `freshness` | Preserve freshness labels, stale states, and review-after dates for source evidence used. |
| `confidence` | Preserve confidence labels for source evidence used. |
| `validation_status` | Preserve validation status for source evidence and generated outputs used. |
| `source_evidence` | List direct source files and command outputs supporting the goal, including generated output IDs only as advisory evidence. |
| `review_requirement` | Self-audit always; checker review when the task is meaningful or governance/workflow-affecting. |

## Example Completion Report Shape

- Files inspected: list direct source files, not only generated output.
- Files changed: list documentation, memory, and generated index changes.
- Epic 3 intake: list commands used or skipped with reasons.
- Validation: command, result, important output, and follow-up.
- Scope confirmation: no product runtime, future phase, automation, remote, MCP, embedding, vector DB, publication, or release behavior.
