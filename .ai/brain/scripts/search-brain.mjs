#!/usr/bin/env node
/* global console */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const TEXT_TARGETS = [
  ".ai/brain/agent-start.md",
  ".ai/brain/README.md",
  ".ai/brain/adapters",
  ".ai/brain/certification",
  ".ai/brain/domains",
  ".ai/brain/governance",
  ".ai/brain/knowledge",
  ".ai/brain/memory",
  ".ai/brain/index",
  ".ai/brain/context-packs",
  ".ai/brain/loop-harness",
  ".ai/brain/planning",
  ".ai/brain/reviews",
  ".ai/brain/templates",
  "docs",
  "project-context",
  "knowledge-base",
  "AGENTS.md",
  "README.md",
];

const TEXT_EXTENSIONS = new Set([".md", ".json", ".yaml", ".yml"]);
const SOURCE_HINT_PREFIXES = ["app/", "src/"];
const DEFAULT_LIMIT = 8;
const UNKNOWN = "unknown";
const TBD = "TBD";
const GENERATED_BY = "npm run brain:search -- --json";
const DOMAIN_NAMES = ["Product", "UX", "Design", "Architecture", "Development", "Testing", "Operations", "Business"];
const SOURCE_CLASSES = new Set([
  "canonical",
  "source_code",
  "test",
  "config",
  "adapter",
  "memory",
  "advisory",
  "generated",
  "template",
  "archive",
  "TBD",
]);
const VALIDATION_STATUS_VALUES = new Set(["validated", "partially_validated", "needs-review", "blocked", "TBD"]);
const LIFECYCLE_STATUS_VALUES = new Set(["draft", "active", "needs-review", "superseded", "archived", "TBD"]);

function usage() {
  return `Usage:
  npm run brain:search -- "query"
  npm run brain:search -- "query" --limit=5
  npm run brain:search -- "query" --json
`;
}

function parseArgs(argv) {
  const queryParts = [];
  const options = {
    limit: DEFAULT_LIMIT,
    json: false,
  };

  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }

    if (arg === "--json" || arg === "--mode=json") {
      options.json = true;
      continue;
    }

    if (arg.startsWith("--limit=")) {
      const parsedLimit = Number.parseInt(arg.slice("--limit=".length), 10);
      if (Number.isFinite(parsedLimit) && parsedLimit > 0) {
        options.limit = Math.min(parsedLimit, 20);
      }
      continue;
    }

    queryParts.push(arg);
  }

  return {
    query: queryParts.join(" ").trim(),
    ...options,
  };
}

function tokenize(value) {
  return Array.from(
    new Set(
      value
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length > 1),
    ),
  );
}

function toPosix(filePath) {
  return filePath.split(path.sep).join("/");
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null || value === "") return [];
  return [value];
}

function truncate(value, length = 220) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= length) return normalized;
  return `${normalized.slice(0, length - 1).trim()}…`;
}

async function pathExists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function collectTextFiles(root, target) {
  const absoluteTarget = path.join(root, target);
  if (!(await pathExists(absoluteTarget))) return [];

  const targetStat = await stat(absoluteTarget);
  if (targetStat.isFile()) {
    return TEXT_EXTENSIONS.has(path.extname(target).toLowerCase()) ? [target] : [];
  }

  const files = [];
  const entries = await readdir(absoluteTarget, { withFileTypes: true });
  const sortedEntries = entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of sortedEntries) {
    const relativePath = toPosix(path.join(target, entry.name));
    if (entry.isDirectory()) {
      files.push(...(await collectTextFiles(root, relativePath)));
      continue;
    }

    if (!entry.isFile()) continue;
    if (!TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue;

    files.push(relativePath);
  }

  return files;
}

function extractHeadings(content) {
  return content
    .split(/\r?\n/)
    .filter((line) => /^#{1,6}\s+/.test(line))
    .map((line) => line.replace(/^#{1,6}\s+/, "").trim());
}

function extractMarkdownMetadata(content) {
  const lines = content.split(/\r?\n/);
  const metadata = {};
  const metadataIndex = lines.findIndex((line) => line.trim() === "Metadata:");
  if (metadataIndex === -1) return metadata;

  for (let index = metadataIndex + 1; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) {
      if (Object.keys(metadata).length > 0) break;
      continue;
    }
    if (!line.startsWith("|")) {
      if (Object.keys(metadata).length > 0) break;
      continue;
    }

    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim().replace(/^`|`$/g, ""));
    if (cells.length < 2 || cells[0] === "Field" || /^-+$/.test(cells[0])) continue;
    metadata[cells[0]] = cells[1].replace(/^`|`$/g, "");
  }

  return metadata;
}

function titleForRecord(record) {
  if (record.metadata?.id) return record.headings[0] || record.metadata.id;
  if (record.headings.length > 0) return record.headings[0];
  return path.basename(record.path);
}

function scoreTextRecord({ path: filePath, content, headings }, query, tokens) {
  const lowerQuery = query.toLowerCase();
  const lowerPath = filePath.toLowerCase();
  const lowerContent = content.toLowerCase();
  const lowerHeadings = headings.join(" ").toLowerCase();
  let score = 0;

  if (lowerPath.includes(lowerQuery)) score += 30;
  if (lowerHeadings.includes(lowerQuery)) score += 24;
  if (lowerContent.includes(lowerQuery)) score += 16;

  for (const token of tokens) {
    if (lowerPath.includes(token)) score += 7;
    if (lowerHeadings.includes(token)) score += 6;

    const matches = lowerContent.match(new RegExp(`\\b${escapeRegExp(token)}\\b`, "g"));
    if (matches) score += Math.min(matches.length, 8) * 2;
  }

  return score;
}

function scoreSourceHint(file, query, tokens) {
  const lowerQuery = query.toLowerCase();
  const haystack = `${file.path} ${file.module || ""} ${(file.categories || []).join(" ")}`.toLowerCase();
  let score = 0;

  if (haystack.includes(lowerQuery)) score += 22;
  for (const token of tokens) {
    if (haystack.includes(token)) score += 8;
  }

  return score;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findHeadingForLine(lines, lineIndex) {
  for (let index = lineIndex; index >= 0; index -= 1) {
    if (/^#{1,6}\s+/.test(lines[index])) return lines[index].replace(/^#{1,6}\s+/, "").trim();
  }
  return null;
}

function snippetForContent(content, query, tokens) {
  const lines = content.split(/\r?\n/);
  const lowerQuery = query.toLowerCase();
  let lineIndex = lines.findIndex((line) => line.toLowerCase().includes(lowerQuery));
  if (lineIndex === -1) {
    lineIndex = lines.findIndex((line) => tokens.some((token) => line.toLowerCase().includes(token)));
  }
  if (lineIndex === -1) {
    lineIndex = lines.findIndex((line) => line.trim().length > 0);
  }
  if (lineIndex === -1) lineIndex = 0;

  return {
    text: truncate(lines[lineIndex] || ""),
    heading: findHeadingForLine(lines, lineIndex),
    line_start: lineIndex + 1,
    line_end: lineIndex + 1,
  };
}

async function buildTextRecords(root) {
  const targetFiles = new Set();

  for (const target of TEXT_TARGETS) {
    for (const file of await collectTextFiles(root, target)) {
      targetFiles.add(file);
    }
  }

  const records = [];
  for (const filePath of Array.from(targetFiles).sort()) {
    const content = await readFile(path.join(root, filePath), "utf8");
    records.push({
      type: "text",
      path: filePath,
      headings: extractHeadings(content),
      metadata: extractMarkdownMetadata(content),
      content,
    });
  }

  return records;
}

async function buildSourceHintRecords(root) {
  const repoMapPath = path.join(root, ".ai", "brain", "index", "repo-map.json");
  if (!(await pathExists(repoMapPath))) return [];

  const repoMap = JSON.parse(await readFile(repoMapPath, "utf8"));
  const files = Array.isArray(repoMap.files) ? repoMap.files : [];

  return files
    .filter((file) => SOURCE_HINT_PREFIXES.some((prefix) => file.path.startsWith(prefix)))
    .filter((file) => file.categories?.includes("source") || file.categories?.includes("test"))
    .map((file) => ({
      type: "source-filename",
      path: file.path,
      module: file.module,
      categories: file.categories || [],
    }));
}

function formatResult(result, index) {
  return `${index + 1}. \`${result.path}\` (${result.type}, score ${result.score})
   ${result.snippet.text}`;
}

function suggestedNextFiles(results) {
  const suggestions = [];
  const seen = new Set();

  for (const result of results) {
    if (seen.has(result.path)) continue;
    seen.add(result.path);
    const reason = result.type === "source-filename" ? "source/test filename matched the query" : "content or heading matched the query";
    suggestions.push(`- \`${result.path}\`: ${reason}.`);
    if (suggestions.length >= 5) break;
  }

  return suggestions;
}

function suggestedNextFileObjects(results) {
  const suggestions = [];
  const seen = new Set();

  for (const result of results) {
    if (seen.has(result.path)) continue;
    seen.add(result.path);
    const reason = result.type === "source-filename" ? "source/test filename matched the query" : "content or heading matched the query";
    suggestions.push({ path: result.path, reason });
    if (suggestions.length >= 8) break;
  }

  return suggestions;
}

async function readJsonIfExists(root, relativePath, fallback) {
  const absolutePath = path.join(root, relativePath);
  if (!(await pathExists(absolutePath))) return fallback;
  return JSON.parse(await readFile(absolutePath, "utf8"));
}

function splitSourceLocations(location) {
  return String(location || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function pathMatchesSource(filePath, sourcePath) {
  if (!sourcePath) return false;
  const normalized = sourcePath.replace(/\\/g, "/").replace(/\/$/, "");
  if (normalized.includes("*")) {
    const prefix = normalized.split("*")[0];
    return filePath.startsWith(prefix);
  }
  return filePath === normalized || filePath.startsWith(`${normalized}/`) || normalized.startsWith(`${filePath}/`);
}

function normalizeConfidence(value) {
  const raw = String(value || "").toLowerCase();
  if (raw.includes("high")) return "High";
  if (raw.includes("medium")) return "Medium";
  if (raw.includes("low")) return "Low";
  return TBD;
}

function normalizeSourceClass(value) {
  const normalized = String(value || "").trim();
  return SOURCE_CLASSES.has(normalized) ? normalized : TBD;
}

function normalizeLifecycleStatus(value) {
  const normalized = String(value || "").trim();
  return LIFECYCLE_STATUS_VALUES.has(normalized) ? normalized : "active";
}

function normalizeValidationStatus(value, relatedGaps, relatedContradictions, confidence) {
  const normalized = String(value || "").trim();
  if (VALIDATION_STATUS_VALUES.has(normalized)) return normalized;
  if (relatedGaps.some((gap) => /block/i.test(gap.blocking_status || "") || gap.severity === "High")) return "blocked";
  if (relatedContradictions.some((contradiction) => contradiction.status !== "resolved" && contradiction.severity === "High")) return "blocked";
  if (confidence === "High") return "validated";
  if (confidence === "Medium") return "partially_validated";
  return TBD;
}

function freshnessFromSource(source, metadata = {}) {
  const rawFreshness = source?.freshness || metadata.freshness || metadata.freshness_label || TBD;
  const freshnessLabel = ["Current", "Review soon", "Stale", "TBD"].includes(rawFreshness) ? rawFreshness : TBD;
  const lastReviewed = metadata.last_reviewed || source?.last_reviewed || source?.last_updated_date || source?.last_verified || source?.last_updated || null;
  const reviewAfter = metadata.review_after || null;
  const sourceLastUpdated = source?.last_updated_date || source?.last_updated || metadata.last_updated || null;

  return {
    last_reviewed: lastReviewed || TBD,
    review_after: reviewAfter || TBD,
    freshness_label: freshnessLabel,
    stale: freshnessLabel === "Stale" ? true : freshnessLabel === TBD ? TBD : false,
    source_last_updated: sourceLastUpdated || TBD,
  };
}

function sourceIdFromMetadata(metadata, source) {
  if (source?.id) return source.id;
  if (metadata.id) return metadata.id;
  return UNKNOWN;
}

function sourcePathFromSource(source) {
  return source?.location || source?.path || "";
}

function sourceDomains(source, fallbackDomains) {
  const relatedDomains = asArray(source?.related_domains).flatMap((value) =>
    String(value)
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean),
  );
  return unique([...relatedDomains, ...fallbackDomains]);
}

function inferDomainsForPath(filePath, domainRegistry) {
  const domains = [];
  for (const domain of domainRegistry) {
    const folder = domain.folder || `.ai/brain/domains/${domain.id}/`;
    if (filePath.startsWith(folder)) domains.push(domain.name || domain.id);
    for (const sourcePath of asArray(domain.source_of_truth)) {
      if (pathMatchesSource(filePath, sourcePath)) domains.push(domain.name || domain.id);
    }
    for (const artifact of asArray(domain.key_artifacts)) {
      if (pathMatchesSource(filePath, artifact)) domains.push(domain.name || domain.id);
    }
  }

  if (filePath.startsWith(".ai/brain/governance/")) domains.push("AI Brain governance");
  if (filePath.startsWith(".ai/brain/intelligence/")) domains.push("AI Brain retrieval");
  if (filePath.startsWith("app/") || filePath.startsWith("src/")) domains.push("Development");
  if (filePath.includes("/testing/") || filePath.includes("test")) domains.push("Testing");
  return unique(domains);
}

function bestSourceForPath(filePath, metadataSources) {
  const candidates = [];
  for (const source of metadataSources) {
    for (const sourcePath of splitSourceLocations(sourcePathFromSource(source))) {
      if (pathMatchesSource(filePath, sourcePath)) candidates.push(source);
    }
  }

  return candidates.sort((a, b) => {
    const aPath = splitSourceLocations(sourcePathFromSource(a))[0] || "";
    const bPath = splitSourceLocations(sourcePathFromSource(b))[0] || "";
    return bPath.length - aPath.length || String(a.id || "").localeCompare(String(b.id || ""));
  })[0];
}

function sectionContent(content, heading) {
  const start = content.indexOf(`## ${heading}`);
  if (start === -1) return content;
  const afterStart = content.slice(start);
  const next = afterStart.slice(1).search(/\n##\s+/);
  return next === -1 ? afterStart : afterStart.slice(0, next + 1);
}

function parseMarkdownTableRows(content, idPrefix, heading) {
  const scopedContent = heading ? sectionContent(content, heading) : content;
  const rows = [];
  for (const line of scopedContent.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) continue;
    if (!trimmed.includes(`\`${idPrefix}-`)) continue;
    const cells = trimmed
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim().replace(/^`|`$/g, ""));
    if (!new RegExp(`^${idPrefix}-[A-Z0-9-]+$`).test(cells[0] || "")) continue;
    rows.push(cells);
  }
  return rows;
}

async function buildIssueIndex(root) {
  const contradictionPath = ".ai/brain/domains/contradiction_report.md";
  const gapPath = ".ai/brain/domains/knowledge_gap_report.md";
  const contradictionContent = await readFile(path.join(root, contradictionPath), "utf8");
  const gapContent = await readFile(path.join(root, gapPath), "utf8");

  const contradictions = parseMarkdownTableRows(contradictionContent, "KC", "Contradiction Table").map((cells) => ({
    id: cells[0],
    summary: cells[1] || TBD,
    domains: cells[2] || TBD,
    source_a: cells[3] || "",
    source_b: cells[4] || "",
    severity: cells[6] || TBD,
    status: cells[10] || TBD,
    source_path: contradictionPath,
    text: cells.join(" "),
  }));

  const gaps = parseMarkdownTableRows(gapContent, "KG", "Gap Table").map((cells) => ({
    id: cells[0],
    group: cells[1] || TBD,
    domain: cells[2] || TBD,
    summary: cells[3] || TBD,
    affected_domains: cells[5] || TBD,
    severity: cells[6] || TBD,
    blocking_status: cells[9] || TBD,
    source_path: gapPath,
    text: cells.join(" "),
  }));

  return { contradictions, gaps };
}

function relatedIssuesForResult({ filePath, query, tokens, issueIndex }) {
  const queryText = `${query} ${tokens.join(" ")}`.toLowerCase();
  const isIssueFile = filePath === ".ai/brain/domains/contradiction_report.md" || filePath === ".ai/brain/domains/knowledge_gap_report.md";
  const matchesIssue = (issue) => {
    const issueText = issue.text.toLowerCase();
    return issueText.includes(filePath.toLowerCase()) || tokens.some((token) => issueText.includes(token)) || queryText.includes(issue.id.toLowerCase());
  };

  const contradictions = issueIndex.contradictions
    .filter((issue) => (isIssueFile ? matchesIssue(issue) : matchesIssue(issue)))
    .slice(0, 5)
    .map((issue) => ({
      id: issue.id,
      summary: issue.summary,
      severity: issue.severity || TBD,
      source_path: issue.source_path,
      status: issue.status,
    }));

  const gaps = issueIndex.gaps
    .filter((issue) => (isIssueFile ? matchesIssue(issue) : matchesIssue(issue)))
    .slice(0, 5)
    .map((issue) => ({
      id: issue.id,
      summary: issue.summary,
      severity: issue.severity || TBD,
      source_path: issue.source_path,
      blocking_status: issue.blocking_status,
    }));

  return { contradictions, gaps };
}

async function buildMetadataContext(root) {
  const domainRegistryData = await readJsonIfExists(root, ".ai/brain/domains/domain_registry.yaml", { domains: [] });
  const sourceInventory = await readJsonIfExists(root, ".ai/brain/domains/source_inventory.json", { sources: [] });
  const resolver = await readJsonIfExists(root, ".ai/brain/domains/source_of_truth_resolver.json", { domain_resolutions: [] });
  const sourceMapPaths = [
    ".ai/brain/domains/product/source_map.json",
    ".ai/brain/domains/ux/source_map.json",
    ".ai/brain/domains/design/source_map.json",
    ".ai/brain/domains/architecture/source_map.json",
    ".ai/brain/domains/development/source_map.json",
    ".ai/brain/domains/testing/source_map.json",
    ".ai/brain/domains/operations/source_map.json",
    ".ai/brain/domains/business/source_map.json",
  ];
  const sourceMaps = [];
  for (const sourceMapPath of sourceMapPaths) {
    sourceMaps.push(await readJsonIfExists(root, sourceMapPath, { sources: [] }));
  }

  const domainRegistry = Array.isArray(domainRegistryData.domains) ? domainRegistryData.domains : [];
  const sourceMapSources = sourceMaps.flatMap((sourceMap) =>
    (Array.isArray(sourceMap.sources) ? sourceMap.sources : []).map((source) => ({
      ...source,
      related_domains: source.related_domains || [sourceMap.domain_name || sourceMap.domain_id].filter(Boolean),
      owner: source.owner || sourceMap.owner_role,
    })),
  );

  const resolverSources = (resolver.domain_resolutions || []).flatMap((resolution) => {
    const domainName = resolution.domain_name || resolution.domain_id || TBD;
    return [
      ...asArray(resolution.primary_source_of_truth).map((location) => ({
        id: `${resolution.domain_id || domainName}-primary-${location}`,
        name: `${domainName} primary source`,
        location,
        source_class: location.startsWith("src/") || location.startsWith("app/") ? "source_code" : "canonical",
        authority_level: "source_of_truth",
        authority: `Primary source of truth for ${domainName}.`,
        confidence: resolution.confidence_label || TBD,
        freshness: TBD,
        related_domains: [domainName],
        owner: domainName,
      })),
      ...asArray(resolution.secondary_sources).map((location) => ({
        id: `${resolution.domain_id || domainName}-secondary-${location}`,
        name: `${domainName} secondary source`,
        location,
        source_class: location.startsWith("src/") || location.startsWith("app/") ? "source_code" : "canonical",
        authority_level: "supporting",
        authority: `Secondary source for ${domainName}; verify against primary sources before decisions.`,
        confidence: resolution.confidence_label || TBD,
        freshness: TBD,
        related_domains: [domainName],
        owner: domainName,
      })),
    ];
  });

  const inventorySources = Array.isArray(sourceInventory.sources) ? sourceInventory.sources : [];
  const metadataSources = [...sourceMapSources, ...inventorySources, ...resolverSources];
  return {
    domainRegistry,
    metadataSources,
    issueIndex: await buildIssueIndex(root),
    metadataSourcePaths: [
      ".ai/brain/domains/domain_registry.yaml",
      ".ai/brain/domains/source_inventory.json",
      ".ai/brain/domains/source_of_truth_resolver.json",
      ".ai/brain/domains/domain_quality_report.json",
      ".ai/brain/domains/contradiction_report.md",
      ".ai/brain/domains/knowledge_gap_report.md",
      ".ai/brain/governance/source-of-truth-map.md",
      ".ai/brain/governance/retrieval-contracts.md",
    ],
  };
}

function matchedTermsForResult(result, query, tokens) {
  const haystack = `${result.path} ${result.snippet.text} ${result.title || ""}`.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const matched = [];
  if (haystack.includes(lowerQuery)) matched.push(query);
  for (const token of tokens) {
    if (haystack.includes(token)) matched.push(token);
  }
  return unique(matched);
}

function metadataMissing(metadata) {
  const missing = [];
  for (const [field, value] of Object.entries(metadata)) {
    if (value === UNKNOWN || value === TBD || value === null || value === undefined) missing.push(field);
  }
  return missing;
}

function enrichResult(result, rank, query, tokens, metadataContext, generatedAt) {
  const source = bestSourceForPath(result.path, metadataContext.metadataSources);
  const fallbackDomains = inferDomainsForPath(result.path, metadataContext.domainRegistry);
  const domains = sourceDomains(source, fallbackDomains);
  const sourceClass = normalizeSourceClass(source?.source_class || result.metadata?.class || result.type);
  const confidence = normalizeConfidence(source?.confidence || result.metadata?.confidence);
  const freshness = freshnessFromSource(source, result.metadata);
  const relatedIssues = relatedIssuesForResult({ filePath: result.path, query, tokens, issueIndex: metadataContext.issueIndex });
  const validationStatus = normalizeValidationStatus(source?.validation_status, relatedIssues.gaps, relatedIssues.contradictions, confidence);
  const sourceId = sourceIdFromMetadata(result.metadata || {}, source);
  const authority = source?.authority || source?.source_of_truth_recommendation || result.metadata?.authority || UNKNOWN;
  const ownerRole = source?.owner_role || source?.owner || result.metadata?.owner || UNKNOWN;
  const title = result.title || path.basename(result.path);
  const suggestedFiles = unique([result.path, ...relatedIssues.contradictions.map((issue) => issue.source_path), ...relatedIssues.gaps.map((issue) => issue.source_path)]).slice(0, 5);
  const relatedEntities = unique([
    ...domains,
    ...relatedIssues.contradictions.map((issue) => issue.id),
    ...relatedIssues.gaps.map((issue) => issue.id),
  ]);
  const metadataForMissing = {
    source_id: sourceId,
    source_class: sourceClass,
    authority,
    confidence,
    owner_role: ownerRole,
    validation_status: validationStatus,
    domain: domains.length > 0 ? domains : TBD,
  };

  return {
    result_id: `search-result-${String(rank).padStart(2, "0")}-${result.path.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}`,
    schema_version: "1.0",
    record_type: "search_result",
    query,
    rank,
    title,
    heading: result.snippet.heading,
    summary: result.snippet.text,
    snippet: result.snippet.text,
    snippets: [result.snippet],
    source_path: result.path,
    source_id: sourceId,
    source_class: sourceClass,
    authority,
    confidence,
    freshness,
    domain: domains.length === 1 ? domains[0] : domains.length > 1 ? domains : TBD,
    owner_role: ownerRole,
    validation_status: validationStatus,
    matched_terms: matchedTermsForResult({ ...result, title }, query, tokens),
    related_entities: relatedEntities,
    contradictions: relatedIssues.contradictions,
    gaps: relatedIssues.gaps,
    open_questions: relatedIssues.gaps
      .filter((gap) => /TBD|open|missing|deferred/i.test(`${gap.summary} ${gap.blocking_status}`))
      .map((gap) => ({
        id: gap.id,
        summary: gap.summary,
        source_path: gap.source_path,
      })),
    suggested_next_files: suggestedFiles,
    metadata_missing: metadataMissing(metadataForMissing),
    lifecycle_status: normalizeLifecycleStatus(source?.status || result.metadata?.status),
    generated_at: generatedAt,
    generated_by: GENERATED_BY,
    rank_explanation: "Deterministic keyword relevance from the existing local search; Phase 03 authority-aware ranking is not implemented.",
    next_actions: suggestedFiles.map((filePath) => `Inspect ${filePath} before using this result as evidence.`),
  };
}

async function search({ query, limit }) {
  const root = process.cwd();
  const tokens = tokenize(query);
  const textRecords = await buildTextRecords(root);
  const sourceHintRecords = await buildSourceHintRecords(root);
  const scored = [];

  for (const record of textRecords) {
    const score = scoreTextRecord(record, query, tokens);
    if (score <= 0) continue;
    scored.push({
      type: "text",
      path: record.path,
      score,
      title: titleForRecord(record),
      metadata: record.metadata,
      snippet: snippetForContent(record.content, query, tokens),
    });
  }

  for (const record of sourceHintRecords) {
    const score = scoreSourceHint(record, query, tokens);
    if (score <= 0) continue;
    scored.push({
      type: "source-filename",
      path: record.path,
      score,
      title: record.path,
      metadata: {},
      snippet: {
        text: truncate(`Module: ${record.module}; categories: ${record.categories.join(", ")}. Inspect the file directly before planning or editing.`),
        heading: null,
        line_start: null,
        line_end: null,
      },
    });
  }

  const searchedFiles = unique([...textRecords.map((record) => record.path), ...sourceHintRecords.map((record) => record.path)]).sort();
  const results = scored.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path)).slice(0, limit);

  return {
    results,
    searchedFiles,
    searchedDomains: DOMAIN_NAMES,
  };
}

async function searchJson(parsed) {
  const root = process.cwd();
  const generatedAt = new Date().toISOString();
  const tokens = tokenize(parsed.query);
  const metadataContext = await buildMetadataContext(root);
  const searchResult = await search(parsed);
  const enrichedResults = searchResult.results.map((result, index) =>
    enrichResult(result, index + 1, parsed.query, tokens, metadataContext, generatedAt),
  );
  const resultPaths = new Set(enrichedResults.map((result) => result.source_path));
  const relatedContradictions = unique(enrichedResults.flatMap((result) => result.contradictions.map((issue) => issue.id))).map((id) =>
    enrichedResults.flatMap((result) => result.contradictions).find((issue) => issue.id === id),
  );
  const relatedGaps = unique(enrichedResults.flatMap((result) => result.gaps.map((issue) => issue.id))).map((id) =>
    enrichedResults.flatMap((result) => result.gaps).find((issue) => issue.id === id),
  );
  const missingMetadataCount = enrichedResults.reduce((count, result) => count + result.metadata_missing.length, 0);

  return {
    schema_version: "1.0",
    response_type: "retrieval_response",
    query: parsed.query,
    generated_at: generatedAt,
    generated_by: GENERATED_BY,
    mode: "json",
    searched_domains: searchResult.searchedDomains,
    searched_files: searchResult.searchedFiles,
    result_count: enrichedResults.length,
    results: enrichedResults,
    warnings: [
      "Retrieval output is generated and advisory; inspect source files before planning or editing.",
      "Phase 03 authority-aware ranking is not implemented; ordering uses existing deterministic keyword relevance.",
      ...(missingMetadataCount > 0 ? [`${missingMetadataCount} metadata fields were marked unknown or TBD across returned results.`] : []),
    ],
    gaps: relatedGaps,
    contradictions: relatedContradictions,
    suggested_next_files: suggestedNextFileObjects(searchResult.results).filter((suggestion) => resultPaths.has(suggestion.path)),
    validation: {
      deterministic: true,
      local_first: true,
      external_services_used: false,
      embeddings_used: false,
      vector_db_used: false,
      mcp_used: false,
      phase_03_authority_ranking: false,
      phase_04_context_packet_generation: false,
      phase_05_impact_traversal: false,
      record_schema: ".ai/brain/intelligence/retrieval/retrieval_record.schema.json",
      metadata_sources: metadataContext.metadataSourcePaths,
      missing_metadata_policy: "Missing source metadata is represented as unknown or TBD and listed in metadata_missing.",
    },
  };
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));

  if (parsed.help) {
    console.log(usage());
    return;
  }

  if (!parsed.query) {
    console.error("Missing search query.");
    console.error(usage());
    process.exit(1);
  }

  if (parsed.json) {
    console.log(JSON.stringify(await searchJson(parsed), null, 2));
    return;
  }

  const { results } = await search(parsed);
  console.log(`# AI Brain Search`);
  console.log(`Query: ${parsed.query}`);
  console.log("");

  if (results.length === 0) {
    console.log("No matches found.");
    console.log("");
    console.log("Suggested next files:");
    console.log("- `.ai/brain/index/file-catalog.md`: inspect the repository catalog.");
    console.log("- `.ai/brain/knowledge/agent-session-start.md`: restart from the session checklist.");
    return;
  }

  console.log("## Top Matches");
  console.log("");
  console.log(results.map(formatResult).join("\n"));
  console.log("");
  console.log("## Suggested Next Files To Inspect");
  console.log("");
  console.log(suggestedNextFiles(results).join("\n"));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
