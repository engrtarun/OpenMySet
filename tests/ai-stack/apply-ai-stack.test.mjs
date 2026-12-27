import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  AI_STACK_SKILLS,
  BEGIN_MARKER,
  END_MARKER,
  applyAiStack,
  mergeGitignore,
  parseArgs,
  upsertManagedBlock,
} from "../../scripts/apply-ai-stack.mjs";

async function makeTempDir() {
  return mkdtemp(path.join(os.tmpdir(), "oms-ai-stack-"));
}

test("parseArgs reads target and flags", () => {
  assert.deepEqual(parseArgs(["--target", "../repo", "--force", "--dry-run"]), {
    target: "../repo",
    force: true,
    dryRun: true,
    help: false,
  });
  assert.throws(() => parseArgs(["--nope"]), /Unknown argument/);
});

test("upsertManagedBlock appends once and stays idempotent", () => {
  const block = `${BEGIN_MARKER}\n## Stack\nrule\n${END_MARKER}`;
  const first = upsertManagedBlock("# Project\n\nExisting rules.\n", block);
  assert.equal(first.status, "appended");
  assert.match(first.content, /Existing rules\.\n\n<!-- BEGIN:ai-usage-stack -->/);
  assert.equal(first.content.endsWith(`${END_MARKER}\n`), true);

  const second = upsertManagedBlock(first.content, block);
  assert.equal(second.status, "unchanged");
  assert.equal(second.content, first.content);

  const updated = upsertManagedBlock(
    first.content,
    `${BEGIN_MARKER}\n## Stack\nnew rule\n${END_MARKER}`,
  );
  assert.equal(updated.status, "updated");
  assert.match(updated.content, /new rule/);
  assert.doesNotMatch(updated.content, /\nrule\n/);
  assert.match(updated.content, /# Project\n\nExisting rules\./);
});

test("upsertManagedBlock replaces a block that sits between project content", () => {
  const body = [
    "# Top",
    "",
    BEGIN_MARKER,
    "old",
    END_MARKER,
    "",
    "## Tail",
    "",
  ].join("\n");
  const result = upsertManagedBlock(
    body,
    `${BEGIN_MARKER}\nnew\n${END_MARKER}`,
  );
  assert.equal(result.status, "updated");
  assert.equal(
    result.content,
    ["# Top", "", BEGIN_MARKER, "new", END_MARKER, "", "## Tail", ""].join("\n"),
  );
});

test("mergeGitignore adds only missing patterns and is idempotent", () => {
  const first = mergeGitignore("node_modules/\n", [".codegraph/", ".bili/"]);
  assert.deepEqual(first.added, [".codegraph/", ".bili/"]);
  assert.equal(first.content, "node_modules/\n.codegraph/\n.bili/\n");

  const second = mergeGitignore(first.content, [".codegraph/", ".bili/"]);
  assert.deepEqual(second.added, []);
  assert.equal(second.content, first.content);

  const empty = mergeGitignore("", [".codegraph/"]);
  assert.equal(empty.content, ".codegraph/\n");
});

test("applyAiStack writes guide, skills, AGENTS block and .gitignore", async () => {
  const dir = await makeTempDir();
  try {
    await writeFile(path.join(dir, "AGENTS.md"), "# Repo rules\n\nKeep me.\n");
    await writeFile(path.join(dir, ".gitignore"), "dist/\n");
    const summary = await applyAiStack({ target: dir });

    assert.deepEqual(summary.created.includes("AGENTS.md"), false);
    assert.deepEqual(summary.appended, ["AGENTS.md"]);
    assert.deepEqual(summary.created.includes("docs/AI_USAGE_OPTIMIZATION.md"), true);
    assert.deepEqual(summary.gitignoreAdded, [".codegraph/"]);
    for (const skill of AI_STACK_SKILLS) {
      const skillFile = path.join(dir, ".opencode", "skill", skill, "SKILL.md");
      const content = await readFile(skillFile, "utf8");
      assert.ok(content.length > 0, `${skill} SKILL.md should exist`);
    }
    const agents = await readFile(path.join(dir, "AGENTS.md"), "utf8");
    assert.match(agents, /# Repo rules\n\nKeep me\./);
    assert.match(agents, /<!-- BEGIN:ai-usage-stack -->/);
    assert.match(agents, /<!-- END:ai-usage-stack -->/);
    assert.match(await readFile(path.join(dir, ".gitignore"), "utf8"), /^dist\/\n\.codegraph\/\n$/);

    const second = await applyAiStack({ target: dir });
    assert.equal(second.appended.length, 0);
    assert.equal(second.created.length, 0);
    assert.equal(second.updated.length, 0);
    assert.equal(second.unchanged.includes("AGENTS.md"), true);
    assert.equal(second.unchanged.includes(".gitignore"), true);
    assert.ok(second.skipped.includes("docs/AI_USAGE_OPTIMIZATION.md"));
    assert.ok(second.skipped.includes(".opencode/skill/ponytail/SKILL.md"));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("applyAiStack creates AGENTS.md when missing and force overwrites files", async () => {
  const dir = await makeTempDir();
  try {
    await mkdir(path.join(dir, ".opencode", "skill", "ponytail"), { recursive: true });
    await writeFile(
      path.join(dir, ".opencode", "skill", "ponytail", "SKILL.md"),
      "local edit\n",
    );
    const dry = await applyAiStack({ target: dir, dryRun: true });
    assert.equal(dry.created.includes("AGENTS.md"), true);
    assert.equal(dry.created.includes(".gitignore"), true);
    assert.equal(dry.skipped.includes(".opencode/skill/ponytail/SKILL.md"), true);
    await assert.rejects(() => readFile(path.join(dir, "AGENTS.md"), "utf8"));

    const forced = await applyAiStack({ target: dir, force: true });
    assert.equal(forced.updated.includes(".opencode/skill/ponytail/SKILL.md"), true);
    assert.match(await readFile(path.join(dir, "AGENTS.md"), "utf8"), /^<!-- BEGIN:ai-usage-stack -->/);
    assert.match(
      await readFile(path.join(dir, ".opencode", "skill", "ponytail", "SKILL.md"), "utf8"),
      /name: ponytail/,
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
