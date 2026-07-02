# Context Packet Examples

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-context-packet-examples` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Provides representative Maker and Checker packet examples for future Epic 3 context generation. |
| domain | AI Brain context |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

These examples show the expected shape of future Phase 04 context packet generation. They are examples only. Phase 01 does not implement a context packet generator.

## Example Maker Packet

```json
{
  "schema_version": "1.0",
  "packet_type": "maker",
  "packet_id": "context-maker-epic3-phase02-retrieval",
  "task": "Implement source-aware retrieval and JSON search output.",
  "objective": "Plan Phase 02 retrieval work from canonical retrieval contracts and Epic 2 source artifacts.",
  "intent": "Give the Maker the minimum source-aware context needed to plan retrieval implementation without expanding scope.",
  "phase": "DISCOVER",
  "audience": "Maker agent",
  "generated_at": "2026-07-02T00:00:00Z",
  "generated_by": "future npm run brain:context -- --json",
  "lifecycle_status": "draft",
  "source_records": [
    {
      "source_path": ".ai/brain/governance/retrieval-contracts.md",
      "source_id": "ai-brain-retrieval-contracts",
      "source_class": "canonical",
      "authority": "Defines structured retrieval output contracts for AI Brain index, search, impact, and context workflows.",
      "confidence": "High",
      "freshness": {
        "last_reviewed": "2026-06-26",
        "review_after": "2026-07-26",
        "freshness_label": "Current",
        "stale": false,
        "source_last_updated": "2026-06-26"
      },
      "domain": "AI Brain retrieval",
      "owner_role": "AI Brain maintainers",
      "validation_status": "validated",
      "lifecycle_status": "active"
    }
  ],
  "source_evidence": [
    {
      "source_path": ".ai/brain/governance/retrieval-contracts.md",
      "source_id": "ai-brain-retrieval-contracts",
      "claim": "Future JSON search output must preserve source metadata and remain local-first.",
      "evidence_type": "governance",
      "confidence": "High",
      "validation_status": "validated"
    }
  ],
  "relevant_domains": [
    {
      "domain": "Development",
      "owner_role": "Engineering lead",
      "reason": "Phase 02 would change local AI Brain retrieval scripts if approved.",
      "confidence": "High"
    },
    {
      "domain": "Testing",
      "owner_role": "Quality lead",
      "reason": "JSON output and schema conformance need validation evidence.",
      "confidence": "High"
    }
  ],
  "ranked_results": {
    "ranking_status": "policy-placeholder",
    "policy": "Phase 01 and Phase 02 do not implement authority-aware ranking; Phase 03 owns ranking.",
    "results": []
  },
  "dependencies": [
    {
      "dependency_id": "XD-018",
      "source_domain": "Development",
      "target_domain": "Testing",
      "dependency_type": "testing",
      "source_path": ".ai/brain/domains/cross_domain_dependency_map.json",
      "confidence": "High"
    }
  ],
  "required_reads": [
    ".ai/brain/intelligence/retrieval/retrieval_record.schema.json",
    ".ai/brain/governance/retrieval-contracts.md",
    ".ai/brain/domains/source_inventory.json",
    ".ai/brain/domains/source_of_truth_resolver.json"
  ],
  "context_summary": [
    "Phase 02 may add JSON search output but must remain local and deterministic.",
    "Search results are discovery aids and must preserve source metadata."
  ],
  "constraints": [
    "Do not add embeddings, vector DB, remote APIs, MCP, or autonomous SDLC behavior.",
    "Do not overwrite source-of-truth docs with generated retrieval output."
  ],
  "contradictions": [],
  "gaps": [
    {
      "id": "KG-E3-001",
      "summary": "Epic 3 retrieval output has no authority-aware JSON implementation, ranking contract, or validation harness yet.",
      "severity": "Medium",
      "source_path": ".ai/brain/domains/knowledge_gap_report.md"
    }
  ],
  "open_questions": [
    {
      "id": "KG-E3-001",
      "question": "What exact validation harness should prove future JSON retrieval output conforms to the schema?",
      "owner_role": "Quality lead",
      "blocking_status": "blocking",
      "source_path": ".ai/brain/domains/knowledge_gap_report.md"
    }
  ],
  "validation_requirements": [
    "Run npm run brain:health.",
    "Run npm run brain:index.",
    "Run git diff --check.",
    "Run bash scripts/diff-gate.sh for meaningful AI Brain tooling changes."
  ],
  "stop_conditions": [
    "Stop before adding remote services, embeddings, vector databases, MCP, or provider-backed retrieval.",
    "Stop if source-of-truth conflicts cannot be resolved through existing governance."
  ],
  "handoff_notes": [
    "Packet examples are not generated output and should not be treated as fresh task evidence."
  ]
}
```

## Example Checker Packet

```json
{
  "schema_version": "1.0",
  "packet_type": "checker",
  "packet_id": "context-checker-epic3-phase02-retrieval",
  "task": "Review source-aware retrieval and JSON search output.",
  "objective": "Check whether future Phase 02 retrieval output preserves required source-aware metadata.",
  "intent": "Give the Checker acceptance criteria and source evidence for reviewing retrieval implementation.",
  "phase": "REVIEW",
  "audience": "Checker agent",
  "generated_at": "2026-07-02T00:00:00Z",
  "generated_by": "future npm run brain:context -- --json",
  "lifecycle_status": "draft",
  "source_records": [
    {
      "source_path": ".ai/brain/intelligence/retrieval/retrieval_record.schema.json",
      "source_id": null,
      "source_class": "canonical",
      "authority": "Defines the required JSON shape for one retrieval record.",
      "confidence": "High",
      "freshness": {
        "last_reviewed": "2026-07-02",
        "review_after": "2026-08-02",
        "freshness_label": "Current",
        "stale": false,
        "source_last_updated": "2026-07-02"
      },
      "domain": "AI Brain retrieval",
      "owner_role": "AI Brain maintainers",
      "validation_status": "validated",
      "lifecycle_status": "draft"
    }
  ],
  "source_evidence": [
    {
      "source_path": ".ai/brain/intelligence/retrieval/retrieval_record.schema.json",
      "source_id": null,
      "claim": "Retrieval records must include source path, source class, authority, confidence, freshness, contradictions, gaps, and validation status.",
      "evidence_type": "source",
      "confidence": "High",
      "validation_status": "validated"
    }
  ],
  "relevant_domains": [
    {
      "domain": "AI Brain retrieval",
      "owner_role": "AI Brain maintainers",
      "reason": "The review target is retrieval output shape.",
      "confidence": "High"
    }
  ],
  "ranked_results": {
    "ranking_status": "policy-placeholder",
    "policy": "Checker should verify ranking placeholders remain explicit until Phase 03 implements ranking.",
    "results": [
      {
        "rank": 1,
        "source_path": ".ai/brain/intelligence/retrieval/retrieval_record.schema.json",
        "source_id": null,
        "source_class": "canonical",
        "authority": "Defines the required JSON shape for one retrieval record.",
        "confidence": "High",
        "freshness": {
          "last_reviewed": "2026-07-02",
          "review_after": "2026-08-02",
          "freshness_label": "Current",
          "stale": false,
          "source_last_updated": "2026-07-02"
        },
        "rank_explanation": "Canonical Phase 01 schema is the primary review source for retrieval record shape."
      }
    ]
  },
  "dependencies": [],
  "required_reads": [
    ".ai/brain/intelligence/validation/validation_checklist.md",
    ".ai/brain/governance/source-of-truth-map.md",
    ".ai/brain/governance/retrieval-contracts.md"
  ],
  "context_summary": [
    "Checker should verify that JSON output preserves source path, class, authority, confidence, freshness, owner role, contradictions, gaps, and validation status.",
    "Checker should reject any implementation that ranks generated summaries above canonical/source-code/test evidence without a documented reason."
  ],
  "constraints": [
    "Review outputs must not contain secrets or .env.local values.",
    "Review must not approve runtime app behavior changes unless the phase scope explicitly includes them."
  ],
  "contradictions": [],
  "gaps": [
    {
      "id": "KG-E3-001",
      "summary": "Retrieval implementation and validation harness are not yet present before Phase 02.",
      "severity": "Medium",
      "source_path": ".ai/brain/domains/knowledge_gap_report.md"
    }
  ],
  "open_questions": [
    {
      "id": "KG-E3-001",
      "question": "Has the future retrieval implementation added schema conformance checks?",
      "owner_role": "Quality lead",
      "blocking_status": "blocking",
      "source_path": ".ai/brain/domains/knowledge_gap_report.md"
    }
  ],
  "validation_requirements": [
    "Check JSON schema conformance for sample records.",
    "Run AI Brain health and index refresh.",
    "Run full diff gate if scripts or output shape changed."
  ],
  "stop_conditions": [
    "Reject if generated output overwrites canonical source documents.",
    "Reject if source class, authority, confidence, freshness, owner role, contradictions, gaps, or validation metadata are missing."
  ],
  "handoff_notes": [
    "Checker packets should focus on evidence quality and source authority, not stylistic preferences."
  ]
}
```
