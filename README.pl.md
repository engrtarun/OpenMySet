<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">Fundament każdego projektu.</p>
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

### Instalacja

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> Istniejące pliki są zachowywane, chyba że przekażesz `--force`. `AGENTS.md` i `.github/copilot-instructions.md` są scalane między znacznikami `issue-first-workflow`, więc instrukcje specyficzne dla projektu pozostają nienaruszone.

Gdy workflow trafi na `main`, dokończ konfigurację z katalogu głównego projektu:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### Co zawiera

- **Formularze Issue i szablon PR** — ustrukturyzowane zgłoszenia Bug / Feature / Task z wyłączonymi pustymi issue.
- **Wymagany `Issue & label gate`** — sprawdza powiązane otwarte issue, jego typ, milestone, poprawne wymiary etykiet i limit 8 etykiet.
- **Skrypty konfiguracyjne** — `apply-workflow.mjs` synchronizuje zestaw w dowolnym repozytorium; `sync-labels.mjs` i `setup-ruleset.mjs` kończą konfigurację przez `gh`.
- **Umiejętności agentów** — `github-issues`, `conventional-branch` i `commit-message-storyteller` w [`.opencode/skill/`](.opencode/skill/README.md).

### Agenci

Agenci kodujący zaczynają od [`AGENTS.md`](AGENTS.md), obowiązkowego kontraktu “no issue, no work”. `apply-workflow.mjs` wstrzykuje go do każdego wdrażającego projektu wraz z lokalnymi umiejętnościami repozytorium do śledzenia issue, nazewnictwa gałęzi i opowiadania commitów.

### Dokumentacja

Pełny kontrakt, politykę etykiet, przykłady CLI, zasady gate'a i konfigurację ruleset znajdziesz w [**dokumentacji workflow**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Współpraca

Jeśli chcesz przyczynić się do OpenMySet, przeczytaj nasz [przewodnik dla współtwórców](./CONTRIBUTING.md) przed wysłaniem pull requesta. Przed wypchnięciem zmian uruchom `npm test` i `npm run check` (Node 22+).

---

<p align="center">
  <strong>Dołącz do naszej społeczności</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
