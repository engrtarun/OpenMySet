# OpenMySet

Reusable **issue-first GitHub workflow kit** extracted and generalized from
`engrtarun/tott`. It gives new and existing projects the same enforcement:
tracked issues with a type, orthogonal label facets and a milestone; conventional
branches and commits; a narrative PR template; repo-local agent skills; and a
required **Issue & label gate** check driven by unit-tested code.

## What is included

| Path | Purpose |
| --- | --- |
| `AGENTS.md` | Mandatory agent contract: no issue, no work. Wrapped in markers for safe downstream injection. |
| `CONTRIBUTING.md` | Contributor quick start for the issue → branch → PR → evidence flow. |
| `docs/GITHUB_ISSUES_WORKFLOW.md` | Full contract, label policy, CLI examples, gate rules, ruleset setup. |
| `.github/ISSUE_TEMPLATE/` | Bug, Feature and Task forms; blank issues disabled. |
| `.github/pull_request_template.md` | Narrative PR template with issue, labels, verification and risk sections. |
| `.github/copilot-instructions.md` | Compact agent/Copilot rule block, wrapped in markers for safe updates. |
| `.github/workflows/issue-label-gate.yml` | Required PR check running the trusted base-branch validator. |
| `.github/scripts/validate-pr-governance.mjs` | Repo-agnostic validator used by the gate. |
| `.opencode/skill/` | MIT-attributed `github-issues`, `conventional-branch` and `commit-message-storyteller` skills. |
| `config/labels.json` | Generic label catalog (`type/*`, `area/*`, `status/*`, `priority/*`, `severity:*`, context labels). |
| `scripts/apply-workflow.mjs` | Copies/syncs the kit into any target repo. |
| `scripts/sync-labels.mjs` | Creates or updates the generic label catalog with `gh`. |
| `scripts/setup-ruleset.mjs` | Creates or updates the required-check branch ruleset with `gh`. |
| `tests/issue-workflow/pr-governance.test.mjs` | Unit tests for the validator. |

No application code, catalogs, media, runtime state or secrets from TOTT are
included.

## Use it in an upcoming project

### Existing project

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

- `--repo` is inferred from the target's `origin` remote when omitted.
- Existing files are left alone by default. Add `--force` to update the
  kit-owned templates/workflow/skills/docs/tests/scripts.
- `AGENTS.md` and `.github/copilot-instructions.md` are injected/updated between
  `<!-- BEGIN:issue-first-workflow -->` and
  `<!-- END:issue-first-workflow -->` markers, preserving project-specific
  instructions outside the block.
- The script prints next steps: sync labels, enable issue types (`Bug`,
  `Feature`, `Task`), create a milestone, commit on a branch, and open a tracked
  PR.

From the project root after syncing:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
# after the workflow is merged to main:
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### New project from scratch

Fork or clone OpenMySet as the starting point, or apply the kit as above right
after `git init`. If you fork/clone it, add OpenMySet as an upstream remote to
receive future kit improvements:

```bash
git remote add upstream https://github.com/engrtarun/OpenMySet.git
git fetch upstream
git merge upstream/main
```

If you use the apply script instead, treat OpenMySet as the upstream template
source and re-run `apply-workflow.mjs --force` after pulling the latest kit.

## Keep an adopting project up to date

1. `git -C OpenMySet pull --ff-only`
2. `node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --force`
3. Review the diff, run the validator tests (`node --test tests/issue-workflow/pr-governance.test.mjs` in the project), and ship the update through a tracked issue + PR.

The gate, validator, issue forms, PR template, skills and label catalog live in
this repo as the single source of truth, so improvements flow to every project
that syncs them.

## Verify this kit

Requires Node 22+ (Node 24 recommended) and the `gh` CLI for GitHub scripts.

```bash
npm test
npm run check
```

## How the gate behaves

The required **Issue & label gate** check fails a ready PR when it has no linked
open same-repository issue, the linked issue lacks a GitHub issue type, neither
the issue nor PR has a milestone, label facets are missing/invalid, or there are
more than 8 labels. Draft PRs are skipped until marked ready for review. See
[`docs/GITHUB_ISSUES_WORKFLOW.md`](docs/GITHUB_ISSUES_WORKFLOW.md) for details.
