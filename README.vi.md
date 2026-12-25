<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">Nền tảng phía sau mọi dự án.</p>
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

### Cài đặt

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> Các tệp hiện có được giữ nguyên trừ khi bạn truyền `--force`. `AGENTS.md` và `.github/copilot-instructions.md` được hợp nhất giữa các marker `issue-first-workflow`, để hướng dẫn riêng của dự án vẫn nguyên vẹn.

Sau khi workflow lên `main`, hoàn tất thiết lập từ thư mục gốc của dự án:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### Nội dung bao gồm

- **Biểu mẫu Issue và mẫu PR** — tiếp nhận Bug / Feature / Task có cấu trúc, tắt issue trống.
- **`Issue & label gate` bắt buộc** — kiểm tra issue đang mở được liên kết, loại issue, milestone, các khía cạnh nhãn hợp lệ và giới hạn 8 nhãn.
- **Script thiết lập** — `apply-workflow.mjs` đồng bộ bộ công cụ vào bất kỳ repo nào; `sync-labels.mjs` và `setup-ruleset.mjs` hoàn tất thiết lập bằng `gh`.
- **Kỹ năng cho agent** — `github-issues`, `conventional-branch` và `commit-message-storyteller` trong [`.opencode/skill/`](.opencode/skill/README.md).

### Agent

Các agent lập trình bắt đầu với [`AGENTS.md`](AGENTS.md), hợp đồng bắt buộc “no issue, no work”. `apply-workflow.mjs` đưa nó vào mọi dự án áp dụng cùng với các kỹ năng cục bộ của repo để theo dõi issue, đặt tên nhánh và kể chuyện commit.

### Tài liệu

Để xem toàn bộ hợp đồng, chính sách nhãn, ví dụ CLI, quy tắc gate và thiết lập ruleset, [**hãy đến tài liệu workflow**](docs/GITHUB_ISSUES_WORKFLOW.md).

### Đóng góp

Nếu bạn muốn đóng góp cho OpenMySet, hãy đọc [hướng dẫn đóng góp](./CONTRIBUTING.md) trước khi gửi pull request. Chạy `npm test` và `npm run check` (Node 22+) trước khi push.

---

<p align="center">
  <strong>Tham gia cộng đồng của chúng tôi</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
