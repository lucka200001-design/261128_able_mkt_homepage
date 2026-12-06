# Code Generation Plan: 필터에 매체 분류 추가

## Summary

- Builds: 레퍼런스 필터에 매체 칩 줄(전체, 네이버, 당근, 메타, 카카오)을 더하고 업종 필터와 함께 적용한다
- Touches: `index.html`(필터 영역, 카드 53개의 `data-media`, 안내 문구, 버전 표기 두 곳), `script.js`(필터 블록), `style.css`(줄과 이름표 규칙). 새 파일 없음
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 27개 항목을 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR5, NFR1–NFR6)
- 담당자의 답: 매체 칩 넷 모두 표시(Q1: A), 두 필터 모두 적용(Q2: A), 매체 줄이 위(Q3: A)
- 팀 규칙(`team.md`): 빌드·라이브러리·테스트 도구 없음, 들여쓰기 2칸, 큰따옴표, 세미콜론, CSS 속성 한 줄에 하나, 케밥 표기, `data-*` 속성, `addEventListener`만 사용, 화면 문구 한국어

## 지금 코드

- `index.html` 120–123행: `div.industry-filter[data-industry-filter]` 안에 `div.industry-chips[data-industry-chips]`와 `p.industry-count[data-industry-count]`. 카드 53개(`li.reference-card` 6, `li.result-card` 47)는 `data-industry`만 가진다. 537행 안내 문구 "선택한 업종의 사례가 없습니다."
- `script.js` 51–239행: 업종 하나(`selectedId`)만 다루는 필터.
- `style.css` 323–383행: `.industry-filter`, `.industry-chips`, `.industry-chip` 규칙.

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 필터 영역 (`index.html`) — FR1.1, FR1.5, NFR2

- [x] `div.industry-filter` 안을 아래 구조로 바꾼다. 카드 수 문구(`p.industry-count`)는 그대로 둔다.

```html
<div class="industry-filter" data-industry-filter hidden>
  <div class="filter-row">
    <span class="filter-label" aria-hidden="true">매체</span>
    <div class="industry-chips" role="group" aria-label="매체 필터" data-media-chips></div>
  </div>
  <div class="filter-row">
    <span class="filter-label" aria-hidden="true">업종</span>
    <div class="industry-chips" role="group" aria-label="업종 필터" data-industry-chips></div>
  </div>
  <p class="industry-count" role="status" aria-live="polite" data-industry-count></p>
</div>
```

### Step 2. 카드의 매체 값과 안내 문구 (`index.html`) — FR2.1, FR2.2, FR3.3

- [x] 카드 53개의 `li`에 `data-media`를 `data-industry` 앞에 더한다. 첫 카드(에이블바이오 · 식품 브랜드, 태그 "인스타그램 · 카드뉴스")는 `data-media="meta"`, 나머지 52개는 `data-media="daangn"`.
- [x] 안내 문구를 "선택한 조건의 사례가 없습니다."로 바꾼다.
- [x] 카드 안의 글자, 순서, `data-industry` 값은 바꾸지 않는다.

### Step 3. 필터 동작 (`script.js`) — FR1.2, FR1.3, FR1.4, FR3.1–FR3.5, FR4.1–FR4.4, NFR3

- [x] `mediaChipGroup = filter.querySelector("[data-media-chips]")`를 찾는다. 없으면 매체 칩 없이 업종 필터만 동작한다.
- [x] 매체 목록을 한 곳에 둔다: `naver` 네이버, `daangn` 당근, `meta` 메타, `kakao` 카카오. 카드의 `mediaId`는 `data-media` 값이 목록에 있으면 그 값, 아니면 `null`(매체 "전체"에서만 보인다).
- [x] 선택 상태를 둘로 둔다: `selectedMediaId`, `selectedIndustryId`(각각 `null`이면 "전체").
- [x] `createChip`이 속성 이름(`data-media-chip` / `data-industry-chip`)을 받게 한다. 칩의 클래스와 안의 구조는 지금과 같다.
- [x] 매체 칩 5개("전체" 53 + 매체 넷, 수는 전체 기준)를 만들고 클릭에 `selectMedia`를 붙인다. `selectMedia`는 `selectIndustry`와 같은 규칙(전체나 선택된 칩을 누르면 `null`)이다.
- [x] `render`: 카드는 `(selectedMediaId === null || card.mediaId === selectedMediaId) && (selectedIndustryId === null || card.industryId === selectedIndustryId)`일 때 보인다. 칩의 `aria-pressed`는 묶음마다 따로 맞춘다. 문구는 둘 다 `null`이면 "전체 N개 사례", 아니면 "N개 중 M개 사례". 목록·안내 문구 숨김과 슬라이더 `scroll` 알림은 지금과 같다.
- [x] 주소 읽기: `media`와 `industry`를 같은 규칙으로 읽는다(소문자, 앞뒤 공백 제거, 쉼표로 여러 값이면 칩 순서로 가장 앞의 하나, 없으면 `null`).
- [x] 주소 쓰기: `media`와 `industry` 항목만 지우고 선택된 것을 `media`, `industry` 순서로 다시 붙인다. 다른 값과 `#` 표기는 그대로, `history.replaceState`를 쓴다.
- [x] 처음 열 때 매체나 업종 중 하나라도 선택되어 있고 `#` 표기가 없으면 레퍼런스 섹션으로 이동한다.
- [x] 업종 목록, `labelTag`, 1–49행은 바꾸지 않는다.

### Step 4. 줄과 이름표 (`style.css`) — FR1.5, NFR6

- [x] `.filter-row { display: flex; align-items: flex-start; gap: 0.75rem; }`, `.filter-row + .filter-row { margin-top: 0.75rem; }`.
- [x] `.filter-label { display: inline-flex; flex: 0 0 auto; align-items: center; min-height: 2.5rem; color: var(--muted); font-size: 0.85rem; font-weight: 700; }`.
- [x] `.filter-row .industry-chips { flex: 1 1 auto; min-width: 0; }`.
- [x] 칩 규칙(`.industry-chip` 등)은 바꾸지 않는다. 속성은 한 줄에 하나씩 쓴다.

### Step 5. 버전 표기 (`index.html`) — NFR4

- [x] `style.css?v=20261206b` → `style.css?v=20261207a`, `script.js?v=20261206c` → `script.js?v=20261207a`.

### Step 6. 스스로 점검 — FR2.1, FR2.2, NFR1, NFR5

- [x] `index.html`에서 `data-media="meta"` 1개, `data-media="daangn"` 52개, `data-industry=` 53개인지 센다.
- [x] `git diff`에서 카드 안의 바뀐 것이 `data-media` 추가뿐인지 확인한다. `node --check script.js`가 되면 그것으로 문법을 확인한다.
- [x] `git diff --stat`으로 바뀐 파일이 `index.html`, `style.css`, `script.js` 세 개뿐인지 확인한다. 브라우저 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- 네이버·카카오 카드 추가, 카드의 수치·문구 변경, 여러 개 선택, 정렬
- 레퍼런스 섹션 밖의 화면, `README.md`, `.gitignore`, `assets/` 변경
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
