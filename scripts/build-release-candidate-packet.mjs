#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const lifecycleStage = "local_release_prep";

function releaseArtifactClassifications(epicId) {
  return [
    {
      artifact: "final_certification_artifact",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Produced by post-merge final certification; not required for release candidate packet generation."],
    },
    {
      artifact: "certification_run_id",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created by the final certification workflow run; not required for release candidate packet generation."],
    },
    {
      artifact: "final-release-certificate.json",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "absent_expected",
      is_blocker: false,
      required_at_stage: "github_release",
      notes: [`docs/epics/${epicId}/certificates/final-release-certificate.json is required on main for GitHub Release, not for packet generation.`],
    },
    {
      artifact: "codex/<epic>-final-certificate remote branch",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path when final certification evidence exists."],
    },
    {
      artifact: "certificate-only PR",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path when final certification evidence exists."],
    },
    {
      artifact: "epic merged to origin/main",
      lifecycle_stage: lifecycleStage,
      classification: "POST_MERGE_GATE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "post_merge_final_certification",
      notes: ["Required after PR/merge gates, not during release candidate packet generation."],
    },
    {
      artifact: "GitHub Release tag",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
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
      notes: ["Deployment is outside release candidate packet generation."],
    },
  ];
}

function usage() {
  console.log(`Usage:
  node scripts/build-release-candidate-packet.mjs --epic <id> [options]

Options:
  --epic <id>      Epic workspace ID, for example epic-4.
  --epic-id <id>   Alias for --epic.
  --json           Print the full machine-readable packet.
  --out <path>     Write packet to a local .json or .md path.
  --help           Show this help.

This script is local-only. It does not push, open PRs, merge, run workflows,
access secrets, deploy, create final release certificates, create tags, or
create GitHub Releases.`);
}

function fail(message) {
  console.error(`build-release-candidate-packet: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const parsed = {
    epicId: "",
    json: false,
    out: "",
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
    } else if (arg === "--out") {
      parsed.out = next();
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

function git(args) {
  const result = runLocal("git", args);
  return result.status === 0 ? result.stdout.trim() : "";
}

function rel(filePath) {
  return path.relative(root, filePath);
}

function readText(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf8");
}

function docSummary(filePath) {
  const relativePath = rel(filePath);
  const content = readText(filePath);
  if (content === null) {
    return {
      path: relativePath,
      status: "missing",
      heading_count: 0,
      table_row_count: 0,
      notes: ["Document is missing."],
    };
  }

  if (!content.trim()) {
    return {
      path: relativePath,
      status: "empty",
      heading_count: 0,
      table_row_count: 0,
      notes: ["Document is empty."],
    };
  }

  const headings = [...content.matchAll(/^#{1,6}\s+(.+)$/gm)].map((match) => match[1].trim());
  const tableRows = content
    .split(/\r?\n/)
    .filter((line) => /^\|.+\|$/.test(line.trim()) && !/^\|\s*-+/.test(line.trim()));
  const notes = headings.slice(0, 5);
  if (content.includes("No product UI or runtime behavior changed.")) {
    notes.push("No product UI or runtime behavior changed.");
  }
  if (content.includes("Local certification does not authorize")) {
    notes.push("Local certification does not authorize publication, merge, deployment, final certification, or GitHub Release creation.");
  }

  return {
    path: relativePath,
    status: "present",
    heading_count: headings.length,
    table_row_count: tableRows.length,
    notes: notes.length > 0 ? notes : ["Document present."],
  };
}

function riskSummary(filePath) {
  const relativePath = rel(filePath);
  const content = readText(filePath);
  if (content === null) {
    return {
      path: relativePath,
      status: "missing",
      risk_count: 0,
      open_risk_count: 0,
      mitigated_risk_count: 0,
      notes: ["Risk register is missing."],
    };
  }

  if (!content.trim()) {
    return {
      path: relativePath,
      status: "empty",
      risk_count: 0,
      open_risk_count: 0,
      mitigated_risk_count: 0,
      notes: ["Risk register is empty."],
    };
  }

  const riskMatrixText = content.split(/^## Risk Status Values$/m)[0] || content;
  const riskRows = riskMatrixText
    .split(/\r?\n/)
    .filter((line) => /^\|.+\|$/.test(line.trim()))
    .filter((line) => !line.includes("---"))
    .filter((line) => !line.startsWith("| Risk |"))
    .filter((line) => /`(open|mitigated|accepted|resolved|transferred)`/.test(line));

  return {
    path: relativePath,
    status: "present",
    risk_count: riskRows.length,
    open_risk_count: riskRows.filter((line) => line.includes("`open`")).length,
    mitigated_risk_count: riskRows.filter((line) => line.includes("`mitigated`")).length,
    notes: [
      "Risk register summarized from local Markdown table.",
      "Risk evidence remains local and does not authorize release execution.",
    ],
  };
}

function runPreflight(epicId) {
  const result = runLocal("node", ["scripts/check-release-candidate-preflight.mjs", "--epic", epicId, "--json"]);
  const stdout = result.stdout.trim();
  const stderr = result.stderr.trim();
  if (!stdout) {
    return {
      report: null,
      blocker: `Preflight produced no JSON output. Exit status: ${result.status}.`,
    };
  }

  try {
    return {
      report: JSON.parse(stdout),
      blocker: result.status === 0
        ? ""
        : `Preflight exited with status ${result.status}${stderr ? `: ${stderr}` : "."}`,
    };
  } catch (error) {
    return {
      report: null,
      blocker: `Preflight JSON could not be parsed: ${error.message}`,
    };
  }
}

function sourceInputs(epicId) {
  const paths = [
    ["package.json", "npm script registry"],
    ["scripts/check-release-candidate-preflight.mjs", "local preflight source"],
    [".ai/brain/release_orchestrator/evidence/release_candidate_preflight_report.schema.json", "preflight report schema"],
    [".ai/brain/release_orchestrator/evidence/release_candidate_packet.schema.json", "packet schema"],
    [`docs/epics/${epicId}/PHASES.md`, "expected phase source"],
    [`docs/epics/${epicId}/ACCEPTANCE.md`, "acceptance and readiness gates"],
    [`docs/epics/${epicId}/RELEASE_NOTES.md`, "release notes draft"],
    [`docs/epics/${epicId}/ROLLBACK.md`, "rollback notes"],
    [`docs/epics/${epicId}/RISK_REGISTER.md`, "risk register"],
    [`docs/epics/${epicId}/certificates/`, "phase certificate directory"],
  ];

  return paths.map(([sourcePath, purpose]) => {
    const absolutePath = path.join(root, sourcePath);
    return {
      path: sourcePath,
      status: fs.existsSync(absolutePath) ? "present" : "missing",
      purpose,
    };
  });
}

function buildPacket(args) {
  const epicDir = path.join(root, "docs", "epics", args.epicId);
  const releaseNotesPath = path.join(epicDir, "RELEASE_NOTES.md");
  const rollbackPath = path.join(epicDir, "ROLLBACK.md");
  const riskPath = path.join(epicDir, "RISK_REGISTER.md");
  const preflightResult = runPreflight(args.epicId);
  const preflight = preflightResult.report;
  const currentHead = git(["rev-parse", "HEAD"]) || "unknown-head";
  const generatedAt = new Date().toISOString();
  const blockers = [];

  if (preflightResult.blocker) {
    blockers.push(preflightResult.blocker);
  }

  if (!preflight) {
    const branch = git(["branch", "--show-current"]) || null;
    return {
      packet_id: `release-candidate-packet-${args.epicId}-${currentHead}`,
      generated_at: generatedAt,
      epic_id: args.epicId,
      lifecycle_stage: lifecycleStage,
      source_branch: branch,
      target_branch: "main",
      target_version: "unknown",
      ral: "RAL-1",
      source_inputs: sourceInputs(args.epicId),
      preflight_summary: {
        report_id: "missing",
        status: "blocked",
        expected_phase_count: 0,
        certificate_count: 0,
        blocker_count: blockers.length,
        warning_count: 0,
        remote_actions_performed: false,
        final_certificate_status: "unknown",
      },
      phase_certificate_matrix: [
        {
          phase: "phase-00",
          certificate_path: null,
          status: "missing",
          verdict: null,
          push_allowed: null,
          head_sha: null,
          notes: ["No preflight certificate matrix was available."],
        },
      ],
      local_validation_summary: {
        status: "blocked",
        checks: [
          {
            name: "preflight",
            status: "blocked",
            evidence: "Preflight did not produce parseable JSON.",
          },
        ],
        notes: [],
      },
      release_notes_summary: docSummary(releaseNotesPath),
      rollback_summary: docSummary(rollbackPath),
      risk_summary: riskSummary(riskPath),
      readiness_boundaries: {
        local_readiness: {
          status: "blocked",
          authority: "Local Release Orchestrator packet builder only.",
          notes: ["Preflight report is unavailable."],
        },
        pr_readiness: { status: "not_ready", authority: "PR gate.", notes: ["Not assessed by local packet builder."] },
        merge_readiness: { status: "not_assessed", authority: "Remote merge gates.", notes: ["Not assessed by local packet builder."] },
        final_certification_readiness: { status: "not_ready", authority: "Final certification gate.", notes: ["Not assessed by local packet builder."] },
        github_release_readiness: { status: "not_ready", authority: "GitHub Release gate.", notes: ["Not assessed by local packet builder."] },
        deployment_readiness: { status: "not_ready", authority: "Deployment gate.", notes: ["Not assessed by local packet builder."] },
      },
      artifact_classifications: releaseArtifactClassifications(args.epicId),
      workflow_authority_notes: ["This local packet builder does not run GitHub workflows."],
      blockers,
      warnings: [],
      remote_actions_allowed: [],
      remote_actions_forbidden: remoteActionsForbidden(),
      approval_requirements: approvalRequirements(),
      suggested_next_actions: ["Resolve preflight blocker and rerun packet builder."],
      metadata_missing: [],
    };
  }

  const sourceInputRows = sourceInputs(args.epicId);
  for (const input of sourceInputRows) {
    if (input.status === "missing") {
      blockers.push(`Missing source input: ${input.path}`);
    }
  }

  const packetBlockers = [...preflight.blockers, ...blockers];
  const packetWarnings = [...preflight.warnings];

  return {
    packet_id: `release-candidate-packet-${args.epicId}-${currentHead}`,
    generated_at: generatedAt,
    epic_id: preflight.epic_id,
    lifecycle_stage: lifecycleStage,
    source_branch: preflight.branch,
    target_branch: preflight.target_branch,
    target_version: preflight.target_version,
    ral: "RAL-1",
    source_inputs: sourceInputRows,
    preflight_summary: {
      report_id: preflight.report_id,
      status: preflight.local_validation_status.status,
      expected_phase_count: preflight.expected_phases.length,
      certificate_count: preflight.certificate_matrix.length,
      blocker_count: preflight.blockers.length,
      warning_count: preflight.warnings.length,
      remote_actions_performed: false,
      final_certificate_status: preflight.final_certificate_status.status,
    },
    phase_certificate_matrix: preflight.certificate_matrix,
    local_validation_summary: preflight.local_validation_status,
    release_notes_summary: docSummary(releaseNotesPath),
    rollback_summary: docSummary(rollbackPath),
    risk_summary: riskSummary(riskPath),
    readiness_boundaries: preflight.readiness_boundaries,
    artifact_classifications: preflight.artifact_classifications || releaseArtifactClassifications(args.epicId),
    workflow_authority_notes: [
      ...preflight.workflow_authority_notes,
      "Release candidate packet builder is local-only and does not run GitHub workflows.",
      "This packet is evidence for future review; it does not authorize future PR lifecycle actions by itself.",
    ],
    blockers: packetBlockers,
    warnings: packetWarnings,
    remote_actions_allowed: [],
    remote_actions_forbidden: remoteActionsForbidden(),
    approval_requirements: approvalRequirements(),
    suggested_next_actions: packetBlockers.length === 0
      ? [
          "Run MIP-RELEASE-ORCHESTRATOR-PHASE-03-CHECKER.",
          "Do not push, open or update PRs, merge, run final certification, create GitHub Releases, or deploy from this packet.",
          "Use this packet as local evidence only for a future approved PR lifecycle phase.",
        ]
      : [
          "Resolve packet blockers.",
          "Rerun release candidate preflight.",
          "Rerun release candidate packet builder.",
        ],
    metadata_missing: preflight.metadata_missing,
  };
}

function remoteActionsForbidden() {
  return [
    "git push",
    "open or update pull request",
    "merge",
    "dispatch final certification workflow",
    "store final release certificate",
    "create tag",
    "create GitHub Release",
    "deploy web",
    "native release",
    "production action",
    "read or use secrets",
    "change branch protection",
  ];
}

function approvalRequirements() {
  return [
    {
      requirement: "Maintainer approval is required before any future PR lifecycle action.",
      applies_to: "future_pr_lifecycle",
      status: "required_before_action",
    },
    {
      requirement: "Remote PR gates, branch protection, remote Codex review, and human review remain required before merge.",
      applies_to: "merge_readiness",
      status: "required_before_action",
    },
    {
      requirement: "Final certification and GitHub Release require their separate post-merge gates.",
      applies_to: "final_certification_and_github_release",
      status: "required_before_action",
    },
  ];
}

function resolveOutputPath(out) {
  if (path.isAbsolute(out)) {
    fail("--out must be a repository-relative path.");
  }

  const normalized = path.normalize(out);
  if (normalized === "." || normalized.startsWith("..") || path.isAbsolute(normalized)) {
    fail("--out must stay inside the repository.");
  }

  const extension = path.extname(normalized).toLowerCase();
  if (![".json", ".md"].includes(extension)) {
    fail("--out must end in .json or .md.");
  }

  const sensitivePattern = /(^|[/._-])(\.env|env|secret|secrets|credential|credentials|token|password|private-key|signing)([/._-]|$)/i;
  if (sensitivePattern.test(normalized)) {
    fail("--out must not target secret, credential, token, password, signing, or env files.");
  }

  const outPath = path.resolve(root, normalized);
  const rootWithSeparator = `${root}${path.sep}`;
  if (outPath !== root && !outPath.startsWith(rootWithSeparator)) {
    fail("--out must resolve inside the repository.");
  }

  return outPath;
}

function markdownList(items) {
  if (items.length === 0) return "- None.";
  return items.map((item) => `- ${item}`).join("\n");
}

function buildMarkdown(packet) {
  return `# Release Candidate Packet

| Field | Value |
| --- | --- |
| packet_id | \`${packet.packet_id}\` |
| generated_at | ${packet.generated_at} |
| epic_id | \`${packet.epic_id}\` |
| source_branch | \`${packet.source_branch || "detached"}\` |
| target_branch | \`${packet.target_branch}\` |
| target_version | \`${packet.target_version}\` |
| ral | \`${packet.ral}\` |
| lifecycle_stage | \`${packet.lifecycle_stage}\` |
| remote_actions_allowed | ${packet.remote_actions_allowed.length} |
| blockers | ${packet.blockers.length} |
| warnings | ${packet.warnings.length} |

## Preflight Summary

| Item | Value |
| --- | --- |
| status | \`${packet.preflight_summary.status}\` |
| expected_phase_count | ${packet.preflight_summary.expected_phase_count} |
| certificate_count | ${packet.preflight_summary.certificate_count} |
| final_certificate_status | \`${packet.preflight_summary.final_certificate_status}\` |

## Readiness Boundaries

| Readiness | Status |
| --- | --- |
| local_readiness | \`${packet.readiness_boundaries.local_readiness.status}\` |
| pr_readiness | \`${packet.readiness_boundaries.pr_readiness.status}\` |
| merge_readiness | \`${packet.readiness_boundaries.merge_readiness.status}\` |
| final_certification_readiness | \`${packet.readiness_boundaries.final_certification_readiness.status}\` |
| github_release_readiness | \`${packet.readiness_boundaries.github_release_readiness.status}\` |
| deployment_readiness | \`${packet.readiness_boundaries.deployment_readiness.status}\` |

## Blockers

${markdownList(packet.blockers)}

## Warnings

${markdownList(packet.warnings)}

## Remote Actions Forbidden

${markdownList(packet.remote_actions_forbidden)}

## Boundary

This packet is local evidence only. It does not push, open PRs, merge, run workflows, deploy, create final release certificates, create tags, create GitHub Releases, access secrets, or approve production/native/public release readiness.
`;
}

const args = parseArgs(process.argv.slice(2));

if (!args.epicId || !/^[a-z0-9][a-z0-9-]*$/.test(args.epicId)) {
  fail("--epic is required and must use lowercase letters, numbers, and hyphens.");
}

const packet = buildPacket(args);

if (args.out) {
  const outPath = resolveOutputPath(args.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const content = outPath.endsWith(".md")
    ? buildMarkdown(packet)
    : `${JSON.stringify(packet, null, 2)}\n`;
  fs.writeFileSync(outPath, content);
}

if (args.json) {
  console.log(JSON.stringify(packet, null, 2));
} else {
  console.log("build-release-candidate-packet: completed");
  console.log(`epic_id=${packet.epic_id}`);
  console.log(`packet_id=${packet.packet_id}`);
  console.log(`ral=${packet.ral}`);
  console.log(`local_readiness=${packet.readiness_boundaries.local_readiness.status}`);
  console.log(`blockers=${packet.blockers.length}`);
  console.log(`warnings=${packet.warnings.length}`);
  console.log("remote_actions_allowed=0");
}

process.exit(packet.blockers.length === 0 ? 0 : 1);
