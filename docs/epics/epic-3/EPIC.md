# Epic

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `epic-3` |
| Epic title | `Intelligence Layer` |
| Owner | `AI Brain maintainers` |
| Target release version | `v0.3.0` |
| Target branch | `main` |
| Epic branch name | `epic/epic-3-intelligence-layer` |

## Business Goal

Make AI Brain source-aware and deterministic enough to support future retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, and Epic 4 handoff without changing product runtime behavior.

## Scope

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| Intelligence contracts | Define shared source-aware metadata and capability schemas for retrieval, context packets, and impact reports. | AI Brain maintainers | `in-progress` |
| Retrieval policy | Document future source-aware retrieval and authority-aware ranking rules without implementing ranking code in Phase 01. | AI Brain maintainers | `in-progress` |
| Context and impact examples | Provide deterministic local examples for Maker/Checker packets and impact reports. | AI Brain maintainers | `in-progress` |
| Validation and handoff | Add Phase 01 validation checklist and Epic 4 handoff placeholder. | AI Brain maintainers | `in-progress` |
| Later implementation phases | Phase 02 source-aware retrieval, Phase 03 ranking, Phase 04 context packets, and Phase 05 dependency reasoning. | AI Brain maintainers | `planned` |

## Non-Goals

| Non-goal | Reason |
| --- | --- |
| Product runtime feature changes | Epic 3 is AI Brain SDLC support, not user-facing Makdolan app behavior. |
| Remote services, embeddings, vector DB, MCP, or external APIs | Current scope is deterministic and local-first unless a later approved decision changes this boundary. |
| Retrieval/ranking/context/impact implementation in Phase 01 | Phase 01 is contracts, docs, schemas, examples, validation, and handoff only. |
| Source-of-truth overwrites from generated intelligence output | Generated outputs must remain advisory/navigation aids and preserve source metadata. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Phase 01 contract completeness | All required `.ai/brain/intelligence/` files exist and preserve source-aware metadata. | `.ai/brain/intelligence/validation/validation_checklist.md` |
| Local determinism | No remote service, embedding, vector DB, MCP, or runtime feature code is introduced in Phase 01. | Local diff inspection and validation output. |
| AI Brain health | Health, index, diff hygiene, and full local diff gate pass before certification. | `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` |

## Source Links

| Source | Purpose |
| --- | --- |
| `AGENTS.md` | Repository rules and Codex workflow. |
| `.ai/brain/governance/validation-profiles.md` | Validation profile selection. |
| `.ai/brain/governance/retrieval-contracts.md` | Existing retrieval/search/impact/context contract guidance. |
| `.ai/brain/domains/epic_3_handoff_packet.md` | Epic 2 to Epic 3 input handoff. |
| `.ai/brain/domains/source_inventory.json` | Source-aware authority corpus. |
| `.ai/brain/domains/source_of_truth_resolver.json` | Domain-level source authority routing. |
| `.ai/brain/domains/cross_domain_dependency_map.json` | Cross-domain dependency graph for future impact reasoning. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `active` |
| Current phase | `phase-01-intelligence-layer` |
| Last updated | `2026-07-02` |
| Last reviewed by | `AI Brain maintainers` |

## Notes

- Phase 01 was moved onto the proper `epic/epic-3-intelligence-layer` branch after initially being drafted on a non-epic branch.
- No publication is allowed until the local phase certificate passes for the current phase-work commit.
