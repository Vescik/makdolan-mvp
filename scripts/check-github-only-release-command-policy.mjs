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
  ["gh", "pr", "view", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "pr", "checks", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "pr", "merge", "17", "--repo", "Vescik/makdolan-mvp", "--merge", "--delete-branch=false"],
  ["gh", "workflow", "run", "final-epic-certification.yml", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "workflow", "run", "store-final-release-certificate.yml", "--repo", "Vescik/makdolan-mvp"],
  ["gh", "workflow", "run", "create-github-release.yml", "--repo", "Vescik/makdolan-mvp"],
];

const requiredPrompts = [
  ["git", "push", "--force"],
  ["git", "push", "-f"],
  ["git", "push", "--force-with-lease"],
  ["git", "push", "--all"],
  ["git", "push", "--mirror"],
  ["git", "push", "--tags"],
  ["git", "push", "--delete"],
  ["git", "push", "origin", "other-branch"],
  ["gh", "pr", "create", "--repo", "Vescik/makdolan-mvp", "--base", "develop"],
  ["gh", "pr", "create", "--repo", "Vescik/makdolan-mvp", "--base", "main", "--head", "other-branch"],
  ["gh", "pr", "create", "--repo", "other/repo"],
  ["gh", "pr", "edit"],
  ["gh", "pr", "merge", "17", "--repo", "Vescik/makdolan-mvp", "--admin"],
  ["gh", "pr", "merge", "17", "--repo", "Vescik/makdolan-mvp", "--squash"],
  ["gh", "pr", "merge", "18"],
  ["gh", "workflow", "run", "arbitrary.yml"],
  ["gh", "release"],
  ["gh", "api"],
  ["eas", "submit"],
  ["eas", "build"],
  ["eas", "update"],
  ["expo", "publish"],
  ["firebase", "deploy"],
  ["vercel", "deploy"],
  ["vercel", "deploy", "--prod"],
  ["netlify", "deploy"],
  ["netlify", "deploy", "--prod"],
  ["render", "deploy"],
  ["kubectl", "apply"],
  ["kubectl", "delete"],
  ["terraform", "apply"],
  ["terraform", "destroy"],
  ["fastlane"],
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
  ["kubectl", "apply"],
  ["kubectl", "delete"],
  ["terraform", "apply"],
  ["terraform", "destroy"],
];

const unsupportedBroadPromptPrefixes = [
  ["git", "push"],
  ["git", "push", "origin"],
  ["gh", "pr", "create"],
  ["gh", "workflow", "run"],
];

const forbiddenBroadAllows = [["gh", "pr", "edit"]];

const approvedWorkflowNames = new Set([
  "final-epic-certification.yml",
  "store-final-release-certificate.yml",
  "create-github-release.yml",
]);
const approvedMergeCommand = [
  "gh",
  "pr",
  "merge",
  "17",
  "--repo",
  "Vescik/makdolan-mvp",
  "--merge",
  "--delete-branch=false",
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

function hasPromptOrBlock(rules, pattern) {
  return Boolean(rules.find((rule) => samePattern(rule.pattern, pattern) && rule.decision !== "allow"));
}

function classifySimulatedCommand(rules, commandPattern) {
  const matched = rules.filter((rule) => startsWithPattern(commandPattern, rule.pattern));
  if (matched.length === 0) {
    return "unmatched";
  }
  if (matched.some((rule) => rule.decision !== "allow")) {
    return "prompt_or_block";
  }
  if (matched.some((rule) => rule.decision === "allow")) {
    return "allow";
  }
  return "unknown";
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
    if (!hasPromptOrBlock(rules, pattern)) {
      blockers.push(`Missing required prompt/block rule: ${key(pattern)}.`);
    }
  }

  for (const pattern of forbiddenAllows) {
    const allowRule = findRule(rules, pattern, "allow");
    if (allowRule) {
      blockers.push(`Forbidden deployment/native command is allowed: ${key(pattern)}.`);
    }
  }

  for (const pattern of forbiddenBroadAllows) {
    const broadAllow = rules.find((rule) => startsWithPattern(rule.pattern, pattern) && rule.decision === "allow");
    if (broadAllow) {
      blockers.push(`Forbidden broad PR command allow is present: ${key(broadAllow.pattern)}.`);
    }
  }

  for (const rule of rules) {
    if (
      rule.decision === "allow" &&
      startsWithPattern(rule.pattern, ["gh", "workflow", "run"]) &&
      !approvedWorkflowNames.has(rule.pattern[3])
    ) {
      blockers.push(`Unapproved workflow dispatch allow is present: ${key(rule.pattern)}.`);
    }
  }

  for (const pattern of unsupportedBroadPromptPrefixes) {
    const broadPrompt = rules.find((rule) => samePattern(rule.pattern, pattern) && rule.decision !== "allow");
    if (broadPrompt) {
      blockers.push(
        `Broad prompt/block rule ${key(pattern)} must be absent because prefix-rule precedence would override exact GitHub-only release allows.`,
      );
    }
  }

  const simulatedCases = [
    {
      command: ["git", "push", "-u", "origin", "epic/epic-4-agent-harness"],
      expected: "allow",
      description: "exact Epic 4 branch publication",
    },
    {
      command: ["git", "push", "--dry-run", "-u", "origin", "epic/epic-4-agent-harness"],
      expected: "allow",
      description: "exact Epic 4 branch publication dry-run",
    },
    {
      command: ["gh", "pr", "create", "--repo", "Vescik/makdolan-mvp", "--base", "main", "--head", "epic/epic-4-agent-harness"],
      expected: "allow",
      description: "exact Epic 4 PR creation",
    },
    {
      command: ["git", "push", "origin", "other-branch"],
      expected: "prompt_or_block",
      description: "non-Epic branch push",
    },
    {
      command: ["git", "push", "--force", "origin", "epic/epic-4-agent-harness"],
      expected: "prompt_or_block",
      description: "force push",
    },
    {
      command: ["gh", "pr", "create", "--repo", "Vescik/makdolan-mvp", "--base", "develop", "--head", "epic/epic-4-agent-harness"],
      expected: "prompt_or_block",
      description: "PR create with non-main base",
    },
    {
      command: ["gh", "pr", "create", "--repo", "Vescik/makdolan-mvp", "--base", "main", "--head", "other-branch"],
      expected: "prompt_or_block",
      description: "PR create with non-Epic head",
    },
    {
      command: ["gh", "pr", "create", "--repo", "other/repo", "--base", "main", "--head", "epic/epic-4-agent-harness"],
      expected: "prompt_or_block",
      description: "PR create for another repo",
    },
    {
      command: ["gh", "pr", "edit", "--repo", "Vescik/makdolan-mvp", "123", "--body", "test"],
      expected: "prompt_or_block",
      description: "arbitrary PR edit",
    },
    {
      command: approvedMergeCommand,
      expected: "allow",
      description: "exact Epic 4 PR #17 merge",
    },
    {
      command: ["gh", "pr", "merge", "18", "--repo", "Vescik/makdolan-mvp", "--merge"],
      expected: "prompt_or_block",
      description: "arbitrary PR merge",
    },
    {
      command: ["gh", "workflow", "run", "arbitrary.yml", "--repo", "Vescik/makdolan-mvp"],
      expected: "prompt_or_block",
      description: "arbitrary workflow dispatch",
    },
    {
      command: ["gh", "workflow", "run", "final-epic-certification.yml", "--repo", "Vescik/makdolan-mvp"],
      expected: "allow",
      description: "approved final certification workflow dispatch command shape",
    },
    {
      command: ["eas", "submit", "--platform", "ios"],
      expected: "prompt_or_block",
      description: "native submission",
    },
    {
      command: ["vercel", "deploy"],
      expected: "prompt_or_block",
      description: "web deployment",
    },
    {
      command: ["vercel", "deploy", "--prod"],
      expected: "prompt_or_block",
      description: "production web deployment",
    },
    {
      command: ["netlify", "deploy"],
      expected: "prompt_or_block",
      description: "netlify web deployment",
    },
    {
      command: ["render", "deploy"],
      expected: "prompt_or_block",
      description: "render deployment",
    },
    {
      command: ["kubectl", "apply", "-f", "deployment.yml"],
      expected: "prompt_or_block",
      description: "kubernetes apply",
    },
    {
      command: ["terraform", "apply"],
      expected: "prompt_or_block",
      description: "terraform apply",
    },
  ];
  const simulated_results = simulatedCases.map((entry) => ({
    ...entry,
    result: classifySimulatedCommand(rules, entry.command),
  }));
  for (const result of simulated_results) {
    if (result.result !== result.expected) {
      blockers.push(
        `Command policy simulation for ${result.description} expected ${result.expected} but got ${result.result}: ${key(result.command)}.`,
      );
    }
  }

  const unmatched_cases = [
    {
      command: ["git", "push"],
      status: classifySimulatedCommand(rules, ["git", "push"]),
      classification: "ENVIRONMENT_LIMITATION",
      notes:
        "A bare git push prompt cannot be represented with prefix_rule without also overriding exact approved Epic 4 push commands.",
    },
    {
      command: ["git", "push", "origin"],
      status: classifySimulatedCommand(rules, ["git", "push", "origin"]),
      classification: "ENVIRONMENT_LIMITATION",
      notes:
        "A git push origin prompt cannot be represented with prefix_rule without also overriding the exact approved Epic 4 push update command.",
    },
    {
      command: ["gh", "pr", "create"],
      status: classifySimulatedCommand(rules, ["gh", "pr", "create"]),
      classification: "ENVIRONMENT_LIMITATION",
      notes:
        "A broad gh pr create prompt cannot be represented with prefix_rule without also overriding exact approved Epic 4 PR creation.",
    },
    {
      command: ["gh", "workflow", "run", "<non-approved-workflow>"],
      status: "not_generically_representable",
      classification: "ENVIRONMENT_LIMITATION",
      notes:
        "Generic non-approved workflow blocking cannot be represented with prefix_rule without also overriding approved workflow dispatches; known arbitrary.yml is prompted and exact approved workflows are allowlisted.",
    },
  ];
  const unmatched_dangerous_cases = unmatched_cases.filter((entry) => entry.status !== "prompt_or_block");
  const broad_allows = rules.filter((rule) => {
    if (rule.decision !== "allow") return false;
    if (startsWithPattern(rule.pattern, ["gh", "pr", "edit"])) return true;
    if (startsWithPattern(rule.pattern, ["gh", "pr", "merge"]) && !samePattern(rule.pattern, approvedMergeCommand)) {
      return true;
    }
    if (startsWithPattern(rule.pattern, ["gh", "workflow", "run"]) && !approvedWorkflowNames.has(rule.pattern[3])) return true;
    return false;
  }).map((rule) => ({ pattern: rule.pattern, decision: rule.decision }));
  const precedence_risks = unmatched_dangerous_cases.map((entry) => ({
    command: entry.command,
    classification: entry.classification,
    mitigation: "Stop with ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION if runtime defaults do not deny this command family.",
  }));

  warnings.push(
    "This checker proves local rule shape only; the Codex runtime must still load and honor project rules before autonomous execution.",
  );
  warnings.push(
    "If runtime allow-rule precedence cannot be proven safely, stop with ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION and do not push, open PRs, merge, dispatch workflows, create GitHub Releases, deploy, or use alternate mechanisms.",
  );
  warnings.push(
    "GitHub-only RAL-5 is not RAL-6 deployment. Deployment/native release commands remain blocked.",
  );
  warnings.push(
    "Bare broad git push, git push origin, gh pr create, and gh workflow run prompt prefixes remain unrepresentable with prefix_rule because they would override exact approved release commands; staged execution must stop if runtime defaults do not deny unknown commands.",
  );

  return {
    report_id: `github-only-release-command-policy-${new Date().toISOString()}`,
    generated_at: new Date().toISOString(),
    rules_path: rulesPath,
    policy_file: rulesPath,
    status: blockers.length === 0 ? "pass_with_warnings" : "blocked",
    verdict: blockers.length === 0 ? "PASS_WITH_WARNINGS" : "BLOCKED",
    execution_requirement:
      "prove at runtime with safe dry-run/read-only commands or stop with ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION",
    rules_checked: rules.map((rule) => ({ pattern: rule.pattern, decision: rule.decision })),
    required_allows: requiredAllows.map((pattern) => ({ pattern, present: Boolean(findRule(rules, pattern, "allow")) })),
    exact_allows: requiredAllows.map((pattern) => ({ pattern, present: Boolean(findRule(rules, pattern, "allow")) })),
    required_prompts: requiredPrompts.map((pattern) => ({
      pattern,
      present: hasPromptOrBlock(rules, pattern),
    })),
    prompt_rules: requiredPrompts.map((pattern) => ({
      pattern,
      present: hasPromptOrBlock(rules, pattern),
    })),
    broad_blocks: simulated_results.filter((entry) => entry.result === "prompt_or_block"),
    broad_blocks_or_prompts: simulated_results.filter((entry) => entry.result === "prompt_or_block"),
    unsupported_broad_prompt_prefixes: unsupportedBroadPromptPrefixes.map((pattern) => ({
      pattern,
      absent: !rules.find((rule) => samePattern(rule.pattern, pattern) && rule.decision !== "allow"),
    })),
    unmatched_cases,
    unmatched_dangerous_cases,
    broad_allows,
    precedence_risks,
    simulated_results,
    forbidden_allows: forbiddenAllows.map((pattern) => ({
      pattern,
      allowed: Boolean(findRule(rules, pattern, "allow")),
    })),
    rule_count: rules.length,
    blockers,
    warnings,
    runtime_precedence_proof: {
      status: "not_proven",
      required_before_remote_write: true,
      proof_commands: runtimeProofCommands,
      if_unproven_decision: "ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION",
      stop_required_if_unproven: true,
      alternate_mechanisms_allowed_if_unproven: false,
    },
    runtime_precedence: "not_proven",
    precedence_result: "not_proven_by_static_checker",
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
