<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">প্রতিটি প্রজেক্টের পেছনের ভিত্তি।</p>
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

### ইনস্টলেশন

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> `--force` না দিলে বিদ্যমান ফাইলগুলো অপরিবর্তিত থাকে। `AGENTS.md` এবং `.github/copilot-instructions.md` `issue-first-workflow` মার্কারগুলোর মধ্যে মার্জ করা হয়, তাই প্রজেক্ট-নির্দিষ্ট নির্দেশনা অটুট থাকে।

workflow `main`-এ আসার পর প্রজেক্ট রুট থেকে সেটআপ সম্পন্ন করুন:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### কী কী আছে

- **Issue ফর্ম ও PR টেমপ্লেট** — ফাঁকা issue নিষ্ক্রিয় রেখে কাঠামোবদ্ধ Bug / Feature / Task গ্রহণ।
- **আবশ্যক `Issue & label gate`** — সংযুক্ত খোলা issue, তার type, milestone, বৈধ label facet এবং ৮টি label-এর সীমা যাচাই করে।
- **সেটআপ স্ক্রিপ্ট** — `apply-workflow.mjs` যেকোনো repo-তে kit সিঙ্ক করে; `sync-labels.mjs` ও `setup-ruleset.mjs` `gh` দিয়ে সেটআপ শেষ করে।
- **এজেন্ট স্কিল** — [`.opencode/skill/`](.opencode/skill/README.md)-এর অধীনে `github-issues`, `conventional-branch` এবং `commit-message-storyteller`।

### এজেন্ট

কোডিং এজেন্টরা শুরু করে [`AGENTS.md`](AGENTS.md) দিয়ে, যা বাধ্যতামূলক “no issue, no work” চুক্তি। `apply-workflow.mjs` এটি যেকোনো adopting প্রজেক্টে ইনজেক্ট করে, সঙ্গে issue ট্র্যাকিং, branch নামকরণ ও commit storytelling-এর repo-local স্কিল।

### ডকুমেন্টেশন

সম্পূর্ণ চুক্তি, label নীতি, CLI উদাহরণ, gate নিয়ম ও ruleset সেটআপের জন্য [**workflow ডকুমেন্টেশনে যান**](docs/GITHUB_ISSUES_WORKFLOW.md)।

### কন্ট্রিবিউশন

আপনি OpenMySet-এ অবদান রাখতে চাইলে pull request পাঠানোর আগে আমাদের [contributing ডকুমেন্টেশন](./CONTRIBUTING.md) পড়ুন। push করার আগে `npm test` ও `npm run check` (Node 22+) চালান।

---

<p align="center">
  <strong>আমাদের কমিউনিটিতে যোগ দিন</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
