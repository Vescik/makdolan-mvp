# Testing Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-dependency-map` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Maps Testing dependencies and downstream impacts. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Direction | Domain | Dependency | Testing provides | Impact | Validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product defines features, acceptance criteria, MVP boundaries, and release expectations. | Coverage status for shipped/planned features and acceptance gaps. | Features without tests or metrics remain risky and must be flagged. | Inspect Product feature inventory and acceptance docs before claiming coverage. | `product/feature_inventory.md`; Product docs | High | Current |
| Upstream | UX | UX defines flows, screen states, accessibility behavior, empty/error states, and usability risks. | Flow, state, manual smoke, and accessibility test requirements. | Missing UX state evidence blocks readiness claims. | Inspect UX flow, screen-state, and accessibility artifacts. | `ux/flow_inventory.md`; `ux/screen_state_map.md`; `ux/accessibility_audit.md` | High | Current |
| Upstream | Design | Design defines components, visual states, token/contrast gaps, release asset evidence, and design-code mismatches. | Component, visual, contrast, focus, screenshot, and release asset test requirements. | Components without tests/states remain uncovered or manual-required. | Inspect Design component map and mismatch report. | `design/component_map.md`; `design/design_code_mismatch_report.md` | High | Current |
| Upstream | Architecture | Architecture defines current/future boundaries, data flows, security risks, and missing service contracts. | Contract, integration, security, migration, monitoring, and failure-mode test requirements. | Future services cannot be called ready without contracts and tests. | Inspect Architecture system boundary, data-flow, and risk artifacts. | `architecture/system_boundary_map.md`; `architecture/data_flow_map.md`; `architecture/architecture_risk_report.md` | High | Current |
| Upstream | Development | Development defines source modules, routes, APIs/interfaces, data models, tests, package scripts, and local gate scripts. | Current automated coverage map and test gaps. | Source/API/data model changes require tests or explicit gaps. | Inspect Development API map, data model map, rules, and validation report. | `development/api_map.md`; `development/data_model_map.md`; `src/**/*.test.ts` | High | Current |
| Upstream | Operations | Operations defines CI, publication gates, certificate policy, release workflows, remote evidence boundaries, and deployment constraints. | Validation evidence required for PR, phase certification, and release readiness. | Missing certificate/remote/release evidence blocks publication or release. | Inspect Operations domain, workflows, epic policy, and certificate policy. | `.github/workflows/`; `docs/epic-branch-policy.md`; `docs/local-phase-certification.md` | High | Current |
| Downstream | Business | Business depends on Testing for user-test, metrics, reliability, and readiness evidence before commercial claims. | Gap status and evidence boundaries for market and metric claims. | Business metrics remain TBD until measured/tested evidence exists. | Inspect Business domain before using Testing claims for monetization/readiness. | `business/domain.yaml`; `project-context/TEST_STRATEGY.md` | Medium | Review soon |

## Cross-Domain Coverage Routing

| Testing area | Primary upstream domains | Required evidence before readiness claim |
| --- | --- | --- |
| Product features | Product; Development | Feature acceptance criteria plus automated/manual coverage or explicit gap. |
| UX flows and screen states | UX; Development | Flow smoke, state validation, and accessibility evidence where applicable. |
| Components and visual states | Design; UX; Development | Component/state tests or manual visual/focus/contrast evidence. |
| APIs and data models | Development; Architecture | Unit/contract/integration tests or explicit missing implementation status. |
| CI, publication, release | Operations; Development | Local gate, workflow evidence, phase certificate, release certification. |
| Security/privacy | Architecture; Operations; Development | Security preflight, source diff/secret review, negative-path and contract tests for sensitive scopes. |
| Business metrics | Business; Product; UX | Completed user-test or analytics evidence; templates are not evidence. |

## High-Impact Dependency Notes

- Testing cannot close Product, UX, Design, Architecture, Development, Operations, or Business gaps by summarizing them; it must route back to source domains.
- Automated coverage currently proves pure logic/helper behavior, not rendered UI, routes, native behavior, accessibility, visual regression, backend contracts, persistence, performance, or business metrics.
- Release readiness needs both local gate evidence and explicit manual/remote/native evidence for affected surfaces.
