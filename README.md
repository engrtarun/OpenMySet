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

  <a href="https://github.com/engrtarun/OpenMySet/actions/workflows/readme-lint.yml"><img alt="README multi-language lint" src="https://img.shields.io/github/actions/workflow/status/engrtarun/OpenMySet/readme-lint.yml?style=flat-square&label=docs" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.hi.md">हिन्दी</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.gr.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a>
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
- **Agent skills** - `github-issues`, `conventional-branch`, and `commit-message-storyteller` under [`.opencode/skill/`](.opencode/skill/README.md).
- **AI usage optimization stack** - `apply-ai-stack.mjs` adds an `AGENTS.md` block, the `ponytail` / `caveman` / `ai-usage-stack` skills and `.gitignore` rules; setup notes for CodeGraph, RTK, Caveman, billion-context and Ponytail live in `docs/AI_USAGE_OPTIMIZATION.md`.

### Agents

Coding agents start with [`AGENTS.md`](AGENTS.md), the mandatory "no issue, no work" contract. `apply-workflow.mjs` injects it into any adopting project alongside the repo-local skills for issue tracking, branch naming, and commit storytelling.

### Documentation

For the full contract, label policy, CLI examples, gate rules, and ruleset setup, [**head over to the workflow docs**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Contributing

If you're interested in contributing to OpenMySet, please read our [contributing docs](./CONTRIBUTING.md) before submitting a pull request. Run `npm test` and `npm run check` (Node 22+) before you push.

---

<p align="center">
  <strong>Join our community</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
