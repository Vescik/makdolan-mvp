#!/usr/bin/env node
/* global console, process */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const REQUIRED_SCHEMA_FIELDS = [
  "task_id",
  "task_summary",
  "discovery_classification",
  "subagent_need_status",
  "candidate_subagents",
  "selected_subagents",
  "rejected_subagents",
  "reason_for_selection_rejection",
  "authority_level_required",
  "current_authority_level",
  "invocation_mode",
  "child_subagent_allowance",
  "delegation_depth_allowed",
  "expected_outputs",
  "risk_notes",
  "capability_lanes",
  "stop_conditions",
  "audit_log_path",
  "reviewer_requirement",
];

const REQUIRED_TEMPLATE_TERMS = [
  "capability_lanes",
  "MCP",
  "external APIs",
  "databases",
  "retrieval",
  "secrets",
  "multi-repo",
  "deployment",
  "release",
];

const REQUIRED_PLAN_TERMS = [
  "Required capability lanes",
  "Capability-lane approval status",
  "Capability-lane audit packet path",
];

function usage() {
  console.log(`Usage:
  node scripts/validate-d2p-delegation-record.mjs [--record <path>]

Without --record, validates the canonical D2P schema/template/Plan-section contracts.
With --record, also validates a concrete JSON Delegation Decision Record.`);
}

function fail(message) {
  console.error(`validate-d2p-delegation-record: ${message}`);
  process.exit(1);
}

async function exists(relativePath) {
  try {
    await stat(path.join(root, relativePath));
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT") return false;
    throw error;
  }
}

async function readText(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

function requireIncludes(text, term, file) {
  if (!text.includes(term)) {
    fail(`${file} is missing required term: ${term}`);
  }
}

function parseArgs(argv) {
  const args = { record: "" };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    }
    if (arg === "--record") {
      index += 1;
      if (index >= argv.length || argv[index].startsWith("--")) fail("--record requires a path.");
      args.record = argv[index];
      continue;
    }
    fail(`unknown argument: ${arg}`);
  }
  return args;
}

function validateConcreteRecord(record, file) {
  for (const field of REQUIRED_SCHEMA_FIELDS) {
    if (!(field in record)) fail(`${file} missing required field: ${field}`);
  }

  if (!Array.isArray(record.capability_lanes) || record.capability_lanes.length === 0) {
    fail(`${file} capability_lanes must be a non-empty array.`);
  }

  for (const [index, lane] of record.capability_lanes.entries()) {
    for (const field of [
      "lane",
      "need_status",
      "approval_status",
      "authority_level_required",
      "read_write_scope",
      "data_classification",
      "audit_packet_path",
      "stop_conditions",
    ]) {
      if (!(field in lane)) fail(`${file} capability_lanes[${index}] missing required field: ${field}`);
    }
    if (lane.read_write_scope === "write-approved-paths-only" && !lane.approval_record_path) {
      fail(`${file} capability_lanes[${index}] grants write scope without approval_record_path.`);
    }
    if (lane.approval_status !== "approved" && lane.need_status === "needed") {
      fail(`${file} capability_lanes[${index}] is needed but not approved.`);
    }
  }
}

const args = parseArgs(process.argv.slice(2));

const schemaPath = ".ai/brain/agent_harness/autonomy/delegation_decision_record.schema.json";
const templatePath = ".ai/brain/agent_harness/autonomy/epic6_delegation_decision_record_template.md";
const planSectionPath = ".ai/brain/agent_harness/autonomy/epic6_plan_stage_delegation_section.md";

for (const file of [schemaPath, templatePath, planSectionPath]) {
  if (!(await exists(file))) fail(`missing required file: ${file}`);
}

const schema = JSON.parse(await readText(schemaPath));
for (const field of REQUIRED_SCHEMA_FIELDS) {
  if (!schema.required.includes(field)) fail(`${schemaPath} required list is missing ${field}`);
}
if (!schema.$defs?.capability_lane_record) fail(`${schemaPath} missing capability_lane_record definition.`);

const template = await readText(templatePath);
for (const term of REQUIRED_TEMPLATE_TERMS) requireIncludes(template, term, templatePath);

const planSection = await readText(planSectionPath);
for (const term of REQUIRED_PLAN_TERMS) requireIncludes(planSection, term, planSectionPath);

if (args.record) {
  const record = JSON.parse(await readFile(path.resolve(root, args.record), "utf8"));
  validateConcreteRecord(record, args.record);
}

console.log("validate-d2p-delegation-record: PASS");
