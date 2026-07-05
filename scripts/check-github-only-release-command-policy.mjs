#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const rulesPath = ".codex/rules/default.rules";
const rulesAbsolutePath = path.join(root, rulesPath);

const requiredAllows = [
  ["git", "push", "--dry-run", "-u", "origin", "epic/epic-4-agent-harness"],
  ["git", "push", "--dry-run", "origin", "epic/epic-4-agent-harness"],
  ["git", "push", "-u", "origin", "epic/epic-4-agent-harness"],
  ["git", "push", "origin", "epic/epic-4-agent-harness"],
  ["gh", "pr", "create", "--repo", "Vescik/makdolan-mvp", "--base", "main", "--head", "epic/epic-4-agent-harness"],
  ["gh", "pr", "edit", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "pr", "view", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "pr", "checks", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "pr", "merge", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "workflow", "run", "final-epic-certification.yml", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "workflow", "run", "store-final-release-certificate.yml", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "workflow", "run", "create-github-release.yml", "--repo", "Vescik/makdolan-mvp"],
];

const requiredPrompts = [
  ["git", "push"],
  ["git", "push", "--force"],
  ["git", "push", "-f"],
  ["git", "push", "--force-with-lease"],
  ["gh", "pr", "merge"],
  ["gh", "workflow", "run"],
  ["gh", "release"],
  ["gh", "api"],
  ["fastlane", "deliver"],
  ["fastlane", "supply"],
];

const forbiddenAllows = [
  ["fastlane", "deliver"],
  ["fastlane", "supply"],
  ["eas", "submit"],
  ["eas", "build"],
  ["eas", "update"],
  ["vercel", "deploy"],
  ["netlify", "deploy"],
  ["firebase", "deploy"],
  ["render", "deploy"],
];

function usage() {
  console.log(`Usage:
  node scripts/check-github-only-release-command-policy.mjs [--json]

Checks the local Codex command policy for the GitHub-only RAL-5 release
allowlist. This is static validation only. It does not push, open PRs, merge,
dispatch workflows, create GitHub Releases, deploy, access secrets, or read
.env.local.

This checker cannot prove the active Codex runtime loaded project allow rules.
Before any remote write, prove precedence separately with non-mutating dry-run
or read-only commands. If precedence cannot be proven safely, stop with
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION.`);
}

function parseArgs(argv) {
  const parsed = { json: false };
  for (const arg of argv) {
    if (arg === "--json") {
      parsed.json = true;
    } else if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    } else {
      console.error(`check-github-only-release-command-policy: unknown argument: ${arg}`);
      process.exit(2);
    }
  }
  return parsed;
}

function key(pattern) {
  return JSON.stringify(pattern);
}

function samePattern(left, right) {
  return key(left) === key(right);
}

function startsWithPattern(pattern, prefix) {
  if (prefix.length > pattern.length) return false;
  return prefix.every((part, index) => pattern[index] === part);
}

function parseRules(text) {
  const rules = [];
  const blockRegex = /prefix_rule\(\s*pattern\s*=\s*(\[[\s\S]*?\])\s*,\s*decision\s*=\s*"([^"]+)"[\s\S]*?\)/g;
  let match;
  while ((match = blockRegex.exec(text)) !== null) {
    let pattern;
    try {
      pattern = JSON.parse(match[1]);
    } catch (error) {
      rules.push({
        index: rules.length,
        pattern: [],
        decision: match[2],
        parse_error: error.message,
      });
      continue;
    }

    rules.push({
      index: rules.length,
      pattern,
      decision: match[2],
      parse_error: "",
    });
  }
  return rules;
}

function findRule(rules, pattern, decision) {
  return rules.find((rule) => samePattern(rule.pattern, pattern) && rule.decision === decision);
}

function buildReport() {
  const blockers = [];
  const warnings = [];
  const runtimeProofCommands = [
    "git push --dry-run -u origin epic/epic-4-agent-harness",
    "git push --dry-run origin epic/epic-4-agent-harness",
    "gh pr view epic/epic-4-agent-harness --repo Vescik/makdolan-mvp --json number,url,state,headRefName,baseRefName",
    "gh pr checks <matching-pr> --repo Vescik/makdolan-mvp",
  ];
  const text = fs.existsSync(rulesAbsolutePath) ? fs.readFileSync(rulesAbsolutePath, "utf8") : "";
  const rules = parseRules(text);

  if (!text) {
    blockers.push(`${rulesPath} is missing or empty.`);
  }

  if (rules.length === 0) {
    blockers.push(`${rulesPath} contains no parseable prefix_rule entries.`);
  }

  for (const rule of rules) {
    if (rule.parse_error) {
      blockers.push(`Rule ${rule.index} could not parse pattern JSON: ${rule.parse_error}.`);
    }
  }

  for (const pattern of requiredAllows) {
    const allowRule = findRule(rules, pattern, "allow");
    if (!allowRule) {
      blockers.push(`Missing required allow rule: ${key(pattern)}.`);
      continue;
    }

    const earlierPrompt = rules.find(
      (rule) =>
        rule.index < allowRule.index &&
        rule.decision !== "allow" &&
        startsWithPattern(pattern, rule.pattern),
    );
    if (earlierPrompt) {
      blockers.push(
        `Required allow rule ${key(pattern)} appears after blocking prefix ${key(earlierPrompt.pattern)}.`,
      );
    }
  }

  for (const pattern of requiredPrompts) {
    const promptRule = rules.find((rule) => samePattern(rule.pattern, pattern) && rule.decision !== "allow");
    if (!promptRule) {
      blockers.push(`Missing required prompt/block rule: ${key(pattern)}.`);
    }
  }

  for (const pattern of forbiddenAllows) {
    const allowRule = findRule(rules, pattern, "allow");
    if (allowRule) {
      blockers.push(`Forbidden deployment/native command is allowed: ${key(pattern)}.`);
    }
  }

  const broadGitPush = rules.find((rule) => samePattern(rule.pattern, ["git", "push"]));
  const branchPushAllow = findRule(rules, ["git", "push", "origin", "epic/epic-4-agent-harness"], "allow");
  if (broadGitPush && branchPushAllow && branchPushAllow.index > broadGitPush.index) {
    blockers.push("Epic 4 branch push allow appears after the broad git push prompt.");
  }

  const broadWorkflowRun = rules.find((rule) => samePattern(rule.pattern, ["gh", "workflow", "run"]));
  for (const workflow of [
    "final-epic-certification.yml",
    "store-final-release-certificate.yml",
    "create-github-release.yml",
  ]) {
    const workflowAllow = findRule(
      rules,
      ["gh", "workflow", "run", workflow, "--repo", "Vescik/makdolan-mvp"],
      "allow",
    );
    if (broadWorkflowRun && workflowAllow && workflowAllow.index > broadWorkflowRun.index) {
      blockers.push(`${workflow} allow appears after the broad workflow dispatch prompt.`);
    }
  }

  warnings.push(
    "This checker proves local rule shape only; the Codex runtime must still load and honor project rules before autonomous execution.",
  );
  warnings.push(
    "If runtime allow-rule precedence cannot be proven safely, stop with ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION and do not push, open PRs, merge, dispatch workflows, create GitHub Releases, deploy, or use alternate mechanisms.",
  );
  warnings.push(
    "GitHub-only RAL-5 is not RAL-6 deployment. Deployment/native release commands remain blocked.",
  );

  return {
    report_id: `github-only-release-command-policy-${new Date().toISOString()}`,
    rules_path: rulesPath,
    status: blockers.length === 0 ? "pass_with_warnings" : "blocked",
    required_allows: requiredAllows.map((pattern) => ({ pattern, present: Boolean(findRule(rules, pattern, "allow")) })),
    required_prompts: requiredPrompts.map((pattern) => ({
      pattern,
      present: Boolean(rules.find((rule) => samePattern(rule.pattern, pattern) && rule.decision !== "allow")),
    })),
    forbidden_allows: forbiddenAllows.map((pattern) => ({
      pattern,
      allowed: Boolean(findRule(rules, pattern, "allow")),
    })),
    rule_count: rules.length,
    blockers,
    warnings,
    runtime_precedence_proof: {
      status: "not_proven_by_static_checker",
      required_before_remote_write: true,
      proof_commands: runtimeProofCommands,
      if_unproven_decision: "ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION",
      stop_required_if_unproven: true,
      alternate_mechanisms_allowed_if_unproven: false,
    },
    autonomous_release_policy: {
      applies_to: "all_epics",
      remote_actions_allowed_only_after: [
        "epic development is complete",
        "all required local phases are certified",
        "release readiness gates pass for the target epic",
        "the maintainer and Codex explicitly confirm together that release execution is proceeding",
        "an active per-epic autonomy profile names the exact source branch, target branch, repository, release version, and allowed commands",
        "runtime allow-rule precedence is proven with safe non-mutating/read-only commands",
      ],
      generic_epic_wildcards_allowed: false,
    },
    remote_execution_allowed_by_static_checker: false,
    remote_actions_performed: false,
    secrets_accessed: false,
    deployment_native_release_allowed: false,
  };
}

const options = parseArgs(process.argv.slice(2));
const report = buildReport();

if (options.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`GitHub-only release command policy: ${report.status}`);
  console.log(`Rules checked: ${report.rule_count}`);
  console.log(`Blockers: ${report.blockers.length}`);
  console.log(`Warnings: ${report.warnings.length}`);
}

process.exit(report.blockers.length === 0 ? 0 : 1);
