<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">すべてのプロジェクトの土台。</p>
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

### インストール

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> `--force` を渡さない限り、既存のファイルは保持されます。`AGENTS.md` と `.github/copilot-instructions.md` は `issue-first-workflow` マーカーの間でマージされるため、プロジェクト固有の指示はそのまま残ります。

ワークフローが `main` に反映されたら、プロジェクトルートでセットアップを完了します:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### 含まれるもの

- **Issue フォームと PR テンプレート** — 空の Issue を無効化した、構造化された Bug / Feature / Task の受け付け。
- **必須の `Issue & label gate`** — リンクされたオープン Issue、そのタイプ、マイルストーン、有効なラベルのファセット、8 ラベル上限を検証します。
- **セットアップスクリプト** — `apply-workflow.mjs` は任意のリポジトリにキットを同期し、`sync-labels.mjs` と `setup-ruleset.mjs` が `gh` でセットアップを完了します。
- **エージェントスキル** — [`.opencode/skill/`](.opencode/skill/README.md) にある `github-issues`、`conventional-branch`、`commit-message-storyteller`。

### エージェント

コーディングエージェントは必須の “no issue, no work” 契約である [`AGENTS.md`](AGENTS.md) から始めます。`apply-workflow.mjs` はこれを Issue 追跡、ブランチ命名、コミットストーリーテリング用のリポジトリローカルなスキルと一緒に、導入先のプロジェクトへ注入します。

### ドキュメント

契約の全文、ラベルポリシー、CLI の例、ゲートのルール、ruleset のセットアップは [**ワークフロードキュメント**](docs/GITHUB_ISSUES_WORKFLOW.md) をご覧ください。

### コントリビュート

OpenMySet への貢献に興味がある方は、プルリクエストを送る前に[コントリビュートガイド](./CONTRIBUTING.md)をお読みください。プッシュする前に `npm test` と `npm run check`（Node 22+）を実行してください。

---

<p align="center">
  <strong>コミュニティに参加する</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
