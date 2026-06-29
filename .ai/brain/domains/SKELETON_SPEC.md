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
  README.md
  source-map.md
  glossary.md
  decision-log.md
  rules.md
  dependencies.md
  open-questions.md
  validation-report.md
```

## Required README Sections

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
| `source-map.md` | Sources with class, authority, confidence, freshness, and usage notes. |
| `glossary.md` | Terms, definitions, sources, confidence, freshness. |
| `decision-log.md` | Decision, status, source, confidence, freshness, notes. |
| `rules.md` | Rules, sources, confidence, freshness, stop conditions. |
| `dependencies.md` | Upstream/downstream relationships, impact, validation. |
| `open-questions.md` | Question, owner, source, status, review timing. |
| `validation-report.md` | Current validation status, required commands/checks, gaps. |
