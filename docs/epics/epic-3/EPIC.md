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

Make AI Brain source-aware and deterministic enough to support retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, and future Epic 4 handoff without changing product runtime behavior.

## Scope

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| Intelligence contracts | Define shared source-aware metadata and capability schemas for retrieval, context packets, and impact reports. | AI Brain maintainers | `implemented` |
| Source-aware retrieval | Extend local Brain search with JSON retrieval output enriched from Epic 2 source metadata, contradictions, and gaps. | AI Brain maintainers | `certified` |
| Authority-aware ranking | Rank JSON retrieval output using deterministic source authority, source class, confidence, freshness, validation, contradiction, gap, and metadata completeness signals. | AI Brain maintainers | `certified` |
| Structured context packets | Generate deterministic Maker and Checker context packets from ranked retrieval output. | AI Brain maintainers | `certified` |
| Impact and dependency reasoning | Generate deterministic local impact reports from Epic 2 dependency maps, impact seed maps, contradictions, gaps, and domain quality metadata. | AI Brain maintainers | `certified` |
| Retrieval policy | Document source-aware retrieval and authority-aware ranking rules. | AI Brain maintainers | `implemented` |
| Context and impact examples | Provide deterministic local examples for Maker/Checker packets and impact reports. | AI Brain maintainers | `certified` |
| Search evolution and final validation | Add search-evolution artifacts, final validation report, acceptance report, capability matrix, and final Epic 4 handoff packet. | AI Brain maintainers | `certified` |
| Validation and handoff | Add validation checklist, search/ranking/context/impact/final validation reports, and Epic 4 handoff packet. | AI Brain maintainers | `certified` |

## Non-Goals

| Non-goal | Reason |
| --- | --- |
| Product runtime feature changes | Epic 3 is AI Brain SDLC support, not user-facing Makdolan app behavior. |
| Remote services, embeddings, vector DB, MCP, or external APIs | Current scope is deterministic and local-first unless a later approved decision changes this boundary. |
| Runtime search evolution or Epic 4 Agent Harness behavior | Phase 06 adds policy/log artifacts and final validation only; runtime logging, automatic learning, and later agent orchestration remain future work. |
| Source-of-truth overwrites from generated intelligence output | Generated outputs must remain advisory/navigation aids and preserve source metadata. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Phase 01 contract completeness | All required `.ai/brain/intelligence/` files exist and preserve source-aware metadata. | `.ai/brain/intelligence/validation/validation_checklist.md` |
| Phase 02 retrieval completeness | `brain:search` supports deterministic JSON output with source metadata, contradictions, gaps, eight-domain coverage, and validation flags. | `.ai/brain/intelligence/validation/search_quality_report.md`; `npm run brain:search:validate` |
| Phase 03 ranking completeness | JSON retrieval output includes deterministic ranking score, tier, explanation, signals, penalties, and warnings. | `.ai/brain/intelligence/validation/ranking_validation_report.md`; `npm run brain:search:validate` |
| Phase 04 context packet completeness | `brain:context --json` generates deterministic Maker and Checker packets from ranked retrieval output. | `.ai/brain/intelligence/validation/context_packet_validation_report.md`; `npm run brain:context:validate` |
| Phase 05 impact/dependency completeness | `brain:impact --json` generates deterministic reports with direct/indirect impacts, dependency paths, dependency findings, gaps, contradictions, validation requirements, and readiness warnings. | `.ai/brain/intelligence/validation/impact_analysis_validation_report.md`; `npm run brain:impact:validate` |
| Phase 06 final validation completeness | Search-evolution artifacts, final validation report, acceptance report, capability matrix, and Epic 4 handoff packet exist and distinguish local PASS from release readiness. | `.ai/brain/intelligence/validation/epic_3_final_validation_report.md`; `.ai/brain/intelligence/validation/epic_3_acceptance_report.md` |
| Local determinism | No remote service, embedding, vector DB, MCP, or runtime product feature code is introduced. | Local diff inspection and validation output. |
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
| `.ai/brain/domains/cross_domain_dependency_map.json` | Cross-domain dependency graph for impact reasoning. |
| `.ai/brain/domains/epic_3_impact_analysis_seed_map.json` | Entity-level relationship seed graph for impact reasoning. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `active` |
| Current phase | `phase-06-search-evolution-final-validation` |
| Last updated | `2026-07-03` |
| Last reviewed by | `AI Brain maintainers` |

## Notes

- Phase 01 was moved onto the proper `epic/epic-3-intelligence-layer` branch after initially being drafted on a non-epic branch.
- No publication is allowed until the local phase certificate passes for the current phase-work commit.
- Phase 02 JSON retrieval output is generated/advisory and does not override canonical source files.
- Phase 04 context packet output is generated/advisory and does not replace direct source inspection.
- Phase 05 impact report output is generated/advisory, uses Epic 2 graph inputs read-only, and does not prove release readiness.
- Phase 06 search-evolution artifacts are advisory policy/log artifacts and do not enable runtime logging, automatic learning, or Epic 4 behavior.
