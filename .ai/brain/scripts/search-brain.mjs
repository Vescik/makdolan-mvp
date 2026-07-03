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
const RANKING_WEIGHTS = {
  queryMatchDivisor: 4,
  queryMatchCap: 30,
  domainRelevance: 10,
  sourceClass: {
    source_code: 24,
    test: 24,
    config: 22,
    canonical: 20,
    adapter: 12,
    memory: 6,
    advisory: 0,
    generated: -8,
    template: -10,
    archive: -14,
    TBD: -16,
  },
  authority: {
    sourceOfTruth: 18,
    primary: 12,
    approved: 10,
    supporting: 4,
    unknown: -8,
  },
  confidence: {
    High: 14,
    Medium: 4,
    Low: -10,
    TBD: -12,
  },
  freshness: {
    Current: 10,
    "Review soon": -3,
    Stale: -14,
    TBD: -8,
  },
  validationStatus: {
    validated: 10,
    partially_validated: 2,
    "needs-review": -8,
    blocked: -24,
    TBD: -10,
  },
  ownerPresent: 4,
  pathSpecificity: 6,
  metadataMissing: -3,
  contradiction: -10,
  highContradiction: -16,
  resolvedContradictionBonus: 3,
  gap: -8,
  blockingGap: -16,
  issueReportBoost: 18,
};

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
    const pattern = `^${escapeRegExp(normalized).replace(/\\\*/g, "[^/]*")}$`;
    return new RegExp(pattern).test(filePath);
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

function domainsForRanking(domain) {
  return Array.isArray(domain) ? domain : asArray(domain);
}

function sourceClassScore(sourceClass) {
  return RANKING_WEIGHTS.sourceClass[sourceClass] ?? RANKING_WEIGHTS.sourceClass.TBD;
}

function authoritySignals(authority) {
  const lowerAuthority = String(authority || "").toLowerCase();
  return {
    source_of_truth: /source.of.truth|primary source|primary for|approved|adr|defines|authority/.test(lowerAuthority),
    primary: /primary/.test(lowerAuthority),
    approved: /approved|accepted|adr/.test(lowerAuthority),
    supporting: /secondary|supporting/.test(lowerAuthority),
    unknown: !authority || authority === UNKNOWN || authority === TBD,
  };
}

function authorityScore(authority) {
  const signals = authoritySignals(authority);
  if (signals.unknown) return RANKING_WEIGHTS.authority.unknown;
  if (signals.source_of_truth) return RANKING_WEIGHTS.authority.sourceOfTruth;
  if (signals.primary) return RANKING_WEIGHTS.authority.primary;
  if (signals.approved) return RANKING_WEIGHTS.authority.approved;
  if (signals.supporting) return RANKING_WEIGHTS.authority.supporting;
  return 0;
}

function validationScore(validationStatus) {
  return RANKING_WEIGHTS.validationStatus[validationStatus] ?? RANKING_WEIGHTS.validationStatus.TBD;
}

function freshnessScore(freshness) {
  return RANKING_WEIGHTS.freshness[freshness?.freshness_label] ?? RANKING_WEIGHTS.freshness.TBD;
}

function confidenceScore(confidence) {
  return RANKING_WEIGHTS.confidence[confidence] ?? RANKING_WEIGHTS.confidence.TBD;
}

function domainRelevanceScore(result, query, tokens) {
  const domainText = domainsForRanking(result.domain).join(" ").toLowerCase();
  const lowerQuery = query.toLowerCase();
  if (!domainText || domainText === TBD.toLowerCase()) return 0;
  if (domainText && lowerQuery.includes(domainText)) return RANKING_WEIGHTS.domainRelevance;
  if (tokens.some((token) => domainText.includes(token))) return Math.round(RANKING_WEIGHTS.domainRelevance / 2);
  return 0;
}

function pathSpecificityScore(sourcePath) {
  if (!sourcePath || sourcePath === UNKNOWN) return 0;
  if (/\.[a-z0-9]+$/i.test(sourcePath) && !sourcePath.includes("*")) return RANKING_WEIGHTS.pathSpecificity;
  return Math.round(RANKING_WEIGHTS.pathSpecificity / 2);
}

function classifyResultKind(result) {
  if (result.source_path === ".ai/brain/domains/contradiction_report.md") return "contradiction_result";
  if (result.source_path === ".ai/brain/domains/knowledge_gap_report.md") return "knowledge_gap_result";
  if (["generated", "advisory", "memory", "template", "archive"].includes(result.source_class)) return "advisory_or_generated_result";
  if (["canonical", "source_code", "test", "config"].includes(result.source_class)) return "canonical_or_source_of_truth_result";
  return "evidence_result";
}

function issuePenalty(result) {
  let score = 0;
  const penalties = [];
  const warnings = [];

  for (const contradiction of result.contradictions) {
    if (contradiction.status === "resolved") {
      score += RANKING_WEIGHTS.resolvedContradictionBonus;
      warnings.push(`Resolved contradiction ${contradiction.id} remains visible for traceability.`);
      continue;
    }
    const penalty = contradiction.severity === "High" ? RANKING_WEIGHTS.highContradiction : RANKING_WEIGHTS.contradiction;
    score += penalty;
    penalties.push({ signal: "contradiction_relevance", value: penalty, reason: `${contradiction.id}: ${contradiction.summary}` });
    warnings.push(`Related contradiction ${contradiction.id} should be inspected before using this result.`);
  }

  for (const gap of result.gaps) {
    const blocking = /block/i.test(gap.blocking_status || "") || gap.severity === "High";
    const penalty = blocking ? RANKING_WEIGHTS.blockingGap : RANKING_WEIGHTS.gap;
    score += penalty;
    penalties.push({ signal: "gap_relevance", value: penalty, reason: `${gap.id}: ${gap.summary}` });
    warnings.push(`Related gap ${gap.id} should be inspected before using this result.`);
  }

  if ([".ai/brain/domains/contradiction_report.md", ".ai/brain/domains/knowledge_gap_report.md"].includes(result.source_path)) {
    score += RANKING_WEIGHTS.issueReportBoost;
  }

  return { score, penalties, warnings };
}

function rankingTier(score, result) {
  if (result.validation_status === "blocked" || result.gaps.some((gap) => /block/i.test(gap.blocking_status || ""))) return "blocked";
  if (result.metadata_missing.length >= 4 || result.confidence === TBD || result.source_class === TBD) return "unknown";
  if (score >= 82) return "canonical";
  if (score >= 62) return "strong";
  if (score >= 38) return "usable";
  return "weak";
}

function explainRanking(result, signals, penalties) {
  const strengths = [];
  if (signals.source_class.score > 0) strengths.push(`${result.source_class} source`);
  if (signals.authority.score > 0) strengths.push("authority/source-of-truth signal");
  if (signals.confidence.score > 0) strengths.push(`${result.confidence} confidence`);
  if (signals.freshness.score > 0) strengths.push(`${result.freshness.freshness_label} freshness`);
  if (signals.query_match.score > 0) strengths.push("query relevance");
  const penaltyText = penalties.length > 0 ? ` Penalties: ${penalties.map((penalty) => penalty.signal).join(", ")}.` : "";
  return `${strengths.length > 0 ? strengths.join(", ") : "Limited positive authority signals"}; tier=${signals.ranking_tier}; score=${signals.total_score}.${penaltyText}`;
}

function rankResults(enrichedResults, query, tokens) {
  const ranked = enrichedResults.map((result) => {
    const queryMatchScore = Math.min(Math.round((result.keyword_score || 0) / RANKING_WEIGHTS.queryMatchDivisor), RANKING_WEIGHTS.queryMatchCap);
    const domainScore = domainRelevanceScore(result, query, tokens);
    const classScore = sourceClassScore(result.source_class);
    const authorityValue = authorityScore(result.authority);
    const confidenceValue = confidenceScore(result.confidence);
    const freshnessValue = freshnessScore(result.freshness);
    const validationValue = validationScore(result.validation_status);
    const ownerValue = result.owner_role && ![UNKNOWN, TBD].includes(result.owner_role) ? RANKING_WEIGHTS.ownerPresent : 0;
    const pathValue = pathSpecificityScore(result.source_path);
    const metadataPenalty = result.metadata_missing.length * RANKING_WEIGHTS.metadataMissing;
    const issues = issuePenalty(result);
    const totalScore =
      queryMatchScore +
      domainScore +
      classScore +
      authorityValue +
      confidenceValue +
      freshnessValue +
      validationValue +
      ownerValue +
      pathValue +
      metadataPenalty +
      issues.score;
    const penalties = [
      ...(metadataPenalty < 0 ? [{ signal: "metadata_completeness", value: metadataPenalty, reason: `${result.metadata_missing.length} metadata fields missing or TBD` }] : []),
      ...(classScore < 0 ? [{ signal: "source_class", value: classScore, reason: `${result.source_class} sources are downgraded by Phase 03 ranking` }] : []),
      ...(authorityValue < 0 ? [{ signal: "authority", value: authorityValue, reason: "Authority is unknown or TBD" }] : []),
      ...(confidenceValue < 0 ? [{ signal: "confidence", value: confidenceValue, reason: `${result.confidence} confidence is penalized` }] : []),
      ...(freshnessValue < 0 ? [{ signal: "freshness", value: freshnessValue, reason: `${result.freshness.freshness_label} freshness is penalized` }] : []),
      ...(validationValue < 0 ? [{ signal: "validation_status", value: validationValue, reason: `${result.validation_status} validation status is penalized` }] : []),
      ...issues.penalties,
    ];
    const signals = {
      query_match: { score: queryMatchScore, raw_keyword_score: result.keyword_score || 0, matched_terms: result.matched_terms },
      domain_relevance: { score: domainScore, domains: domainsForRanking(result.domain) },
      source_class: { score: classScore, value: result.source_class },
      authority: { score: authorityValue, source_of_truth: authoritySignals(result.authority).source_of_truth, value: result.authority },
      confidence: { score: confidenceValue, value: result.confidence },
      freshness: { score: freshnessValue, value: result.freshness.freshness_label },
      validation_status: { score: validationValue, value: result.validation_status },
      owner_role_presence: { score: ownerValue, present: ownerValue > 0 },
      source_path_specificity: { score: pathValue, value: result.source_path },
      issue_relevance: { score: issues.score, contradictions: result.contradictions.map((issue) => issue.id), gaps: result.gaps.map((issue) => issue.id) },
      metadata_completeness: { score: metadataPenalty, missing: result.metadata_missing },
      result_kind: classifyResultKind(result),
      total_score: totalScore,
    };
    const tier = rankingTier(totalScore, result);
    signals.ranking_tier = tier;

    return {
      ...result,
      ranking_score: totalScore,
      ranking_tier: tier,
      ranking_signals: signals,
      ranking_penalties: penalties,
      ranking_warnings: unique(issues.warnings),
      ranking_explanation: explainRanking(result, signals, penalties),
      rank_explanation: explainRanking(result, signals, penalties),
    };
  });

  return ranked
    .sort((a, b) => b.ranking_score - a.ranking_score || b.keyword_score - a.keyword_score || a.source_path.localeCompare(b.source_path))
    .map((result, index) => ({
      ...result,
      rank: index + 1,
      result_id: `search-result-${String(index + 1).padStart(2, "0")}-${result.source_path.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}`,
      keyword_score: undefined,
    }));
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
    keyword_score: result.score,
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
    rank_explanation: "Pending Phase 03 ranking.",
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
  const searchResult = await search({
    ...parsed,
    limit: Math.max(parsed.limit * 4, 40),
  });
  const enrichedResults = searchResult.results.map((result, index) =>
    enrichResult(result, index + 1, parsed.query, tokens, metadataContext, generatedAt),
  );
  const rankedResults = rankResults(enrichedResults, parsed.query, tokens).slice(0, parsed.limit);
  const resultPaths = new Set(rankedResults.map((result) => result.source_path));
  const relatedContradictions = unique(rankedResults.flatMap((result) => result.contradictions.map((issue) => issue.id))).map((id) =>
    rankedResults.flatMap((result) => result.contradictions).find((issue) => issue.id === id),
  );
  const relatedGaps = unique(rankedResults.flatMap((result) => result.gaps.map((issue) => issue.id))).map((id) =>
    rankedResults.flatMap((result) => result.gaps).find((issue) => issue.id === id),
  );
  const missingMetadataCount = rankedResults.reduce((count, result) => count + result.metadata_missing.length, 0);

  return {
    schema_version: "1.0",
    response_type: "retrieval_response",
    query: parsed.query,
    generated_at: generatedAt,
    generated_by: GENERATED_BY,
    mode: "json",
    searched_domains: searchResult.searchedDomains,
    searched_files: searchResult.searchedFiles,
    result_count: rankedResults.length,
    results: rankedResults,
    warnings: [
      "Retrieval output is generated and advisory; inspect source files before planning or editing.",
      "Phase 03 authority-aware ranking is implemented with deterministic local default weights.",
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
      phase_03_authority_ranking: true,
      phase_04_context_packet_generation: false,
      phase_05_impact_traversal: false,
      ranking_policy: ".ai/brain/intelligence/retrieval/ranking_policy.md",
      ranking_deterministic: true,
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
