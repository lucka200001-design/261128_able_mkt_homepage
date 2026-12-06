# Code Generation Plan: 업종 필터를 택1로 변경

## Summary

- Builds: 업종 필터가 한 번에 한 업종(또는 "전체")만 선택되게 하는 동작 변경
- Touches: `script.js`(필터 부분), `index.html`(`script.js?v=` 값 한 곳). `style.css`는 바꾸지 않는다. 새 파일 없음
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 39개 항목을 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR4, NFR1–NFR6)
- 담당자의 답: 다시 누르면 "전체"로(Q1: A), 여러 값 링크는 칩 순서로 가장 앞의 업종 하나(Q2: A), 칩 모양은 그대로(Q3: A)
- 팀 규칙(`team.md`): 빌드·라이브러리·테스트 도구 없음, 들여쓰기 2칸, 큰따옴표, 세미콜론, `data-*` 속성, `addEventListener`만 사용, 화면 문구 한국어

## 지금 코드

`script.js`의 `document.querySelectorAll("[data-industry-filter]").forEach((filter) => {…})` 안에서 선택 상태를 `selectedIds`(`Set`, 비어 있으면 "전체")로 들고 있다. 이 값을 쓰는 곳은 다섯 군데다: `readSelectionFromAddress`, `writeSelectionToAddress`, `render`, `toggleSelection`, 그리고 맨 아래 초기화(`initialIds`).

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 선택 상태를 값 하나로 바꾼다 — FR1.1

- [x] `selectedIds`(`Set`)를 없애고 `let selectedId = null;`로 바꾼다. `null`은 "전체"를 뜻한다. 선언 옆의 주석도 이 뜻에 맞게 고친다.

### Step 2. 주소에서 읽기 — FR3.2, FR3.3, FR3.4, NFR6

- [x] `readSelectionFromAddress`가 식별자 하나 또는 `null`을 돌려주게 한다. 지금처럼 쉼표로 나누고 앞뒤 공백을 지우고 소문자로 바꾼 뒤, `industryIds`(칩 순서)에서 요청된 값에 든 첫 번째 식별자를 고른다(`industryIds.find(...)`). 없으면 `null`.
- [x] 함수 이름과 뜻이 맞도록 주석 한 줄을 넣는다: 여러 값이 든 예전 링크는 칩 순서로 가장 앞의 업종 하나로 연다.

### Step 3. 주소에 쓰기 — FR3.1, FR3.6

- [x] `writeSelectionToAddress`에서 `orderedIds`를 없애고, `selectedId`가 있으면 `"industry=" + selectedId` 하나만 넣는다. 다른 값과 `#` 표기를 유지하는 부분, `history.replaceState`, `try`/`catch`와 경고 문구는 그대로 둔다.

### Step 4. 화면 그리기 — FR1.1, FR2.1, FR2.2, FR2.3, FR4.3, NFR2

- [x] `render`에서 `isAll`을 `selectedId === null`로, 칩의 `isPressed`를 `id === allChipId ? isAll : id === selectedId`로, 카드의 `isVisible`을 `isAll || card.industryId === selectedId`로 바꾼다.
- [x] 대표 카드 묶음 숨김, 안내 문구, 카드 수 문구, 슬라이더 `scroll` 알림은 그대로 둔다.

### Step 5. 칩 누르기 — FR1.2, FR1.3, FR1.4, FR1.5

- [x] `toggleSelection`을 `selectIndustry`로 이름을 바꾸고(부르는 곳도 함께) 내용을 이렇게 한다: 누른 칩이 "전체"이거나 이미 선택된 업종이면 `selectedId = null`, 아니면 `selectedId = id`.
- [x] "전체"가 이미 선택된 상태에서 "전체"를 누르면(바뀌는 것이 없으면) `render`와 주소 쓰기를 하지 않고 돌아간다.

### Step 6. 처음 열 때 — FR3.2, FR3.5

- [x] 초기화에서 `initialIds` 대신 `const initialId = readSelectionFromAddress();`를 쓰고 `selectedId = initialId;`로 둔다. 섹션으로 이동하는 조건은 `initialId !== null && !window.location.hash`로 바꾼다.
- [x] 처음 열 때는 주소를 고쳐 쓰지 않는다(지금과 같다).

### Step 7. 버전 표기 — NFR4

- [x] `index.html`의 `script.js?v=20261206a`를 `script.js?v=20261206b`로 올린다. `style.css?v=20261206a`는 그대로 둔다.

### Step 8. 스스로 점검 — NFR1, NFR5, FR4.1, FR4.2

- [x] `script.js`에 `selectedIds`, `initialIds`, `toggleSelection`이 한 군데도 남지 않았는지, 문법 오류가 없는지(`node --check script.js`가 되면 그것으로, 안 되면 눈으로) 확인한다.
- [x] `script.js` 1–49행과 칩 만들기(`createChip`), 태그 표시(`labelTag`), 업종 목록, `style.css`, `index.html`의 다른 부분이 바뀌지 않았는지 `git diff --stat`으로 확인하고 결과를 돌려준다. 브라우저 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- `style.css`, 칩 모양, 업종 구성, 카드 내용, `README.md`, `.gitignore`, `assets/` 변경
- 칩을 라디오 버튼 묶음으로 바꾸는 것(`aria-pressed` 버튼을 유지한다)
- 커밋과 push: 이 단계에서는 하지 않는다. Build and Test 단계에서 확인 항목을 모두 통과한 뒤 팀 규칙대로 `main`에 커밋하고 push한다.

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
