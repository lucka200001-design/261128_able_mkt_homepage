# Code Generation Plan: 광고주 레퍼런스에 당근 전문가모드 운영 성과 통합

## Summary

- Builds: 레퍼런스 섹션의 카드 두 묶음(대표 6, 운영 성과 47)을 한 목록·한 그리드로 합친다
- Touches: `index.html`(레퍼런스 섹션, 버전 표기 두 곳), `style.css`(카드 그리드와 묶음 관련 규칙), `script.js`(필터의 묶음 처리 부분). 새 파일 없음
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 34개 항목을 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR5, NFR1–NFR7)
- 담당자의 답: 한 목록으로 합침(Q1: A), 대표 카드는 큰 카드 그대로 맨 앞(Q2: B), 에이블바이오 둘 다 유지(Q3: A), 광고주 수는 실제 수(Q4: A), 대표 카드 3건의 기간은 머리말과 같음(Q5: A), 당근 전문가모드 광고주 50개(Q6: A), 한 그리드에 같은 칸 폭(Q7: B)
- 팀 규칙(`team.md`): 빌드·라이브러리·테스트 도구 없음, 들여쓰기 2칸, 큰따옴표, 세미콜론, CSS 속성 한 줄에 하나, 케밥 표기, `data-*` 속성, `addEventListener`만 사용, 화면 문구 한국어

## 지금 코드

- `index.html` `section#references`: 필터 → `div.reference-grid`(`article.reference-card` 6개) → `div.results`(`div.results-head`의 `h3`와 머리말 `p`, `ul.results-grid`의 `li.result-card` 47개, `p.results-empty[data-results-empty]`) → `p.reference-note`.
- `style.css`: `.reference-grid` 3열(700px 이하 1열), `.results-grid` 4열(1100px 이하 3열, 700px 이하 2열, 420px 이하 1열, `!important` 사용), `.results`, `.results-head h3`, `.results-head p`, `.results-empty`, `.result-card h4`.
- `script.js` 필터: `referenceGrid`, `resultsEmpty`, 카드의 `isReference`, `render`의 `visibleReferenceCount`/`visibleResultCount`가 묶음 둘을 전제로 한다.

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 목록 하나로 합친다 (`index.html`) — FR1.1, FR1.2, FR1.3, FR1.4, NFR3

- [x] `div.reference-grid`를 `ul.reference-grid`로 바꾸고, 대표 카드 6개의 `article.reference-card`를 `li.reference-card`로 바꾼다. 클래스, `data-industry`, 안의 내용은 그대로 둔다.
- [x] `ul.results-grid` 안의 `li.result-card` 47개를 순서 그대로 `ul.reference-grid` 안, 대표 카드 6개 뒤로 옮긴다. 들여쓰기를 새 위치에 맞춘다.
- [x] `div.results`, `div.results-head`, 소제목 `h3` "당근 전문가모드 운영 성과", `ul.results-grid` 요소를 없앤다.
- [x] 섹션의 `h2`, 소개 문구(`p.section-lead`), 필터 요소는 그대로 둔다.

### Step 2. 머리말과 안내 문구 (`index.html`) — FR3.1, FR3.2, FR3.3, FR3.4, FR4.3

- [x] 필터(`div.industry-filter`)와 `ul.reference-grid` 사이에 `<p class="reference-basis">당근 전문가모드 운영 성과는 최근 1년(2025.12.01 – 2026.12.03) 실제 광고 관리 화면 기준 · 50개 광고주 (별도 표기 제외)</p>`를 둔다.
- [x] `ul.reference-grid` 바로 뒤에 `<p class="reference-empty" data-reference-empty hidden>선택한 업종의 사례가 없습니다.</p>`를 둔다(예전 `p.results-empty`를 대신한다).
- [x] `p.reference-note`는 글자 그대로 둔다. 대표 카드에 기간 표기를 더하지 않는다.

### Step 3. 제목 단계 (`index.html`) — NFR2, FR2.2, FR3.5

- [x] 운영 성과 카드 47개의 `h4`를 `h3`로 바꾼다(여는 태그와 닫는 태그 모두). 이름 글자는 바꾸지 않는다.
- [x] 카드의 태그, 수치, 보조 줄, 기간 표기, 이미지 `alt`, `loading="lazy"`, 슬라이더의 `aria-label`은 한 글자도 바꾸지 않는다.

### Step 4. 그리드 (`style.css`) — FR2.3, FR2.4, NFR6

- [x] `.reference-grid`를 `grid-template-columns: repeat(4, minmax(0, 1fr));`, `gap: 0.75rem;`, `margin: 1.5rem 0 0;`, `padding: 0;`, `list-style: none;`으로 한다.
- [x] 열 수: `@media (max-width: 1100px)` 3열, `@media (max-width: 700px)` 2열, `@media (max-width: 420px)` 1열. 420px 규칙을 700px 규칙 뒤에 두어 `!important` 없이 이기게 한다.
- [x] `.results`, `.results-head h3`, `.results-head p`, `.results-grid`(미디어 쿼리 안의 것 포함) 규칙을 지운다. `.results-empty`는 `.reference-empty`로 이름을 바꾼다.
- [x] `.reference-basis`를 더한다: `margin: 1.25rem 0 0;`, `color: var(--muted);`, `font-size: 0.85rem;`.
- [x] `.result-card h4` 선택자를 `.result-card h3`로 바꾼다. 크기(`0.98rem`)와 여백은 그대로다.
- [x] `[hidden]`인 카드가 그리드에서 자리를 차지하지 않는지 확인한다. `.result-card`의 `display: flex`가 `hidden`을 이기지 않게 하는 규칙이 이미 있으면 그대로 쓰고, 없으면 `.reference-grid > [hidden] { display: none; }`을 더한다.

### Step 5. 좁아진 대표 카드 (`style.css`) — FR2.1, FR2.4, FR2.5

대표 카드의 폭은 4열에서 약 300px, 2열(421–700px)에서 170–290px이 된다.

- [x] `.reference-copy`의 여백을 `1.2rem 1.25rem 1.3rem`으로 줄인다(작은 카드의 여백과 같게).
- [x] `.reference-stats li`에 `flex-wrap: wrap;`을, `.reference-stats`의 여백을 `0.8rem 0.85rem`으로 한다. 좁은 카드에서 수치(`strong`)와 설명(`span`)이 두 줄로 나뉘고 넘치지 않게 한다. `.reference-stats strong`의 `min-width`는 지운다.
- [x] `.reference-copy`에 `overflow-wrap: anywhere;`를 넣어 긴 낱말이 카드 밖으로 나가지 않게 한다.
- [x] 이미지 영역(`.reference-art`의 `aspect-ratio: 1 / 1`), 슬라이더 규칙은 바꾸지 않는다.

### Step 6. 필터의 묶음 처리 (`script.js`) — FR4.1, FR4.2, FR4.3, FR4.4, FR5.2, NFR7

- [x] `resultsEmpty`를 `referenceEmpty`(`section.querySelector("[data-reference-empty]")`)로 바꾼다. `referenceGrid`는 그대로 `.reference-grid`를 가리킨다.
- [x] 카드 목록에서 `isReference`를 없앤다. 카드 선택자 `.reference-card, .result-card`는 그대로다.
- [x] `render`에서 `visibleReferenceCount`, `visibleResultCount`를 없애고 `visibleCount` 하나만 쓴다: `if (referenceGrid) referenceGrid.hidden = visibleCount === 0;`, `if (referenceEmpty) referenceEmpty.hidden = visibleCount > 0;`.
- [x] 업종 목록, 칩 만들기, 태그 표시(`labelTag`), 주소 읽기·쓰기, `selectIndustry`, 처음 열 때의 이동, 슬라이더 `scroll` 알림, 1–49행은 바꾸지 않는다.

### Step 7. 버전 표기 (`index.html`) — NFR5

- [x] `style.css?v=20261206a`를 `style.css?v=20261206b`로, `script.js?v=20261206b`를 `script.js?v=20261206c`로 올린다.

### Step 8. 스스로 점검 — FR1.1, FR3.5, FR5.1, NFR1, NFR4, NFR6

- [x] `index.html`: `ul.reference-grid`가 1개, 그 직계 `li`가 53개(`reference-card` 6, `result-card` 47), `h4`가 레퍼런스 섹션에 0개, `results`로 시작하는 클래스와 `data-results-empty`가 0개인지 센다.
- [x] 변경 전후로 카드의 글자가 같은지 확인한다: `git diff`에서 카드 안의 바뀐 줄이 태그 이름(`article`→`li`, `h4`→`h3`)과 들여쓰기뿐이어야 한다.
- [x] `style.css`와 `script.js`에 `results-grid`, `results-head`, `results-empty`, `resultsEmpty`, `isReference`, `visibleReferenceCount`, `visibleResultCount`가 남지 않았는지 찾는다. `script.js` 문법을 `node --check script.js`가 되면 그것으로, 안 되면 눈으로 확인한다.
- [x] `git diff --stat`으로 바뀐 파일이 `index.html`, `style.css`, `script.js` 세 개뿐인지 확인하고 결과를 돌려준다. 브라우저 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- 카드의 수치·문구·`data-industry` 값 변경, 카드 추가·삭제, 정렬 기능
- 업종 필터의 동작과 칩 모양 변경, 레퍼런스 섹션 밖의 화면, `README.md`, `.gitignore`, `assets/` 변경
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
