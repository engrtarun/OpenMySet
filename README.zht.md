<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">每個專案背後的基石。</p>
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

### 安裝

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> 除非傳入 `--force`，否則會保留現有檔案。`AGENTS.md` 與 `.github/copilot-instructions.md` 會在 `issue-first-workflow` 標記之間合併，因此專案專屬指示會保持不變。

工作流程合併到 `main` 後，在專案根目錄完成設定：

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### 包含內容

- **Issue 表單與 PR 範本** — 結構化的 Bug / Feature / Task 輸入，並停用空白 Issue。
- **必要的 `Issue & label gate`** — 檢查關聯的開放 Issue、其類型、里程碑、有效的標籤面向，以及 8 個標籤上限。
- **設定腳本** — `apply-workflow.mjs` 會將套件同步到任何儲存庫；`sync-labels.mjs` 與 `setup-ruleset.mjs` 透過 `gh` 完成設定。
- **Agent 技能** — [`.opencode/skill/`](.opencode/skill/README.md) 中的 `github-issues`、`conventional-branch` 與 `commit-message-storyteller`。

### Agents

編碼代理從 [`AGENTS.md`](AGENTS.md) 開始，這是強制性的 “no issue, no work” 約定。`apply-workflow.mjs` 會將其注入任何採用專案，並附帶用於 Issue 追蹤、分支命名與提交敘事的儲存庫本地技能。

### 文件

完整約定、標籤策略、CLI 範例、門禁規則與 ruleset 設定，請[**查看工作流程文件**](docs/GITHUB_ISSUES_WORKFLOW.md)。

### 貢獻

如果你有興趣為 OpenMySet 做出貢獻，請在提交 Pull Request 前閱讀我們的[貢獻指南](./CONTRIBUTING.md)。推送前請執行 `npm test` 與 `npm run check`（Node 22+）。

---

<p align="center">
  <strong>加入我們的社群</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
