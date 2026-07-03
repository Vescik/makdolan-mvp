#!/usr/bin/env node
/* global console */
import { execFileSync } from "node:child_process";
import process from "node:process";

const REQUIRED_TOP_LEVEL_FIELDS = [
  "report_id",
  "generated_at",
  "generated_by",
  "query",
  "change_target",
  "target_domain",
  "target_entity_type",
  "impact_summary",
  "affected_domains",
  "direct_impacts",
  "indirect_impacts",
  "dependency_paths",
  "high_impact_dependencies",
  "hidden_dependencies",
  "circular_dependencies",
  "weak_evidence_dependencies",
  "missing_owner_dependencies",
  "risks",
  "blockers",
  "gaps",
  "contradictions",
  "open_questions",
  "validation_requirements",
  "tests_or_checks",
  "operations_checks",
  "business_impacts",
  "release_readiness_warnings",
  "confidence_summary",
  "freshness_summary",
  "metadata_missing",
  "suggested_next_files",
  "assumptions_not_allowed",
  "stop_conditions",
  "safe_to_proceed",
  "human_review_required",
  "source_records",
  "graph_inputs_used",
  "graph_normalization",
  "validation",
];

const cases = [
  {
    name: "Product feature change impact",
    args: [
      "Budget-first search product feature change",
      "--json",
      "--target=product-feature-001",
      "--entity-type=feature",
      "--domain=Product",
      "--depth=2",
    ],
    checks: [
      (report) => assertNonEmpty(report.direct_impacts, "direct impacts"),
      (report) => assertNonEmpty(report.indirect_impacts, "indirect impacts"),
      (report) => assertIncludes(report.affected_domains.map((item) => item.domain), "Product", "affected domains include Product"),
      (report) => assertNonEmpty(report.dependency_paths, "dependency paths"),
      (report) => assertNonEmpty(report.high_impact_dependencies, "high-impact dependencies"),
    ],
  },
  {
    name: "UX flow change impact",
    args: [
      "Preference selection UX flow change",
      "--json",
      "--target=UX-FLOW-002",
      "--entity-type=flow",
      "--domain=UX",
      "--depth=2",
    ],
    checks: [
      (report) => assertIncludes(report.affected_domains.map((item) => item.domain), "UX", "affected domains include UX"),
      (report) => assertNonEmpty(report.direct_impacts, "UX direct impacts"),
    ],
  },
  {
    name: "Design component change impact",
    args: [
      "Preference chip design component accessibility state change",
      "--json",
      "--target=DESIGN-COMP-006",
      "--entity-type=component",
      "--domain=Design",
      "--depth=2",
    ],
    checks: [
      (report) => assertIncludes(report.affected_domains.map((item) => item.domain), "Design", "affected domains include Design"),
      (report) => assertNonEmpty(report.metadata_missing, "metadata missing preserves TBD owner/evidence gaps"),
    ],
  },
  {
    name: "API and data model blocker impact",
    args: [
      "KG-IMP-001 backend API provider contracts missing",
      "--json",
      "--target=backend-api-contract",
      "--entity-type=api",
      "--domain=Architecture",
      "--depth=3",
    ],
    checks: [
      (report) => assertIncludes(report.gaps.map((item) => item.id), "KG-IMP-001", "gap KG-IMP-001 surfaced"),
      (report) => assertNonEmpty(report.blockers, "gap-driven blockers"),
      (report) => assertEquals(report.safe_to_proceed, false, "gap report is not safe to proceed"),
    ],
  },
  {
    name: "Testing coverage impact",
    args: [
      "Testing coverage route E2E and manual smoke gap",
      "--json",
      "--target=testing-coverage",
      "--entity-type=test",
      "--domain=Testing",
      "--depth=2",
    ],
    checks: [
      (report) => assertNonEmpty(report.gaps, "testing gaps"),
      (report) => assertIncludes(report.tests_or_checks, "bash scripts/diff-gate.sh", "testing impact includes full gate"),
    ],
  },
  {
    name: "Operations release-readiness impact",
    args: [
      "Operations release readiness production deployment observability native release",
      "--json",
      "--target=release-readiness",
      "--entity-type=release",
      "--domain=Operations",
      "--mode=checker",
      "--depth=3",
    ],
    checks: [
      (report) =>
        assertIncludes(
          report.release_readiness_warnings.map((item) => item.readiness_area),
          "local_validation",
          "release warnings include local validation",
        ),
      (report) =>
        assertIncludes(
          report.release_readiness_warnings.map((item) => item.readiness_area),
          "production_readiness",
          "release warnings include production readiness",
        ),
      (report) => assertEquals(report.human_review_required, true, "checker mode requires human review"),
    ],
  },
  {
    name: "Business KPI impact",
    args: [
      "Business KPI monetization launch public readiness",
      "--json",
      "--target=business-kpi",
      "--entity-type=kpi",
      "--domain=Business",
      "--depth=2",
    ],
    checks: [
      (report) => assertNonEmpty(report.business_impacts, "business impacts"),
      (report) => assertNonEmpty(report.contradictions, "business contradictions"),
    ],
  },
  {
    name: "Contradiction-driven blocker",
    args: [
      "KC-006 future Architecture services conflict",
      "--json",
      "--target=future-service-contract",
      "--entity-type=api",
      "--domain=Architecture",
      "--depth=2",
    ],
    checks: [
      (report) => assertIncludes(report.contradictions.map((item) => item.id), "KC-006", "contradiction KC-006 surfaced"),
      (report) => assertNonEmpty(report.blockers, "contradiction-driven blocker"),
    ],
  },
  {
    name: "Missing owner and circular dependency surfacing",
    args: [
      "Product Testing acceptance readiness circular dependency missing owner",
      "--json",
      "--target=acceptance-readiness",
      "--entity-type=release",
      "--domain=Product",
      "--depth=2",
    ],
    checks: [
      (report) => assertNonEmpty(report.missing_owner_dependencies, "missing-owner dependencies"),
      (report) => assertNonEmpty(report.circular_dependencies, "circular dependencies"),
    ],
  },
];

function runImpact(args) {
  const output = execFileSync("node", [".ai/brain/scripts/analyze-impact.mjs", ...args], {
    cwd: process.cwd(),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(output);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertNonEmpty(value, label) {
  assert(Array.isArray(value) && value.length > 0, `Expected non-empty ${label}.`);
}

function assertIncludes(values, expected, label) {
  assert(values.includes(expected), `Expected ${label} to include ${expected}; got ${JSON.stringify(values)}.`);
}

function assertEquals(actual, expected, label) {
  assert(Object.is(actual, expected), `Expected ${label} to be ${expected}; got ${actual}.`);
}

function validateCommonShape(report, caseName) {
  for (const field of REQUIRED_TOP_LEVEL_FIELDS) {
    assert(Object.prototype.hasOwnProperty.call(report, field), `${caseName}: missing top-level field ${field}.`);
  }

  assertEquals(report.schema_version, "1.0", `${caseName}: schema version`);
  assertEquals(report.report_type, "impact_report", `${caseName}: report type`);
  assertEquals(report.lifecycle_status, "generated_advisory", `${caseName}: lifecycle status`);
  assert(report.impact_summary.advisory_only === true, `${caseName}: impact report must be advisory only.`);
  assertIncludes(report.graph_inputs_used, ".ai/brain/domains/cross_domain_dependency_map.json", `${caseName}: graph inputs`);
  assertIncludes(report.graph_inputs_used, ".ai/brain/domains/epic_3_impact_analysis_seed_map.json", `${caseName}: graph inputs`);
  assertEquals(report.validation.external_services_used, false, `${caseName}: external services flag`);
  assertEquals(report.validation.embeddings_used, false, `${caseName}: embeddings flag`);
  assertEquals(report.validation.vector_db_used, false, `${caseName}: vector DB flag`);
  assertEquals(report.validation.mcp_used, false, `${caseName}: MCP flag`);
  assertEquals(report.validation.phase_05_impact_traversal, true, `${caseName}: Phase 05 flag`);
  assertEquals(report.validation.phase_06_search_evolution, false, `${caseName}: Phase 06 flag`);
  assertEquals(report.validation.epic_4_agent_harness_behavior, false, `${caseName}: Epic 4 flag`);
  assertEquals(report.validation.source_of_truth_status, "generated_advisory_not_source_of_truth", `${caseName}: source-of-truth status`);
  assertIncludes(report.release_readiness_warnings.map((item) => item.readiness_area), "local_validation", `${caseName}: local validation warning`);
  assertIncludes(report.release_readiness_warnings.map((item) => item.readiness_area), "production_readiness", `${caseName}: production readiness warning`);
}

for (const validationCase of cases) {
  const report = runImpact(validationCase.args);
  validateCommonShape(report, validationCase.name);
  for (const check of validationCase.checks) check(report);
  console.log(`PASS ${validationCase.name}`);
}

console.log(`PASS impact analysis validation (${cases.length} cases)`);
