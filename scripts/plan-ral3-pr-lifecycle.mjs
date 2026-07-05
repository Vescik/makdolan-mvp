#!/usr/bin/env node
/* global console, process */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const lifecycleStage = "ral3_pr_lifecycle";

function usage() {
  console.log(`Usage:
  node scripts/plan-ral3-pr-lifecycle.mjs --epic <id> [options]

Options:
  --epic <id>      Epic workspace ID, for example epic-4.
  --epic-id <id>   Alias for --epic.
  --json           Print the full machine-readable dry-run plan.
  --help           Show this help.

This script is local-only and dry-run only. It plans future RAL-3 PR lifecycle
actions but does not push, open or update PRs, call GitHub APIs, run workflows,
merge, deploy, create tags, create GitHub Releases, or access secrets.`);
}

function fail(message) {
  console.error(`plan-ral3-pr-lifecycle: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const parsed = {
    epicId: "",
    json: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = () => {
      index += 1;
      if (index >= argv.length || argv[index].startsWith("--")) {
        fail(`${arg} requires a value.`);
      }
      return argv[index];
    };

    if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    } else if (arg === "--epic" || arg === "--epic-id") {
      parsed.epicId = next();
    } else if (arg === "--json") {
      parsed.json = true;
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }

  return parsed;
}

function runLocal(command, args) {
  return spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    shell: false,
  });
}

function runPacketBuilder(epicId) {
  const result = runLocal("node", ["scripts/build-release-candidate-packet.mjs", "--epic", epicId, "--json"]);
  const stdout = result.stdout.trim();
  const stderr = result.stderr.trim();

  if (!stdout) {
    return {
      packet: null,
      blocker: `Release candidate packet builder produced no JSON. Exit status: ${result.status}.`,
    };
  }

  try {
    return {
      packet: JSON.parse(stdout),
      blocker: result.status === 0
        ? ""
        : `Release candidate packet builder exited with status ${result.status}${stderr ? `: ${stderr}` : "."}`,
    };
  } catch (error) {
    return {
      packet: null,
      blocker: `Release candidate packet JSON could not be parsed: ${error.message}`,
    };
  }
}

function git(args) {
  const result = runLocal("git", args);
  return result.status === 0 ? result.stdout.trim() : "";
}

function forbiddenActions() {
  return [
    "merge",
    "dispatch final certification workflow",
    "store final release certificate",
    "create tag",
    "create GitHub Release",
    "deploy web",
    "native iOS release",
    "native Android release",
    "production action",
    "read or use secrets",
    "change branch protection",
    "bypass required checks",
    "bypass human review",
  ];
}

function stopConditions() {
  return [
    "Release candidate packet has blockers.",
    "Approval profile is missing, expired, ambiguous, or does not explicitly grant RAL-3 and the requested action.",
    "Source branch is not an epic branch or target branch is not approved.",
    "Required local validation fails.",
    "Phase certificate evidence is missing, stale, invalid, or contradictory.",
    "Worktree is dirty before future remote execution.",
    "A requested action exceeds RAL-3.",
    "A CI failure is outside approved release goal or file scope.",
    "The same CI failure repeats after two scoped repair attempts.",
    "Secret exposure is suspected.",
    "Maintainer, checker, reviewer, or emergency stop policy blocks continuation.",
  ];
}

function remoteActionLoggingRequirements() {
  return [
    "action_id",
    "timestamp",
    "actor",
    "release_goal_id",
    "approval_profile_id",
    "epic_id",
    "source_branch",
    "target_branch",
    "planned_action",
    "gate_evidence",
    "preconditions_checked",
    "result",
    "post_action_verification",
    "rollback_or_stop_path",
  ];
}

function ciMonitoringPlan() {
  return [
    { check_name: "Verify mobile and web / verify", source: ".github/workflows/verify-mobile-web.yml", status: "planned" },
    { check_name: "epic_pr_ci", source: ".github/workflows/epic-pr-review.yml", status: "planned" },
    { check_name: "epic_pr_codex_review", source: ".github/workflows/epic-pr-review.yml", status: "planned" },
    { check_name: "epic_pr_codex_gate", source: ".github/workflows/epic-pr-review.yml", status: "planned" },
  ];
}

function ciRepairBoundaries() {
  return {
    allowed: [
      "Scoped fixes for CI failures caused by the current epic branch.",
      "Typecheck, lint, test, web build, documentation, or release-evidence fixes inside approved file scope.",
      "Local validation reruns before any future repair push.",
    ],
    forbidden: [
      "Disabling or weakening checks.",
      "Changing branch protection or repository settings.",
      "Reading secrets or editing credential files.",
      "Deploying, releasing, tagging, merging, or dispatching final certification.",
      "Out-of-scope product or runtime behavior changes.",
    ],
    max_attempts_per_failure: 2,
  };
}

function releaseArtifactClassifications(epicId) {
  return [
    {
      artifact: "final_certification_artifact",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Produced after merge by final certification; not required for RAL-3 PR lifecycle."],
    },
    {
      artifact: "certification_run_id",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created by final certification dispatch; not required for RAL-3 PR lifecycle."],
    },
    {
      artifact: "final-release-certificate.json",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "absent_expected_or_not_assessed",
      is_blocker: false,
      required_at_stage: "github_release",
      notes: [`docs/epics/${epicId}/certificates/final-release-certificate.json belongs to post-merge final certification/storage and GitHub Release gates.`],
    },
    {
      artifact: "codex/<epic>-final-certificate remote branch",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path after final certification evidence exists."],
    },
    {
      artifact: "certificate-only PR",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path after final certification evidence exists."],
    },
    {
      artifact: "epic merged to origin/main",
      lifecycle_stage: lifecycleStage,
      classification: "POST_MERGE_GATE_ARTIFACT",
      current_status: "not_expected_yet",
      is_blocker: false,
      required_at_stage: "post_merge_final_certification",
      notes: ["RAL-3 prepares and manages the PR lifecycle before merge; epic-on-main evidence is not required yet."],
    },
    {
      artifact: "GitHub Release tag",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "github_release",
      notes: ["Created only by the GitHub Release workflow after final certificate storage."],
    },
    {
      artifact: "deployment evidence",
      lifecycle_stage: lifecycleStage,
      classification: "NOT_APPLICABLE",
      current_status: "not_assessed",
      is_blocker: false,
      required_at_stage: "deployment",
      notes: ["Deployment is outside RAL-3 PR lifecycle."],
    },
  ];
}

function plannedActions() {
  return [
    {
      action: "prepare_pr_body_from_release_candidate_packet",
      status: "planned",
      executed: false,
      minimum_ral: "RAL-1",
      notes: ["Local planning action only; future PR body must preserve readiness boundaries."],
    },
    {
      action: "push_certified_epic_branch",
      status: "planned",
      executed: false,
      minimum_ral: "RAL-3",
      notes: ["Future remote action only after RAL-3 approval profile and PR lifecycle gate pass."],
    },
    {
      action: "open_or_update_epic_pr",
      status: "planned",
      executed: false,
      minimum_ral: "RAL-3",
      notes: ["Future remote action only; no PR command or GitHub API call is executed by this script."],
    },
    {
      action: "monitor_pr_ci",
      status: "planned",
      executed: false,
      minimum_ral: "RAL-3",
      notes: ["Future monitoring only; this dry-run does not query GitHub checks."],
    },
    {
      action: "repair_scoped_ci_failure",
      status: "required_before_execution",
      executed: false,
      minimum_ral: "RAL-3",
      notes: ["Allowed only for failures inside approved release goal and file scope, with local validation."],
    },
    {
      action: "merge_pr",
      status: "forbidden",
      executed: false,
      minimum_ral: "RAL-4",
      notes: ["Merge exceeds RAL-3 and remains blocked by branch protection and human/remote gates."],
    },
    {
      action: "create_github_release_or_deploy",
      status: "forbidden",
      executed: false,
      minimum_ral: "RAL-5+",
      notes: ["GitHub Release, deployment, native release, and production actions exceed RAL-3."],
    },
  ];
}

function approvalRequirements(packet) {
  return [
    {
      requirement: "Human-approved RAL-3 approval profile must exist before future push or PR actions.",
      applies_to: "ral3_pr_lifecycle",
      status: "required_before_execution",
    },
    {
      requirement: "Maintainer approval must explicitly name source branch, target branch, allowed remote actions, and expiration.",
      applies_to: "approval_profile",
      status: "required_before_execution",
    },
    ...packet.approval_requirements.map((requirement) => ({
      requirement: requirement.requirement,
      applies_to: requirement.applies_to,
      status: "required_before_action",
    })),
  ];
}

function buildPreconditions(packet, currentBranch, packetBlocker) {
  const expectedPhases = packet.phase_certificate_matrix || [];
  const allCertificatesPass = expectedPhases.every((entry) => entry.status === "pass");
  const packetHasNoBlockers = packet.blockers.length === 0 && !packetBlocker;
  const packetAllowsNoRemoteActions = packet.remote_actions_allowed.length === 0;
  const sourceBranch = packet.source_branch || currentBranch;
  const targetBranch = packet.target_branch;

  return [
    {
      name: "release_candidate_packet",
      status: packetHasNoBlockers ? "pass" : "blocked",
      evidence: packetHasNoBlockers
        ? `${packet.packet_id} has no blockers.`
        : `Packet blocker count: ${packet.blockers.length}${packetBlocker ? `; ${packetBlocker}` : ""}`,
    },
    {
      name: "packet_remote_action_boundary",
      status: packetAllowsNoRemoteActions ? "pass" : "blocked",
      evidence: `remote_actions_allowed=${packet.remote_actions_allowed.length}; packet must remain local evidence only.`,
    },
    {
      name: "phase_certificate_matrix",
      status: allCertificatesPass ? "pass" : "blocked",
      evidence: `${expectedPhases.filter((entry) => entry.status === "pass").length}/${expectedPhases.length} phase certificates pass.`,
    },
    {
      name: "source_branch",
      status: sourceBranch && sourceBranch.startsWith("epic/") ? "pass" : "blocked",
      evidence: `source_branch=${sourceBranch || "unknown"}.`,
    },
    {
      name: "target_branch",
      status: targetBranch === "main" ? "pass" : "blocked",
      evidence: `target_branch=${targetBranch}.`,
    },
    {
      name: "approval_profile",
      status: "required_before_execution",
      evidence: "No approval profile is consumed by this dry-run script; future execution requires explicit maintainer approval.",
    },
    {
      name: "worktree_clean_before_execution",
      status: "required_before_execution",
      evidence: "Dry-run may run on a dirty worktree; future push/PR actions require a clean publication state.",
    },
  ];
}

function buildPlan(args) {
  const currentHead = git(["rev-parse", "HEAD"]) || "unknown-head";
  const currentBranch = git(["branch", "--show-current"]) || null;
  const packetResult = runPacketBuilder(args.epicId);
  const blockers = [];

  if (packetResult.blocker) {
    blockers.push(packetResult.blocker);
  }

  if (!packetResult.packet) {
    return {
      plan_id: `ral3-pr-lifecycle-plan-${args.epicId}-${currentHead}`,
      generated_at: new Date().toISOString(),
      epic_id: args.epicId,
      lifecycle_stage: lifecycleStage,
      ral: "RAL-3",
      dry_run: true,
      source_packet: {
        packet_id: "missing",
        status: "missing",
        blocker_count: blockers.length,
        warning_count: 0,
        remote_actions_allowed: 0,
      },
      source_branch: currentBranch,
      target_branch: "main",
      target_version: "unknown",
      gate_assessment: {
        verdict: "dry_run_blocked",
        preconditions: [
          {
            name: "release_candidate_packet",
            status: "blocked",
            evidence: blockers.join(" ") || "Release candidate packet is unavailable.",
          },
        ],
      },
      planned_actions: plannedActions(),
      ci_monitoring_plan: ciMonitoringPlan(),
      ci_repair_boundaries: ciRepairBoundaries(),
      stop_conditions: stopConditions(),
      remote_action_logging_requirements: remoteActionLoggingRequirements(),
      forbidden_actions: forbiddenActions(),
      approval_requirements: [
        {
          requirement: "Current release candidate packet is required before RAL-3 planning can be used.",
          applies_to: "release_candidate_packet",
          status: "required_before_execution",
        },
      ],
      readiness_boundaries: {
        local_readiness: {
          status: "blocked",
          authority: "Local dry-run planner.",
          notes: ["Release candidate packet is unavailable."],
        },
      },
      artifact_classifications: releaseArtifactClassifications(args.epicId),
      blockers,
      warnings: [],
      remote_actions_executed: false,
      secrets_accessed: false,
    };
  }

  const packet = packetResult.packet;
  const preconditions = buildPreconditions(packet, currentBranch, packetResult.blocker);
  const boundaryBlockers = [];

  if (packet.remote_actions_allowed.length !== 0) {
    boundaryBlockers.push("Release candidate packet must not allow remote actions.");
  }

  const forbidden = forbiddenActions();
  for (const requiredForbidden of ["merge", "create GitHub Release", "deploy web", "read or use secrets"]) {
    if (!forbidden.includes(requiredForbidden)) {
      boundaryBlockers.push(`Forbidden action list is missing ${requiredForbidden}.`);
    }
  }

  const allBlockers = [...packet.blockers, ...blockers, ...boundaryBlockers];
  const warnings = [
    ...packet.warnings,
    "This is a dry-run plan only; future RAL-3 execution requires an explicit approval profile.",
  ];

  return {
    plan_id: `ral3-pr-lifecycle-plan-${args.epicId}-${currentHead}`,
    generated_at: new Date().toISOString(),
    epic_id: packet.epic_id,
    lifecycle_stage: lifecycleStage,
    ral: "RAL-3",
    dry_run: true,
    source_packet: {
      packet_id: packet.packet_id,
      status: allBlockers.length === 0 ? "usable" : "blocked",
      blocker_count: allBlockers.length,
      warning_count: warnings.length,
      remote_actions_allowed: packet.remote_actions_allowed.length,
    },
    source_branch: packet.source_branch || currentBranch,
    target_branch: packet.target_branch,
    target_version: packet.target_version,
    gate_assessment: {
      verdict: allBlockers.length === 0 ? "dry_run_pass" : "dry_run_blocked",
      preconditions,
    },
    planned_actions: plannedActions(),
    ci_monitoring_plan: ciMonitoringPlan(),
    ci_repair_boundaries: ciRepairBoundaries(),
    stop_conditions: stopConditions(),
    remote_action_logging_requirements: remoteActionLoggingRequirements(),
    forbidden_actions: forbidden,
    approval_requirements: approvalRequirements(packet),
    readiness_boundaries: packet.readiness_boundaries,
    artifact_classifications: releaseArtifactClassifications(args.epicId),
    blockers: allBlockers,
    warnings,
    remote_actions_executed: false,
    secrets_accessed: false,
  };
}

const args = parseArgs(process.argv.slice(2));

if (!args.epicId || !/^[a-z0-9][a-z0-9-]*$/.test(args.epicId)) {
  fail("--epic is required and must use lowercase letters, numbers, and hyphens.");
}

const plan = buildPlan(args);

if (args.json) {
  console.log(JSON.stringify(plan, null, 2));
} else {
  console.log("plan-ral3-pr-lifecycle: completed");
  console.log(`epic_id=${plan.epic_id}`);
  console.log(`plan_id=${plan.plan_id}`);
  console.log(`ral=${plan.ral}`);
  console.log(`dry_run=${plan.dry_run}`);
  console.log(`gate_verdict=${plan.gate_assessment.verdict}`);
  console.log(`planned_actions=${plan.planned_actions.length}`);
  console.log(`blockers=${plan.blockers.length}`);
  console.log(`warnings=${plan.warnings.length}`);
  console.log("remote_actions_executed=false");
}

process.exit(plan.blockers.length === 0 ? 0 : 1);
