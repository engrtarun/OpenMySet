<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">The Foundation Behind Every Project.</p>
<p align="center">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/engrtarun/OpenMySet?style=flat-square&label=license" /></a>
  <a href="https://github.com/engrtarun/OpenMySet/actions/workflows/issue-label-gate.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenMySet/issue-label-gate.yml?style=flat-square" /></a>
  <a href="package.json"><img alt="Node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
</p>

---

### Installation

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> Existing files are kept unless you pass `--force`. `AGENTS.md` and `.github/copilot-instructions.md` are merged between the `issue-first-workflow` markers, so project-specific instructions stay intact.

After the workflow lands on `main`, finish setup from the project root:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### What's included

- **Issue forms and PR template** — structured Bug / Feature / Task intake with blank issues disabled.
- **Required `Issue & label gate`** — checks the linked open issue, its type, a milestone, valid label facets, and the 8-label limit.
- **Setup scripts** — `apply-workflow.mjs` syncs the kit into any repo; `sync-labels.mjs` and `setup-ruleset.mjs` finish the job with `gh`.
- **Agent skills** — `github-issues`, `conventional-branch`, and `commit-message-storyteller` under [`.opencode/skill/`](.opencode/skill/README.md).

### Agents

Coding agents start with [`AGENTS.md`](AGENTS.md), the mandatory "no issue, no work" contract. `apply-workflow.mjs` injects it into any adopting project alongside the repo-local skills for issue tracking, branch naming, and commit storytelling.

### Documentation

For the full contract, label policy, CLI examples, gate rules, and ruleset setup, [**head over to the workflow docs**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Contributing

If you're interested in contributing to OpenMySet, please read our [contributing docs](./CONTRIBUTING.md) before submitting a pull request. Run `npm test` and `npm run check` (Node 22+) before you push.

---

**Join our community** [Instagram](https://instagram.com/engrtarundilwal) | [X.com](https://twitter.com/engrtarundilwal) | [LinkedIn](https://www.linkedin.com/company/engrtarundilwal/) | [YouTube](https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA) | [WhatsApp](https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i)
