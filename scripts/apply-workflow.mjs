#!/usr/bin/env node
/**
 * Copy or update the issue-first workflow kit into a target repository.
 *
 * Usage:
 *   node scripts/apply-workflow.mjs --target <dir> [--repo owner/repo] [--force]
 *
 * - `--repo` defaults to the GitHub slug parsed from the target's origin remote.
 * - Existing files are skipped unless `--force` is passed.
 * - `AGENTS.md` and `.github/copilot-instructions.md` use managed markers:
 *   when the target already has those files, only the marker block is
 *   appended/replaced so project-specific instructions are preserved.
 */
import { execFileSync } from "node:child_process";
import { constants as fsConstants } from "node:fs";
import {
  access,
  mkdir,
  readFile,
  readdir,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KIT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const BEGIN_MARKER = "<!-- BEGIN:issue-first-workflow -->";
const END_MARKER = "<!-- END:issue-first-workflow -->";

const MARKER_FILES = ["AGENTS.md", ".github/copilot-instructions.md"];
const KIT_FILES = [
  "CONTRIBUTING.md",
  ".github/ISSUE_TEMPLATE/bug.yml",
  ".github/ISSUE_TEMPLATE/config.yml",
  ".github/ISSUE_TEMPLATE/feature.yml",
  ".github/ISSUE_TEMPLATE/task.yml",
  ".github/pull_request_template.md",
  ".github/scripts/validate-pr-governance.mjs",
  ".github/workflows/issue-label-gate.yml",
  "docs/GITHUB_ISSUES_WORKFLOW.md",
  "config/labels.json",
  "scripts/sync-labels.mjs",
  "scripts/setup-ruleset.mjs",
  "tests/issue-workflow/pr-governance.test.mjs",
];

function parseArgs(argv) {
  const options = { target: "", repo: "", force: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--target") {
      options.target = argv[++i] || "";
    } else if (arg === "--repo") {
      options.repo = argv[++i] || "";
    } else if (arg === "--force") {
      options.force = true;
    } else if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

async function exists(filePath) {
  try {
    await access(filePath, fsConstants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function inferRepoFromGit(target) {
  try {
    const remote = execFileSync(
      "git",
      ["-C", target, "remote", "get-url", "origin"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    ).trim();
    const cleaned = remote.replace(/\.git$/i, "").replace(/\/$/, "");
    const match = cleaned.match(/github\.com[:/]([^/\s]+\/[^/\s]+)$/i);
    return match ? match[1] : "";
  } catch {
    return "";
  }
}

function resolveRepo(explicitRepo, target) {
  let repo = explicitRepo.trim() || inferRepoFromGit(target);
  if (!repo) {
    throw new Error(
      "Could not infer GitHub repository from origin remote. Pass --repo owner/repo.",
    );
  }
  if (!/^[^/\s]+\/[^/\s]+$/.test(repo)) {
    throw new Error(`Repository must be in owner/repo form; got "${repo}".`);
  }
  return repo;
}

async function walkFiles(root, relativeDir = "") {
  const result = [];
  const absoluteDir = path.join(root, relativeDir);
  const entries = await readdir(absoluteDir, { withFileTypes: true });
  for (const entry of entries) {
    const relativePath = path.posix.join(relativeDir, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await walkFiles(root, relativePath)));
    } else if (entry.isFile()) {
      result.push(relativePath);
    }
  }
  return result;
}

function substituteRepo(content, repo) {
  return content.replaceAll("engrtarun/OpenMySet", repo);
}

async function writeManagedMarkerFile(relativePath, target, repo, summary) {
  const source = substituteRepo(
    await readFile(path.join(KIT_ROOT, relativePath), "utf8"),
    repo,
  );
  const destination = path.join(target, relativePath);
  await mkdir(path.dirname(destination), { recursive: true });

  if (!(await exists(destination))) {
    await writeFile(destination, source, "utf8");
    summary.created.push(relativePath);
    return;
  }

  const current = await readFile(destination, "utf8");
  const begin = current.indexOf(BEGIN_MARKER);
  const end = current.indexOf(END_MARKER);
  if (begin !== -1 && end > begin) {
    const updated =
      current.slice(0, begin) +
      source.trimEnd() +
      current.slice(end + END_MARKER.length);
    if (updated === current) {
      summary.unchanged.push(relativePath);
    } else {
      await writeFile(destination, updated, "utf8");
      summary.updated.push(relativePath);
    }
    return;
  }

  const updated = `${current.trimEnd()}\n\n${source.trimEnd()}\n`;
  await writeFile(destination, updated, "utf8");
  summary.appended.push(relativePath);
}

async function copyManagedFile(relativePath, target, repo, force) {
  const destination = path.join(target, relativePath);
  const existed = await exists(destination);
  if (existed && !force) return "skipped";
  await mkdir(path.dirname(destination), { recursive: true });
  const sourceText = await readFile(path.join(KIT_ROOT, relativePath), "utf8");
  await writeFile(destination, substituteRepo(sourceText, repo), "utf8");
  return existed ? "updated" : "created";
}

async function copySkillTree(target, repo, force, summary) {
  const relativeRoot = ".opencode/skill";
  const files = await walkFiles(path.join(KIT_ROOT, relativeRoot));
  for (const relativeFile of files) {
    const relativePath = path.posix.join(relativeRoot, relativeFile);
    const destination = path.join(target, relativePath);
    const existed = await exists(destination);
    if (existed && !force) {
      summary.skipped.push(relativePath);
      continue;
    }
    await mkdir(path.dirname(destination), { recursive: true });
    const content = await readFile(path.join(KIT_ROOT, relativePath), "utf8");
    await writeFile(destination, substituteRepo(content, repo), "utf8");
    (existed ? summary.updated : summary.created).push(relativePath);
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(
      "Usage: node scripts/apply-workflow.mjs --target <dir> [--repo owner/repo] [--force]",
    );
    return;
  }
  if (!options.target) {
    throw new Error("--target <dir> is required.");
  }
  const target = path.resolve(options.target);
  if (!(await exists(target)) || !(await stat(target)).isDirectory()) {
    throw new Error(`Target directory does not exist: ${target}`);
  }
  const repo = resolveRepo(options.repo, target);
  const summary = {
    created: [],
    updated: [],
    appended: [],
    unchanged: [],
    skipped: [],
  };

  for (const markerFile of MARKER_FILES) {
    await writeManagedMarkerFile(markerFile, target, repo, summary);
  }

  for (const relativePath of KIT_FILES) {
    const status = await copyManagedFile(
      relativePath,
      target,
      repo,
      options.force,
    );
    summary[status].push(relativePath);
  }

  await copySkillTree(target, repo, options.force, summary);

  console.log(`Applied issue-first workflow kit to ${target}`);
  console.log(`Repository slug: ${repo}`);
  const printList = (label, items) => {
    if (!items.length) return;
    console.log(`\n${label} (${items.length}):`);
    for (const item of items) console.log(`  - ${item}`);
  };
  printList("Created", summary.created);
  printList("Updated", summary.updated);
  printList("Appended managed block", summary.appended);
  printList("Unchanged", summary.unchanged);
  printList("Skipped (use --force to overwrite)", summary.skipped);

  console.log("\nNext steps:");
  console.log(`  1. Review the diff (especially AGENTS.md and CONTRIBUTING.md).`);
  console.log(
    `  2. In the project: node scripts/sync-labels.mjs --repo ${repo}`,
  );
  console.log(
    "  3. Ensure GitHub issue types Bug/Feature/Task are enabled and create a milestone.",
  );
  console.log(
    "  4. Commit the workflow on a tracked issue branch and open a PR.",
  );
  console.log(
    `  5. After merge: node scripts/setup-ruleset.mjs --repo ${repo}`,
  );
}

main().catch((error) => {
  console.error(`apply-workflow failed: ${error.message}`);
  process.exitCode = 1;
});
