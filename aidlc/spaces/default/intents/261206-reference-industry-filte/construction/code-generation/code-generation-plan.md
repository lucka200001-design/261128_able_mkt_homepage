# Code Generation Plan: 광고 레퍼런스 카드 업종별 필터

## Summary

- Builds: 레퍼런스 섹션의 업종 필터(칩 12개, 여러 개 선택, 카드 수 표시, 주소 공유)와 카드 태그의 큰 업종 표시
- Touches: `index.html`, `style.css`, `script.js` (새 파일 없음)
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 항목 40개(새 동작 34개 + 기존 동작·배포 6개)를 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR9, NFR1–NFR8)와 `stories.md` (US1.1–US5.1)
- 시안 단계는 express 계획에 없어 건너뛰었다. 담당자가 `refined-mockups-questions.md`에서 고른 네 가지를 그대로 따른다:
  - 태그 형식: 큰 업종을 짙은 글자로 앞에, 세부 표현을 지금 색으로 뒤에 한 줄로 잇는다 (Q1: A)
  - 선택된 칩: 짙은 녹색 바탕(`#17231e`)에 흰 글자와 체크 표시 (Q2: A)
  - 보이는 카드 수: "전체 53개 사례" / "53개 중 10개 사례" (Q3: A)
  - 업종이 선택된 링크로 열면 레퍼런스 섹션에서 시작 (Q4: A)
- 팀 규칙(`team.md`): 빌드·라이브러리·테스트 도구 없음, 들여쓰기 2칸, 큰따옴표, 세미콜론, 케밥 표기, `is-` 상태, `data-*` 속성, `addEventListener`만 사용, 화면 문구 한국어
- 검토에서 나온 지적 중 이 계획에 반영한 것: 숨긴 카드에 초점이 가지 않는 것은 필수로 다룬다(Step 6), 주소의 중복·대문자 값을 정리한다(Step 8), 큰 업종 이름과 식별자 대응표를 여기서 확정한다(아래 표)

## 큰 업종 식별자 (주소에 쓰는 값, 확정)

한 번 공유한 링크가 계속 동작해야 하므로 이 값은 이후 바꾸지 않는다. 화면에 보이는 이름은 바꿔도 된다.

| 순서 | 식별자 | 화면 이름 | 카드 수 |
|---|---|---|---|
| 1 | `vehicle` | 차량·렌트 | 10 |
| 2 | `shopping` | 식품·쇼핑 | 9 |
| 3 | `living` | 청소·생활 서비스 | 7 |
| 4 | `health` | 의료·뷰티·건강 | 5 |
| 5 | `restaurant` | 음식점 | 4 |
| 6 | `law` | 법률 | 4 |
| 7 | `education` | 교육 | 3 |
| 8 | `insurance` | 보험 | 3 |
| 9 | `marketing` | 마케팅·광고 | 2 |
| 10 | `leisure` | 숙박·레저 | 2 |
| 11 | `etc` | 기타 | 4 |

주소 형식: `?industry=law` 또는 `?industry=restaurant,law` (쉼표로 구분). "전체"일 때는 `industry`가 주소에 없다. 메뉴 이동에 쓰는 `#about` 같은 표기와 겹치지 않게 물음표 뒤 값으로 둔다.

## 카드별 업종 값

`index.html`의 카드 53개에 `data-industry` 속성을 아래대로 적는다(광고주 이름은 `<h3>`, `<h4>` 기준).

| 식별자 | 대표 레퍼런스 카드 (`article.reference-card`) | 운영 성과 카드 (`li.result-card`) |
|---|---|---|
| `vehicle` | 없음 | 바로렌트, 아이씨모터스, 장기렌트-JP, 디에이오토플랜, 에이블파주렌트, 카딜리스렌트, 오토클립, 다모아렌트, 나병철타이어, 제이렌트카 (이재훈) |
| `shopping` | 에이블바이오 · 식품 브랜드 | 에이블바이오, 클릭나라, 삼팔플라워, 애니베어, 해미읍성 건어물, 마이미소 포이에마, 비움연구소, 아름한복 |
| `living` | 늘푸른그린케어 | 우렁총각, 제주그린존, 비치움 강북에이스, 새로봄크린, 스피드설비 김해하수구막힘, 솔로몬 하수배관고압세척 |
| `health` | 없음 | 예쁨주의쁨의원 대전, 연세모에버의원, 너는꽃, 하브안경, DY FIT 잠실새내 |
| `restaurant` | 천궁 | 고짬뽕, 황제해물섬해물칼국수, 당나발포차 |
| `law` | 법률사무소 류 | 법무법인 류경, 체크레이즈 (데이법률사무소), 법무법인 대진 |
| `education` | 없음 | 루미북클럽 초록지붕독서논술, 제이에스모바일, 링키영어 아소비 도래울학원 |
| `insurance` | 보험 리쿠르팅 A사 | 더금융서비스 더채움사업단, 삼성생명 리크루팅 (박민석) |
| `marketing` | 없음 | 에이블마케팅, 위드에스마케팅 |
| `leisure` | 파주 한강캠핑 | 간절곶등대펜션 |
| `etc` | 없음 | 세이버, 미니창고다락 성수역2호점, 화전물류보관, 화성 스위트엠 |

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 카드에 업종 값 적기 (`index.html`) — US5.1, US1.1 / FR2.1, FR2.2

- [x] 위 "카드별 업종 값" 표대로 카드 53개의 여는 태그에 `data-industry="<식별자>"`를 추가한다. 예: `<li class="result-card" data-industry="vehicle">`, `<article class="reference-card" data-industry="law">`.
- [x] 카드 안의 글자(광고주 이름, 수치, 태그 문구, 기준 기간)는 한 글자도 바꾸지 않는다 (FR4.5).

### Step 2. 필터 자리와 안내 문구 넣기 (`index.html`) — US1.1, US2.2, US2.4, US4.2 / FR1.1, FR5.1, FR5.4, FR8.1

- [x] `p.section-lead` 바로 아래, `div.reference-grid` 바로 위에 다음을 넣는다. `hidden`이 붙어 있어 스크립트가 동작하지 않으면 보이지 않는다.

```html
<div class="industry-filter" data-industry-filter hidden>
  <div class="industry-chips" role="group" aria-label="업종 필터" data-industry-chips></div>
  <p class="industry-count" role="status" aria-live="polite" data-industry-count></p>
</div>
```

- [x] `ul.results-grid` 바로 아래(`div.results` 안)에 다음을 넣는다.

```html
<p class="results-empty" data-results-empty hidden>선택한 업종의 운영 성과 카드가 없습니다.</p>
```

- [x] `div.results-head`의 "47개 광고주" 문구는 손대지 않는다 (FR5.2).

### Step 3. 업종 목록과 칩 만들기 (`script.js`) — US1.1, US1.3, US5.1 / FR1.1, FR1.2, FR1.4, FR2.3, NFR6, NFR7

- [x] 기존 코드(1–49행)는 그대로 두고 파일 끝에 필터 코드를 덧붙인다. `document.querySelectorAll("[data-industry-filter]").forEach((filter) => { ... })` 형태로 초기화해, 필터 자리가 없으면 아무 일도 하지 않고 기존 기능(메뉴, 연도, 슬라이더)에 영향을 주지 않는다. 칩 자리나 카드 수 자리가 없으면 그 자리에서 `return`한다.
- [x] 업종의 식별자·이름·순서를 정하는 배열을 한 곳에만 둔다(이름과 순서는 위 식별자 표와 같다).

```js
const industries = [
  { id: "vehicle", label: "차량·렌트" },
  // ... 표의 순서대로 11개
  { id: "etc", label: "기타" },
];
```

- [x] 필터가 속한 `section` 안의 `[data-industry]` 카드(`.reference-card`, `.result-card`)를 모은다. 카드의 값이 비었거나 목록에 없으면 `etc`로 취급한다 (FR2.3).
- [x] "전체" 칩 1개와 업종 칩 11개를 `button` 요소로 만들어 칩 자리에 넣는다. 카드 수는 카드에서 세어 넣는다(숫자를 코드에 적지 않는다). 칩 하나의 구조:

```html
<button class="industry-chip" type="button" data-industry-chip="law" aria-pressed="false">
  <span class="industry-chip-check" aria-hidden="true">✓</span>
  <span class="industry-chip-label">법률</span>
  <span class="industry-chip-count">4</span>
</button>
```

  "전체" 칩은 `data-industry-chip="all"`이고 수는 전체 카드 수다.
- [x] 칩을 다 만든 뒤 필터 자리의 `hidden`을 뗀다.

### Step 4. 카드 태그에 큰 업종 붙이기 (`script.js`) — US2.3 / FR4.3, FR4.4

- [x] 각 카드의 `.result-tag` 또는 `.reference-tag`에 대해 원래 문구(세부 표현)를 읽고, `<span class="tag-industry">큰 업종 이름</span>` + ` · ` + 세부 표현으로 바꾼다.
- [x] 같은 낱말이 두 번 보이지 않게 한다: 세부 표현이 큰 업종 이름으로 시작하고 바로 뒤가 공백이나 `·`이면, 그 첫 낱말을 그대로 큰 업종 표시로 쓰고 나머지는 고치지 않는다(예: "음식점 · 해물칼국수" → **음식점** · 해물칼국수, "보험 리쿠르팅" → **보험** 리쿠르팅, "법률 서비스" → **법률** 서비스). 세부 표현에서 공백을 빼고 `/`를 `·`로 바꾼 것이 큰 업종 이름과 같으면 큰 업종 이름만 보인다(예: "마케팅/광고" → **마케팅·광고**).
- [x] 그 밖의 세부 표현은 고치지 않고 그대로 뒤에 붙인다(예: **차량·렌트** · 자동차 · 타이어, **법률** · 당근 전문가모드 · 변호사업).

### Step 5. 선택 동작 (`script.js`) — US1.1, US1.2 / FR3.1–FR3.6, NFR2

- [x] 선택된 업종을 `Set`으로 들고 있는다. 비어 있으면 "전체" 상태다.
- [x] 업종 칩 클릭: 그 업종을 켜거나 끈다. "전체" 칩 클릭: 선택을 모두 비운다. 마지막 업종을 끄면 저절로 "전체" 상태가 된다. 11개를 모두 켜도 "전체"로 바꾸지 않는다.
- [x] 칩의 `aria-pressed`를 상태에 맞춘다("전체" 칩은 선택이 비었을 때만 `true`).
- [x] 클릭은 `addEventListener("click", ...)`로만 처리한다. 버튼이라 Enter와 Space가 그대로 동작한다. 페이지 이동, 네트워크 요청, 스크롤 이동을 만들지 않는다.

### Step 6. 카드 보이기와 숨기기 (`script.js`) — US2.1, US2.2, US2.4, US4.1, US4.3 / FR4.1, FR4.2, FR5.1, FR5.3, FR5.4, FR5.5, FR9.2

- [x] 상태가 바뀔 때마다 카드마다 `hidden` 속성을 붙이거나 뗀다(선택이 비었으면 모두 보임, 아니면 선택된 업종의 카드만 보임). 카드 순서는 건드리지 않는다. `hidden`으로 숨기므로 Tab 초점과 화면 낭독기에서도 빠진다.
- [x] 보이는 대표 레퍼런스 카드가 없으면 `.reference-grid`에 `hidden`을 붙이고, 있으면 뗀다.
- [x] 보이는 운영 성과 카드가 없으면 `[data-results-empty]`의 `hidden`을 떼고, 있으면 붙인다.
- [x] 보이는 카드 수 문구를 `[data-industry-count]`에 쓴다: 선택이 비었으면 `전체 N개 사례`, 아니면 `N개 중 M개 사례` (N은 전체 카드 수, M은 보이는 카드 수).
- [x] 카드를 다시 보이게 한 뒤 슬라이더의 버튼·점 표시가 실제 위치와 맞도록, 섹션 안 `[data-slider] .slider-track`마다 `scroll` 이벤트를 한 번 보낸다(`track.dispatchEvent(new Event("scroll"))`). 기존 슬라이더 코드는 고치지 않는다.

### Step 7. 스타일 (`style.css`) — US1.1, US2.1, US2.3, US4.1 / FR1.3, FR7.1, FR7.2, NFR3, NFR4

"대표 레퍼런스" 묶음의 `.reference-grid` 규칙 앞에 새 묶음으로 넣는다. 색·모서리 값은 기존 사이트의 것을 쓴다.

- [x] `[hidden] { display: none !important; }` — `.result-card`가 `display: flex`라 `hidden`이 덮이지 않게 한다.
- [x] `.industry-filter`: `margin-top: 2rem;`
- [x] `.industry-chips`: `display: flex; flex-wrap: wrap; gap: 0.5rem;` (간격 8px)
- [x] `.industry-chip`: `display: inline-flex; align-items: center; gap: 0.4rem; min-height: 2.5rem;`(40px) `padding: 0 0.95rem; border: 1px solid #dce1d8; border-radius: 999px; background: #fff; color: #17231e; font: inherit; font-size: 0.85rem; font-weight: 500; cursor: pointer; white-space: nowrap;`
- [x] `.industry-chip-count`: `color: var(--muted); font-size: 0.78rem; font-weight: 700;`
- [x] `.industry-chip-check`: 기본은 `display: none;`
- [x] `.industry-chip[aria-pressed="true"]`: `border-color: #17231e; background: #17231e; color: #fff; font-weight: 700;` 그 안의 `.industry-chip-check`는 `display: inline;`, `.industry-chip-count`는 `color: #c4cdc7;`
- [x] `.industry-count`: `margin: 0.9rem 0 0; color: var(--muted); font-size: 0.85rem;`
- [x] `.reference-grid`의 `margin-top`을 `2.5rem`에서 `1.5rem`으로 줄인다(필터가 그 위에 들어오므로). 스크립트가 꺼져 필터가 없을 때는 간격이 1rem 줄어드는 것 말고 달라지는 것이 없다.
- [x] `.tag-industry`: `color: #17231e;`
- [x] `.results-empty`: `margin: 1.5rem 0 0; padding: 1.5rem; border: 1px dashed #dce1d8; border-radius: 0.9rem; color: var(--muted); font-size: 0.88rem; text-align: center;`
- [x] 초점 표시는 기존 `button:focus-visible` 규칙(3px 테두리)이 칩에 그대로 적용되므로 따로 만들지 않는다.
- [x] 명암비: 흰 바탕의 `#17231e` 글자, `#17231e` 바탕의 흰 글자, 흰 바탕의 `--muted`(#64716b, 약 5.1:1), `#17231e` 바탕의 `#c4cdc7` 모두 4.5:1 이상이다.

### Step 8. 주소에 선택 남기기와 주소로 시작하기 (`script.js`) — US3.1, US3.2 / FR6.1–FR6.7

- [x] 시작할 때 `new URLSearchParams(window.location.search).get("industry")`를 읽는다. 쉼표로 나누고, 앞뒤 공백을 떼고, 소문자로 바꾸고, 목록에 있는 식별자만 남기고, 중복을 없앤다. 남은 것이 없으면 "전체"로 시작한다.
- [x] 상태가 바뀔 때마다 `history.replaceState`로 주소를 바꾼다(뒤로 가기 기록이 쌓이지 않는다). 선택이 있으면 `industry` 값을 업종 목록 순서대로 쉼표로 이어 넣고, 없으면 `industry`를 지운다. 주소의 다른 값과 `#` 뒤 표기는 그대로 둔다. `replaceState`가 실패하는 환경(파일을 직접 연 일부 브라우저)에서도 필터는 계속 동작하도록 `try { ... } catch (error) { console.warn(...) }`로 감싼다.
- [x] 주소에서 읽은 업종이 하나라도 있고 주소에 `#` 뒤 표기가 없으면, 시작할 때 레퍼런스 섹션으로 화면을 옮긴다(`section.scrollIntoView({ behavior: "instant", block: "start" })`). 이미지가 늦게 불러와져 위치가 밀릴 수 있으므로 `window`의 `load` 때 한 번 더 옮기되, 그 사이에 방문자가 직접 움직였으면(`wheel`, `touchstart`, `keydown` 중 하나가 있었으면) 옮기지 않는다.
- [x] 헤더 메뉴의 `href="#about"` 등은 고치지 않는다. 물음표 뒤 값은 `#` 이동에 영향받지 않으므로 선택이 유지된다.

### Step 9. 새 버전 표기 (`index.html`) — US4.3 / NFR5

- [x] `style.css?v=20261203b`를 `style.css?v=20261206a`로 올린다.
- [x] `script.js`를 `script.js?v=20261206a`로 바꾼다(지금은 버전 표기가 없다).

### Step 10. 확인 항목 목록대로 스스로 점검 — 전체 이야기

- [x] `unit-test-instructions.md`의 항목 가운데 파일을 읽어 확인할 수 있는 것(카드 53개에 업종 값이 있는지, 업종별 개수가 표와 같은지, 기존 문구가 그대로인지, 문법 오류가 없는지)을 점검하고 결과를 돌려준다. 브라우저에서 하는 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- `README.md`, `.gitignore`, `assets/`의 이미지 변경
- 카드의 세부 표현 정리, "47개 광고주" 문구 수정, 성과 수치 변경
- `script.js` 앞부분(1–49행) 기존 코드 변경
- 커밋과 push: 이 단계에서는 하지 않는다. Build and Test 단계에서 확인 항목을 모두 통과한 뒤 팀 규칙대로 `main`에 커밋하고 push한다.

## 계획에서 달라지는 점 (요구사항·이야기 대비)

- **스크립트가 꺼졌을 때 큰 업종 이름은 보이지 않는다.** 이야기 AC4.2.3은 "스크립트가 꺼져도 큰 업종 이름이 보인다"였다. 그러려면 큰 업종 이름을 카드 53개의 글자로 직접 적어야 해서, "이름을 한 곳에서만 정한다"(NFR6, AC5.1.4)와 "카드에는 업종 값 하나만 적는다"(US5.1)와 부딪힌다. 운영 편의를 택해 이름은 스크립트가 붙인다. 스크립트가 꺼지면 카드와 태그는 지금 화면과 똑같이 보인다(나빠지지 않는다).
- **`data-testid`는 넣지 않는다.** 자동 테스트를 두지 않는 팀 규칙에 따라, 칩과 카드는 `data-industry-chip`, `data-industry` 속성으로 구별한다.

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
