# Business Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business-validation-report` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Records Business validation status, required checks, and MIP-E2-BIZ-001 through MIP-E2-BIZ-004 acceptance evidence. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## MIP-E2-BIZ-001 Build Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Business goals sourced or marked TBD | PASS | `index.md` and `domain.yaml` include sourced goals for demand validation and controlled testing; public launch remains blocked/TBD. | High | Current |
| KPIs defined or flagged missing | PASS | `kpi_map.md` and `kpi_map.json` list 8 KPI signals and missing thresholds, owners, analytics, privacy review, and result evidence. | High | Current |
| Stakeholders mapped or flagged missing | PASS | `stakeholder_map.md` and `stakeholder_map.json` map 10 stakeholder roles and missing named owner gaps. | High | Current |
| Unsupported assumptions marked | PASS | `product_alignment_report.md`, `business_risk_report.md`, and `open_questions.md` mark unsupported revenue, public launch, partnership, Rzeszow rationale, support, and KPI assumptions as TBD. | High | Current |
| Product dependencies mapped | PASS | `product_alignment_report.md` and `dependency_map.md` route Product decision and MVP scope constraints. | High | Current |
| Operations dependencies mapped | PASS | `dependency_map.md`, `business_risk_report.md`, and `product_alignment_report.md` route release, deployment, observability, support, and incident readiness gaps to Operations. | High | Current |
| Compliance risks flagged | PASS | `business_risk_report.md` covers scraping, provider terms, location privacy, data quality, partnerships, and analytics review gaps. | High | Current |

## MIP-E2-BIZ-002 KPI Extraction Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Every KPI is sourced | PASS | `kpi_map.md` and `kpi_map.json` list 8 KPI records with source arrays, confidence, and freshness. | High | Current |
| Formulas listed or marked missing | PASS | Each KPI has a `formula` field; every formula remains `TBD` because no approved analytics, result sheet, or experiment exists. | High | Current |
| Data sources listed or marked missing | PASS | Each KPI has a `data_source` field and the missing data source report lists all current data-source gaps. | High | Current |
| Owners listed or marked missing | PASS | Each KPI has role owners; the missing owner report keeps named owners as `TBD`. | High | Current |
| Vanity metric risks flagged | PASS | `vanity_metric_risk_report` records risk and handling for all 8 KPIs. | High | Current |
| Product feature success metric gaps reported | PASS | `product_feature_success_metric_gap_report` groups all 24 Product feature metric gaps from Product feature inventory evidence. | High | Current |

## MIP-E2-BIZ-003 Stakeholder Map Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Stakeholders are sourced | PASS | `stakeholder_map.md` and `stakeholder_map.json` list 14 stakeholders with source, confidence, and freshness. | High | Current |
| Unknown people represented as roles | PASS | Internal owners and decision makers are represented as role-only stakeholders where named people are not sourced. | High | Current |
| Decision rights included or marked missing | PASS | Every stakeholder record includes decision rights; missing decision makers are also listed in the missing decision-maker report. | High | Current |
| Ownership gaps listed | PASS | Ownership gap report lists missing Business, Product, Operations/support, legal/compliance, and partner/sales ownership. | High | Current |
| Conflicting priorities flagged | PASS | Conflicting priority report records five Business/Product/Operations/Data/partner/vendor priority risks. | High | Current |
| Domain ownership implications reported | PASS | Domain ownership implication report maps impact across Business, Product, UX, Testing, Operations, Architecture, Development, and Data/Compliance. | High | Current |

## MIP-E2-BIZ-004 Business Risk Map Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Risks are sourced or marked inferred | PASS | `business_risk_report.md` and `business_risk_report.json` list 15 risks with source arrays and `evidence_status`; BIZ-RISK-015 is explicitly marked inferred from validation-goal evidence and missing results. | High | Current |
| Required risk groups represented | PASS | All seven required groups are present: market, customer, delivery, operational, compliance, financial, and adoption. | High | Current |
| Owner listed or marked missing | PASS | Every risk includes owner roles; `risks_without_owner` records missing named-owner gaps for approval-sensitive risks. | High | Current |
| Mitigation listed or marked missing | PASS | Every risk includes mitigation text; `risks_without_mitigation` is present and empty with a note that mitigations are routing requirements, not proof of resolution. | High | Current |
| Impact assigned | PASS | Every risk includes `impact` plus affected business goal and affected product area. | High | Current |
| Cross-domain impacts reported | PASS | Cross-domain risk impact report maps Product, UX, Testing, Operations, Architecture, Development, and Business impacts. | High | Current |

## Required Validation For Business Changes

| Change type | Required validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Business docs/artifacts only | `git diff --check`, `npm run brain:index`, `npm run brain:health`; broad domain builds should run `bash scripts/diff-gate.sh`. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Monetization/pricing/payment changes | Product, Architecture, Operations, Testing, privacy/security review, and full app validation. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MONETIZATION_PLAN.md` | High | Current |
| Analytics or data collection changes | Privacy/compliance review plus Architecture, Product, Testing, and Operations validation. | `docs/data/DATA_STRATEGY.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Public launch or support claims | Product readiness, Testing evidence, Operations readiness, and Business owner approval. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `.ai/brain/domains/operations/` | High | Current |

## Validation Evidence

| Command or check | Result | Key output | Scope reason |
| --- | --- | --- | --- |
| MIP-E2-BIZ-001/BIZ-002 structural baseline | PASS | Verified 9 required files, 8 dedicated Business artifacts, 14 source entries, 9 missing source entries, 8 KPI entries, 10 stakeholder entries, 10 risks, 10 Product alignment entries, 10 open questions, source/confidence/freshness coverage, and JSON/YAML validity. | Structural baseline for Business Knowledge Domain Builder plus KPI source-map expansion. |
| MIP-E2-BIZ-002 structural check | PASS | Verified 8 KPI records with required source/confidence/freshness fields, formulas, missing data sources, owner gaps, target values, review cadence, Product feature links, operational metric links, undefined KPI report, missing data source report, missing owner report, vanity metric risk report, Product feature success metric gap report, and all 24 Product feature IDs represented. | Focused structural validation for Business KPI Extraction acceptance. |
| MIP-E2-BIZ-003 structural check | PASS | Verified 14 stakeholder records with required id/name/type/responsibilities/decision-rights/domain/product/communication/source/confidence/freshness fields, allowed stakeholder types, ownership gap report, missing decision-maker report, conflicting priority report, and domain ownership implication report. | Focused structural validation for Stakeholder Knowledge Map acceptance. |
| MIP-E2-BIZ-004 structural check | PASS | Verified 15 risks, required risk fields, all seven risk groups, owner/mitigation reports, inferred-risk labeling, and cross-domain impact report. | Focused structural validation for Business Risk Knowledge Map acceptance. |
| `npm run brain:index` | PASS | Indexed 461 files across 86 directories and refreshed `.ai/brain/index/`. | Required AI Brain index refresh after domain artifacts changed. |
| `npm run brain:health` | PASS | AI Brain health check reported 0 errors and 0 warnings; metadata, template metadata, review finding registry, memory integrity, generated artifact freshness, local references, and generated text secret scan passed. | Required AI Brain governance validation for broad domain artifacts. |
| `bash scripts/diff-gate.sh` | PASS | Passed diff hygiene, staged diff hygiene, untracked hygiene, typecheck, lint, 28 Vitest tests, and web export. | Full local confidence gate for broad AI Brain/domain documentation changes. |
| Local `codex review --uncommitted` | PARTIAL | Started with a 120-second bound after deterministic validation; it inspected the diff and ran JSON/YAML checks, but timed out without final verdict or actionable findings. | Local checker attempt for broad docs-only changes; deterministic gates remained PASS. |
| Local `codex review --uncommitted` for MIP-E2-BIZ-002 | PARTIAL after fix | Started with a 120-second bound; review inspection surfaced missing `product-feature-003` coverage in the Product feature success metric gap report. That issue was fixed, but the review timed out before a final verdict. | Local checker attempt for KPI extraction; deterministic gates passed after the fix. |
| Local `codex review --uncommitted` for MIP-E2-BIZ-003 | PARTIAL | Started with a 120-second bound after deterministic validation; it inspected the stakeholder-map diff but timed out without final verdict or actionable repository findings. | Local checker attempt for Stakeholder Knowledge Map; deterministic gates remained PASS. |
| MIP-E2-BIZ-003 validation gates | PASS | Structural check passed; `npm run brain:index` indexed 461 files; `npm run brain:health` passed with 0 errors and 0 warnings; `bash scripts/diff-gate.sh` passed typecheck, lint, 28 tests, and web export. | Validation evidence for Stakeholder Knowledge Map acceptance. |
| Local `codex review --uncommitted` for MIP-E2-BIZ-004 | PARTIAL | Started with a 120-second bound after deterministic validation; captured output showed the review reran `bash scripts/diff-gate.sh`, checked risk-report source paths, and timed out without final verdict or actionable repository findings. | Local checker attempt for Business Risk Knowledge Map; deterministic gates remained PASS. |
| MIP-E2-BIZ-004 validation gates | PASS | Structural check passed; `npm run brain:index` indexed 461 files; `npm run brain:health` passed with 0 errors and 0 warnings; `bash scripts/diff-gate.sh` passed diff hygiene, typecheck, lint, 28 tests, and web export. | Validation evidence for Business Risk Knowledge Map acceptance. |

Note: This build is documentation/AI Brain only. It does not implement analytics, payments, pricing, support tooling, partnerships, compliance approvals, deployment, or product behavior.
