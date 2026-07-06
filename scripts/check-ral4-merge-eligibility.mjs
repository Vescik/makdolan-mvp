#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const lifecycleStage = "ral4_merge_gate";

function usage() {
  console.log(`Usage:
  node scripts/check-ral4-merge-eligibility.mjs --epic <id> [options]

Options:
  --epic <id>      Epic workspace ID, for example epic-4.
  --epic-id <id>   Alias for --epic.
  --pr <value>     PR number or URL to inspect when available.
  --json           Print the full machine-readable report.
  --help           Show this help.

This script is dry-run only. It does not merge, push, update PRs, dispatch
workflows, access secrets, deploy, change branch protection, create tags, or
create GitHub Releases.`);
}

function fail(message) {
  console.error(`check-ral4-merge-eligibility: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const parsed = {
    epicId: "",
    pr: "",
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
    } else if (arg === "--pr") {
      parsed.pr = next();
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

function git(args) {
  const result = runLocal("git", args);
  return result.status === 0 ? result.stdout.trim() : "";
}

function gh(args) {
  const result = runLocal("gh", args);
  return {
    ok: result.status === 0,
    status: result.status,
    stdout: result.stdout.trim(),
    stderr: result.stderr.trim(),
  };
}

function parseJson(raw) {
  if (!raw) return { value: null, error: "empty output" };
  try {
    return { value: JSON.parse(raw), error: "" };
  } catch (error) {
    return { value: null, error: error.message };
  }
}

function fileStatus(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) return "missing";
  if (fs.statSync(absolutePath).isDirectory()) return "present";
  return fs.readFileSync(absolutePath, "utf8").trim() ? "present" : "empty";
}

function stripBackticks(value) {
  return String(value || "").trim().replace(/^`|`$/g, "");
}

function extractTableValue(markdown, label) {
  for (const line of markdown.split(/\r?\n/)) {
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => stripBackticks(cell.trim()));
    if (cells.length >= 2 && cells[0] === label) return cells[1];
  }
  return "";
}

function epicSlug(epicId) {
  return epicId.replace(/[^a-zA-Z0-9]/g, "");
}

function epicMetadata(epicId, blockers) {
  const epicPath = path.join(root, "docs", "epics", epicId, "EPIC.md");
  if (!fs.existsSync(epicPath)) {
    blockers.push(`Epic workspace metadata is missing: ${path.relative(root, epicPath)}.`);
    return {
      sourceBranch: `epic/${epicId}`,
      targetBranch: "main",
      targetVersion: "unknown",
    };
  }

  const text = fs.readFileSync(epicPath, "utf8");
  return {
    sourceBranch: extractTableValue(text, "Epic branch name") || `epic/${epicId}`,
    targetBranch: extractTableValue(text, "Target branch") || "main",
    targetVersion: extractTableValue(text, "Target release version") || "unknown",
  };
}

function requiredLocalFiles(epicId) {
  return [
    `.ai/brain/release_orchestrator/activation/${epicSlug(epicId)}_ral4_merge_autonomy_profile.md`,
    ".ai/brain/release_orchestrator/gates/ral4_merge_gate.md",
    ".ai/brain/release_orchestrator/gates/merge_gate.md",
    ".ai/brain/release_orchestrator/policies/release_autonomy_levels.md",
    ".github/workflows/epic-pr-review.yml",
    ".github/workflows/verify-mobile-web.yml",
    "docs/epic-branch-policy.md",
  ];
}

function repoSlugFromOrigin() {
  const remote = git(["remote", "get-url", "origin"]);
  if (!remote) return "";

  const sshMatch = remote.match(/github\.com[:/]([^/]+\/[^/.]+)(?:\.git)?$/);
  if (sshMatch) return sshMatch[1];

  try {
    const url = new URL(remote);
    if (url.hostname !== "github.com") return "";
    return url.pathname.replace(/^\/+/, "").replace(/\.git$/, "");
  } catch {
    return "";
  }
}

function prNumberFromInput(input) {
  if (!input) return "";
  const numberMatch = String(input).match(/(?:pull\/)?([0-9]+)(?:$|[/?#])/);
  return numberMatch ? numberMatch[1] : String(input);
}

function summarizePreflight(epicId, blockers, warnings) {
  const result = runLocal("node", ["scripts/check-release-candidate-preflight.mjs", "--epic", epicId, "--json"]);
  const parsed = parseJson(result.stdout.trim());

  if (!parsed.value) {
    blockers.push(`Local release preflight could not be parsed: ${parsed.error}.`);
    return {
      status: "blocked",
      blocker_count: 1,
      warning_count: 0,
      notes: [`Exit status ${result.status}.`],
    };
  }

  const report = parsed.value;
  const blockerCount = Array.isArray(report.blockers) ? report.blockers.length : 0;
  const warningCount = Array.isArray(report.warnings) ? report.warnings.length : 0;
  if (result.status !== 0) {
    blockers.push(`Local release preflight exited with status ${result.status}.`);
  }
  if (blockerCount > 0) {
    blockers.push(`Local release preflight has ${blockerCount} blocker(s).`);
  }
  if (warningCount > 0) {
    warnings.push(`Local release preflight has ${warningCount} warning(s).`);
  }

  return {
    status: report.local_validation_status?.status || (blockerCount > 0 ? "blocked" : "pass"),
    blocker_count: blockerCount,
    warning_count: warningCount,
    expected_phase_count: Array.isArray(report.expected_phases) ? report.expected_phases.length : 0,
    certificate_count: Array.isArray(report.certificate_matrix) ? report.certificate_matrix.length : 0,
    notes: [
      `Preflight report: ${report.report_id || "unknown"}.`,
      `Final certificate status: ${report.final_certificate_status?.status || "unknown"}.`,
    ],
  };
}

function inspectLocalEvidence(epicId, blockers, warnings) {
  const requiredFiles = requiredLocalFiles(epicId);
  const missing = requiredFiles.filter((relativePath) => fileStatus(relativePath) !== "present");
  for (const relativePath of missing) {
    blockers.push(`Required local evidence file is missing or empty: ${relativePath}.`);
  }

  const preflight = summarizePreflight(epicId, blockers, warnings);
  return {
    ...preflight,
    required_files: requiredFiles.map((relativePath) => ({
      path: relativePath,
      status: fileStatus(relativePath),
    })),
    notes: [
      ...preflight.notes,
      missing.length === 0
        ? "Required local RAL-4 and epic policy files are present."
        : `${missing.length} required local evidence file(s) are missing or empty.`,
    ],
  };
}

function findPr({ repo, prInput, sourceBranch, targetBranch, blockers }) {
  if (!repo) {
    blockers.push("GitHub repository slug could not be inferred from origin remote.");
    return { status: "not_assessed", data: null, notes: ["No repository slug available."] };
  }

  const fields = [
    "number",
    "url",
    "state",
    "headRefName",
    "baseRefName",
    "title",
    "isDraft",
    "mergeStateStatus",
    "reviewDecision",
    "statusCheckRollup",
  ].join(",");

  if (prInput) {
    const result = gh(["pr", "view", prNumberFromInput(prInput), "--repo", repo, "--json", fields]);
    if (!result.ok) {
      blockers.push(`PR ${prInput} could not be inspected.`);
      return { status: "blocked", data: null, notes: [result.stderr || `gh exited with ${result.status}.`] };
    }
    const parsed = parseJson(result.stdout);
    if (!parsed.value) {
      blockers.push(`PR ${prInput} JSON could not be parsed: ${parsed.error}.`);
      return { status: "blocked", data: null, notes: [parsed.error] };
    }
    return { status: "present", data: parsed.value, notes: ["PR inspected from --pr input."] };
  }

  const result = gh([
    "pr",
    "list",
    "--repo",
    repo,
    "--head",
    sourceBranch,
    "--base",
    targetBranch,
    "--state",
    "open",
    "--json",
    fields,
  ]);
  if (!result.ok) {
    blockers.push("Matching PR could not be discovered.");
    return { status: "not_assessed", data: null, notes: [result.stderr || `gh exited with ${result.status}.`] };
  }

  const parsed = parseJson(result.stdout);
  if (!Array.isArray(parsed.value)) {
    blockers.push(`Matching PR list JSON could not be parsed: ${parsed.error}.`);
    return { status: "not_assessed", data: null, notes: [parsed.error] };
  }

  if (parsed.value.length === 0) {
    blockers.push(`No open PR found from ${sourceBranch} to ${targetBranch}.`);
    return { status: "missing", data: null, notes: ["No matching open PR found."] };
  }

  if (parsed.value.length > 1) {
    blockers.push(`Multiple open PRs found from ${sourceBranch} to ${targetBranch}.`);
    return { status: "ambiguous", data: null, notes: [`Found ${parsed.value.length} matching PRs.`] };
  }

  return { status: "present", data: parsed.value[0], notes: ["One matching open PR found."] };
}

function inspectBranchProtection({ repo, targetBranch, blockers }) {
  if (!repo) {
    blockers.push("Branch protection cannot be verified without a GitHub repository slug.");
    return {
      status: "not_assessed",
      required_contexts: [],
      requires_reviews: null,
      notes: ["No repository slug available."],
    };
  }

  const result = gh(["api", `repos/${repo}/branches/${targetBranch}/protection`]);
  if (!result.ok) {
    blockers.push(`Branch protection for ${targetBranch} could not be verified.`);
    return {
      status: "not_assessed",
      required_contexts: [],
      requires_reviews: null,
      notes: [result.stderr || `gh exited with ${result.status}.`],
    };
  }

  const parsed = parseJson(result.stdout);
  if (!parsed.value) {
    blockers.push(`Branch protection JSON could not be parsed: ${parsed.error}.`);
    return {
      status: "not_assessed",
      required_contexts: [],
      requires_reviews: null,
      notes: [parsed.error],
    };
  }

  const protection = parsed.value;
  const contexts = [
    ...(protection.required_status_checks?.contexts || []),
    ...(protection.required_status_checks?.checks || []).map((check) => check.context).filter(Boolean),
  ];
  const requiredContexts = [...new Set(contexts)];
  const reviews = protection.required_pull_request_reviews || null;

  return {
    status: "verified",
    required_contexts: requiredContexts,
    strict: protection.required_status_checks?.strict ?? null,
    requires_reviews: Boolean(reviews),
    required_approving_review_count: reviews?.required_approving_review_count ?? 0,
    require_code_owner_reviews: reviews?.require_code_owner_reviews ?? false,
    notes: [
      requiredContexts.length > 0
        ? `Required contexts: ${requiredContexts.join(", ")}.`
        : "No required status contexts returned by branch protection.",
      reviews
        ? `Required approving reviews: ${reviews.required_approving_review_count ?? 0}.`
        : "No required pull request review rule returned by branch protection.",
    ],
  };
}

function checkName(check) {
  return check.name || check.context || check.workflowName || check.__typename || "";
}

function checkStatus(check) {
  return check.status || check.state || null;
}

function checkConclusion(check) {
  return check.conclusion || check.outcome || check.state || null;
}

function isSuccessfulCheck(check) {
  const status = String(checkStatus(check) || "").toUpperCase();
  const conclusion = String(checkConclusion(check) || "").toUpperCase();
  return ["COMPLETED", "SUCCESS"].includes(status) || ["SUCCESS", "PASSED"].includes(conclusion);
}

function inspectRequiredChecks({ pr, requiredContexts, blockers, warnings }) {
  if (requiredContexts.length === 0) {
    warnings.push("Branch protection returned no required status checks; merge eligibility still requires review of repository policy.");
    return [];
  }

  if (!pr) {
    return requiredContexts.map((requiredName) => {
      blockers.push(`Required check cannot be verified without a PR: ${requiredName}.`);
      return {
        name: requiredName,
        status: null,
        conclusion: null,
        matched: false,
        notes: ["No PR available for check rollup."],
      };
    });
  }

  const rollup = Array.isArray(pr.statusCheckRollup) ? pr.statusCheckRollup : [];

  return requiredContexts.map((requiredName) => {
    const normalized = requiredName.toLowerCase();
    const match = rollup.find((check) => {
      const name = checkName(check).toLowerCase();
      return name === normalized || name.endsWith(` / ${normalized}`) || normalized.endsWith(` / ${name}`);
    });

    if (!match) {
      blockers.push(`Required check is missing from PR status rollup: ${requiredName}.`);
      return {
        name: requiredName,
        status: null,
        conclusion: null,
        matched: false,
        notes: ["No matching PR check found."],
      };
    }

    const status = checkStatus(match);
    const conclusion = checkConclusion(match);
    if (!isSuccessfulCheck(match)) {
      blockers.push(`Required check is not successful: ${requiredName}.`);
    }

    return {
      name: requiredName,
      status,
      conclusion,
      matched: true,
      notes: [`Matched PR check '${checkName(match)}'.`],
    };
  });
}

function inspectRemoteCodexGate({ requiredContexts, requiredChecks, blockers, warnings }) {
  const required = requiredContexts.includes("epic_pr_codex_gate");
  if (!required) {
    warnings.push("epic_pr_codex_gate is not listed as a branch-protection required context.");
    return {
      status: "not_required_by_branch_protection",
      required: false,
      notes: ["Remote Codex gate was not returned in required status checks."],
    };
  }

  const gate = requiredChecks.find((check) => check.name === "epic_pr_codex_gate");
  if (!gate) {
    blockers.push("epic_pr_codex_gate is required but missing from the required check assessment.");
    return {
      status: "missing",
      required: true,
      notes: ["Required context was not matched."],
    };
  }

  if (!gate.matched || !["SUCCESS", "PASSED"].includes(String(gate.conclusion || gate.status || "").toUpperCase())) {
    blockers.push("epic_pr_codex_gate is required but not successful.");
    return {
      status: "not_successful",
      required: true,
      notes: [`Status: ${gate.status || "unknown"}; conclusion: ${gate.conclusion || "unknown"}.`],
    };
  }

  return {
    status: "successful",
    required: true,
    notes: ["epic_pr_codex_gate is required and successful."],
  };
}

function inspectReviewEvidence({ pr, branchProtection, blockers, warnings }) {
  if (!pr) {
    return {
      status: "not_assessed",
      review_decision: null,
      notes: ["No PR available for review evidence."],
    };
  }

  const reviewDecision = pr.reviewDecision || null;
  if (!branchProtection.requires_reviews) {
    warnings.push("Branch protection did not report required PR reviews; RAL-4 profile approval still remains required before any future merge execution.");
    return {
      status: "not_required_by_branch_protection",
      review_decision: reviewDecision,
      notes: ["Branch protection did not return a required review rule."],
    };
  }

  if (reviewDecision !== "APPROVED") {
    blockers.push("Required PR review evidence is not approved.");
    return {
      status: "not_approved",
      review_decision: reviewDecision,
      notes: [`Review decision: ${reviewDecision || "unknown"}.`],
    };
  }

  return {
    status: "approved",
    review_decision: reviewDecision,
    notes: ["Required PR review evidence is approved."],
  };
}

function inspectPrIdentity({ prResult, prInput, sourceBranch, targetBranch, blockers }) {
  const pr = prResult.data;
  if (!pr) {
    return {
      input: prInput || null,
      status: prResult.status,
      number: null,
      url: null,
      source_branch: null,
      target_branch: null,
      state: null,
      is_draft: null,
      merge_state_status: null,
      notes: prResult.notes,
    };
  }

  if (pr.headRefName !== sourceBranch) {
    blockers.push(`PR source branch is ${pr.headRefName}, expected ${sourceBranch}.`);
  }
  if (pr.baseRefName !== targetBranch) {
    blockers.push(`PR target branch is ${pr.baseRefName}, expected ${targetBranch}.`);
  }
  if (pr.state !== "OPEN") {
    blockers.push(`PR state is ${pr.state}, expected OPEN.`);
  }
  if (pr.isDraft) {
    blockers.push("PR is draft.");
  }

  return {
    input: prInput || null,
    status: "present",
    number: pr.number ?? null,
    url: pr.url ?? null,
    source_branch: pr.headRefName ?? null,
    target_branch: pr.baseRefName ?? null,
    state: pr.state ?? null,
    is_draft: pr.isDraft ?? null,
    merge_state_status: pr.mergeStateStatus ?? null,
    notes: prResult.notes,
  };
}

function releaseArtifactClassifications(epicId) {
  return [
    {
      artifact: "final_certification_artifact",
      lifecycle_stage: lifecycleStage,
      classification: "BLOCKER_FOR_LATER_STAGE",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Required after post-merge final certification, not for proving merge eligibility."],
    },
    {
      artifact: "certification_run_id",
      lifecycle_stage: lifecycleStage,
      classification: "BLOCKER_FOR_LATER_STAGE",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Required for final certificate storage after final certification dispatch, not for RAL-4 merge eligibility."],
    },
    {
      artifact: "final-release-certificate.json",
      lifecycle_stage: lifecycleStage,
      classification: "BLOCKER_FOR_LATER_STAGE",
      current_status: "absent_expected_or_not_assessed",
      is_blocker: false,
      required_at_stage: "github_release",
      notes: [`docs/epics/${epicId}/certificates/final-release-certificate.json is required on main for GitHub Release, not for merge eligibility.`],
    },
    {
      artifact: "codex/<epic>-final-certificate remote branch",
      lifecycle_stage: lifecycleStage,
      classification: "BLOCKER_FOR_LATER_STAGE",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path after final certification evidence exists."],
    },
    {
      artifact: "certificate-only PR",
      lifecycle_stage: lifecycleStage,
      classification: "BLOCKER_FOR_LATER_STAGE",
      current_status: "not_assessed_dry_run",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path after final certification evidence exists."],
    },
    {
      artifact: "epic merged to origin/main",
      lifecycle_stage: lifecycleStage,
      classification: "REQUIRED_NOW",
      current_status: "requires_successful_merge_execution",
      is_blocker: false,
      required_at_stage: "ral4_merge_gate",
      notes: ["A completed RAL-4 merge execution must verify main after merge; pre-merge eligibility reports may still show this as pending."],
    },
    {
      artifact: "GitHub Release tag",
      lifecycle_stage: lifecycleStage,
      classification: "BLOCKER_FOR_LATER_STAGE",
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
      notes: ["Deployment is outside RAL-4 merge eligibility."],
    },
  ];
}

function buildReport(args) {
  const generatedAt = new Date().toISOString();
  const currentBranch = git(["branch", "--show-current"]) || "";
  const repo = repoSlugFromOrigin();
  const blockers = [];
  const warnings = [];
  const metadata = epicMetadata(args.epicId, blockers);
  const sourceBranch = metadata.sourceBranch;
  const targetBranch = metadata.targetBranch;

  if (currentBranch && currentBranch !== sourceBranch) {
    blockers.push(`Current branch is ${currentBranch}, expected ${sourceBranch}.`);
  }

  const localEvidence = inspectLocalEvidence(args.epicId, blockers, warnings);
  const prResult = findPr({ repo, prInput: args.pr, sourceBranch, targetBranch, blockers, warnings });
  const pr = inspectPrIdentity({ prResult, prInput: args.pr, sourceBranch, targetBranch, blockers });
  const branchProtection = inspectBranchProtection({ repo, targetBranch, blockers });
  const requiredChecks = inspectRequiredChecks({
    pr: prResult.data,
    requiredContexts: branchProtection.required_contexts,
    blockers,
    warnings,
  });
  const remoteCodexGate = inspectRemoteCodexGate({
    requiredContexts: branchProtection.required_contexts,
    requiredChecks,
    blockers,
    warnings,
  });
  const reviewEvidence = inspectReviewEvidence({
    pr: prResult.data,
    branchProtection,
    blockers,
    warnings,
  });

  let eligibilityStatus = "not_proven";
  let reason = "Merge eligibility cannot be proven unless PR identity, branch protection, required checks, remote Codex gate, reviews, and local evidence are all verified.";
  if (blockers.length > 0) {
    eligibilityStatus = "not_eligible";
    reason = `${blockers.length} blocker(s) prevent proving merge eligibility.`;
  } else if (
    pr.status === "present" &&
    branchProtection.status === "verified" &&
    localEvidence.blocker_count === 0
  ) {
    eligibilityStatus = "eligible";
    reason = "All inspected RAL-4 dry-run merge eligibility evidence passed. This does not perform or authorize a merge by itself.";
  }

  return {
    report_id: `ral4-merge-eligibility-${args.epicId}-${git(["rev-parse", "--short", "HEAD"]) || "unknown"}`,
    generated_at: generatedAt,
    epic_id: args.epicId,
    lifecycle_stage: lifecycleStage,
    ral: "RAL-4",
    dry_run: true,
    source_branch: sourceBranch,
    target_branch: targetBranch,
    target_version: metadata.targetVersion,
    repository: repo || null,
    pr,
    local_evidence: localEvidence,
    branch_protection: branchProtection,
    required_checks: requiredChecks,
    remote_codex_gate: remoteCodexGate,
    review_evidence: reviewEvidence,
    artifact_classifications: releaseArtifactClassifications(args.epicId),
    eligibility: {
      status: eligibilityStatus,
      merge_eligible: eligibilityStatus === "eligible",
      reason,
    },
    blockers,
    warnings,
    forbidden_actions: [
      "merge",
      "push",
      "update PR",
      "dispatch final certification workflow",
      "store final release certificate",
      "create tag",
      "create GitHub Release",
      "deploy",
      "production or native release",
      "read secrets",
      "read .env.local",
      "change branch protection",
    ],
    remote_actions_performed: false,
    secrets_accessed: false,
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.epicId) {
    fail("--epic is required.");
  }

  const report = buildReport(args);
  if (args.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`RAL-4 merge eligibility: ${report.eligibility.status}`);
    console.log(report.eligibility.reason);
    if (report.blockers.length > 0) {
      console.log("\nBlockers:");
      for (const blocker of report.blockers) console.log(`- ${blocker}`);
    }
    if (report.warnings.length > 0) {
      console.log("\nWarnings:");
      for (const warning of report.warnings) console.log(`- ${warning}`);
    }
  }

  process.exit(0);
}

main();
