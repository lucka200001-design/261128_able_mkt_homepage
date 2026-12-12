# Code Generation Plan: 당나발포차 광고 소재 레퍼런스

## Summary

- Builds: 당나발포차의 수치 없는 작은 카드를 광고 소재 4장 슬라이더가 있는 큰 카드로 바꾼다
- Touches: `index.html`(레퍼런스 섹션), `assets/`에 이미지 4장 추가. `style.css`, `script.js`는 바꾸지 않는다
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개를 화면 폭 네 구간에서 확인

## 근거

- `requirements.md` FR1–FR4, NFR1–NFR4
- 수집 자료: 당근 전문가모드 당나발포차 광고계정, 2026-12-12 조회(읽기만). 캠페인 4개 — 비즈프로필 알리기 2개(2025.01.15, 02.04 생성), 앱/웹사이트 방문 유도 2개(2025.01.22, 01.23 생성), 모두 피드 광고. 소재 10개(이미지 8종, 2025.01.15 – 03.17 생성)
- 기존 패턴: 법률사무소 류 카드의 `reference-slider`(`data-slider`, `slider-track`, 이전·다음 버튼, 점 표시). 스크립트는 슬라이드 수를 `track.children.length`로 세므로 4장도 그대로 동작한다

## 구현 단계

### Step 1. 이미지 (`assets/`) — FR2, NFR1

- [ ] 받은 소재 중 4장을 골라 긴 변 900px, JPEG 품질 82로 줄여 저장한다(Pillow 로컬 변환, 새 도구 없음)
  - `assets/danabal-daangn-beer.jpg` — 맥주잔 메뉴 사진
  - `assets/danabal-daangn-menu.jpg` — 국물 요리 메뉴 사진
  - `assets/danabal-daangn-franchise.jpg` — 가맹점 모집 소재
  - `assets/danabal-daangn-logo.jpg` — 브랜드 로고
- [ ] 한 장당 300KB 이하인지 확인한다

### Step 2. 카드 (`index.html`) — FR1, FR3, FR4

- [ ] 당나발포차 `li.result-card`를 지운다
- [ ] 늘푸른그린케어 `li.reference-card` 다음에 `li.reference-card`(`data-media="daangn"`, `data-industry="restaurant"`)를 넣는다. 이미지는 `reference-art reference-art--report reference-slider`, 슬라이드 4장, 점 4개, 트랙 `aria-label="당나발포차 광고 소재 이미지 (좌우로 넘겨 보기)"`
- [ ] 글: 태그 "당근 전문가모드 · 음식점업", 제목 "당나발포차", `reference-stats` 세 줄
  - "2025.01 – 03" / "캠페인·소재 제작 시기"
  - "캠페인 4개" / "비즈프로필 알리기 · 앱/웹사이트 방문 유도 (피드 광고)"
  - "소재 10개" / "메뉴 사진 · 브랜드 로고 · 가맹점 모집"
- [ ] 설명: "‘600℃ 불맛 야식 포차’ 콘셉트의 메뉴 사진과 로고로 매장을 알리고, 본사 마케팅 지원을 내세운 가맹점 모집 소재까지 기획한 운영 사례 · 성과 수치는 조회 가능 기간(최근 13개월) 이전 운영이라 표기하지 않음"
- [ ] 광고 계정 ID, 로그인, 잔액은 넣지 않는다(NFR3)

### Step 3. 확인 항목 목록

- [ ] `unit-test-instructions.md`대로 Build and Test 단계에서 확인한다

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "변경을 먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 새 동작과 기존 동작을 확인한다.",
  "scope": "express",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "우리는 자동 테스트 없이, 구현한 뒤 브라우저에서 직접 확인하고 확인 항목 목록을 문서로 남긴다.\n\n- **Methodology**: test-after\n- **Methodology evidence**: 담당자가 \"지금처럼 브라우저에서 직접 확인하고 확인 항목 목록만 문서로 남긴다\"를 골랐다(인터뷰 Q3: A). 저장소에 테스트 디렉터리, 테스트 프레임워크, 커버리지 설정, 패키지 매니저가 없고 확인 방법은 `index.html`을 브라우저로 여는 것뿐이다(`README.md`, `code-quality-assessment.md`, `technology-stack.md`). 테스트를 먼저 쓴 흔적은 이력에 없다.\n- **Ordering**: 변경을 먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 새 동작과 기존 동작을 확인한다.\n- 테스트 도구는 들이지 않는다. 자동 테스트, 자동 확인 페이지, `package.json`을 추가하지 않는다.\n- 테스트 산출물은 확인 항목 목록 문서 하나다. 변경마다 무엇을 어떤 화면 폭에서 확인했는지 적는다.\n- 확인 항목 목록에는 새 동작과 함께 깨지면 안 되는 기존 동작 네 가지(메뉴 토글, 연도 표기, 슬라이더, 반응형 열 배치)를 넣는다.\n- 확인은 화면 폭 네 구간(1100px 초과, 701–1100px, 421–700px, 420px 이하)에서 한다. 카드 그리드 열 수가 이 구간마다 달라진다.\n- 커버리지 기준은 두지 않는다. 측정 도구가 없다.\n- 확인 항목 목록에 따른 브라우저 확인은 push 전에 마친다."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:45d496949d5c88ca74146a01f75133e9937ac039d4a3c2e5a0c089cb441d742f",
  "contract_sha256": "sha256:d1b9fd8154ae2b6ac4fd197d79ff31cec4f08a6b0d5d764d1ad27f433b2bf3cf"
}
```
