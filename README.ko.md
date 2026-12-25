<p align="center">
  <a href="https://github.com/engrtarun/OpenMySet">
    <picture>
      <source srcset=".github/assets/logo-dark.png" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-light.png" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-light.png" alt="OpenMySet logo" width="480">
    </picture>
  </a>
</p>
<p align="center">모든 프로젝트의 기반.</p>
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

### 설치

```bash
git clone https://github.com/engrtarun/OpenMySet.git
node OpenMySet/scripts/apply-workflow.mjs --target ../my-project --repo owner/my-project
```

> [!TIP]
> `--force`를 전달하지 않으면 기존 파일은 유지됩니다. `AGENTS.md`와 `.github/copilot-instructions.md`는 `issue-first-workflow` 마커 사이에 병합되므로 프로젝트별 지침이 그대로 보존됩니다.

워크플로가 `main`에 반영된 뒤 프로젝트 루트에서 설정을 마무리합니다:

```bash
node scripts/sync-labels.mjs --repo owner/my-project
node scripts/setup-ruleset.mjs --repo owner/my-project
```

### 포함 내용

- **Issue 양식 및 PR 템플릿** — 구조화된 Bug / Feature / Task 접수, 빈 Issue 비활성화.
- **필수 `Issue & label gate`** — 연결된 열린 Issue, 이슈 유형, 마일스톤, 유효한 라벨 축, 8개 라벨 제한을 검사합니다.
- **설정 스크립트** — `apply-workflow.mjs`는 모든 저장소에 키트를 동기화하고, `sync-labels.mjs`와 `setup-ruleset.mjs`는 `gh`로 설정을 마무리합니다.
- **Agent 스킬** — [`.opencode/skill/`](.opencode/skill/README.md) 아래의 `github-issues`, `conventional-branch`, `commit-message-storyteller`.

### Agents

코딩 에이전트는 필수 “no issue, no work” 계약인 [`AGENTS.md`](AGENTS.md)에서 시작합니다. `apply-workflow.mjs`가 이 계약을 이슈 추적, 브랜치 명명, 커밋 스토리텔링을 위한 저장소 로컬 스킬과 함께 모든 도입 프로젝트에 주입합니다.

### 문서

전체 계약, 라벨 정책, CLI 예시, 게이트 규칙, ruleset 설정은 [**워크플로 문서**](docs/GITHUB_ISSUES_WORKFLOW.md)에서 확인하세요.

### 기여

OpenMySet에 기여하고 싶다면 Pull Request를 제출하기 전에 [기여 문서](./CONTRIBUTING.md)를 읽어 주세요. 푸시하기 전에 `npm test`와 `npm run check`(Node 22+)를 실행하세요.

---

<p align="center">
  <strong>커뮤니티에 참여하세요</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16" align="absmiddle"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16" align="absmiddle"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16" align="absmiddle"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16" align="absmiddle"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16" align="absmiddle"> WhatsApp</a>
</p>
