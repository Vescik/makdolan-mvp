# Domain Skeleton Specification

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-skeleton-spec` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines required files and section structure for every Knowledge Domain. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Required Directory Shape

```text
.ai/brain/domains/<domain>/
  domain.yaml
  index.md
  source_map.json
  glossary.md
  decisions.md
  rules.md
  dependency_map.md
  open_questions.md
  validation_report.md
```

Historical `README.md`, `source-map.md`, `decision-log.md`, `dependencies.md`, `open-questions.md`, and `validation-report.md` files may remain for compatibility. New agents and Epic 3 retrieval should use the normalized files above.

## Required Index Sections

- Metadata.
- Ownership.
- Owns / does not own.
- Source hierarchy.
- Current structured knowledge table.
- Validation and freshness policy.
- Stop conditions.

## Required Supporting Sections

| File | Required content |
| --- | --- |
| `domain.yaml` | Machine-readable domain metadata, ownership, lifecycle, source-of-truth list, policies, dependencies, and quality gates. |
| `source_map.json` | Machine-readable sources with class, authority, confidence, freshness, and usage notes. |
| `glossary.md` | Terms, definitions, sources, confidence, freshness. |
| `decisions.md` | Decision, status, source, confidence, freshness, notes. |
| `rules.md` | Rules, sources, confidence, freshness, stop conditions. |
| `dependency_map.md` | Upstream/downstream relationships, impact, validation. |
| `open_questions.md` | Question, owner, source, status, review timing. |
| `validation_report.md` | Current validation status, required commands/checks, gaps. |
