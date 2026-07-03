#!/usr/bin/env node
/* global console */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const VALID_PHASES = new Set(["DISCOVER", "PLAN", "EXECUTE", "VERIFY", "ITERATE", "REVIEW", "HANDOFF"]);
const VALID_MODES = new Set(["maker", "checker"]);
const GENERATED_BY_JSON = "npm run brain:context -- --json";

function usage() {
  return `Usage:
  npm run brain:context -- "Short task name" --phase=DISCOVER
  npm run brain:context -- "Short task name" --phase=PLAN --summary="One sentence summary."
  npm run brain:context -- "Short task name" --phase=DISCOVER --output=/tmp/context-pack.md
  npm --silent run brain:context -- "Task or query" --json --mode=maker --intent=implementation --domain=Product --limit=8
  npm --silent run brain:context -- "Task or query" --json --mode=checker --intent=review --limit=8
`;
}

function parseArgs(argv) {
  const positionals = [];
  const options = {
    phase: "DISCOVER",
    summary: "",
    json: false,
    mode: "maker",
    intentType: "",
    targetDomain: "",
    limit: 8,
    output: "",
  };

  for (const arg of argv) {
    if (arg.startsWith("--phase=")) {
      options.phase = arg.slice("--phase=".length).trim().toUpperCase();
      continue;
    }

    if (arg.startsWith("--summary=")) {
      options.summary = arg.slice("--summary=".length).trim();
      continue;
    }

    if (arg === "--json") {
      options.json = true;
      continue;
    }

    if (arg.startsWith("--mode=")) {
      options.mode = arg.slice("--mode=".length).trim().toLowerCase();
      continue;
    }

    if (arg.startsWith("--intent=") || arg.startsWith("--intent-type=")) {
      options.intentType = arg.slice(arg.indexOf("=") + 1).trim();
      continue;
    }

    if (arg.startsWith("--domain=")) {
      options.targetDomain = arg.slice("--domain=".length).trim();
      continue;
    }

    if (arg.startsWith("--limit=")) {
      options.limit = Number.parseInt(arg.slice("--limit=".length).trim(), 10);
      continue;
    }

    if (arg.startsWith("--output=")) {
      options.output = arg.slice("--output=".length).trim();
      continue;
    }

    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }

    positionals.push(arg);
  }

  return {
    taskName: positionals.join(" ").trim(),
    ...options,
  };
}

function slugify(value) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);

  return slug || "context-pack";
}

function timestamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null || value === "") return [];
  return [value];
}

function truncate(value, max = 220) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}...`;
}

function renderContextPack({ taskName, summary, phase, generatedAt }) {
  const taskSummary = summary || taskName;

  return `# Context Pack: ${taskName}

Generated: ${generatedAt}

Compact purpose: load this into an agent session to start discovery. This pack points to source material; it does not replace reading the repository.

## Task Summary

${taskSummary}

## SDLC Phase

${phase}

## Relevant Product Decisions

- Budget-first food decision flow remains the MVP center.
- Rzeszow controlled seed/mock data is the current implementation baseline.
- AI Brain Pro is an SDLC support layer, not a user-facing AI feature.
- Source paths to inspect:
  - \`docs/product/PRD.md\`
  - \`docs/product/PRODUCT_DECISIONS.md\`
  - \`docs/product/MVP_SCOPE.md\`
  - \`.ai/brain/knowledge/product-decisions.md\`

## Relevant Modules

- App routes: \`app/\`
- Screens: \`src/screens/\`
- Recommendation domain logic: \`src/domain/recommendations/\`
- Shared UI: \`src/ui/\`
- AI Brain docs and memory: \`.ai/brain/\`

## Likely Files To Inspect

- \`.ai/brain/agent-start.md\`: agent-neutral startup contract.
- \`.ai/brain/adapters/README.md\`: runtime adapter catalog.
- \`AGENTS.md\`: Codex-facing repository rules, commands, AI Brain usage, validation expectations.
- \`.ai/brain/knowledge/agent-session-start.md\`: Makdolan session-start checklist.
- \`.ai/brain/knowledge/module-catalog.md\`: current code map.
- \`.ai/brain/knowledge/testing-map.md\`: validation command selection.
- \`.ai/brain/knowledge/known-risks.md\`: stable risks to consider.
- Add task-specific files here before implementation:
  - \`path/to/file\`: reason.

## Implementation Constraints

- Do not dump full source code into this context pack.
- Do not read or copy \`.env.local\`, secrets, tokens, credentials, authorization headers, or private user data.
- Respect the requested SDLC phase; do not implement during discovery or planning.
- Do not add dependencies, change CI, alter release settings, or touch generated output unless the goal explicitly allows it.
- Keep iOS, Android, and Web impact visible in the plan.

## Validation Commands

Default app validation:

\`\`\`bash
npm run typecheck
npm test
npm run lint
npm run build:web
\`\`\`

Docs-only fallback:

\`\`\`bash
git diff --check
\`\`\`

Add targeted validation here:

\`\`\`bash
# command
\`\`\`

## Risks

- Scope drift: confirm allowed and forbidden files before editing.
- Product drift: avoid adding out-of-scope MVP features without approval.
- Validation gap: record skipped checks with reasons.
- Generated output noise: avoid changing \`dist/\` unless required.

## Test Suggestions

- Identify existing tests near affected modules before adding new tests.
- Prefer deterministic unit tests for recommendation domain logic.
- For UI changes, include web responsive smoke checks when a dev server is used.
- Add task-specific test scenarios here:
  - Scenario:

## Memory Update Checklist

- Update \`.ai/brain/memory/implementation-history.md\` if implementation, workflow, validation policy, or accepted risk changes.
- Update \`.ai/brain/memory/open-decisions.md\` if a decision is deferred.
- Add a sprint summary under \`.ai/brain/memory/sprint-summaries/\` when a sprint or phase completes.
- Update \`knowledge-base/\` only for durable product or architecture facts.

## Next Discovery Steps

1. Read the linked source docs.
2. Inspect task-specific files.
3. Write a goal contract if the task is multi-step or risky.
4. Plan before editing.
`;
}

function runRankedSearch({ query, limit }) {
  const output = execFileSync(process.execPath, [".ai/brain/scripts/search-brain.mjs", query, `--limit=${limit}`, "--json"], {
    cwd: process.cwd(),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(output);
}

function domainsForResult(result) {
  return asArray(result.domain).filter((domain) => domain && domain !== "TBD");
}

function issueKey(issue) {
  return `${issue.id}:${issue.source_path || ""}`;
}

function uniqueIssues(issues) {
  const seen = new Set();
  const out = [];
  for (const issue of issues) {
    const key = issueKey(issue);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(issue);
  }
  return out;
}

function normalizeIssue(issue) {
  return {
    id: issue.id || "TBD",
    summary: issue.summary || issue.question || "TBD",
    severity: issue.severity || "TBD",
    source_path: issue.source_path || null,
  };
}

function issueFromMarkdownTable(filePath, id) {
  try {
    const text = readFileSync(filePath, "utf8");
    const line = text
      .split(/\r?\n/)
      .find((row) => row.includes(`\`${id}\``) || row.includes(`| ${id} |`) || row.includes(`| \`${id}\` |`));
    if (!line) return null;
    const cells = line
      .split("|")
      .map((cell) => cell.replace(/`/g, "").trim())
      .filter(Boolean);
    if (cells.length < 2) return null;
    const idIndex = cells.findIndex((cell) => cell === id);
    const summary = cells[idIndex + 1] || cells.find((cell) => cell !== id) || "TBD";
    const severity = cells.find((cell) => ["Critical", "High", "Medium", "Low"].includes(cell)) || "TBD";
    return {
      id,
      summary,
      severity,
      source_path: filePath,
    };
  } catch {
    return null;
  }
}

function explicitIssuesFromQuery(query) {
  const contradictionIds = unique(query.match(/\bKC-\d{3}\b/g) || []);
  const gapIds = unique(query.match(/\bKG-[A-Z0-9]+-\d{3}\b/g) || []);
  return {
    contradictions: contradictionIds
      .map((id) => issueFromMarkdownTable(".ai/brain/domains/contradiction_report.md", id))
      .filter(Boolean),
    gaps: gapIds.map((id) => issueFromMarkdownTable(".ai/brain/domains/knowledge_gap_report.md", id)).filter(Boolean),
  };
}

function openQuestionFromGap(gap) {
  return {
    id: gap.id || "TBD",
    question: gap.summary || "TBD",
    owner_role: gap.owner_role || "TBD",
    blocking_status: /block/i.test(gap.blocking_status || "") || gap.severity === "High" ? "blocking" : "TBD",
    source_path: gap.source_path || null,
  };
}

function sourceRecordFromResult(result) {
  return {
    source_path: result.source_path,
    source_id: result.source_id ?? null,
    source_class: result.source_class || "TBD",
    authority: result.authority || "unknown",
    confidence: result.confidence || "TBD",
    freshness: result.freshness,
    domain: result.domain || "TBD",
    owner_role: result.owner_role || "unknown",
    validation_status: result.validation_status || "TBD",
    lifecycle_status: result.lifecycle_status || "TBD",
  };
}

function evidenceType(result) {
  if (result.source_class === "test") return "test";
  if (["source_code", "canonical"].includes(result.source_class)) return "source";
  if (["config", "adapter"].includes(result.source_class)) return "governance";
  if (result.source_class === "memory") return "memory";
  if (["generated", "advisory"].includes(result.source_class)) return "generated";
  return "TBD";
}

function sourceEvidenceFromResult(result) {
  return {
    source_path: result.source_path,
    source_id: result.source_id ?? null,
    claim: truncate(result.summary || result.snippet || result.title || result.source_path),
    evidence_type: evidenceType(result),
    confidence: result.confidence || "TBD",
    freshness: result.freshness,
    source_class: result.source_class || "TBD",
    authority: result.authority || "unknown",
    rank: result.rank,
    ranking_tier: result.ranking_tier || "unknown",
    validation_status: result.validation_status || "TBD",
  };
}

function rankedResultFromResult(result) {
  return {
    rank: result.rank,
    source_path: result.source_path,
    source_id: result.source_id ?? null,
    source_class: result.source_class || "TBD",
    authority: result.authority || "unknown",
    confidence: result.confidence || "TBD",
    freshness: result.freshness,
    ranking_score: result.ranking_score,
    ranking_tier: result.ranking_tier,
    ranking_warnings: result.ranking_warnings || [],
    metadata_missing: result.metadata_missing || [],
    rank_explanation: result.ranking_explanation || result.rank_explanation || "TBD",
  };
}

function domainRecords(results, targetDomain) {
  const records = new Map();
  if (targetDomain) {
    records.set(targetDomain, {
      domain: targetDomain,
      owner_role: `${targetDomain} owner`,
      reason: "Requested target domain.",
      confidence: "High",
    });
  }

  for (const result of results) {
    for (const domain of domainsForResult(result)) {
      if (records.has(domain)) continue;
      records.set(domain, {
        domain,
        owner_role: result.owner_role && result.owner_role !== "unknown" ? result.owner_role : `${domain} owner`,
        reason: `Retrieved ranked evidence from ${result.source_path}.`,
        confidence: result.confidence || "TBD",
      });
    }
  }

  return Array.from(records.values()).slice(0, 8);
}

function dependencyReferences(results) {
  const dependencies = [];
  for (const result of results) {
    const domains = domainsForResult(result);
    if (domains.length < 2) continue;
    for (let index = 1; index < domains.length; index += 1) {
      dependencies.push({
        dependency_id: `retrieved-dependency-${String(dependencies.length + 1).padStart(2, "0")}`,
        source_domain: domains[0],
        target_domain: domains[index],
        dependency_type: "retrieved_evidence_relation",
        source_path: result.source_path,
        confidence: result.confidence || "TBD",
      });
    }
  }
  return dependencies.slice(0, 12);
}

function confidenceSummary(results) {
  const counts = { High: 0, Medium: 0, Low: 0, TBD: 0 };
  for (const result of results) {
    counts[result.confidence] = (counts[result.confidence] || 0) + 1;
  }
  const overall = counts.High > 0 && counts.Low === 0 && counts.TBD === 0 ? "High" : counts.Low > 0 || counts.TBD > 0 ? "Mixed" : "Medium";
  return { ...counts, overall };
}

function freshnessSummary(results) {
  const counts = { Current: 0, "Review soon": 0, Stale: 0, TBD: 0 };
  for (const result of results) {
    const label = result.freshness?.freshness_label || "TBD";
    counts[label] = (counts[label] || 0) + 1;
  }
  return {
    ...counts,
    stale_or_review_required: counts.Stale + counts["Review soon"] + counts.TBD,
  };
}

function metadataMissing(results) {
  return results
    .filter((result) => Array.isArray(result.metadata_missing) && result.metadata_missing.length > 0)
    .map((result) => ({
      source_path: result.source_path,
      missing_fields: result.metadata_missing,
    }));
}

function suggestedNextFiles(searchResponse, results) {
  const fromResponse = (searchResponse.suggested_next_files || []).map((suggestion) =>
    typeof suggestion === "string" ? suggestion : suggestion.path,
  );
  const fromResults = results.flatMap((result) => [result.source_path, ...(result.suggested_next_files || [])]);
  const fromIssues = results.flatMap((result) => [
    ...asArray(result.contradictions).map((issue) => issue.source_path),
    ...asArray(result.gaps).map((issue) => issue.source_path),
  ]);
  return unique([...fromResponse, ...fromResults, ...fromIssues]).slice(0, 20);
}

function factsForMode(results, mode) {
  const strong = results.filter((result) => ["canonical", "strong", "usable"].includes(result.ranking_tier));
  const evidenceResults = strong.length > 0 ? strong : results.slice(0, 5);
  const prefix = mode === "checker" ? "Verify source-backed claim" : "Use source-backed fact";
  return evidenceResults.slice(0, 8).map((result) => `${prefix}: ${truncate(result.summary || result.snippet || result.title)} Source: ${result.source_path}.`);
}

function constraintsForMode(mode) {
  const common = [
    "Generated context packets are advisory task-start maps and are not source of truth.",
    "Inspect source files directly before planning, editing, approving, or rejecting work.",
    "Do not assume missing, TBD, stale, weak, contradicted, or low-confidence metadata is safe.",
    "Do not add embeddings, vector DB, MCP, remote services, external APIs, or autonomous SDLC behavior.",
    "Do not implement Phase 05 impact/dependency traversal from a Phase 04 context packet.",
  ];
  if (mode === "checker") {
    return [
      ...common,
      "Checker mode must prioritize evidence quality, contradictions, gaps, validation requirements, and acceptance gate risks.",
    ];
  }
  return [
    ...common,
    "Maker mode must keep implementation scope anchored to retrieved source evidence and stop conditions.",
  ];
}

function validationRequirementsForMode(mode) {
  const common = [
    "Run npm run brain:search:validate after retrieval or ranking behavior changes.",
    "Run npm run brain:context:validate after context packet behavior changes.",
    "Run npm run brain:health after meaningful AI Brain changes.",
    "Run npm run brain:index after AI Brain, docs, scripts, or package command changes.",
    "Run git diff --check.",
    "Run bash scripts/diff-gate.sh before certification or publication.",
  ];
  if (mode === "checker") {
    return [
      "Review context packet output against .ai/brain/intelligence/context/context_packet.schema.json.",
      "Confirm generated packets do not replace source-of-truth inspection.",
      ...common,
    ];
  }
  return common;
}

function testsOrChecksForMode(mode) {
  const checks = [
    "node --check .ai/brain/scripts/create-context-pack.mjs",
    "node --check .ai/brain/scripts/validate-context-packet.mjs",
    "npm --silent run brain:context -- \"Product MVP budget recommendation\" --json --mode=maker --limit=5",
    "npm --silent run brain:context -- \"Testing coverage smoke diff gate\" --json --mode=checker --limit=5",
    "npm run brain:context:validate",
  ];
  return mode === "checker" ? [...checks, "Verify blockers, warnings, and human_review_required are consistent with gaps and contradictions."] : checks;
}

function stopConditions({ contradictions, gaps, metadataMissingRows }) {
  const stops = [
    "Stop if a required source is missing, TBD, stale, contradicted, or lower authority than a conflicting source.",
    "Stop before implementing Phase 05 impact/dependency traversal.",
    "Stop before adding remote services, embeddings, vector DB, MCP, external APIs, or autonomous SDLC behavior.",
    "Stop if generated packet output is being treated as source of truth instead of a task-start map.",
  ];
  if (contradictions.length > 0) stops.push("Stop and inspect related contradiction records before approving or implementing affected behavior.");
  if (gaps.length > 0) stops.push("Stop or request review when related knowledge gaps block implementation, validation, or release-readiness claims.");
  if (metadataMissingRows.length > 0) stops.push("Stop before relying on sources with missing metadata for source-of-truth decisions.");
  return stops;
}

function warningsForPacket({ searchResponse, results, mode, metadataMissingRows }) {
  const weakResults = results.filter((result) => ["weak", "blocked", "unknown"].includes(result.ranking_tier));
  const nonCurrent = results.filter((result) => result.freshness?.freshness_label !== "Current");
  return unique([
    ...(searchResponse.warnings || []),
    "Generated context packet is advisory and must not be treated as source of truth.",
    mode === "checker" ? "Checker mode should reject unsupported claims and missing validation evidence." : "Maker mode should not implement beyond retrieved source evidence.",
    weakResults.length > 0 ? `${weakResults.length} returned results are weak, blocked, or unknown.` : "",
    nonCurrent.length > 0 ? `${nonCurrent.length} returned results are not marked Current.` : "",
    metadataMissingRows.length > 0 ? `${metadataMissingRows.length} returned sources have missing metadata.` : "",
  ]);
}

function buildPacket(parsed, searchResponse) {
  const results = searchResponse.results || [];
  const mode = parsed.mode;
  const generatedAt = new Date().toISOString();
  const intentType = parsed.intentType || (mode === "checker" ? "review" : "implementation");
  const explicitIssues = explicitIssuesFromQuery(parsed.taskName);
  const contradictions = uniqueIssues([
    ...explicitIssues.contradictions,
    ...(searchResponse.contradictions || []),
    ...results.flatMap((result) => result.contradictions || []),
  ]).map(normalizeIssue);
  const gaps = uniqueIssues([...explicitIssues.gaps, ...(searchResponse.gaps || []), ...results.flatMap((result) => result.gaps || [])]).map(normalizeIssue);
  const openQuestions = uniqueIssues([
    ...results.flatMap((result) => result.open_questions || []),
    ...gaps.map(openQuestionFromGap),
  ]).map((question) => ({
    id: question.id || "TBD",
    question: question.question || question.summary || "TBD",
    owner_role: question.owner_role || "TBD",
    blocking_status: question.blocking_status || "TBD",
    source_path: question.source_path || null,
  }));
  const missingMetadata = metadataMissing(results);
  const humanReviewRequired =
    mode === "checker" ||
    contradictions.length > 0 ||
    gaps.some((gap) => gap.severity === "High") ||
    results.some((result) => ["blocked", "unknown"].includes(result.ranking_tier)) ||
    missingMetadata.length > 0;

  return {
    schema_version: "1.0",
    packet_type: mode,
    packet_id: `context-${mode}-${slugify(parsed.taskName)}`,
    task: parsed.taskName,
    objective: parsed.summary || parsed.taskName,
    intent: mode === "checker" ? "Give the Checker source-backed review context, risks, blockers, and validation gates." : "Give the Maker source-backed task context, constraints, and validation requirements.",
    intent_type: intentType,
    phase: parsed.phase,
    mode,
    audience: mode === "checker" ? "Checker agent" : "Maker agent",
    generated_at: generatedAt,
    generated_by: GENERATED_BY_JSON,
    lifecycle_status: "draft",
    source_records: results.map(sourceRecordFromResult),
    source_evidence: results
      .filter((result) => ["canonical", "source_code", "test", "config"].includes(result.source_class) || result.confidence === "High")
      .slice(0, 10)
      .map(sourceEvidenceFromResult),
    relevant_domains: domainRecords(results, parsed.targetDomain),
    ranked_results: {
      ranking_status: "generated",
      policy: ".ai/brain/intelligence/retrieval/ranking_policy.md",
      results: results.map(rankedResultFromResult),
    },
    facts: factsForMode(results, mode),
    dependencies: dependencyReferences(results),
    required_reads: suggestedNextFiles(searchResponse, results),
    context_summary: [
      `Context packet generated from Phase 03 ranked retrieval for query: ${parsed.taskName}.`,
      `Mode: ${mode}; intent_type: ${intentType}.`,
      "Use this packet as a source-backed task-start map, not as source of truth.",
    ],
    constraints: constraintsForMode(mode),
    contradictions,
    gaps,
    open_questions: openQuestions,
    assumptions_not_allowed: [
      "Do not assume generated packet content is source of truth.",
      "Do not assume missing metadata means evidence is acceptable.",
      "Do not assume gaps or contradictions are resolved unless source reports say so.",
      "Do not assume Phase 05 impact/dependency traversal has run.",
      "Do not assume remote, embedding, vector, MCP, or external API capabilities exist.",
    ],
    validation_requirements: validationRequirementsForMode(mode),
    tests_or_checks: testsOrChecksForMode(mode),
    stop_conditions: stopConditions({ contradictions, gaps, metadataMissingRows: missingMetadata }),
    human_review_required: humanReviewRequired,
    safe_to_proceed: !humanReviewRequired,
    confidence_summary: confidenceSummary(results),
    freshness_summary: freshnessSummary(results),
    metadata_missing: missingMetadata,
    suggested_next_files: suggestedNextFiles(searchResponse, results),
    warnings: warningsForPacket({ searchResponse, results, mode, metadataMissingRows: missingMetadata }),
    handoff_notes: [
      "Packet output is generated/advisory and should be regenerated when source evidence changes.",
      "Read required_reads and source_records before implementation or review decisions.",
    ],
    validation: {
      deterministic: true,
      local_first: true,
      external_services_used: false,
      embeddings_used: false,
      vector_db_used: false,
      mcp_used: false,
      phase_04_context_packet_generation: true,
      phase_05_impact_traversal: false,
      source_search_validation: searchResponse.validation || {},
    },
  };
}

async function writeJsonOutput(packet, outputPath) {
  const json = `${JSON.stringify(packet, null, 2)}\n`;
  if (outputPath) {
    await mkdir(path.dirname(path.resolve(outputPath)), { recursive: true });
    await writeFile(outputPath, json, "utf8");
    console.log(outputPath);
    return;
  }
  console.log(json.trimEnd());
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));

  if (parsed.help) {
    console.log(usage());
    return;
  }

  if (!VALID_PHASES.has(parsed.phase)) {
    console.error(`Unsupported phase: ${parsed.phase}`);
    console.error(`Allowed phases: ${Array.from(VALID_PHASES).join(", ")}`);
    process.exit(1);
  }

  if (!VALID_MODES.has(parsed.mode)) {
    console.error(`Unsupported mode: ${parsed.mode}`);
    console.error(`Allowed modes: ${Array.from(VALID_MODES).join(", ")}`);
    process.exit(1);
  }

  if (!Number.isInteger(parsed.limit) || parsed.limit < 1 || parsed.limit > 50) {
    console.error("Unsupported limit. Use an integer from 1 to 50.");
    process.exit(1);
  }

  const taskName = parsed.taskName || parsed.summary;
  if (!taskName) {
    console.error("Missing task name or summary.");
    console.error(usage());
    process.exit(1);
  }

  if (parsed.json) {
    const searchResponse = runRankedSearch({ query: taskName, limit: parsed.limit });
    const packet = buildPacket({ ...parsed, taskName }, searchResponse);
    await writeJsonOutput(packet, parsed.output);
    return;
  }

  const generatedAt = new Date().toISOString();
  const defaultOutDir = path.join(process.cwd(), ".ai", "brain", "context-packs");
  const fileName = `${timestamp()}-${slugify(taskName)}.md`;
  const outPath = parsed.output ? path.resolve(parsed.output) : path.join(defaultOutDir, fileName);

  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(
    outPath,
    renderContextPack({
      taskName,
      summary: parsed.summary,
      phase: parsed.phase,
      generatedAt,
    }),
    "utf8",
  );

  console.log(outPath);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
