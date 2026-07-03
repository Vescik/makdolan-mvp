# Retrieval Search Examples

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-search-examples` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Provides representative future search examples and expected metadata shapes for Epic 3 retrieval. |
| domain | AI Brain retrieval |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

These examples show the implemented Phase 02 JSON search output shape. Use silent npm output or the direct Node script when piping JSON because npm's normal run banner is not machine-readable JSON.

```bash
npm --silent run brain:search -- "budget recommendation" --limit=5 --json
node .ai/brain/scripts/search-brain.mjs "budget recommendation" --limit=5 --json
```

Human-readable search remains available:

```bash
npm run brain:search -- "budget recommendation" --limit=5
```

## Example: Source Authority Query

Query:

```text
Which source defines AI Brain source-of-truth classes?
```

Expected record shape:

```json
{
  "schema_version": "1.0",
  "record_type": "search_result",
  "result_id": "search-result-01-ai-brain-governance-source-of-truth-map-md",
  "query": "Which source defines AI Brain source-of-truth classes?",
  "rank": 1,
  "title": "AI Brain Source-Of-Truth Map",
  "heading": "AI Brain Source-Of-Truth Map",
  "summary": "Defines canonical, generated, advisory, memory, archive, template, and adapter classifications.",
  "snippet": "Defines canonical, generated, advisory, memory, archive, template, and adapter classifications.",
  "snippets": [],
  "source_path": ".ai/brain/governance/source-of-truth-map.md",
  "source_id": "ai-brain-source-of-truth-map",
  "source_class": "canonical",
  "authority": "Defines AI Brain knowledge authority, file classification, and metadata expectations.",
  "confidence": "High",
  "freshness": {
    "last_reviewed": "2026-06-28",
    "review_after": "2026-07-26",
    "freshness_label": "Current",
    "stale": false,
    "source_last_updated": "2026-06-28"
  },
  "domain": "AI Brain governance",
  "owner_role": "AI Brain maintainers",
  "validation_status": "validated",
  "matched_terms": ["source", "truth", "classes"],
  "related_entities": ["AI Brain governance"],
  "contradictions": [],
  "gaps": [],
  "open_questions": [],
  "suggested_next_files": [".ai/brain/governance/source-of-truth-map.md"],
  "metadata_missing": [],
  "lifecycle_status": "active",
  "generated_at": "2026-07-02T00:00:00Z",
  "generated_by": "npm run brain:search -- --json",
  "rank_explanation": "Canonical governance source directly answers the classification question.",
  "next_actions": ["Inspect .ai/brain/governance/source-of-truth-map.md before relying on generated artifacts."]
}
```

## Example: Blocked Future Scope Query

Query:

```text
Can Epic 3 implement backend provider retrieval now?
```

Expected metadata behavior:

- Rank current Product, Architecture, Operations, and contradiction/gap sources above generated summaries.
- Include blocking gaps for backend/API/provider/auth/persistence contracts.
- Include contradictions where future services could be mistaken for shipped implementation.
- Return a stop condition instead of inferring implementation approval.

Expected abbreviated record:

```json
{
  "schema_version": "1.0",
  "record_type": "search_result",
  "result_id": "search-result-01-ai-brain-domains-knowledge-gap-report-md",
  "query": "Can Epic 3 implement backend provider retrieval now?",
  "rank": 1,
  "title": "Knowledge Gap Report",
  "heading": "Knowledge Gap Report",
  "summary": "Future backend/API/provider/auth/persistence contracts are missing and block service-provider implementation readiness.",
  "snippet": "Future backend/API/provider/auth/persistence contracts are missing and block service-provider implementation readiness.",
  "snippets": [],
  "source_path": ".ai/brain/domains/knowledge_gap_report.md",
  "source_id": "KG-IMP-001",
  "source_class": "canonical",
  "authority": "Tracks source gaps and blocking status for Knowledge Domains.",
  "confidence": "High",
  "freshness": {
    "last_reviewed": "2026-07-01",
    "review_after": "2026-08-01",
    "freshness_label": "Current",
    "stale": false,
    "source_last_updated": "2026-07-02"
  },
  "domain": ["Architecture", "Development", "Operations", "Testing"],
  "owner_role": "Architecture owner",
  "validation_status": "blocked",
  "matched_terms": ["epic", "backend", "provider", "retrieval"],
  "related_entities": ["Architecture", "Development", "Operations", "Testing", "KC-006", "KG-IMP-001"],
  "contradictions": [
    {
      "id": "KC-006",
      "summary": "Future Architecture services conflict with current local-only Development implementation.",
      "severity": "High",
      "source_path": ".ai/brain/domains/contradiction_report.md"
    }
  ],
  "gaps": [
    {
      "id": "KG-IMP-001",
      "summary": "Backend, API, provider, authentication, authorization, queue, and event contracts are missing because they are not shipped.",
      "severity": "High",
      "source_path": ".ai/brain/domains/knowledge_gap_report.md"
    }
  ],
  "open_questions": [
    {
      "id": "KG-IMP-001",
      "summary": "Backend, API, provider, authentication, authorization, queue, and event contracts are missing because they are not shipped.",
      "source_path": ".ai/brain/domains/knowledge_gap_report.md"
    }
  ],
  "suggested_next_files": [
    ".ai/brain/domains/knowledge_gap_report.md",
    ".ai/brain/domains/contradiction_report.md"
  ],
  "metadata_missing": [],
  "lifecycle_status": "active",
  "generated_at": "2026-07-02T00:00:00Z",
  "generated_by": "npm run brain:search -- --json",
  "rank_explanation": "Blocking source gap and contradiction directly answer implementation readiness.",
  "next_actions": ["Do not implement provider retrieval until Product, Architecture, Operations, Security, and Testing contracts are approved."]
}
```

## Example: Domain Routing Query

Query:

```text
What files should a recommendation scoring change inspect?
```

Expected behavior:

- Include Product, Development, Testing, and data/scoring sources.
- Include source code and tests for shipped behavior.
- Include domain dependency records as routing aids, not implementation truth.
- Preserve owner roles and validation requirements.

Phase 02 JSON output should include one record per source and never collapse source classes into an unsourced answer.

## Phase 02 Smoke Queries

Use these query classes to validate source-aware retrieval coverage:

| Coverage | Query |
| --- | --- |
| Product lookup | `Product MVP budget recommendation` |
| UX flow lookup | `UX budget flow screen state` |
| Design component lookup | `Design Button component token` |
| Architecture/service lookup | `Architecture backend service boundary` |
| Development/API lookup | `Development API map package scripts` |
| Testing coverage lookup | `Testing coverage smoke diff gate` |
| Operations/release lookup | `Operations release rollback certificate` |
| Business/KPI lookup | `Business KPI monetization hypothesis` |
| Contradiction lookup | `KC-006 future Architecture services conflict` |
| Knowledge gap lookup | `KG-IMP-001 backend API provider contracts missing` |

Validate all examples with:

```bash
npm run brain:search:validate
```
