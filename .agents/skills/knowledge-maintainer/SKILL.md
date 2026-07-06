---
name: knowledge-maintainer
description: Update repository knowledge after implementation so future Codex runs have durable project context.
---

Use after a feature, architecture decision, or repeated correction.

Update only stable knowledge:

- `knowledge-base/architecture.md` for actual architecture.
- `knowledge-base/domain-glossary.md` for product/domain terms.
- `knowledge-base/decisions/index.md` for ADR links.
- `AGENTS.md` only for durable workflow rules or repeated mistakes.

Do not dump chat transcripts into knowledge files. Summarize facts.
Do not ingest or persist secrets, private/production data, raw remote payloads, or unapproved retrieval output.
