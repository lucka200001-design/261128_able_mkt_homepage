# Code Generation Plan: 홈페이지에 주소 추가

## Summary

- Builds: 문의 섹션과 푸터에 주소 두 줄(파주, 일산)을 같은 모양의 목록으로 넣는다
- Touches: `index.html`(문의 섹션, 푸터, `style.css?v=`), `style.css`(주소 목록 규칙, 문의 섹션 선택자 하나, 푸터 줄바꿈). `script.js`는 바꾸지 않는다. 새 파일 없음
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 14개 항목을 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR2, NFR1–NFR5)
- 담당자의 답: 문의 섹션과 푸터 두 곳(Q1: C), 이름표 "파주"·"일산"(Q2: B), 링크 없음(Q3: A)
- 팀 규칙(`team.md`): 들여쓰기 2칸, 큰따옴표, CSS 속성 한 줄에 하나, 케밥 표기, 화면 문구 한국어

## 지금 코드

- `index.html` 819–830행 `section#contact`: 첫 `div` 안에 `p.eyebrow`, `h2`, 안내 문장 `p`. 그 옆에 `a.contact-link`.
- `index.html` 833–836행 `footer.site-footer`: `a.brand`와 전화번호·연도 `p`.
- `style.css` 709행 `.contact > div > p:last-child`가 안내 문장을 꾸민다. 그 뒤에 목록을 넣으면 `p`가 마지막 자식이 아니게 된다.
- `style.css` 742행 `.site-footer`, 844행(700px 이하)에서 푸터가 세로 배치로 바뀐다.

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 주소 목록 (`index.html`) — FR1.1–FR1.5, NFR4

- [x] 문의 섹션의 안내 문장 `<p>브랜드와 목표에 맞는 …</p>` 바로 뒤(같은 `div` 안)에 아래 목록을 넣는다.
- [x] 푸터의 전화번호·연도 `p` 바로 뒤에 같은 목록을 넣는다.

```html
<ul class="office-list" aria-label="주소">
  <li><span>파주</span>경기도 파주시 번뛰기길 23-18</li>
  <li><span>일산</span>경기도 고양시 일산서구 중앙로 1559</li>
</ul>
```

- [x] 주소 글자는 위와 한 자도 다르지 않게 쓴다. 목록 안에 `a`를 쓰지 않는다.
- [x] 문의 섹션과 푸터의 다른 글자와 링크는 바꾸지 않는다.

### Step 2. 주소 목록 규칙 (`style.css`) — NFR2, NFR3, NFR5

- [x] `.contact > div > p:last-child` 선택자를 `.contact > div > p:last-of-type`으로 바꾼다(안의 속성은 그대로).
- [x] `.contact-arrow` 규칙 뒤에 더한다:

```css
.office-list {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
  color: #c4cdc7;
  font-size: 0.85rem;
  line-height: 1.6;
}

.office-list span {
  margin-right: 0.5rem;
  color: #f7f8f5;
  font-weight: 700;
}

.contact .office-list {
  margin-top: 1.25rem;
}
```

- [x] 742행의 `.site-footer` 규칙에 `flex-wrap: wrap;`을 더하고, 그 뒤에 `.site-footer .office-list { flex-basis: 100%; }`를 더한다(속성은 한 줄에 하나).
- [x] 700px 이하 미디어 쿼리의 `.site-footer` 규칙 뒤에 `.site-footer .office-list { flex-basis: auto; }`를 더한다.

### Step 3. 버전 표기 (`index.html`) — NFR5

- [x] `style.css?v=20261207b` → `style.css?v=20261207c`. `script.js?v=`는 그대로 둔다.

### Step 4. 스스로 점검 — FR1.3, FR2.1, NFR1

- [x] `index.html`에서 "경기도 파주시 번뛰기길 23-18"과 "경기도 고양시 일산서구 중앙로 1559"가 각각 2번 나오는지 센다.
- [x] `git diff --stat`으로 바뀐 사이트 파일이 `index.html`, `style.css` 두 개뿐인지 확인한다. 브라우저 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- `script.js` 변경, 지도와 지도 링크, 우편번호·층·호수 추가, 레퍼런스 카드 변경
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
