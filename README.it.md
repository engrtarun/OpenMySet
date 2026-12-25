<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">Le fondamenta dietro ogni progetto.</p>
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

### Installazione

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> I file esistenti vengono mantenuti a meno che tu non passi `--force`. `AGENTS.md` e `.github/copilot-instructions.md` vengono uniti tra i marker `issue-first-workflow`, così le istruzioni specifiche del progetto restano intatte.

Dopo che il workflow è arrivato su `main`, completa la configurazione dalla root del progetto:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### Cosa include

- **Moduli Issue e template PR** — acquisizione strutturata di Bug / Feature / Task con issue vuote disabilitate.
- **`Issue & label gate` obbligatorio** — verifica l'issue aperta collegata, il tipo, una milestone, facet di label valide e il limite di 8 label.
- **Script di configurazione** — `apply-workflow.mjs` sincronizza il kit in qualsiasi repo; `sync-labels.mjs` e `setup-ruleset.mjs` completano la configurazione con `gh`.
- **Skill per agenti** — `github-issues`, `conventional-branch` e `commit-message-storyteller` in [`.opencode/skill/`](.opencode/skill/README.md).

### Agenti

Gli agenti di coding partono da [`AGENTS.md`](AGENTS.md), il contratto obbligatorio “no issue, no work”. `apply-workflow.mjs` lo inietta in ogni progetto che adotta il kit insieme alle skill locali del repo per tracciamento issue, nomi dei branch e narrazione dei commit.

### Documentazione

Per il contratto completo, la policy delle label, esempi CLI, regole del gate e configurazione del ruleset, [**vai alla documentazione del workflow**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Contribuire

Se vuoi contribuire a OpenMySet, leggi la nostra [guida per contribuire](./CONTRIBUTING.md) prima di inviare una pull request. Esegui `npm test` e `npm run check` (Node 22+) prima di fare push.

---

<p align="center">
  <strong>Unisciti alla nostra community</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
