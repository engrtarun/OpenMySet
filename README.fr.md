<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">Le socle derrière chaque projet.</p>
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
> Les fichiers existants sont conservés sauf si vous passez `--force`. `AGENTS.md` et `.github/copilot-instructions.md` sont fusionnés entre les marqueurs `issue-first-workflow`, afin que les instructions propres au projet restent intactes.

Une fois le workflow arrivé sur `main`, terminez la configuration depuis la racine du projet :

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### Contenu

- **Formulaires d'issue et modèle de PR** — saisie structurée Bug / Feature / Task avec les issues vierges désactivées.
- **`Issue & label gate` obligatoire** — vérifie l'issue ouverte liée, son type, un jalon, des facettes de labels valides et la limite de 8 labels.
- **Scripts de configuration** — `apply-workflow.mjs` synchronise le kit dans n'importe quel dépôt ; `sync-labels.mjs` et `setup-ruleset.mjs` terminent la configuration avec `gh`.
- **Skills d'agents** — `github-issues`, `conventional-branch` et `commit-message-storyteller` dans [`.opencode/skill/`](.opencode/skill/README.md).

### Agents

Les agents de code commencent par [`AGENTS.md`](AGENTS.md), le contrat obligatoire « no issue, no work ». `apply-workflow.mjs` l'injecte dans tout projet adoptant avec les skills locales du dépôt pour le suivi des issues, le nommage des branches et la narration des commits.

### Documentation

Pour le contrat complet, la politique de labels, des exemples CLI, les règles du gate et la configuration du ruleset, [**consultez la documentation du workflow**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Contribuer

Si vous souhaitez contribuer à OpenMySet, lisez notre [guide de contribution](./CONTRIBUTING.md) avant d'ouvrir une pull request. Exécutez `npm test` et `npm run check` (Node 22+) avant de pousser.

---

<p align="center">
  <strong>Rejoignez notre communauté</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
