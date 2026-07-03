#!/usr/bin/env node
/* global console */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const OUTPUT_DIR = path.join(".ai", "brain", "context-packs");
const CROSS_DOMAIN_MAP_PATH = path.join(".ai", "brain", "domains", "cross_domain_dependency_map.json");
const IMPACT_SEED_MAP_PATH = path.join(".ai", "brain", "domains", "epic_3_impact_analysis_seed_map.json");
const DOMAIN_REGISTRY_PATH = path.join(".ai", "brain", "domains", "domain_registry.yaml");
const SOURCE_INVENTORY_PATH = path.join(".ai", "brain", "domains", "source_inventory.json");
const SOURCE_RESOLVER_PATH = path.join(".ai", "brain", "domains", "source_of_truth_resolver.json");
const DOMAIN_QUALITY_PATH = path.join(".ai", "brain", "domains", "domain_quality_report.json");
const CONTRADICTION_REPORT_PATH = path.join(".ai", "brain", "domains", "contradiction_report.md");
const KNOWLEDGE_GAP_REPORT_PATH = path.join(".ai", "brain", "domains", "knowledge_gap_report.md");
const IMPACT_SCHEMA_PATH = path.join(".ai", "brain", "intelligence", "impact", "impact_report.schema.json");
const VALID_MODES = new Set(["maker", "checker"]);
const VALID_DOMAINS = new Set(["Product", "UX", "Design", "Architecture", "Development", "Testing", "Operations", "Business"]);
const GENERATED_BY = "npm run brain:impact";

function usage() {
  return `Usage:
  npm run brain:impact -- "change description"
  npm --silent run brain:impact -- "change description" --json --target=src/domain/recommendations --domain=Development --entity-type=module --depth=2 --mode=maker

Options:
  --json                         Print structured JSON to stdout.
  --target=<path|entity|domain>  Change target. Defaults to the query text.
  --entity-type=<type>           Optional entity type such as feature, flow, component, module, api, test, release, kpi, or TBD.
  --domain=<domain>              Optional target domain: Product, UX, Design, Architecture, Development, Testing, Operations, Business.
  --depth=<n>                    Dependency traversal depth, 1-5. Defaults to 2.
  --mode=<maker|checker>         Output mode. Defaults to maker.
  --output=<path>                Write JSON or Markdown to this path.
`;
}

function parseArgs(argv) {
  const positionals = [];
  const options = {
    json: false,
    changeTarget: "",
    targetEntityType: "TBD",
    targetDomain: "",
    depth: 2,
    mode: "maker",
    output: "",
    help: false,
  };

  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }

    if (arg === "--json") {
      options.json = true;
      continue;
    }

    if (arg.startsWith("--target=") || arg.startsWith("--change-target=")) {
      options.changeTarget = arg.slice(arg.indexOf("=") + 1).trim();
      continue;
    }

    if (arg.startsWith("--entity-type=") || arg.startsWith("--target-entity-type=")) {
      options.targetEntityType = arg.slice(arg.indexOf("=") + 1).trim() || "TBD";
      continue;
    }

    if (arg.startsWith("--domain=") || arg.startsWith("--target-domain=")) {
      options.targetDomain = normalizeDomainName(arg.slice(arg.indexOf("=") + 1).trim());
      continue;
    }

    if (arg.startsWith("--depth=")) {
      options.depth = clampNumber(Number.parseInt(arg.slice("--depth=".length).trim(), 10), 1, 5, 2);
      continue;
    }

    if (arg.startsWith("--mode=")) {
      options.mode = arg.slice("--mode=".length).trim().toLowerCase();
      continue;
    }

    if (arg.startsWith("--output=")) {
      options.output = arg.slice("--output=".length).trim();
      continue;
    }

    positionals.push(arg);
  }

  return {
    query: positionals.join(" ").trim(),
    ...options,
  };
}

function clampNumber(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function normalizeDomainName(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (!normalized) return "";
  for (const domain of VALID_DOMAINS) {
    if (domain.toLowerCase() === normalized) return domain;
  }
  return value;
}

function slugify(value) {
  const slug = String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

  return slug || "impact-analysis";
}

function timestampForPath() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

function tokenize(value) {
  return Array.from(
    new Set(
      String(value || "")
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length > 1),
    ),
  );
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean))).sort();
}

function uniqueBy(items, keyFn) {
  const seen = new Set();
  const results = [];
  for (const item of items) {
    const key = keyFn(item);
    if (seen.has(key)) continue;
    seen.add(key);
    results.push(item);
  }
  return results;
}

function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null || value === "") return [];
  return [value];
}

function splitDomainList(value) {
  return unique(
    String(value || "")
      .split(";")
      .map((domain) => normalizeDomainName(domain.trim()))
      .filter(Boolean),
  );
}

function includesToken(text, tokens) {
  const haystack = String(text || "").toLowerCase();
  return tokens.some((token) => haystack.includes(token));
}

function confidenceRank(value) {
  return { High: 3, Medium: 2, Low: 1, TBD: 0 }[value] ?? 0;
}

function maxConfidence(values) {
  return values.reduce((best, value) => (confidenceRank(value) > confidenceRank(best) ? value : best), "TBD");
}

async function readJson(root, relativePath) {
  return JSON.parse(await readFile(path.join(root, relativePath), "utf8"));
}

function sourceClassForPath(sourceInventory, sourcePath) {
  const match = (sourceInventory.sources || []).find((source) => source.location === sourcePath);
  return match?.source_class || (sourcePath.includes("/domains/") ? "canonical" : "TBD");
}

function domainOwner(domainRegistry, domain) {
  return (domainRegistry.domains || []).find((entry) => entry.name === domain)?.owner_role || `${domain} owner`;
}

function domainEntry(domainRegistry, domain) {
  return (domainRegistry.domains || []).find((entry) => entry.name === domain);
}

function normalizeCrossDomainEdges(crossDomainMap) {
  return (crossDomainMap.dependencies || []).map((dependency) => ({
    edge_id: dependency.dependency_id,
    edge_kind: "domain_dependency",
    source_node_id: `domain:${dependency.source_domain}`,
    source_label: dependency.source_domain,
    source_domain: dependency.source_domain,
    source_entity_type: "domain",
    target_node_id: `domain:${dependency.target_domain}`,
    target_label: dependency.target_domain,
    target_domain: dependency.target_domain,
    target_entity_type: "domain",
    relationship_type: dependency.dependency_type || "TBD",
    impact: dependency.impact_if_changed || dependency.description || "TBD",
    evidence_status: dependency.confidence === "High" ? "source-backed" : "weak",
    confidence: dependency.confidence || "TBD",
    freshness: {
      last_reviewed: crossDomainMap.last_updated || null,
      review_after: null,
      freshness_label: crossDomainMap.last_updated ? "Current" : "TBD",
      stale: "TBD",
      source_last_updated: crossDomainMap.last_updated || null,
    },
    source_path: CROSS_DOMAIN_MAP_PATH.split(path.sep).join("/"),
    source_id: dependency.dependency_id,
    owner_role: dependency.owner || "TBD",
    validation_status: "needs-review",
    impact_level: asArray(dependency.flags).includes("high-impact") ? "high" : "medium",
    flags: asArray(dependency.flags),
    related_artifact: asArray(dependency.related_artifact),
    related_files: unique([...asArray(dependency.related_artifact), ...asArray(dependency.source)]),
    raw: dependency,
  }));
}

function normalizeSeedEdges(seedMap) {
  return (seedMap.relationships || []).flatMap((relationship) => {
    const sourceDomains = splitDomainList(relationship.source_domain);
    const targetDomains = splitDomainList(relationship.target_domain);
    const hasCompositeDomain = sourceDomains.length > 1 || targetDomains.length > 1;

    return sourceDomains.flatMap((sourceDomain) =>
      targetDomains.map((targetDomain) => ({
        edge_id: hasCompositeDomain
          ? `${relationship.relationship_id}:${slugify(sourceDomain)}-to-${slugify(targetDomain)}`
          : relationship.relationship_id,
        edge_kind: "entity_relationship",
        source_node_id: hasCompositeDomain
          ? `source:${relationship.relationship_id}:${slugify(sourceDomain)}`
          : relationship.source_entity,
        source_label: hasCompositeDomain ? `${relationship.source_label} (${sourceDomain})` : relationship.source_label,
        source_domain: sourceDomain,
        source_entity_type: inferEntityType(relationship.source_entity, relationship.source_label, relationship.relationship_type),
        target_node_id: hasCompositeDomain
          ? `target:${relationship.relationship_id}:${slugify(targetDomain)}`
          : relationship.target_entity,
        target_label: hasCompositeDomain ? `${relationship.target_label} (${targetDomain})` : relationship.target_label,
        target_domain: targetDomain,
        target_entity_type: inferEntityType(relationship.target_entity, relationship.target_label, relationship.relationship_type),
        relationship_type: relationship.relationship_type || "TBD",
        impact: relationship.change_impact || "TBD",
        evidence_status: relationship.evidence_status || (relationship.weak_evidence ? "weak" : "source-backed"),
        confidence: relationship.confidence || "TBD",
        freshness: {
          last_reviewed: seedMap.last_updated || null,
          review_after: null,
          freshness_label: seedMap.last_updated ? "Current" : "TBD",
          stale: "TBD",
          source_last_updated: seedMap.last_updated || null,
        },
        source_path: IMPACT_SEED_MAP_PATH.split(path.sep).join("/"),
        source_id: relationship.relationship_id,
        owner_role: "AI Brain maintainers",
        validation_status: relationship.weak_evidence ? "needs-review" : "partially_validated",
        impact_level: relationship.high_impact ? "high" : "medium",
        flags: [relationship.high_impact ? "high-impact" : "", relationship.weak_evidence ? "weak-evidence" : ""].filter(Boolean),
        related_artifact: asArray(relationship.source),
        related_files: asArray(relationship.source),
        example_question: relationship.example_question || "",
        raw: relationship,
      })),
    );
  });
}

function inferEntityType(entityId, label, relationshipType) {
  const text = `${entityId || ""} ${label || ""} ${relationshipType || ""}`.toLowerCase();
  if (text.includes("feature") || text.includes("product-feature")) return "feature";
  if (text.includes("flow")) return "flow";
  if (text.includes("design") || text.includes("component") || text.includes("comp")) return "component";
  if (text.includes("api")) return "api";
  if (text.includes("data") || text.includes("model")) return "data_model";
  if (text.includes("test")) return "test";
  if (text.includes("operation") || text.includes("release") || text.includes("gate")) return "operations_gate";
  if (text.includes("business") || text.includes("kpi")) return "kpi";
  if (text.includes("route") || text.includes("code") || text.includes("module")) return "module";
  return "TBD";
}

function inferTargetDomains({ query, changeTarget, targetDomain, targetEntityType, domainRegistry, graphEdges }) {
  if (targetDomain && VALID_DOMAINS.has(targetDomain)) return [targetDomain];

  const text = `${query} ${changeTarget} ${targetEntityType}`;
  const tokens = tokenize(text);
  const scored = new Map();

  for (const domain of VALID_DOMAINS) scored.set(domain, 0);

  const pathDomainRules = [
    ["src/domain/recommendations", "Development"],
    ["src/screens", "UX"],
    ["src/ui", "Design"],
    ["app/", "Development"],
    ["docs/product", "Product"],
    ["docs/architecture", "Architecture"],
    ["docs/testing", "Testing"],
    [".github/workflows", "Operations"],
    ["scripts/", "Operations"],
    ["docs/epics", "Operations"],
    ["docs/product/monetization", "Business"],
  ];

  for (const [needle, domain] of pathDomainRules) {
    if (text.toLowerCase().includes(needle)) scored.set(domain, (scored.get(domain) || 0) + 20);
  }

  for (const domain of VALID_DOMAINS) {
    const entry = domainEntry(domainRegistry, domain);
    const haystack = `${domain} ${entry?.purpose || ""} ${(entry?.source_of_truth || []).join(" ")} ${(entry?.validation_requirements || []).join(" ")}`;
    if (includesToken(domain, tokens)) scored.set(domain, (scored.get(domain) || 0) + 30);
    if (includesToken(haystack, tokens)) scored.set(domain, (scored.get(domain) || 0) + 8);
  }

  for (const edge of graphEdges) {
    const haystack = `${edge.source_node_id} ${edge.source_label} ${edge.target_node_id} ${edge.target_label} ${edge.relationship_type} ${edge.impact}`;
    if (!includesToken(haystack, tokens)) continue;
    scored.set(edge.source_domain, (scored.get(edge.source_domain) || 0) + 10);
    scored.set(edge.target_domain, (scored.get(edge.target_domain) || 0) + 6);
  }

  const matches = Array.from(scored.entries())
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([domain]) => domain)
    .slice(0, 3);

  return matches.length > 0 ? matches : ["Development"];
}

function scoreEdge(edge, tokens, targetDomains, changeTarget, targetEntityType) {
  const haystack = `${edge.edge_id} ${edge.source_node_id} ${edge.source_label} ${edge.source_domain} ${edge.target_node_id} ${edge.target_label} ${edge.target_domain} ${edge.relationship_type} ${edge.impact} ${(edge.related_files || []).join(" ")} ${(edge.flags || []).join(" ")}`.toLowerCase();
  let score = 0;

  if (targetDomains.includes(edge.source_domain)) score += 45;
  if (targetDomains.includes(edge.target_domain)) score += 30;
  for (const token of tokens) {
    if (haystack.includes(token)) score += 8;
  }

  if (changeTarget && haystack.includes(changeTarget.toLowerCase())) score += 30;
  if (targetEntityType !== "TBD" && (edge.source_entity_type === targetEntityType || edge.target_entity_type === targetEntityType)) score += 18;
  if (edge.impact_level === "high") score += 3;
  if (edge.evidence_status === "weak" || edge.flags.includes("weak-evidence")) score += 2;
  return score;
}

function selectDirectEdges({ graphEdges, tokens, targetDomains, changeTarget, targetEntityType }) {
  return graphEdges
    .map((edge) => ({ edge, score: scoreEdge(edge, tokens, targetDomains, changeTarget, targetEntityType) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.edge.edge_id.localeCompare(b.edge.edge_id))
    .map((entry) => entry.edge)
    .slice(0, 16);
}

function buildTraversalPaths({ domainEdges, startDomains, maxDepth }) {
  const outgoing = new Map();
  for (const edge of domainEdges) {
    if (!outgoing.has(edge.source_domain)) outgoing.set(edge.source_domain, []);
    outgoing.get(edge.source_domain).push(edge);
  }

  for (const edges of outgoing.values()) {
    edges.sort((a, b) => a.edge_id.localeCompare(b.edge_id));
  }

  const paths = [];
  const queue = startDomains.map((domain) => ({ domain, visited: [domain], edgeIds: [], edges: [] }));

  while (queue.length > 0) {
    const current = queue.shift();
    if (current.edgeIds.length >= maxDepth) continue;

    for (const edge of outgoing.get(current.domain) || []) {
      const nextDomain = edge.target_domain;
      const nextVisited = [...current.visited, nextDomain];
      const nextEdgeIds = [...current.edgeIds, edge.edge_id];
      const nextEdges = [...current.edges, edge];
      paths.push({ domains: nextVisited, dependency_ids: nextEdgeIds, edges: nextEdges });
      if (!current.visited.includes(nextDomain)) {
        queue.push({ domain: nextDomain, visited: nextVisited, edgeIds: nextEdgeIds, edges: nextEdges });
      }
    }
  }

  return uniqueBy(paths, (item) => item.dependency_ids.join(">"));
}

function selectIndirectEdges({ domainEdges, directEdges, targetDomains, depth }) {
  const directIds = new Set(directEdges.map((edge) => edge.edge_id));
  const paths = buildTraversalPaths({ domainEdges, startDomains: targetDomains, maxDepth: depth });
  const indirectEdges = [];

  for (const pathItem of paths) {
    for (const edge of pathItem.edges) {
      if (directIds.has(edge.edge_id)) continue;
      indirectEdges.push(edge);
    }
  }

  return {
    paths,
    indirectEdges: uniqueBy(indirectEdges, (edge) => edge.edge_id).slice(0, 16),
  };
}

function edgeToImpactItem(edge, impact_type) {
  return {
    impact_id: `${impact_type}-${edge.edge_id}`,
    target_id: edge.target_node_id,
    target_label: edge.target_label,
    target_domain: edge.target_domain,
    target_entity_type: edge.target_entity_type,
    impact: edge.impact,
    relationship_type: edge.relationship_type,
    dependency_id: edge.edge_id,
    evidence_status: edge.evidence_status,
    impact_level: edge.impact_level,
    source_path: edge.source_path,
    confidence: edge.confidence,
  };
}

function pathToReportItem(pathItem, index) {
  const confidence = maxConfidence(pathItem.edges.map((edge) => edge.confidence));
  return {
    path_id: `dependency-path-${String(index + 1).padStart(2, "0")}`,
    dependency_ids: pathItem.dependency_ids,
    domains: pathItem.domains,
    summary: `${pathItem.domains.join(" -> ")} via ${pathItem.dependency_ids.join(", ")}.`,
    confidence,
    evidence_status: pathItem.edges.some((edge) => edge.evidence_status === "weak") ? "mixed" : "source-backed",
    source_paths: unique(pathItem.edges.map((edge) => edge.source_path)),
  };
}

function edgeToDependency(edge) {
  return {
    dependency_id: edge.edge_id,
    source_domain: edge.source_domain,
    target_domain: edge.target_domain,
    dependency_type: edge.relationship_type,
    impact_if_changed: edge.impact,
    confidence: edge.confidence,
    evidence_status: edge.evidence_status,
    owner_role: edge.owner_role,
    source_path: edge.source_path,
  };
}

function reportListByDependency(reportItems, dependencyIds, idKey, dependenciesKey) {
  return (reportItems || [])
    .filter((item) => asArray(item[dependenciesKey]).some((dependencyId) => dependencyIds.has(dependencyId)))
    .map((item) => ({ ...item, source_path: CROSS_DOMAIN_MAP_PATH.split(path.sep).join("/") }))
    .sort((a, b) => String(a[idKey]).localeCompare(String(b[idKey])));
}

function weakEvidenceDependencies(seedMap, impactedIds) {
  const weakIds = new Set((seedMap.weak_relationship_evidence_report || []).map((item) => item.relationship_id));
  return (seedMap.relationships || [])
    .filter((relationship) => impactedIds.has(relationship.relationship_id) || weakIds.has(relationship.relationship_id))
    .filter((relationship) => relationship.weak_evidence || relationship.evidence_status === "weak" || weakIds.has(relationship.relationship_id))
    .map((relationship) => {
      const report = (seedMap.weak_relationship_evidence_report || []).find((item) => item.relationship_id === relationship.relationship_id);
      return {
        dependency_id: relationship.relationship_id,
        source_domain: relationship.source_domain,
        target_domain: relationship.target_domain,
        dependency_type: relationship.relationship_type,
        weak_or_missing_evidence: report?.weak_or_missing_evidence || relationship.change_impact,
        impact: report?.impact || relationship.change_impact,
        required_source_to_strengthen: report?.required_source_to_strengthen || "TBD",
        evidence_status: relationship.evidence_status || "weak",
        confidence: relationship.confidence || "TBD",
        source_path: IMPACT_SEED_MAP_PATH.split(path.sep).join("/"),
      };
    })
    .sort((a, b) => a.dependency_id.localeCompare(b.dependency_id));
}

function highImpactDependencies({ crossDomainMap, seedMap, impactedEdges }) {
  const impactedIds = new Set(impactedEdges.map((edge) => edge.edge_id));
  const highIds = new Set([
    ...asArray(seedMap.high_impact_relationship_ids),
    ...(crossDomainMap.high_impact_dependency_report || []).flatMap((item) => asArray(item.dependency_ids)),
  ]);

  return impactedEdges
    .filter((edge) => edge.impact_level === "high" || highIds.has(edge.edge_id) || impactedIds.has(edge.edge_id))
    .filter((edge) => edge.impact_level === "high" || highIds.has(edge.edge_id))
    .map(edgeToDependency)
    .sort((a, b) => a.dependency_id.localeCompare(b.dependency_id));
}

function parseMarkdownTableRecords(markdown, idPrefix, sourcePath, idPattern) {
  const records = [];
  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("| `") || !trimmed.includes(idPrefix)) continue;

    const cells = trimmed
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim().replace(/^`|`$/g, ""));
    const id = cells[0]?.replace(/`/g, "");
    if (!id || !id.startsWith(idPrefix)) continue;
    if (idPattern && !idPattern.test(id)) continue;

    records.push({
      id,
      summary: cells[1] || "TBD",
      domain_or_group: cells[2] || "TBD",
      severity: cells.find((cell) => ["Low", "Medium", "High", "Critical"].includes(cell)) || "TBD",
      source_path: sourcePath,
      raw_cells: cells,
    });
  }

  return uniqueBy(records, (record) => record.id);
}

function selectIssues({ records, query, targetDomains, limit = 8 }) {
  const explicitIds = new Set(Array.from(query.matchAll(/\b(KC|KG)-[A-Z0-9-]+\b/g)).map((match) => match[0]));
  const tokens = tokenize(query);

  return records
    .map((record) => {
      const haystack = `${record.id} ${record.summary} ${record.domain_or_group} ${(record.raw_cells || []).join(" ")}`.toLowerCase();
      let score = 0;
      if (explicitIds.has(record.id)) score += 100;
      if (targetDomains.some((domain) => haystack.includes(domain.toLowerCase()))) score += 20;
      for (const token of tokens) {
        if (haystack.includes(token)) score += 5;
      }
      if (record.severity === "High" || record.severity === "Critical") score += 2;
      return { record, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.record.id.localeCompare(b.record.id))
    .map((entry) => ({
      id: entry.record.id,
      summary: entry.record.summary,
      severity: entry.record.severity,
      source_path: entry.record.source_path,
      blocking_status: entry.record.raw_cells?.find((cell) => cell.toLowerCase().includes("block")) || "TBD",
    }))
    .slice(0, limit);
}

function affectedDomains({ targetDomains, directEdges, indirectEdges, domainRegistry }) {
  const domainMap = new Map();

  for (const domain of targetDomains) {
    domainMap.set(domain, {
      domain,
      owner_role: domainOwner(domainRegistry, domain),
      impact_type: "direct",
      confidence: "High",
      reason: "Matched target domain or change target.",
    });
  }

  for (const edge of directEdges) {
    for (const domain of [edge.source_domain, edge.target_domain]) {
      if (!domainMap.has(domain)) {
        domainMap.set(domain, {
          domain,
          owner_role: domainOwner(domainRegistry, domain),
          impact_type: "direct",
          confidence: edge.confidence,
          reason: `Direct dependency ${edge.edge_id}.`,
        });
      }
    }
  }

  for (const edge of indirectEdges) {
    if (!domainMap.has(edge.target_domain)) {
      domainMap.set(edge.target_domain, {
        domain: edge.target_domain,
        owner_role: domainOwner(domainRegistry, edge.target_domain),
        impact_type: edge.target_domain === "Operations" ? "release" : "indirect",
        confidence: edge.confidence,
        reason: `Indirect dependency ${edge.edge_id}.`,
      });
    }
  }

  return Array.from(domainMap.values()).sort((a, b) => {
    const order = { direct: 0, validation: 1, release: 2, indirect: 3, security: 4, TBD: 5 };
    return (order[a.impact_type] ?? 9) - (order[b.impact_type] ?? 9) || a.domain.localeCompare(b.domain);
  });
}

function sourceRecords({ sourceInventory, sourceResolver, targetDomains }) {
  const sourcePaths = [
    CROSS_DOMAIN_MAP_PATH,
    IMPACT_SEED_MAP_PATH,
    DOMAIN_REGISTRY_PATH,
    SOURCE_INVENTORY_PATH,
    SOURCE_RESOLVER_PATH,
    DOMAIN_QUALITY_PATH,
    CONTRADICTION_REPORT_PATH,
    KNOWLEDGE_GAP_REPORT_PATH,
  ].map((item) => item.split(path.sep).join("/"));

  return sourcePaths.map((sourcePath, index) => ({
    source_path: sourcePath,
    source_id: `phase-05-source-${String(index + 1).padStart(2, "0")}`,
    source_class: sourceClassForPath(sourceInventory, sourcePath),
    authority:
      sourcePath === CROSS_DOMAIN_MAP_PATH.split(path.sep).join("/")
        ? "Primary cross-domain dependency graph input."
        : sourcePath === IMPACT_SEED_MAP_PATH.split(path.sep).join("/")
          ? "Primary entity-level impact seed graph input."
          : sourcePath === SOURCE_RESOLVER_PATH.split(path.sep).join("/")
            ? `Supporting source-of-truth resolver input with status ${sourceResolver.status || "TBD"}.`
          : "Supporting local metadata or issue input for impact reasoning.",
    confidence: sourcePath.includes("domain_quality") ? "Medium" : "High",
    freshness: {
      last_reviewed: sourcePath.includes("contradiction") || sourcePath.includes("knowledge_gap") ? "2026-07-01" : "2026-07-03",
      review_after: sourcePath.includes("contradiction") || sourcePath.includes("knowledge_gap") ? "2026-08-01" : "2026-08-03",
      freshness_label: "Current",
      stale: false,
      source_last_updated: null,
    },
    domain: targetDomains,
    owner_role: "AI Brain maintainers",
    validation_status: "partially_validated",
    lifecycle_status: "active",
  }));
}

function collectMetadataMissing({ affectedDomainItems, missingOwnerDependencies, weakEvidenceItems }) {
  const missing = [];

  for (const item of affectedDomainItems) {
    const fields = [];
    if (!item.owner_role || item.owner_role.includes("TBD")) fields.push("owner_role");
    if (item.confidence === "TBD") fields.push("confidence");
    if (fields.length > 0) missing.push({ item_id: `domain:${item.domain}`, missing_fields: fields });
  }

  for (const item of missingOwnerDependencies) {
    missing.push({ item_id: item.owner_gap_id, missing_fields: ["named_owner"] });
  }

  for (const item of weakEvidenceItems) {
    missing.push({ item_id: item.dependency_id, missing_fields: ["strong_source_evidence"] });
  }

  return uniqueBy(missing, (item) => `${item.item_id}:${item.missing_fields.join(",")}`);
}

function validationRequirements({ affectedDomainItems, domainRegistry, mode }) {
  const requirements = new Set([
    "Inspect returned source paths directly before implementation, approval, or release claims.",
    "Keep generated impact reports advisory; do not treat them as source of truth.",
    "Run npm run brain:impact:validate after impact reasoning changes.",
  ]);

  for (const item of affectedDomainItems) {
    for (const requirement of domainEntry(domainRegistry, item.domain)?.validation_requirements || []) {
      requirements.add(requirement);
    }
  }

  if (mode === "checker") {
    requirements.add("Checker mode must verify direct evidence, gaps, contradictions, and release-readiness warnings before PASS.");
  }

  return Array.from(requirements).sort();
}

function testsOrChecks(affectedDomainItems) {
  const domains = new Set(affectedDomainItems.map((item) => item.domain));
  const checks = new Set(["npm run brain:impact:validate", "git diff --check"]);

  if (domains.has("Development") || domains.has("Testing")) {
    checks.add("npm run brain:search:validate");
    checks.add("npm run brain:context:validate");
    checks.add("npm run lint");
  }

  if (domains.has("Operations") || domains.has("Testing")) {
    checks.add("bash scripts/diff-gate.sh");
  }

  if (domains.has("Design") || domains.has("UX")) {
    checks.add("npm run typecheck");
    checks.add("npm test");
    checks.add("npm run build:web");
  }

  return Array.from(checks).sort();
}

function operationsChecks({ affectedDomainItems, releaseWarnings }) {
  const domains = new Set(affectedDomainItems.map((item) => item.domain));
  const checks = [
    {
      readiness_area: "local_validation",
      status: "required",
      check: "Run the applicable local validation profile and record command evidence.",
    },
    {
      readiness_area: "integration_validation",
      status: domains.has("Testing") || domains.has("Operations") ? "required" : "unknown",
      check: "Do not infer integration validation from local unit/static checks.",
    },
    {
      readiness_area: "staging_readiness",
      status: releaseWarnings.some((warning) => warning.readiness_area === "staging_readiness") ? "blocked_or_unknown" : "unknown",
      check: "Hosted preview/staging evidence remains required before staging-readiness claims.",
    },
    {
      readiness_area: "production_readiness",
      status: "blocked_or_unknown",
      check: "Production deployment, observability, support, incident, secrets/access, and native release evidence remain required before production-readiness claims.",
    },
  ];

  return checks;
}

function releaseReadinessWarnings({ gaps, contradictions }) {
  const warnings = [
    {
      readiness_area: "local_validation",
      status: "necessary_not_sufficient",
      warning: "Local validation can support implementation confidence but cannot prove staging, production, native, or public readiness.",
      source_path: ".ai/brain/governance/validation-profiles.md",
    },
    {
      readiness_area: "integration_validation",
      status: "unknown",
      warning: "Integration validation remains unknown unless explicit route, component, contract, or remote evidence is present.",
      source_path: KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    },
    {
      readiness_area: "staging_readiness",
      status: "unknown",
      warning: "Hosted preview/staging environment evidence is not inferred from local files.",
      source_path: KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    },
    {
      readiness_area: "production_readiness",
      status: "blocked_or_unknown",
      warning: "Production readiness requires hosted deployment, observability, incident, support, secrets/access, and native release evidence.",
      source_path: KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    },
  ];

  for (const issue of [...gaps, ...contradictions]) {
    if (/ops|readiness|release|public|production|native|launch|monitor|deployment|secret/i.test(`${issue.id} ${issue.summary}`)) {
      warnings.push({
        readiness_area: "production_readiness",
        status: "blocked_or_unknown",
        warning: `${issue.id}: ${issue.summary}`,
        source_path: issue.source_path,
      });
    }
  }

  return uniqueBy(warnings, (warning) => `${warning.readiness_area}:${warning.warning}`);
}

function risksAndBlockers({ highImpactItems, weakEvidenceItems, missingOwners, gaps, contradictions }) {
  const risks = [];
  const blockers = [];

  if (highImpactItems.length > 0) {
    risks.push({
      id: "risk-high-impact-dependencies",
      summary: "High-impact dependencies were found and require source-aware review.",
      severity: "high",
      mitigation: "Inspect dependency paths and required handling before implementation or approval.",
    });
  }

  if (weakEvidenceItems.length > 0) {
    risks.push({
      id: "risk-weak-evidence",
      summary: "Weak-evidence dependencies were found.",
      severity: "high",
      mitigation: "Strengthen missing evidence or keep the affected claim blocked/TBD.",
    });
    blockers.push({
      id: "blocker-weak-evidence",
      summary: "Weak-evidence dependencies cannot support readiness or implementation claims by themselves.",
      blocking_status: "blocking",
      required_resolution: "Inspect required_source_to_strengthen entries and provide source evidence.",
    });
  }

  if (missingOwners.length > 0) {
    risks.push({
      id: "risk-missing-owners",
      summary: "Some affected dependencies have missing named owners.",
      severity: "medium",
      mitigation: "Keep owner-specific approval or readiness claims role-based/TBD until named ownership exists.",
    });
  }

  for (const issue of gaps.filter((gap) => /block|High|future|missing|production|backend|api|release|public/i.test(`${gap.severity} ${gap.blocking_status} ${gap.summary}`))) {
    blockers.push({
      id: `blocker-${issue.id.toLowerCase()}`,
      summary: `${issue.id}: ${issue.summary}`,
      blocking_status: "blocking",
      required_resolution: `Resolve or explicitly defer the gap in ${issue.source_path}.`,
    });
  }

  for (const issue of contradictions.filter((contradiction) => /unresolved|High|conflict|future|readiness|release|public/i.test(`${contradiction.severity} ${contradiction.summary}`))) {
    blockers.push({
      id: `blocker-${issue.id.toLowerCase()}`,
      summary: `${issue.id}: ${issue.summary}`,
      blocking_status: "blocking",
      required_resolution: `Resolve or route the contradiction in ${issue.source_path}.`,
    });
  }

  if (risks.length === 0) {
    risks.push({
      id: "risk-generated-advisory-output",
      summary: "Generated impact output can become stale or incomplete.",
      severity: "medium",
      mitigation: "Use it as a navigation aid and inspect canonical/source files directly.",
    });
  }

  return { risks: uniqueBy(risks, (risk) => risk.id), blockers: uniqueBy(blockers, (blocker) => blocker.id) };
}

function confidenceSummary({ sourceRecordsList, directImpacts, indirectImpacts, weakEvidenceItems, metadataMissing }) {
  const counts = { High: 0, Medium: 0, Low: 0, TBD: 0 };
  for (const item of [...sourceRecordsList, ...directImpacts, ...indirectImpacts]) {
    counts[item.confidence] = (counts[item.confidence] || 0) + 1;
  }

  const overall = weakEvidenceItems.length > 0 || metadataMissing.length > 0 ? "Mixed" : counts.High >= counts.Medium + counts.Low + counts.TBD ? "High" : "Mixed";
  return {
    ...counts,
    overall,
    rationale: "Confidence summarizes graph edge/source metadata only; it is not an implementation or release-readiness claim.",
  };
}

function freshnessSummary(sourceRecordsList) {
  const counts = { Current: 0, "Review soon": 0, Stale: 0, TBD: 0 };
  for (const item of sourceRecordsList) {
    const label = item.freshness?.freshness_label || "TBD";
    counts[label] = (counts[label] || 0) + 1;
  }

  return {
    ...counts,
    stale_or_review_required: (counts.Stale || 0) + (counts.TBD || 0),
    rationale: "Freshness is copied from local metadata where available; missing dates remain TBD.",
  };
}

function businessImpacts(affectedDomainItems, gaps, contradictions) {
  const businessAffected = affectedDomainItems.some((item) => item.domain === "Business");
  const issueAffected = [...gaps, ...contradictions].some((issue) => /business|kpi|monetization|launch|public|pricing|partner/i.test(`${issue.id} ${issue.summary}`));

  if (!businessAffected && !issueAffected) {
    return [
      {
        impact_id: "business-impact-unknown",
        summary: "Business impact is unknown unless Product/Business source evidence is inspected.",
        status: "unknown",
        source_path: ".ai/brain/domains/business/kpi_map.md",
      },
    ];
  }

  return [
    {
      impact_id: "business-impact-scope-readiness",
      summary: "Business KPI, launch, monetization, partnership, or readiness claims must remain hypotheses/TBD until Product, Testing, and Operations evidence exists.",
      status: "blocked_or_unknown",
      source_path: KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    },
  ];
}

function suggestedNextFiles({ directEdges, indirectEdges, affectedDomainItems }) {
  const edgeFiles = [...directEdges, ...indirectEdges].flatMap((edge) => edge.related_files || []);
  const domainFiles = affectedDomainItems.flatMap((item) => domainEntry(globalThis.__domainRegistry, item.domain)?.source_of_truth || []);

  return unique([
    ...edgeFiles,
    ...domainFiles,
    CROSS_DOMAIN_MAP_PATH.split(path.sep).join("/"),
    IMPACT_SEED_MAP_PATH.split(path.sep).join("/"),
    CONTRADICTION_REPORT_PATH.split(path.sep).join("/"),
    KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    ".ai/brain/governance/validation-profiles.md",
  ]).slice(0, 24);
}

function assumptionsNotAllowed() {
  return [
    "Do not treat generated impact reports as source of truth.",
    "Do not infer production readiness from local validation.",
    "Do not assume weak-evidence, missing-owner, TBD, stale, or contradicted dependencies are safe.",
    "Do not assume future backend/API/database/provider/auth/persistence capabilities are shipped.",
    "Do not add embeddings, vector DB, MCP, external APIs, remote services, runtime search evolution behavior, or Epic 4 Agent Harness behavior.",
  ];
}

function stopConditions({ blockers, contradictions, gaps, releaseWarnings }) {
  const stops = new Set([
    "Stop before implementation or approval if generated impact output is being treated as source of truth.",
    "Stop before adding embeddings, vector DB, MCP, remote services, external APIs, runtime search evolution behavior, or Epic 4 Agent Harness behavior.",
    "Stop before release/public-readiness claims without local, integration, staging, production, Operations, Testing, and certification evidence.",
  ]);

  for (const blocker of blockers) stops.add(blocker.summary);
  if (contradictions.length > 0) stops.add("Stop and inspect contradiction records before approving or implementing affected behavior.");
  if (gaps.length > 0) stops.add("Stop or keep claims TBD when related knowledge gaps block implementation, validation, or readiness.");
  if (releaseWarnings.some((warning) => warning.status.includes("blocked"))) stops.add("Stop before production-readiness claims until Operations readiness evidence exists.");

  return Array.from(stops).sort();
}

function renderMarkdown(report) {
  const list = (items, formatter) => (items.length === 0 ? "- None." : items.map(formatter).join("\n"));

  return `# Impact Analysis

Generated: ${report.generated_at}
Generated by: \`${report.generated_by}\`
Report ID: \`${report.report_id}\`
Lifecycle: ${report.lifecycle_status}

This generated report is advisory and must not be treated as source of truth.

## Query

${report.query}

## Target

- Change target: \`${report.change_target}\`
- Target domain: \`${report.target_domain}\`
- Target entity type: \`${report.target_entity_type}\`
- Mode: \`${report.mode}\`
- Traversal depth: ${report.traversal_depth}

## Impact Summary

- Direct impacts: ${report.impact_summary.direct_impact_count}
- Indirect impacts: ${report.impact_summary.indirect_impact_count}
- Affected domains: ${report.impact_summary.affected_domain_count}
- Dependency paths: ${report.impact_summary.dependency_path_count}
- Safe to proceed: ${report.safe_to_proceed}
- Human review required: ${report.human_review_required}

## Affected Domains

${list(report.affected_domains, (item) => `- ${item.domain}: ${item.impact_type}; ${item.reason}`)}

## Direct Impacts

${list(report.direct_impacts, (item) => `- ${item.dependency_id}: ${item.target_domain}/${item.target_label} - ${item.impact}`)}

## Indirect Impacts

${list(report.indirect_impacts, (item) => `- ${item.dependency_id}: ${item.target_domain}/${item.target_label} - ${item.impact}`)}

## Dependency Paths

${list(report.dependency_paths, (item) => `- ${item.path_id}: ${item.summary}`)}

## Dependency Findings

High impact:
${list(report.high_impact_dependencies, (item) => `- ${item.dependency_id}: ${item.source_domain} -> ${item.target_domain}`)}

Hidden:
${list(report.hidden_dependencies, (item) => `- ${item.hidden_id}: ${item.hidden_dependency}`)}

Circular:
${list(report.circular_dependencies, (item) => `- ${item.cycle_id}: ${item.domains?.join(" -> ") || "TBD"} (${item.status || "TBD"})`)}

Weak evidence:
${list(report.weak_evidence_dependencies, (item) => `- ${item.dependency_id}: ${item.weak_or_missing_evidence}`)}

Missing owners:
${list(report.missing_owner_dependencies, (item) => `- ${item.owner_gap_id}: ${item.missing_owner}`)}

## Gaps And Contradictions

Gaps:
${list(report.gaps, (item) => `- ${item.id}: ${item.summary}`)}

Contradictions:
${list(report.contradictions, (item) => `- ${item.id}: ${item.summary}`)}

## Validation

${list(report.validation_requirements, (item) => `- ${item}`)}

## Tests Or Checks

${list(report.tests_or_checks, (item) => `- \`${item}\``)}

## Release Readiness Warnings

${list(report.release_readiness_warnings, (item) => `- ${item.readiness_area}: ${item.status} - ${item.warning}`)}

## Stop Conditions

${list(report.stop_conditions, (item) => `- ${item}`)}
`;
}

async function buildImpactReport(root, parsed) {
  const [crossDomainMap, seedMap, domainRegistry, sourceInventory, sourceResolver, domainQuality, contradictionMarkdown, gapMarkdown] = await Promise.all([
    readJson(root, CROSS_DOMAIN_MAP_PATH),
    readJson(root, IMPACT_SEED_MAP_PATH),
    readJson(root, DOMAIN_REGISTRY_PATH),
    readJson(root, SOURCE_INVENTORY_PATH),
    readJson(root, SOURCE_RESOLVER_PATH),
    readJson(root, DOMAIN_QUALITY_PATH),
    readFile(path.join(root, CONTRADICTION_REPORT_PATH), "utf8"),
    readFile(path.join(root, KNOWLEDGE_GAP_REPORT_PATH), "utf8"),
  ]);

  globalThis.__domainRegistry = domainRegistry;

  const graphEdges = [...normalizeCrossDomainEdges(crossDomainMap), ...normalizeSeedEdges(seedMap)];
  const domainEdges = graphEdges.filter((edge) => edge.edge_kind === "domain_dependency");
  const query = parsed.query;
  const changeTarget = parsed.changeTarget || parsed.query;
  const targetDomains = inferTargetDomains({
    query,
    changeTarget,
    targetDomain: parsed.targetDomain,
    targetEntityType: parsed.targetEntityType,
    domainRegistry,
    graphEdges,
  });
  const tokens = tokenize(`${query} ${changeTarget} ${parsed.targetEntityType} ${targetDomains.join(" ")}`);
  const directEdges = selectDirectEdges({
    graphEdges,
    tokens,
    targetDomains,
    changeTarget,
    targetEntityType: parsed.targetEntityType,
  });
  const { paths, indirectEdges } = selectIndirectEdges({
    domainEdges,
    directEdges,
    targetDomains,
    depth: parsed.depth,
  });
  const impactedEdges = uniqueBy([...directEdges, ...indirectEdges], (edge) => edge.edge_id);
  const impactedIds = new Set(impactedEdges.map((edge) => edge.edge_id));
  const dependencyPaths = paths.map(pathToReportItem).slice(0, 16);
  const directImpacts = directEdges.map((edge) => edgeToImpactItem(edge, "direct"));
  const indirectImpacts = indirectEdges.map((edge) => edgeToImpactItem(edge, "indirect"));
  const affectedDomainItems = affectedDomains({ targetDomains, directEdges, indirectEdges, domainRegistry });
  const highImpactItems = highImpactDependencies({ crossDomainMap, seedMap, impactedEdges });
  const hiddenDependencies = reportListByDependency(crossDomainMap.hidden_dependency_report, impactedIds, "hidden_id", "dependency_ids");
  const circularDependencies = reportListByDependency(crossDomainMap.circular_dependency_report, impactedIds, "cycle_id", "dependency_ids");
  const missingOwners = reportListByDependency(crossDomainMap.missing_owner_report, impactedIds, "owner_gap_id", "affected_dependencies");
  const weakEvidenceItems = weakEvidenceDependencies(seedMap, impactedIds);
  const contradictionRecords = parseMarkdownTableRecords(
    contradictionMarkdown,
    "KC-",
    CONTRADICTION_REPORT_PATH.split(path.sep).join("/"),
    /^KC-\d{3}$/,
  );
  const gapRecords = parseMarkdownTableRecords(
    gapMarkdown,
    "KG-",
    KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    /^KG-[A-Z0-9]+-\d{3}$/,
  );
  const contradictions = selectIssues({ records: contradictionRecords, query, targetDomains });
  const gaps = selectIssues({ records: gapRecords, query, targetDomains });
  const releaseWarnings = releaseReadinessWarnings({ gaps, contradictions });
  const { risks, blockers } = risksAndBlockers({
    highImpactItems,
    weakEvidenceItems,
    missingOwners,
    gaps,
    contradictions,
  });
  const metadataMissing = collectMetadataMissing({
    affectedDomainItems,
    missingOwnerDependencies: missingOwners,
    weakEvidenceItems,
  });
  const sourceRecordsList = sourceRecords({ sourceInventory, sourceResolver, targetDomains });
  const validationRequirementItems = validationRequirements({ affectedDomainItems, domainRegistry, mode: parsed.mode });
  const testsOrCheckItems = testsOrChecks(affectedDomainItems);
  const operationsCheckItems = operationsChecks({ affectedDomainItems, releaseWarnings });
  const safeToProceed = blockers.length === 0 && weakEvidenceItems.length === 0 && contradictions.length === 0 && gaps.length === 0;

  const domainQualityFindings = (domainQuality.domain_results || [])
    .filter((item) => affectedDomainItems.some((domainItem) => domainItem.domain === item.domain))
    .map((item) => ({
      domain: item.domain,
      epic_3_readiness: item.epic_3_readiness || "TBD",
      quality_score: item.quality_score ?? null,
      blocking_issues: asArray(item.blocking_issues),
      recommended_fixes: asArray(item.recommended_fixes),
      source_path: DOMAIN_QUALITY_PATH.split(path.sep).join("/"),
    }));

  return {
    schema_version: "1.0",
    report_type: "impact_report",
    report_id: `impact-${slugify(`${query}-${changeTarget}-${targetDomains.join("-")}`)}`,
    generated_at: new Date().toISOString(),
    generated_by: GENERATED_BY,
    lifecycle_status: "generated_advisory",
    query,
    change_target: changeTarget,
    target_domain: targetDomains[0] || "TBD",
    target_domains: targetDomains,
    target_entity_type: parsed.targetEntityType || "TBD",
    mode: parsed.mode,
    traversal_depth: parsed.depth,
    impact_summary: {
      summary: `Matched ${directImpacts.length} direct impacts and ${indirectImpacts.length} indirect impacts across ${affectedDomainItems.length} domains.`,
      affected_domain_count: affectedDomainItems.length,
      direct_impact_count: directImpacts.length,
      indirect_impact_count: indirectImpacts.length,
      dependency_path_count: dependencyPaths.length,
      high_impact_dependency_count: highImpactItems.length,
      weak_evidence_dependency_count: weakEvidenceItems.length,
      missing_owner_dependency_count: missingOwners.length,
      advisory_only: true,
    },
    affected_domains: affectedDomainItems,
    direct_impacts: directImpacts,
    indirect_impacts: indirectImpacts,
    dependency_paths: dependencyPaths,
    high_impact_dependencies: highImpactItems,
    hidden_dependencies: hiddenDependencies,
    circular_dependencies: circularDependencies,
    weak_evidence_dependencies: weakEvidenceItems,
    missing_owner_dependencies: missingOwners,
    risks,
    blockers,
    gaps,
    contradictions,
    open_questions: [...gaps, ...contradictions].map((issue) => ({
      id: issue.id,
      question: `What source evidence resolves ${issue.id}: ${issue.summary}`,
      owner_role: "TBD",
      blocking_status: issue.blocking_status || "TBD",
      source_path: issue.source_path,
    })),
    validation_requirements: validationRequirementItems,
    tests_or_checks: testsOrCheckItems,
    operations_checks: operationsCheckItems,
    business_impacts: businessImpacts(affectedDomainItems, gaps, contradictions),
    release_readiness_warnings: releaseWarnings,
    confidence_summary: confidenceSummary({
      sourceRecordsList,
      directImpacts,
      indirectImpacts,
      weakEvidenceItems,
      metadataMissing,
    }),
    freshness_summary: freshnessSummary(sourceRecordsList),
    metadata_missing: metadataMissing,
    suggested_next_files: suggestedNextFiles({ directEdges, indirectEdges, affectedDomainItems }),
    assumptions_not_allowed: assumptionsNotAllowed(),
    stop_conditions: stopConditions({ blockers, contradictions, gaps, releaseWarnings }),
    safe_to_proceed: safeToProceed,
    human_review_required: !safeToProceed || parsed.mode === "checker",
    source_records: sourceRecordsList,
    graph_inputs_used: [
      CROSS_DOMAIN_MAP_PATH.split(path.sep).join("/"),
      IMPACT_SEED_MAP_PATH.split(path.sep).join("/"),
      DOMAIN_REGISTRY_PATH.split(path.sep).join("/"),
      SOURCE_INVENTORY_PATH.split(path.sep).join("/"),
      SOURCE_RESOLVER_PATH.split(path.sep).join("/"),
      DOMAIN_QUALITY_PATH.split(path.sep).join("/"),
      CONTRADICTION_REPORT_PATH.split(path.sep).join("/"),
      KNOWLEDGE_GAP_REPORT_PATH.split(path.sep).join("/"),
    ],
    graph_normalization: {
      node_shape: ["node id", "node label", "domain", "entity type", "source path", "source id", "confidence", "freshness", "owner role", "validation status"],
      relationship_shape: ["relationship type", "impact level", "evidence status"],
      domain_dependency_count: domainEdges.length,
      entity_relationship_count: graphEdges.length - domainEdges.length,
      deterministic_sorting: true,
    },
    domain_quality_findings: domainQualityFindings,
    warnings: [
      "Generated impact report is advisory and must not be treated as source of truth.",
      "Local validation is distinct from integration, staging, production, native, public, or release readiness.",
      "Weak-evidence, missing-owner, circular, hidden, contradiction, and gap findings require direct source inspection.",
    ],
    validation: {
      deterministic: true,
      local_first: true,
      external_services_used: false,
      embeddings_used: false,
      vector_db_used: false,
      mcp_used: false,
      phase_03_authority_ranking_preserved: true,
      phase_04_context_packet_generation_preserved: true,
      phase_05_impact_traversal: true,
      phase_06_search_evolution: false,
      epic_4_agent_harness_behavior: false,
      source_of_truth_status: "generated_advisory_not_source_of_truth",
      schema_path: IMPACT_SCHEMA_PATH.split(path.sep).join("/"),
    },
  };
}

async function writeOutput(root, parsed, report) {
  if (parsed.output) {
    const outputPath = path.isAbsolute(parsed.output) ? parsed.output : path.join(root, parsed.output);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, parsed.json ? `${JSON.stringify(report, null, 2)}\n` : renderMarkdown(report), "utf8");
    console.log(parsed.output);
    return;
  }

  if (parsed.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  const outDir = path.join(root, OUTPUT_DIR);
  const outFile = `${timestampForPath()}-impact-${slugify(report.query)}.md`;
  const outputPath = path.join(OUTPUT_DIR, outFile).split(path.sep).join("/");
  const absoluteOutputPath = path.join(outDir, outFile);
  await mkdir(outDir, { recursive: true });
  await writeFile(absoluteOutputPath, renderMarkdown(report), "utf8");
  console.log(outputPath);
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (parsed.help) {
    console.log(usage());
    return;
  }

  if (!parsed.query) {
    console.error("Missing change description.");
    console.error(usage());
    process.exit(1);
  }

  if (!VALID_MODES.has(parsed.mode)) {
    console.error(`Invalid --mode=${parsed.mode}. Expected maker or checker.`);
    process.exit(1);
  }

  if (parsed.targetDomain && !VALID_DOMAINS.has(parsed.targetDomain)) {
    console.error(`Invalid --domain=${parsed.targetDomain}. Expected one of: ${Array.from(VALID_DOMAINS).join(", ")}.`);
    process.exit(1);
  }

  const root = process.cwd();
  const report = await buildImpactReport(root, parsed);
  await writeOutput(root, parsed, report);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack || error.message : String(error));
  process.exit(1);
});
