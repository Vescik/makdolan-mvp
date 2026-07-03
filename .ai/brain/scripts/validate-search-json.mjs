#!/usr/bin/env node
/* global console */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import process from "node:process";

const REQUIRED_DOMAINS = ["Product", "UX", "Design", "Architecture", "Development", "Testing", "Operations", "Business"];
const REQUIRED_ENVELOPE_FIELDS = [
  "query",
  "generated_at",
  "mode",
  "searched_domains",
  "searched_files",
  "result_count",
  "results",
  "warnings",
  "gaps",
  "contradictions",
  "suggested_next_files",
  "validation",
];
const REQUIRED_RESULT_FIELDS = [
  "result_id",
  "title",
  "snippet",
  "domain",
  "source_path",
  "source_id",
  "source_class",
  "authority",
  "confidence",
  "freshness",
  "owner_role",
  "validation_status",
  "matched_terms",
  "related_entities",
  "contradictions",
  "gaps",
  "open_questions",
  "suggested_next_files",
  "metadata_missing",
  "ranking_score",
  "ranking_tier",
  "ranking_explanation",
  "ranking_signals",
  "ranking_penalties",
  "ranking_warnings",
];
const QUERIES = [
  { label: "Product lookup", query: "Product MVP budget recommendation", expectDomain: "Product" },
  { label: "UX flow lookup", query: "UX budget flow screen state", expectDomain: "UX" },
  { label: "Design component lookup", query: "Design Button component token", expectDomain: "Design" },
  { label: "Architecture service lookup", query: "Architecture backend service boundary", expectDomain: "Architecture" },
  { label: "Development API lookup", query: "Development API map package scripts", expectDomain: "Development" },
  { label: "Testing coverage lookup", query: "Testing coverage smoke diff gate", expectDomain: "Testing" },
  { label: "Operations release lookup", query: "Operations release rollback certificate", expectDomain: "Operations" },
  { label: "Business KPI lookup", query: "Business KPI monetization hypothesis", expectDomain: "Business" },
  { label: "Contradiction lookup", query: "KC-006 future Architecture services conflict", expectContradiction: true },
  { label: "Knowledge gap lookup", query: "KG-IMP-001 backend API provider contracts missing", expectGap: true },
];
const RANKING_CASES = [
  {
    label: "Canonical Product outranks generated Product summary",
    query: "Product source map generated feature inventory",
    limit: 20,
    better: (result) => result.source_class === "canonical" && result.source_path === ".ai/brain/domains/product/source_map.json",
    worse: (result) => result.source_class === "generated" && result.source_path.startsWith(".ai/brain/domains/product/"),
    requireWorse: true,
  },
  {
    label: "Architecture source of truth outranks informal notes",
    query: "Architecture ADR backend service boundary",
    better: (result) => result.source_class === "canonical" && result.source_path.startsWith("docs/architecture/"),
    worse: (result) => result.source_path.startsWith("project-context/"),
  },
  {
    label: "Source code evidence outranks stale docs for implementation behavior",
    query: "src/screens/HomeBudgetScreen.tsx",
    better: (result) => result.source_class === "source_code" && result.source_path.startsWith("src/screens/"),
    worse: (result) => result.freshness?.freshness_label === "Review soon" || result.confidence === "Medium",
  },
  {
    label: "Freshness penalty is applied to non-current sources",
    query: "External dependency tree node_modules excluded runtime dependency set",
    limit: 10,
    better: (result) => result.ranking_penalties.some((penalty) => penalty.signal === "freshness"),
    allowAnyRank: true,
  },
  {
    label: "Generated summary is not treated as canonical source of truth",
    query: "Product source map generated feature inventory",
    limit: 20,
    better: (result) =>
      result.source_class === "generated" &&
      result.ranking_tier !== "canonical" &&
      result.ranking_penalties.some((penalty) => penalty.signal === "source_class"),
    allowAnyRank: true,
  },
  {
    label: "Testing coverage ranks test evidence high",
    query: "recommendations test coverage reason chips",
    better: (result) => result.source_class === "test" || /test|coverage|validation/i.test(result.source_path),
  },
  {
    label: "Operations release ranks operational config high",
    query: "Operations release workflow certificate",
    better: (result) => ["config", "canonical"].includes(result.source_class) && /workflow|epic|certificate|release|operations/i.test(result.source_path),
  },
  {
    label: "Business KPI source ranks high for KPI query",
    query: "Business KPI monetization hypothesis",
    better: (result) => domainsForResult(result).includes("Business") && /kpi|business|monetization/i.test(result.source_path),
  },
  {
    label: "Contradiction and gap surfaced for affected query",
    query: "KG-IMP-001 backend API provider contracts missing",
    expectIssue: true,
  },
];
const STATIC_RANKING_POLICY_CASES = [
  {
    label: "Stale source is penalized by scoring policy",
    pattern: /Stale:\s*-14/,
  },
  {
    label: "Low-confidence source is penalized by scoring policy",
    pattern: /Low:\s*-10/,
  },
  {
    label: "Generated source class is penalized by scoring policy",
    pattern: /generated:\s*-8/,
  },
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function runSearch(query, limit = 5) {
  const output = execFileSync(process.execPath, [".ai/brain/scripts/search-brain.mjs", query, `--limit=${limit}`, "--json"], {
    cwd: process.cwd(),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(output);
}

function domainsFromResults(response) {
  return new Set(
    response.results.flatMap((result) => (Array.isArray(result.domain) ? result.domain : [result.domain])).filter(Boolean),
  );
}

function domainsForResult(result) {
  return Array.isArray(result.domain) ? result.domain : [result.domain].filter(Boolean);
}

function assertRankingFields(response, label) {
  let previousScore = Number.POSITIVE_INFINITY;
  for (const result of response.results) {
    assert(typeof result.ranking_score === "number", `${label}: ranking_score must be number`);
    assert(["canonical", "strong", "usable", "weak", "blocked", "unknown"].includes(result.ranking_tier), `${label}: bad ranking_tier`);
    assert(result.ranking_explanation && typeof result.ranking_explanation === "string", `${label}: ranking_explanation missing`);
    assert(result.ranking_signals && typeof result.ranking_signals === "object", `${label}: ranking_signals missing`);
    assert(Array.isArray(result.ranking_penalties), `${label}: ranking_penalties missing`);
    assert(Array.isArray(result.ranking_warnings), `${label}: ranking_warnings missing`);
    assert(result.ranking_score <= previousScore, `${label}: results are not sorted by ranking_score`);
    previousScore = result.ranking_score;
  }
}

function rankOf(response, predicate) {
  const index = response.results.findIndex(predicate);
  return index === -1 ? Number.POSITIVE_INFINITY : index + 1;
}

let failures = 0;

for (const testCase of QUERIES) {
  try {
    const response = runSearch(testCase.query);
    for (const field of REQUIRED_ENVELOPE_FIELDS) {
      assert(Object.hasOwn(response, field), `${testCase.label}: missing envelope field ${field}`);
    }
    assert(response.mode === "json", `${testCase.label}: expected json mode`);
    assert(response.result_count === response.results.length, `${testCase.label}: result_count mismatch`);
    assert(response.result_count > 0, `${testCase.label}: expected at least one result`);
    assert(REQUIRED_DOMAINS.every((domain) => response.searched_domains.includes(domain)), `${testCase.label}: missing searched domain`);
    assert(Array.isArray(response.searched_files) && response.searched_files.length > 0, `${testCase.label}: searched_files empty`);
    assert(response.validation.local_first === true, `${testCase.label}: local_first validation flag missing`);
    assert(response.validation.external_services_used === false, `${testCase.label}: external services must be false`);
    assert(response.validation.embeddings_used === false, `${testCase.label}: embeddings must be false`);
    assert(response.validation.vector_db_used === false, `${testCase.label}: vector DB must be false`);
    assert(response.validation.mcp_used === false, `${testCase.label}: MCP must be false`);
    assert(response.validation.phase_03_authority_ranking === true, `${testCase.label}: Phase 03 flag must be true`);
    assert(response.validation.phase_04_context_packet_generation === false, `${testCase.label}: Phase 04 flag must be false`);
    assert(response.validation.phase_05_impact_traversal === false, `${testCase.label}: Phase 05 flag must be false`);

    for (const result of response.results) {
      for (const field of REQUIRED_RESULT_FIELDS) {
        assert(Object.hasOwn(result, field), `${testCase.label}: result ${result.source_path || "unknown"} missing ${field}`);
      }
      assert(result.source_path, `${testCase.label}: source_path empty`);
      assert(result.source_id, `${testCase.label}: source_id empty`);
      assert(result.source_class, `${testCase.label}: source_class empty`);
      assert(result.authority, `${testCase.label}: authority empty`);
      assert(result.confidence, `${testCase.label}: confidence empty`);
      assert(result.owner_role, `${testCase.label}: owner_role empty`);
      assert(result.validation_status, `${testCase.label}: validation_status empty`);
      assert(result.freshness && result.freshness.freshness_label, `${testCase.label}: freshness missing`);
    }
    assertRankingFields(response, testCase.label);

    if (testCase.expectDomain) {
      assert(domainsFromResults(response).has(testCase.expectDomain), `${testCase.label}: expected result domain ${testCase.expectDomain}`);
    }
    if (testCase.expectContradiction) {
      assert(response.contradictions.length > 0 || response.results.some((result) => result.contradictions.length > 0), `${testCase.label}: expected contradiction`);
    }
    if (testCase.expectGap) {
      assert(response.gaps.length > 0 || response.results.some((result) => result.gaps.length > 0), `${testCase.label}: expected gap`);
      const gapSummaries = [...response.gaps, ...response.results.flatMap((result) => result.gaps)].map((gap) => gap.summary);
      assert(gapSummaries.some((summary) => summary && summary !== "TBD"), `${testCase.label}: expected non-TBD gap summary`);
    }

    console.log(`[search-json] PASS: ${testCase.label}`);
  } catch (error) {
    failures += 1;
    console.error(`[search-json] FAIL: ${testCase.label}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

for (const testCase of RANKING_CASES) {
  try {
    const response = runSearch(testCase.query, testCase.limit || 5);
    assertRankingFields(response, testCase.label);
    if (testCase.better && testCase.worse) {
      const betterRank = rankOf(response, testCase.better);
      const worseRank = rankOf(response, testCase.worse);
      assert(betterRank !== Number.POSITIVE_INFINITY, `${testCase.label}: better evidence not found`);
      if (testCase.requireWorse) {
        assert(worseRank !== Number.POSITIVE_INFINITY, `${testCase.label}: weaker evidence not found`);
      }
      if (worseRank !== Number.POSITIVE_INFINITY) {
        assert(betterRank < worseRank, `${testCase.label}: better evidence did not outrank weaker evidence`);
      }
    } else if (testCase.better) {
      const betterRank = rankOf(response, testCase.better);
      assert(betterRank !== Number.POSITIVE_INFINITY, `${testCase.label}: expected evidence not found`);
      if (!testCase.allowAnyRank) {
        assert(betterRank <= 3, `${testCase.label}: expected evidence not in top 3`);
      }
    }
    if (testCase.expectIssue) {
      assert(response.gaps.length > 0 || response.contradictions.length > 0, `${testCase.label}: expected surfaced issue`);
      assert(response.results.some((result) => result.ranking_warnings.length > 0 || result.ranking_penalties.some((penalty) => /gap|contradiction/.test(penalty.signal))), `${testCase.label}: expected issue ranking warnings or penalties`);
    }
    console.log(`[ranking] PASS: ${testCase.label}`);
  } catch (error) {
    failures += 1;
    console.error(`[ranking] FAIL: ${testCase.label}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

const searchBrainSource = readFileSync(".ai/brain/scripts/search-brain.mjs", "utf8");
for (const testCase of STATIC_RANKING_POLICY_CASES) {
  try {
    assert(testCase.pattern.test(searchBrainSource), `${testCase.label}: expected ranking weight not found`);
    console.log(`[ranking-policy] PASS: ${testCase.label}`);
  } catch (error) {
    failures += 1;
    console.error(`[ranking-policy] FAIL: ${testCase.label}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failures > 0) {
  console.error(`[search-json] RESULT: FAIL (${failures} failed)`);
  process.exit(1);
}

console.log("[search-json] RESULT: PASS");
