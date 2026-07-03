#!/usr/bin/env node
/* global console */
import { execFileSync } from "node:child_process";
import process from "node:process";

const REQUIRED_PACKET_FIELDS = [
  "packet_id",
  "generated_at",
  "generated_by",
  "objective",
  "intent_type",
  "mode",
  "relevant_domains",
  "source_evidence",
  "ranked_results",
  "facts",
  "constraints",
  "dependencies",
  "contradictions",
  "gaps",
  "open_questions",
  "assumptions_not_allowed",
  "validation_requirements",
  "tests_or_checks",
  "stop_conditions",
  "human_review_required",
  "safe_to_proceed",
  "confidence_summary",
  "freshness_summary",
  "metadata_missing",
  "suggested_next_files",
  "warnings",
  "validation",
];

const CASES = [
  {
    label: "Maker Product/Development context packet",
    query: "Product MVP budget recommendation",
    mode: "maker",
    intent: "implementation",
    domain: "Product",
    expectMode: "maker",
    assert: (packet) => {
      assert(packet.facts.some((fact) => /Source:/.test(fact)), "maker packet must include source-backed facts");
      assert(packet.constraints.some((constraint) => /Maker mode/.test(constraint)), "maker packet must include maker constraint");
    },
  },
  {
    label: "Checker Product/Testing context packet",
    query: "Testing coverage smoke diff gate",
    mode: "checker",
    intent: "review",
    domain: "Testing",
    expectMode: "checker",
    assert: (packet) => {
      assert(packet.human_review_required === true, "checker packet must require human review");
      assert(packet.constraints.some((constraint) => /Checker mode/.test(constraint)), "checker packet must include checker constraint");
    },
  },
  {
    label: "Knowledge gap context packet",
    query: "KG-IMP-001 backend API provider contracts missing",
    mode: "checker",
    intent: "gap-review",
    expectGap: true,
    expectGapId: "KG-IMP-001",
  },
  {
    label: "Contradiction context packet",
    query: "KC-006 future Architecture services conflict",
    mode: "checker",
    intent: "contradiction-review",
    expectContradiction: true,
    expectContradictionId: "KC-006",
  },
  {
    label: "Unknown metadata preservation packet",
    query: "External dependency tree node_modules excluded runtime dependency set",
    mode: "maker",
    intent: "metadata-review",
    expectMetadataMissing: true,
  },
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function runPacket(testCase) {
  const args = [
    ".ai/brain/scripts/create-context-pack.mjs",
    testCase.query,
    "--json",
    `--mode=${testCase.mode}`,
    `--intent=${testCase.intent}`,
    "--limit=8",
  ];
  if (testCase.domain) args.push(`--domain=${testCase.domain}`);
  const output = execFileSync(process.execPath, args, {
    cwd: process.cwd(),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(output);
}

function assertCommonPacket(packet, label) {
  for (const field of REQUIRED_PACKET_FIELDS) {
    assert(Object.hasOwn(packet, field), `${label}: missing packet field ${field}`);
  }
  assert(packet.schema_version === "1.0", `${label}: bad schema_version`);
  assert(packet.generated_by === "npm run brain:context -- --json", `${label}: generated_by mismatch`);
  assert(["maker", "checker"].includes(packet.mode), `${label}: unsupported mode`);
  assert(packet.packet_type === packet.mode, `${label}: packet_type must match mode`);
  assert(Array.isArray(packet.source_records) && packet.source_records.length > 0, `${label}: source_records empty`);
  assert(Array.isArray(packet.source_evidence) && packet.source_evidence.length > 0, `${label}: source_evidence empty`);
  assert(packet.ranked_results?.ranking_status === "generated", `${label}: ranked results must be generated`);
  assert(Array.isArray(packet.ranked_results.results) && packet.ranked_results.results.length > 0, `${label}: ranked results empty`);
  assert(packet.ranked_results.results.every((result) => typeof result.ranking_score === "number"), `${label}: ranking_score missing`);
  assert(packet.ranked_results.results.every((result) => result.ranking_tier), `${label}: ranking_tier missing`);
  assert(packet.confidence_summary && typeof packet.confidence_summary.overall === "string", `${label}: confidence summary missing`);
  assert(packet.freshness_summary && Number.isInteger(packet.freshness_summary.stale_or_review_required), `${label}: freshness summary missing`);
  assert(packet.warnings.some((warning) => /not be treated as source of truth/i.test(warning)), `${label}: source-of-truth warning missing`);
  assert(packet.assumptions_not_allowed.some((assumption) => /Phase 05/i.test(assumption)), `${label}: Phase 05 assumption guard missing`);
  assert(packet.validation.deterministic === true, `${label}: deterministic flag missing`);
  assert(packet.validation.local_first === true, `${label}: local_first flag missing`);
  assert(packet.validation.external_services_used === false, `${label}: external services must be false`);
  assert(packet.validation.embeddings_used === false, `${label}: embeddings must be false`);
  assert(packet.validation.vector_db_used === false, `${label}: vector DB must be false`);
  assert(packet.validation.mcp_used === false, `${label}: MCP must be false`);
  assert(packet.validation.phase_04_context_packet_generation === true, `${label}: Phase 04 flag must be true`);
  assert(packet.validation.phase_05_impact_traversal === false, `${label}: Phase 05 traversal must be false`);
}

let failures = 0;

for (const testCase of CASES) {
  try {
    const packet = runPacket(testCase);
    assertCommonPacket(packet, testCase.label);
    assert(packet.mode === testCase.expectMode || !testCase.expectMode, `${testCase.label}: mode mismatch`);
    if (testCase.expectGap) {
      assert(packet.gaps.length > 0, `${testCase.label}: expected surfaced gap`);
      if (testCase.expectGapId) {
        assert(packet.gaps.some((gap) => gap.id === testCase.expectGapId), `${testCase.label}: expected surfaced gap ${testCase.expectGapId}`);
      }
      assert(packet.stop_conditions.some((condition) => /gap/i.test(condition)), `${testCase.label}: expected gap stop condition`);
    }
    if (testCase.expectContradiction) {
      assert(packet.contradictions.length > 0, `${testCase.label}: expected surfaced contradiction`);
      if (testCase.expectContradictionId) {
        assert(
          packet.contradictions.some((contradiction) => contradiction.id === testCase.expectContradictionId),
          `${testCase.label}: expected surfaced contradiction ${testCase.expectContradictionId}`,
        );
      }
      assert(packet.stop_conditions.some((condition) => /contradiction/i.test(condition)), `${testCase.label}: expected contradiction stop condition`);
    }
    if (testCase.expectMetadataMissing) {
      assert(packet.metadata_missing.length > 0, `${testCase.label}: expected missing metadata rows`);
      assert(packet.warnings.some((warning) => /missing metadata/i.test(warning)), `${testCase.label}: expected missing metadata warning`);
    }
    if (testCase.assert) testCase.assert(packet);
    console.log(`[context-packet] PASS: ${testCase.label}`);
  } catch (error) {
    failures += 1;
    console.error(`[context-packet] FAIL: ${testCase.label}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failures > 0) {
  console.error(`[context-packet] RESULT: FAIL (${failures} failed)`);
  process.exit(1);
}

console.log("[context-packet] RESULT: PASS");
