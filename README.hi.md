<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">हर प्रोजेक्ट की नींव।</p>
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

### इंस्टॉलेशन

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> मौजूदा फ़ाइलें तब तक नहीं बदलतीं जब तक आप `--force` पास न करें। `AGENTS.md` और `.github/copilot-instructions.md` को `issue-first-workflow` मार्करों के बीच merge किया जाता है, ताकि प्रोजेक्ट-विशिष्ट निर्देश वैसे ही बने रहें।

workflow के `main` पर आने के बाद, प्रोजेक्ट रूट से setup पूरा करें:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### इसमें क्या शामिल है

- **Issue forms और PR template** — blank issues disabled के साथ structured Bug / Feature / Task intake।
- **Required `Issue & label gate`** — linked open issue, उसके type, milestone, valid label facets और 8-label limit की जाँच करता है।
- **Setup scripts** — `apply-workflow.mjs` किसी भी repo में kit sync करता है; `sync-labels.mjs` और `setup-ruleset.mjs` `gh` की मदद से setup पूरा करते हैं।
- **Agent skills** — [`.opencode/skill/`](.opencode/skill/README.md) के अंदर `github-issues`, `conventional-branch`, और `commit-message-storyteller`।

### एजेंट्स

Coding agents की शुरुआत [`AGENTS.md`](AGENTS.md) से करते हैं, जो अनिवार्य “no issue, no work” contract है। `apply-workflow.mjs` इसे हर adopting project में inject करता है, साथ ही issue tracking, branch naming और commit storytelling के repo-local skills भी।

### डॉक्युमेंटेशन

पूरे contract, label policy, CLI examples, gate rules और ruleset setup के लिए, [**workflow docs पर जाएँ**](docs/GITHUB_ISSUES_WORKFLOW.md)।

### कंट्रीब्यूशन

अगर आप OpenMySet में योगदान देना चाहते हैं, तो pull request भेजने से पहले हमारा [contributing docs](./CONTRIBUTING.md) पढ़ें। Push करने से पहले `npm test` और `npm run check` (Node 22+) ज़रूर चलाएँ।

---

<p align="center">
  <strong>हमारी कम्युनिटी से जुड़ें</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
