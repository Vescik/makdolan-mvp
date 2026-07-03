#!/usr/bin/env node
/* global console */
import { execFileSync } from "node:child_process";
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

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function runSearch(query) {
  const output = execFileSync(process.execPath, [".ai/brain/scripts/search-brain.mjs", query, "--limit=5", "--json"], {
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
    assert(response.validation.phase_03_authority_ranking === false, `${testCase.label}: Phase 03 flag must be false`);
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

if (failures > 0) {
  console.error(`[search-json] RESULT: FAIL (${failures} failed)`);
  process.exit(1);
}

console.log("[search-json] RESULT: PASS");
