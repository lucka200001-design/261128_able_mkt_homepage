# Developer Code Scan

- 실행일: 2026-12-06
- 기준 커밋: `78c972fb19951d461b18bac3c9e6c228c1ab5024`
- 범위: FOCUSED (커밋 78c972f가 넣은 레퍼런스 업종 필터)
- 방식: 읽기 전용. 테스트, 빌드, 프로그램은 실행하지 않았다.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - `index.html` (571줄 전체. 중심은 `section#references` 114–550행)
  - `style.css` (844줄 전체. 중심은 319–400행의 `[hidden]`, `.industry-*`, `.tag-industry`, `.results-empty`, `.reference-grid`)
  - `script.js` (242줄 전체. 중심은 51–242행의 필터 블록)
- **Skimmed only**:
  - `README.md` (13줄, 필터 언급 없음)
  - `assets/` (이미지 8개의 파일명만 확인, 내용은 열지 않음)
  - `.gitignore` (이전 실행의 기록만 참고)
- **Left out**:
  - 해당 없음 (빌드 산출물, 의존성 폴더, 도구 캐시가 저장소에 없다)

### Packages Found
- (패키지 없음) — 정적 단일 페이지 — HTML / CSS / JavaScript — ABLE MKT 소개 홈페이지. 파일 3개가 전부다.

### Build System
- **Type**: 없음 (브라우저가 파일을 그대로 읽는다)
- **Config Files**: 없음
- **Build Dependencies**: `index.html` → `style.css?v=20261206a`(11행), `index.html` → `script.js?v=20261206a`(12행, `defer`)

### APIs Discovered
- 서버 API — 없음 — 0개
- 주소 파라미터 `?industry=` — `script.js` 142–163행 — 읽기 1곳, 쓰기 1곳. 쉼표로 구분한 업종 식별자 목록을 받는다
- DOM 계약(필터) — `index.html` 120–123, 544행과 `script.js` 51–79행 — `data-industry-filter`, `data-industry-chips`, `data-industry-count`, `data-results-empty`, 카드의 `data-industry`

### Frameworks & Libraries
- (없음) — — 브라우저 표준 API만 사용: `URLSearchParams`, `history.replaceState`, `Set`, `Element.hidden`, `scrollIntoView`, `dispatchEvent(new Event("scroll"))`

### Test Coverage
- **Test Directories**: 없음
- **Test Frameworks**: 없음
- **Coverage Config**: absent

### Code Quality Indicators
- **Linting**: 없음 (설정 파일 없음. 형식은 손으로 일관되게 유지: 2칸, 큰따옴표, 세미콜론)
- **CI/CD**: 없음 (GitHub Pages가 `main`을 그대로 서빙)
- **Documentation**: `README.md` 있음(필터 설명 없음). 필터 블록에는 한국어 주석 7개가 의도를 설명한다

### 필터 구현 상세 (의도 영역)

**마크업 (`index.html`)**

| 행 | 요소 | 내용 |
|---|---|---|
| 120 | `div.industry-filter[data-industry-filter][hidden]` | 필터 뿌리. 처음에는 숨겨져 있고 스크립트가 준비를 마치면 보인다 |
| 121 | `div.industry-chips[role="group"][aria-label="업종 필터"][data-industry-chips]` | 칩이 들어갈 빈 그릇. 칩은 스크립트가 만든다 |
| 122 | `p.industry-count[role="status"][aria-live="polite"][data-industry-count]` | 개수 문구 |
| 125–229 | `article.reference-card[data-industry]` 6개 | shopping, law, restaurant, insurance, leisure, living |
| 256–536 | `li.result-card[data-industry]` 47개 | 아래 분포 |
| 544 | `p.results-empty[data-results-empty][hidden]` | "선택한 업종의 운영 성과 카드가 없습니다." |

**카드의 `data-industry` 분포 (53개)**

| 식별자 | 칩 이름 | 대표 카드 | 성과 카드 | 합계 |
|---|---|---|---|---|
| `vehicle` | 차량·렌트 | 0 | 10 | 10 |
| `shopping` | 식품·쇼핑 | 1 | 8 | 9 |
| `living` | 청소·생활 서비스 | 1 | 6 | 7 |
| `health` | 의료·뷰티·건강 | 0 | 5 | 5 |
| `restaurant` | 음식점 | 1 | 3 | 4 |
| `law` | 법률 | 1 | 3 | 4 |
| `education` | 교육 | 0 | 3 | 3 |
| `insurance` | 보험 | 1 | 2 | 3 |
| `marketing` | 마케팅·광고 | 0 | 2 | 2 |
| `leisure` | 숙박·레저 | 1 | 1 | 2 |
| `etc` | 기타 | 0 | 4 | 4 |

모든 업종에 성과 카드가 1개 이상 있어, 업종을 하나만 골라도 지금 데이터에서는 `.results-empty`가 보이지 않는다. 대표 카드가 없는 업종(`vehicle`, `health`, `education`, `marketing`, `etc`)을 고르면 `.reference-grid` 전체가 숨는다.

**스크립트 (`script.js` 51–242행)**

| 행 | 이름 | 하는 일 |
|---|---|---|
| 51–55 | 초기화, 가드 | `[data-industry-filter]`마다 실행. 칩 그릇, 개수 문구, 조상 `section` 중 하나라도 없으면 건너뛴다 |
| 59–75 | `industries`, `allChipId`, `fallbackIndustryId`, `tagSeparator`, `industryIds` | 업종 11개의 식별자, 이름, 순서를 한 곳에서 정한다. `"all"`, `"etc"`, `" · "` |
| 77–79 | `referenceGrid`, `resultsEmpty`, `sliderTracks` | 섹션 안의 관련 요소 |
| 82–85 | `industryOf(card)` | `data-industry`가 비었거나 목록에 없으면 `etc` |
| 87–91 | `cards` | `.reference-card, .result-card`를 `{ element, industryId, isReference }`로 |
| 92 | `selectedIds = new Set()` | **선택 상태. 빈 Set이 "전체"다** |
| 93 | `chips` | 만든 칩 버튼 목록 |
| 95–117 | `createChip(id, label, count)` | `button.industry-chip[data-industry-chip][aria-pressed="false"]` 안에 `✓`(`.industry-chip-check`), 이름, 개수 |
| 120–140 | `labelTag(card)` | 카드 태그 앞에 `span.tag-industry`로 큰 업종 이름을 붙인다 |
| 142–146 | `readSelectionFromAddress()` | `?industry=`를 쉼표로 나눠 소문자로 맞추고, **목록에 있는 것만 `industries` 순서로** 돌려준다 |
| 149–163 | `writeSelectionToAddress()` | 다른 파라미터와 `#` 표기는 두고 `industry=` 값만 바꾼다. 선택을 `industries` 순서로 쉼표로 이어 `history.replaceState`. 실패하면 `console.warn`만 남기고 계속 동작 |
| 165–194 | `render()` | `isAll = selectedIds.size === 0`. 칩의 `aria-pressed`, 카드의 `hidden`, `.reference-grid`와 `.results-empty`의 `hidden`, 개수 문구, 슬라이더 표시 맞춤 |
| 196–202 | `toggleSelection(id)` | **"전체"는 `clear()`, 고른 칩은 `delete`, 안 고른 칩은 `add`**. 이어서 `render()`와 `writeSelectionToAddress()` |
| 204–206 | `scrollToSection()` | `section.scrollIntoView({ behavior: "instant", block: "start" })` |
| 208–220 | 칩 만들기 | "전체" + 업종 11개. 칩마다 `click` → `toggleSelection` |
| 222 | 태그 표기 | `cards.forEach(labelTag)` |
| 224–227 | 첫 상태 | 주소에서 읽은 값을 `selectedIds`에 넣고 `render()`, `filter.hidden = false` |
| 230–241 | 열 때 위치 맞춤 | `initialIds.length > 0`이고 `#` 표기가 없으면 섹션으로 이동. `load` 때 한 번 더(방문자가 휠, 터치, 키를 쓰지 않았을 때만) |

**스타일 (`style.css`)**

| 행 | 선택자 | 내용 |
|---|---|---|
| 319–321 | `[hidden]` | `display: none !important`. `.result-card`의 `display: flex`와 그리드를 이긴다 |
| 323–325 | `.industry-filter` | 위 여백 |
| 327–331 | `.industry-chips` | `flex-wrap: wrap`, 간격 0.5rem |
| 333–348 | `.industry-chip` | 알약 모양, 높이 2.5rem 이상, `white-space: nowrap` |
| 350–354 | `.industry-chip-count` | 개수 글자 |
| 356–358 | `.industry-chip-check` | 기본은 숨김 |
| 360–373 | `.industry-chip[aria-pressed="true"]`와 그 안의 check, count | 눌린 칩은 어두운 배경과 흰 글자, `✓` 표시 |
| 375–379 | `.industry-count` | 개수 문구 |
| 381–383 | `.tag-industry` | 태그 속 큰 업종 이름의 색 |
| 385–393 | `.results-empty` | 점선 테두리 안내문 |
| 395–400 | `.reference-grid` | 3열 그리드, 위 여백 1.5rem |

필터 전용 반응형 규칙은 없다. 칩은 좁은 화면에서 줄바꿈으로 흐른다.

**개수 문구 (`script.js` 188–190행)**: 전체일 때 `전체 53개 사례`, 고른 상태일 때 `53개 중 N개 사례`. 53은 `cards.length`다.

### Technical Debt Signals
- 선택 상태가 여러 개를 전제로 짜여 있다: `Set`, 쉼표 목록 읽기와 쓰기, `initialIds` 배열 (`script.js` 92, 142–146, 154–155, 196–202, 224–225, 230행)
- `✓` 표시와 `aria-pressed`는 "여러 개를 켜고 끄는" 버튼의 표현이다 (`script.js` 100–105행, `style.css` 356–369행, `index.html` 121행의 `role="group"`)
- `readSelectionFromAddress`는 주소에 적힌 순서가 아니라 `industries` 순서로 돌려준다. 여러 값이 든 주소에서 "첫 번째"가 무엇인지 코드에 정해져 있지 않다 (`script.js` 145행)
- 주소 문자열을 손으로 쪼개 다시 잇는다 (`script.js` 150–157행). 다른 파라미터를 건드리지 않으려는 의도이고 지금 동작에는 문제가 없다
- 필터 블록은 파일 끝에 있어, 상단의 확인 없는 접근(5, 7, 13행)이 실패하면 실행되지 않는다
- "47개 광고주" 문구(`index.html` 253행)와 필터의 53개(`cards.length`)는 세는 대상이 다르다. 앞의 것은 손으로 적은 성과 카드 수다
- 필터 블록이 191줄이고 한 콜백 안에 있다. TODO/FIXME/HACK 주석은 없다

## Handoff Summary
- **Intent-relevant finding**: 업종 필터는 여러 개 선택을 전제로 만들어져 있고, 그 전제는 `script.js` 한 블록에 모여 있다. 택1로 바꾸면 닿는 곳은 (1) 상태 `selectedIds = new Set()`(92행), (2) `toggleSelection`의 넣고 빼기(196–202행), (3) `render()`의 `isAll`, `isPressed`, `isVisible` 판정(166, 173, 178행), (4) `?industry=` 읽기의 쉼표 나누기(142–146행)와 쓰기의 `join(",")`(154–155행), (5) 첫 상태와 위치 맞춤 조건 `initialIds`(224–225, 230행)다. 개수 문구(188–190행), "전체" 칩(197, 208행), 카드의 `data-industry`, 숨김 처리와 슬라이더 맞춤(186–193행)은 선택 개수와 무관하게 그대로 쓸 수 있다.
- **Risks / follow-up**:
  - 이미 공유된 주소에 `?industry=vehicle,law`처럼 값이 여러 개 들어 있을 수 있다. 택1에서 이 주소를 어떻게 열지(하나만 고름 / 전체로 엶) 정해야 한다. 식별자 자체는 바꾸지 않는다(`script.js` 57–58행 주석).
  - 고른 칩을 다시 눌렀을 때의 동작(전체로 돌아감 / 그대로 둠)을 정해야 한다. 지금은 빼기다.
  - `✓` 표시와 `aria-pressed`를 그대로 둘지 정해야 한다. 표현을 바꾸면 `style.css` 356–373행과 `index.html` 121행도 함께 바뀐다.
  - `script.js`를 바꾸면 `index.html` 12행의 `script.js?v=20261206a`를 올려야 한다. `style.css`를 바꾸면 11행의 값도 올린다(팀 규칙).
  - 확인 항목: 메뉴 토글, 연도 표기, 슬라이더, 반응형 열 배치가 깨지지 않아야 한다. 슬라이더가 든 `law` 대표 카드는 숨겼다 보일 때 표시가 맞는지 확인한다.
