<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">A base por trás de cada projeto.</p>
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

### Instalação

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> Os arquivos existentes são mantidos, a menos que você passe `--force`. `AGENTS.md` e `.github/copilot-instructions.md` são mesclados entre os marcadores `issue-first-workflow`, para que as instruções específicas do projeto permaneçam intactas.

Depois que o workflow chegar ao `main`, conclua a configuração na raiz do projeto:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### O que está incluído

- **Formulários de Issue e template de PR** — entrada estruturada de Bug / Feature / Task com issues em branco desabilitadas.
- **`Issue & label gate` obrigatório** — verifica a issue aberta vinculada, o tipo, um milestone, facets de labels válidas e o limite de 8 labels.
- **Scripts de configuração** — `apply-workflow.mjs` sincroniza o kit em qualquer repo; `sync-labels.mjs` e `setup-ruleset.mjs` concluem a configuração com `gh`.
- **Skills de agentes** — `github-issues`, `conventional-branch` e `commit-message-storyteller` em [`.opencode/skill/`](.opencode/skill/README.md).

### Agentes

Agentes de código começam pelo [`AGENTS.md`](AGENTS.md), o contrato obrigatório “no issue, no work”. O `apply-workflow.mjs` o injeta em qualquer projeto adotante junto com as skills locais do repo para rastreamento de issues, nomes de branches e narrativa de commits.

### Documentação

Para o contrato completo, política de labels, exemplos de CLI, regras do gate e configuração do ruleset, [**acesse a documentação do workflow**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Contribuição

Se você quiser contribuir com o OpenMySet, leia nosso [guia de contribuição](./CONTRIBUTING.md) antes de enviar um pull request. Execute `npm test` e `npm run check` (Node 22+) antes de fazer push.

---

<p align="center">
  <strong>Participe da nossa comunidade</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
