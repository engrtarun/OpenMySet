<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">Los cimientos detrás de cada proyecto.</p>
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

### Instalación

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> Los archivos existentes se conservan a menos que pases `--force`. `AGENTS.md` y `.github/copilot-instructions.md` se fusionan entre los marcadores `issue-first-workflow`, para que las instrucciones específicas del proyecto sigan intactas.

Cuando el workflow llegue a `main`, completa la configuración desde la raíz del proyecto:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### Qué incluye

- **Formularios de Issue y plantilla de PR** — captura estructurada de Bug / Feature / Task con los issues en blanco deshabilitados.
- **`Issue & label gate` obligatorio** — comprueba el issue abierto vinculado, su tipo, un hito, facetas de etiquetas válidas y el límite de 8 etiquetas.
- **Scripts de configuración** — `apply-workflow.mjs` sincroniza el kit en cualquier repo; `sync-labels.mjs` y `setup-ruleset.mjs` terminan la configuración con `gh`.
- **Skills para agentes** — `github-issues`, `conventional-branch` y `commit-message-storyteller` en [`.opencode/skill/`](.opencode/skill/README.md).

### Agentes

Los agentes de programación empiezan con [`AGENTS.md`](AGENTS.md), el contrato obligatorio “no issue, no work”. `apply-workflow.mjs` lo inyecta en cualquier proyecto adoptante junto con las skills locales del repo para seguimiento de issues, nombres de ramas y narrativa de commits.

### Documentación

Para ver el contrato completo, la política de etiquetas, ejemplos de CLI, reglas del gate y configuración del ruleset, [**visita la documentación del workflow**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Contribuir

Si te interesa contribuir a OpenMySet, lee nuestra [guía de contribución](./CONTRIBUTING.md) antes de enviar un pull request. Ejecuta `npm test` y `npm run check` (Node 22+) antes de hacer push.

---

<p align="center">
  <strong>Únete a nuestra comunidad</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
