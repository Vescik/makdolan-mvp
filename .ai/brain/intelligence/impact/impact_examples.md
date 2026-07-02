# Impact Report Examples

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-impact-examples` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Provides representative future impact and dependency report examples for Epic 3. |
| domain | AI Brain impact |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

These examples show expected future Phase 05 impact report shape. They are examples only. Phase 01 does not implement impact traversal or dependency reasoning code.

## Example: Preference Tag Change

```json
{
  "schema_version": "1.0",
  "report_type": "impact_report",
  "report_id": "impact-preference-tag-change",
  "change_description": "Add a new preference tag to recommendation filtering.",
  "change_target": {
    "target_type": "domain",
    "target_path": "src/domain/recommendations/",
    "summary": "Potential future change to preference vocabulary and scoring inputs."
  },
  "generated_at": "2026-07-02T00:00:00Z",
  "generated_by": "future npm run brain:impact -- --json",
  "lifecycle_status": "draft",
  "source_records": [
    {
      "source_path": ".ai/brain/domains/epic_3_impact_analysis_seed_map.json",
      "source_id": "E3-REL-002",
      "source_class": "canonical",
      "authority": "Provides entity-level relationship seed graph for Epic 3 impact analysis.",
      "confidence": "High",
      "freshness": {
        "last_reviewed": "2026-07-01",
        "review_after": "2026-08-01",
        "freshness_label": "Current",
        "stale": false,
        "source_last_updated": "2026-07-01"
      },
      "domain": ["Product", "UX"],
      "owner_role": "AI Brain maintainers",
      "validation_status": "validated",
      "lifecycle_status": "active"
    }
  ],
  "affected_domains": [
    {
      "domain": "Product",
      "owner_role": "Product owner",
      "impact_type": "direct",
      "confidence": "High"
    },
    {
      "domain": "Development",
      "owner_role": "Engineering lead",
      "impact_type": "direct",
      "confidence": "High"
    },
    {
      "domain": "Testing",
      "owner_role": "Quality lead",
      "impact_type": "validation",
      "confidence": "High"
    }
  ],
  "direct_impacts": [
    {
      "target": "src/domain/recommendations/",
      "impact": "Preference vocabulary can affect deterministic scoring and filters.",
      "source_path": ".ai/brain/domains/epic_3_impact_analysis_seed_map.json",
      "confidence": "High"
    }
  ],
  "indirect_impacts": [
    {
      "target": "src/screens/PreferencesScreen.tsx",
      "impact": "Preference labels or selected states may need UI and accessibility review if implementation scope is approved.",
      "source_path": ".ai/brain/domains/cross_domain_dependency_map.json",
      "confidence": "High"
    }
  ],
  "dependency_paths": [
    {
      "path_id": "path-preference-product-development-testing",
      "dependency_ids": ["XD-004", "XD-018"],
      "domains": ["Product", "Development", "Testing"],
      "summary": "Product preference scope affects implementation; implementation changes require testing evidence.",
      "confidence": "High"
    }
  ],
  "matched_domains": [
    {
      "domain": "Product",
      "owner_role": "Product owner",
      "why_matched": "Preference vocabulary changes affect Product feature scope and acceptance criteria.",
      "confidence": "High"
    },
    {
      "domain": "Development",
      "owner_role": "Engineering lead",
      "why_matched": "Preference parser, tag labels, scoring, and tests may change.",
      "confidence": "High"
    },
    {
      "domain": "Testing",
      "owner_role": "Quality lead",
      "why_matched": "Changed vocabulary needs domain tests and UI smoke checks.",
      "confidence": "High"
    }
  ],
  "dependency_edges": [
    {
      "dependency_id": "XD-004",
      "source_domain": "Product",
      "target_domain": "Development",
      "dependency_type": "implementation",
      "impact_if_changed": "Product behavior changes require implementation updates, source-aware tests, and possibly domain artifact updates.",
      "confidence": "High",
      "source_path": ".ai/brain/domains/cross_domain_dependency_map.json"
    },
    {
      "dependency_id": "XD-018",
      "source_domain": "Development",
      "target_domain": "Testing",
      "dependency_type": "testing",
      "impact_if_changed": "Interface or data-model changes require tests or explicit uncovered/manual-required gaps.",
      "confidence": "High",
      "source_path": ".ai/brain/domains/cross_domain_dependency_map.json"
    }
  ],
  "impacted_files": [
    {
      "path": "src/domain/recommendations/",
      "reason": "Preference tags can affect deterministic recommendation logic and test fixtures.",
      "source_class": "source_code",
      "validation_status": "needs-review"
    },
    {
      "path": "src/screens/PreferencesScreen.tsx",
      "reason": "Preference chips and labels are user-facing.",
      "source_class": "source_code",
      "validation_status": "needs-review"
    }
  ],
  "validation_recommendations": [
    "Use Domain Logic profile if scoring/filtering changes.",
    "Escalate to UI/Screens profile if preference UI changes.",
    "Run npm run typecheck, npm test, npm run lint, npm run build:web, and git diff --check when UI and domain logic both change."
  ],
  "risks": [
    {
      "id": "risk-preference-scope-expansion",
      "summary": "A new preference tag could expand Product scope without an accepted decision.",
      "severity": "medium",
      "mitigation": "Require Product source evidence before implementation."
    }
  ],
  "blockers": [
    {
      "id": "blocker-product-approval",
      "summary": "Implementation is blocked if the preference tag is not approved by Product source-of-truth.",
      "blocking_status": "blocking",
      "required_resolution": "Add or cite an accepted Product decision before implementation."
    }
  ],
  "validation_requirements": [
    "Use Domain Logic profile if recommendation scoring or filtering changes.",
    "Use UI/Screens profile if visible preference UI changes.",
    "Run AI Brain impact validation again after source changes."
  ],
  "contradictions": [],
  "gaps": [],
  "risk_level": "medium",
  "confidence": "High",
  "stop_conditions": [
    "Stop if the tag expands Product scope beyond approved preference vocabulary without Product decision evidence."
  ],
  "next_actions": [
    "Inspect Product scope docs, recommendation source, PreferencesScreen, and tests before planning implementation."
  ]
}
```

## Example: Backend Provider Proposal

Expected report behavior:

- Risk level should be `high` or `critical`.
- Contradictions should include `KC-006` and likely `KC-010`.
- Gaps should include `KG-IMP-001`, `KG-IMP-002` when persistence is involved, and Operations gaps when deployment/secrets are implied.
- Stop conditions should block implementation unless Product, Architecture, Security, Operations, and Testing approvals exist.

This example is intentionally not a green-light implementation plan.
