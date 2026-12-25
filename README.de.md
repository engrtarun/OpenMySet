<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">Das Fundament hinter jedem Projekt.</p>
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
> Bestehende Dateien bleiben erhalten, sofern du nicht `--force` übergibst. `AGENTS.md` und `.github/copilot-instructions.md` werden zwischen den `issue-first-workflow`-Markern zusammengeführt, sodass projektspezifische Anweisungen erhalten bleiben.

Nachdem der Workflow auf `main` gelandet ist, schließt du das Setup im Projektstamm ab:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### Enthalten

- **Issue-Formulare und PR-Vorlage** — strukturierte Bug-/Feature-/Task-Eingabe mit deaktivierten leeren Issues.
- **Erforderliches `Issue & label gate`** — prüft das verknüpfte offene Issue, dessen Typ, einen Meilenstein, gültige Label-Facetten und das Limit von 8 Labels.
- **Setup-Skripte** — `apply-workflow.mjs` synchronisiert das Kit in jedes Repo; `sync-labels.mjs` und `setup-ruleset.mjs` schließen das Setup mit `gh` ab.
- **Agent-Skills** — `github-issues`, `conventional-branch` und `commit-message-storyteller` unter [`.opencode/skill/`](.opencode/skill/README.md).

### Agents

Coding-Agents beginnen mit [`AGENTS.md`](AGENTS.md), dem verpflichtenden “no issue, no work”-Vertrag. `apply-workflow.mjs` injiziert ihn in jedes übernehmende Projekt zusammen mit den repo-lokalen Skills für Issue-Tracking, Branch-Namen und Commit-Storytelling.

### Dokumentation

Den vollständigen Vertrag, die Label-Richtlinie, CLI-Beispiele, Gate-Regeln und die Ruleset-Einrichtung findest du in den [**Workflow-Dokumenten**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Mitwirken

Wenn du zu OpenMySet beitragen möchtest, lies bitte unsere [Beitragsdokumentation](./CONTRIBUTING.md), bevor du einen Pull Request einreichst. Führe vor dem Pushen `npm test` und `npm run check` (Node 22+) aus.

---

<p align="center">
  <strong>Schließe dich unserer Community an</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
