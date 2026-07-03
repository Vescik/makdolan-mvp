# Release Notes

Use this file as the draft source for the final GitHub Release notes after the epic receives final release certification.

## Summary

Epic 3 builds the AI Brain Intelligence Layer: deterministic, local, source-aware contracts and later implementation phases for retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, and Epic 4 handoff.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| None in Phase 01 | No user-facing app behavior changes. | Phase 01 is docs and schema contracts only. |
| None in Phase 02 | No user-facing app behavior changes. | Phase 02 changes local AI Brain tooling only. |
| None in Phase 03 | No user-facing app behavior changes. | Phase 03 changes ranked local AI Brain JSON retrieval only. |
| None in Phase 04 | No user-facing app behavior changes. | Phase 04 changes local AI Brain context-packet tooling only. |
| None in Phase 05 | No user-facing app behavior changes. | Phase 05 changes local AI Brain impact/dependency tooling only. |
| None in Phase 06 | No user-facing app behavior changes. | Phase 06 changes local AI Brain search-evolution docs, final validation, and handoff artifacts only. |

## Developer-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| Intelligence Layer contracts | Future AI Brain retrieval, ranking, context, and impact work has stable local schemas and policy docs. | `.ai/brain/intelligence/` |
| Source-aware Brain search JSON mode | Local maintainers can run deterministic JSON retrieval with source metadata, contradictions, gaps, searched domains, searched files, and validation flags. | Use `npm --silent run brain:search -- "query" --json` for machine-readable output. |
| Authority-aware JSON ranking | JSON retrieval results include `ranking_score`, `ranking_tier`, `ranking_explanation`, `ranking_signals`, `ranking_penalties`, and `ranking_warnings`. | Human-readable search remains keyword-ranked for backward compatibility. |
| Structured context packets | Local maintainers can generate Maker and Checker JSON packets from ranked retrieval output. | Use `npm --silent run brain:context -- "query" --json --mode=maker` or `--mode=checker`. |
| Impact and dependency reports | Local maintainers can generate deterministic JSON impact reports from Epic 2 dependency maps, seed maps, gaps, contradictions, and domain metadata. | Use `npm --silent run brain:impact -- "query" --json --target=... --domain=... --depth=2`. |
| Search JSON validator | Phase 02 adds deterministic validation for eight domain queries plus contradiction and gap lookups. | `npm run brain:search:validate` |
| Context packet validator | Phase 04 adds deterministic validation for Maker/Checker packets, gaps, contradictions, metadata preservation, generated-output warnings, and Phase 05 guardrails. | `npm run brain:context:validate` |
| Impact analysis validator | Phase 05 adds deterministic validation for Product, UX, Design, API/data, Testing, Operations, Business, contradiction, gap, missing-owner, circular dependency, and multi-domain normalization cases. | `npm run brain:impact:validate` |
| Search-evolution artifacts | Phase 06 adds advisory failed-query, feedback, synonym, policy, metrics, and backlog artifacts for future approved search hardening. | `.ai/brain/intelligence/search_evolution/`; no runtime logging is enabled. |
| Final validation and acceptance reports | Phase 06 adds local final validation, local acceptance, and capability matrix reports. | Local PASS remains distinct from PR/merge/final release readiness. |
| Epic 4 handoff packet | Future Agent Harness work has a final Epic 3 input contract boundary. | No Epic 4 implementation in Phase 06. |

## Breaking Changes

| Breaking change | Impact | Required action |
| --- | --- | --- |
| `None known` | `None` | `None` |

## Migration Notes

| Migration | Required? | Steps |
| --- | --- | --- |
| `None known` | no | `None` |

## Known Limitations

| Limitation | Impact | Follow-up |
| --- | --- | --- |
| JSON search output is advisory | Consumers must inspect source files before planning or editing; generated retrieval output is not source of truth. | Preserve source metadata and use source-of-truth routing. |
| Ranking is local deterministic only | Ranking uses local metadata and does not use embeddings, vector DB, model scoring, or remote services. | Future tuning can adjust Phase 03 weights after checker review. |
| Context packets are advisory | Consumers must inspect returned source files before implementing or reviewing; generated packets are not source of truth. | Preserve source metadata and warnings. |
| Impact reports are advisory | Consumers must inspect source files before implementation/review; generated reports do not prove release readiness. | Preserve source metadata, dependency findings, gaps, contradictions, and readiness warnings. |
| Multi-domain seed relationships are normalized | Seed relationships that mention multiple domains are split into deterministic single-domain report values. | Preserve canonical domain ownership and avoid semicolon-combined report domains. |
| Runtime search evolution remains future work | Phase 06 adds policy/log artifacts only and does not enable default runtime logging, learned ranking, automatic synonym application, or new retrieval infrastructure. | Keep embeddings, vector DB, MCP, remote services, and Epic 4 behavior out of scope until approved. |

## Validation Summary

| Evidence | Result |
| --- | --- |
| Local Phase 01 validation | Certified locally. |
| Local Phase 02 validation | Certified locally. |
| Local Phase 03 validation | Certified locally. |
| Local Phase 04 validation | Certified locally. |
| Local Phase 05 validation | Certified locally. |
| Local Phase 06 validation | Certified locally after `phase-06-certificate.json` passes. |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Final release certificate has not passed yet.` |
