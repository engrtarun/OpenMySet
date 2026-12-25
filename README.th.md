<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">รากฐานเบื้องหลังทุกโปรเจกต์</p>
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

### การติดตั้ง

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> ไฟล์เดิมจะคงอยู่เว้นแต่คุณจะส่ง `--force` ส่วน `AGENTS.md` และ `.github/copilot-instructions.md` จะถูกรวมระหว่างเครื่องหมาย `issue-first-workflow` คำแนะนำเฉพาะของโปรเจกต์จึงยังคงอยู่ครบ

หลังจาก workflow ขึ้น `main` แล้ว ให้ตั้งค่าให้เสร็จจาก root ของโปรเจกต์:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### สิ่งที่รวมอยู่

- **ฟอร์ม Issue และเทมเพลต PR** — การรับเรื่อง Bug / Feature / Task อย่างเป็นโครงสร้าง โดยปิดการสร้าง issue ว่าง
- **`Issue & label gate` ที่จำเป็น** — ตรวจสอบ issue เปิดที่เชื่อมโยง ประเภทของมัน milestone แง่มุมเลเบลที่ถูกต้อง และขีดจำกัด 8 เลเบล
- **สคริปต์ตั้งค่า** — `apply-workflow.mjs` ซิงก์ชุดเครื่องมือไปยัง repo ใดก็ได้; `sync-labels.mjs` และ `setup-ruleset.mjs` ตั้งค่าให้เสร็จด้วย `gh`
- **สกิลของเอเจนต์** — `github-issues`, `conventional-branch` และ `commit-message-storyteller` ใน [`.opencode/skill/`](.opencode/skill/README.md)

### เอเจนต์

เอเจนต์เขียนโค้ดเริ่มจาก [`AGENTS.md`](AGENTS.md) ซึ่งเป็นสัญญา “no issue, no work” ที่บังคับใช้ `apply-workflow.mjs` จะฉีดมันเข้าไปในทุกโปรเจกต์ที่นำไปใช้ พร้อมสกิลภายใน repo สำหรับติดตาม issue ตั้งชื่อ branch และเล่าเรื่อง commit

### เอกสาร

สำหรับสัญญาเต็ม นโยบายเลเบล ตัวอย่าง CLI กฎของ gate และการตั้งค่า ruleset [**ไปที่เอกสาร workflow**](docs/GITHUB_ISSUES_WORKFLOW.md)

### การมีส่วนร่วม

หากคุณสนใจร่วมพัฒนา OpenMySet โปรดอ่าน[คู่มือการมีส่วนร่วม](./CONTRIBUTING.md) ก่อนส่ง pull request และรัน `npm test` กับ `npm run check` (Node 22+) ก่อน push

---

<p align="center">
  <strong>เข้าร่วมคอมมูนิตี้ของเรา</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
