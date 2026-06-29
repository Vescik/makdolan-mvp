# Knowledge Domain Validation Checklist

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-validation-checklist` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines acceptance checks for Epic 2 Knowledge Domain structure changes. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Structural Checks

| Check | Requirement | Status |
| --- | --- | --- |
| Domain folders | Product, UX, Design, Architecture, Development, Testing, Operations, and Business folders exist in lowercase. | Required |
| Domain files | Each domain has `domain.yaml`, `index.md`, `source_map.json`, `glossary.md`, `decisions.md`, `rules.md`, `dependency_map.md`, `open_questions.md`, and `validation_report.md`. | Required |
| Shared files | Registry, dependency map, source confidence, freshness, validation checklist, source inventory, source-of-truth resolver, contradiction report, gap report, acceptance report, and Epic 3 handoff packet exist. | Required |
| Machine-readable artifacts | `domain_registry.yaml`, each `domain.yaml`, and each `source_map.json` parse as structured data. | Required |
| Registry coverage | `domain_registry.yaml` includes all eight domains with id, name, purpose, owner role, key artifacts, source-of-truth, update frequency, dependency links, agent access level, validation requirements, and status. | Required |
| Resolver coverage | `source_of_truth_resolver.md` and `source_of_truth_resolver.json` include Product, UX, Design, Architecture, Development, Testing, Operations, and Business with conflicts, unresolved questions, and confidence scores. | Required |
| Source metadata | Important claims include source, confidence, and freshness. | Required |
| Unknowns | Unknown or missing facts are marked `TBD`. | Required |
| Contradictions | Cross-source conflicts are recorded in `contradiction_report.md` and not silently resolved. | Required |
| Gaps | Missing evidence is recorded in `knowledge_gap_report.md` or domain `open_questions.md`. | Required |

## Command Checks

| Command | Required when | Expected result |
| --- | --- | --- |
| `npm run brain:index` | Domain files are added, renamed, or removed. | PASS |
| `npm run brain:health` | AI Brain domain artifacts change. | PASS |
| `git diff --check` | Any documentation or artifact change. | PASS |
| `bash scripts/diff-gate.sh` | Broad AI Brain domain changes or generated-style artifacts are added. | PASS |

## Acceptance Rule

Epic 3 may consume the domain structure only after the structural checks pass and validation evidence is recorded in `epic_2_acceptance_report.md`.
