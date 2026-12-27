#!/usr/bin/env node
/**
 * Apply the OpenMySet AI usage optimization stack to a target repository.
 *
 * Usage:
 *   node scripts/apply-ai-stack.mjs --target <dir> [--force] [--dry-run]
 *
 * - Copies `docs/AI_USAGE_OPTIMIZATION.md` when missing (or `--force`).
 * - Copies the repo-local skills `ponytail`, `caveman` and `ai-usage-stack`
 *   into `<target>/.opencode/skill/` (existing files are skipped unless
 *   `--force`).
 * - Appends or replaces the managed `ai-usage-stack` marker block in
 *   `AGENTS.md`, preserving project-specific instructions around it.
 * - Adds the tool-state patterns from `ai-stack/gitignore.txt` to `.gitignore`.
 */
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
import { fileURLToPath, pathToFileURL } from "node:url";

const KIT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

export const BEGIN_MARKER = "<!-- BEGIN:ai-usage-stack -->";
export const END_MARKER = "<!-- END:ai-usage-stack -->";

export const AI_STACK_SKILLS = ["ponytail", "caveman", "ai-usage-stack"];
const AGENTS_BLOCK_SOURCE = "ai-stack/AGENTS.md";
const GITIGNORE_SOURCE = "ai-stack/gitignore.txt";
const GUIDE_SOURCE = "docs/AI_USAGE_OPTIMIZATION.md";
const SKILL_ROOT = ".opencode/skill";

export function parseArgs(argv) {
  const options = { target: "", force: false, dryRun: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--target") {
      options.target = argv[++i] || "";
    } else if (arg === "--force") {
      options.force = true;
    } else if (arg === "--dry-run") {
      options.dryRun = true;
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

/**
 * Insert, replace or keep the managed block inside an existing file body.
 * Pure helper so it can be unit-tested without touching disk.
 */
export function upsertManagedBlock(
  current,
  block,
  beginMarker = BEGIN_MARKER,
  endMarker = END_MARKER,
) {
  const trimmedBlock = block.trimEnd();
  const text = current || "";
  const begin = text.indexOf(beginMarker);
  const end = text.indexOf(endMarker);
  if (begin !== -1 && end > begin) {
    const updated =
      text.slice(0, begin) +
      trimmedBlock +
      text.slice(end + endMarker.length);
    if (updated === text) {
      return { content: text, status: "unchanged" };
    }
    return { content: updated, status: "updated" };
  }
  if (!text.trim()) {
    return { content: `${trimmedBlock}\n`, status: "created" };
  }
  return {
    content: `${text.trimEnd()}\n\n${trimmedBlock}\n`,
    status: "appended",
  };
}

/** Append missing ignore patterns, keeping existing lines untouched. */
export function mergeGitignore(current, patterns) {
  const text = current || "";
  const existing = new Set(
    text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
  );
  const missing = patterns.filter((pattern) => !existing.has(pattern));
  if (missing.length === 0) {
    return { content: text, added: [] };
  }
  const prefix = !text.trim() ? "" : text.endsWith("\n") ? text : `${text}\n`;
  return {
    content: `${prefix}${missing.join("\n")}\n`,
    added: missing,
  };
}

export async function applyAiStack({ target, force = false, dryRun = false }) {
  const resolvedTarget = path.resolve(target);
  if (!(await exists(resolvedTarget)) || !(await stat(resolvedTarget)).isDirectory()) {
    throw new Error(`Target directory does not exist: ${resolvedTarget}`);
  }

  const summary = {
    created: [],
    updated: [],
    appended: [],
    unchanged: [],
    skipped: [],
    gitignoreAdded: [],
    dryRun,
  };

  // 1. Guide document.
  const guideSource = path.join(KIT_ROOT, GUIDE_SOURCE);
  const guideDest = path.join(resolvedTarget, GUIDE_SOURCE);
  const guideExists = await exists(guideDest);
  if (guideExists && !force) {
    summary.skipped.push(GUIDE_SOURCE);
  } else {
    if (!dryRun) {
      await mkdir(path.dirname(guideDest), { recursive: true });
      await writeFile(guideDest, await readFile(guideSource, "utf8"), "utf8");
    }
    (guideExists ? summary.updated : summary.created).push(GUIDE_SOURCE);
  }

  // 2. Repo-local skills.
  for (const skill of AI_STACK_SKILLS) {
    const sourceRoot = path.join(KIT_ROOT, SKILL_ROOT, skill);
    const files = await walkFiles(sourceRoot);
    for (const relativeFile of files) {
      const relativePath = path.posix.join(SKILL_ROOT, skill, relativeFile);
      const destination = path.join(resolvedTarget, relativePath);
      const existed = await exists(destination);
      if (existed && !force) {
        summary.skipped.push(relativePath);
        continue;
      }
      if (!dryRun) {
        await mkdir(path.dirname(destination), { recursive: true });
        await writeFile(
          destination,
          await readFile(path.join(sourceRoot, relativeFile), "utf8"),
          "utf8",
        );
      }
      (existed ? summary.updated : summary.created).push(relativePath);
    }
  }

  // 3. Managed AGENTS.md block.
  const block = await readFile(path.join(KIT_ROOT, AGENTS_BLOCK_SOURCE), "utf8");
  const agentsDest = path.join(resolvedTarget, "AGENTS.md");
  const agentsCurrent = (await exists(agentsDest))
    ? await readFile(agentsDest, "utf8")
    : "";
  const agentsResult = upsertManagedBlock(agentsCurrent, block);
  if (agentsResult.status !== "unchanged" && !dryRun) {
    await writeFile(agentsDest, agentsResult.content, "utf8");
  }
  summary[agentsResult.status].push("AGENTS.md");

  // 4. .gitignore patterns.
  const patterns = (await readFile(path.join(KIT_ROOT, GITIGNORE_SOURCE), "utf8"))
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
  const ignoreDest = path.join(resolvedTarget, ".gitignore");
  const ignoreExisted = await exists(ignoreDest);
  const ignoreCurrent = ignoreExisted ? await readFile(ignoreDest, "utf8") : "";
  const ignoreResult = mergeGitignore(ignoreCurrent, patterns);
  if (ignoreResult.added.length > 0) {
    if (!dryRun) {
      await writeFile(ignoreDest, ignoreResult.content, "utf8");
    }
    summary.gitignoreAdded.push(...ignoreResult.added);
    (ignoreExisted ? summary.updated : summary.created).push(".gitignore");
  } else if (ignoreExisted) {
    summary.unchanged.push(".gitignore");
  } else {
    summary.skipped.push(".gitignore");
  }

  return summary;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(
      "Usage: node scripts/apply-ai-stack.mjs --target <dir> [--force] [--dry-run]",
    );
    return;
  }
  if (!options.target) {
    throw new Error("--target <dir> is required.");
  }
  const target = path.resolve(options.target);
  const summary = await applyAiStack({
    target,
    force: options.force,
    dryRun: options.dryRun,
  });
  console.log(
    `${options.dryRun ? "[dry-run] Would apply" : "Applied"} AI usage optimization stack to ${target}`,
  );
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
  printList("Added to .gitignore", summary.gitignoreAdded);

  console.log("\nNext steps:");
  console.log("  1. Review the diff (especially AGENTS.md and .gitignore).");
  console.log("  2. Commit on a tracked issue branch and open a PR.");
  console.log("  3. Machine-level OpenCode setup (once per machine):");
  console.log("     npm i -g @colbymchenry/codegraph");
  console.log("     codegraph install --target opencode --location global --yes");
  console.log("     codegraph init                                # inside each repo root");
  console.log("     winget install rtk-ai.rtk                     # or brew / install.sh");
  console.log("     rtk init -g --opencode");
  console.log("     npm i -g billion-context && bili plugin install opencode");
  console.log("     opencode plugin add @dietrichgebert/ponytail");
  console.log("     npx -y github:JuliusBrussee/caveman -- --only opencode");
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  main().catch((error) => {
    console.error(`apply-ai-stack failed: ${error.message}`);
    process.exitCode = 1;
  });
}
