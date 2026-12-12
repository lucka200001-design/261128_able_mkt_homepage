# Code Generation Plan: 당나발포차 광고 소재 전체 저장

## Summary

- Builds: 빠진 당나발포차 소재 이미지 4종을 저장하고, 카드 슬라이더를 8장으로 늘린다
- Touches: `assets/`에 이미지 4장 추가, `index.html`의 당나발포차 카드. 기존 이미지 4장, `style.css`, `script.js`는 바꾸지 않는다
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록을 화면 폭 네 구간에서 확인

## 근거

- `requirements.md` FR1–FR4, NFR1–NFR3
- 소재 10개의 이미지 8종(2026-12-12 조회, 삭제됨 포함). 이미 저장한 것: 맥주잔(1e83ae84…), 국물 요리(314d753e…), 가맹점 모집(e5f9f40f…), 로고(224a7171…)
- 빠진 것: 맥주잔 다른 버전 A(a4fbb2c0…, 1921px), 맥주잔 다른 버전 B(d42a36c1…), 작은 로고 소재(1bcef9d4…, 640px), 브랜드 스토리(4c468b3b…, 가로 2121×1382)

## 구현 단계

### Step 1. 이미지 (`assets/`) — FR1, NFR1

- [ ] 빠진 4종을 긴 변 900px, JPEG 품질 82로 줄여 저장한다
  - `assets/danabal-daangn-beer2.jpg` — 맥주잔 다른 버전 A
  - `assets/danabal-daangn-beer3.jpg` — 맥주잔 다른 버전 B
  - `assets/danabal-daangn-logo2.jpg` — 작은 로고 소재 (원본 640px 그대로)
  - `assets/danabal-daangn-story.jpg` — 브랜드 스토리 (가로형)
- [ ] 한 장당 300KB 이하인지 확인한다

### Step 2. 카드 (`index.html`) — FR2, FR3

- [ ] 슬라이드 순서: 맥주잔 → 맥주잔 A → 맥주잔 B → 국물 요리 → 가맹점 모집 → 브랜드 스토리 → 로고 → 작은 로고. 가로형인 브랜드 스토리에는 `slide-contain`을 붙여 잘리지 않게 한다(기존 클래스)
- [ ] 점 표시를 8개로 늘린다
- [ ] 새 이미지에 `alt`를 단다
- [ ] "소재 10개"의 설명을 "메뉴 사진 · 브랜드 로고 · 브랜드 스토리 · 가맹점 모집"으로 바꾼다

### Step 3. 확인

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
