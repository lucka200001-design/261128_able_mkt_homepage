# Code Generation Plan: 네이버 광고 성과를 레퍼런스 카드로 추가

## Summary

- Builds: 레퍼런스 목록 끝에 네이버 카드 41개(광고 계정 하나에 카드 하나)를 더하고, 머리말과 하단 안내 문구에 네이버 수치의 기준을 적는다
- Touches: `index.html`(카드 41개, 머리말 한 줄, 안내 문구, `style.css?v=`), `style.css`(머리말 두 줄 사이 간격 규칙 하나). `script.js`는 바꾸지 않는다. 새 파일 없음
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 24개 항목을 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR5, NFR1–NFR5)
- 담당자의 답: 수치 여섯 가지 모두(Q1: A), 이름은 사업자명(Q2: A), 실적 없는 계정도 수치 없이 올림(Q3: B)
- 팀 규칙(`team.md`): 빌드·라이브러리·테스트 도구 없음, 들여쓰기 2칸, 큰따옴표, CSS 속성 한 줄에 하나, 케밥 표기, 화면 문구 한국어

## 지금 코드

- `index.html` 131행: `p.reference-basis`(당근 기준). 132–543행: `ul.reference-grid`의 카드 53개. 마지막 카드는 541행 `p.result-period`로 끝난다. 546–548행: `p.reference-note`.
- 작은 성과 카드의 구조: `li.result-card[data-media][data-industry]` 안에 `p.result-tag`, `h3`, `strong.result-key`, `p.result-sub`, 필요할 때 `p.result-period`.
- `script.js`의 필터는 카드의 `data-media`, `data-industry`를 읽어 칩의 수를 센다. 카드를 더하면 수가 따라 바뀐다.

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 네이버 카드 41개 (`index.html`) — FR1.1–FR1.5, FR2.1–FR2.5, NFR4, NFR5

- [x] 기존 마지막 카드의 `</li>` 뒤, `</ul>` 앞에 아래 표의 순서대로 카드 41개를 더한다. 기존 카드와 같은 들여쓰기를 쓴다.
- [x] 실적이 있는 카드(39개)의 모양:

```html
<li class="result-card" data-media="naver" data-industry="{업종}">
  <p class="result-tag">{태그}</p>
  <h3>{이름}</h3>
  <strong class="result-key">클릭 {클릭}회</strong>
  <p class="result-sub">노출 {노출}회 · 클릭률 {클릭률}% · 총비용 {총비용}원 · 전환 {전환}건 · 전환매출액 {전환매출액}원</p>
  <p class="result-period">{기간} 운영</p>
</li>
```

- [x] 표에서 전환이 "-"이면 " · 전환 …건"을, 전환매출액이 "-"이면 " · 전환매출액 …원"을 쓰지 않는다. 기간이 "-"이면 `p.result-period` 줄을 쓰지 않는다.
- [x] 실적이 없는 카드(21번, 39번)의 모양: `strong.result-key`와 `p.result-period` 없이 `<p class="result-sub">기간 중 집행 실적 없음</p>`만 쓴다.
- [x] 숫자는 표의 값을 쉼표까지 그대로 옮긴다. 계산하거나 반올림하지 않는다.
- [x] 이름에 `&`가 있으면 `&amp;`로 쓴다(표에는 없다).

| # | 이름 | 업종 | 태그 | 클릭 | 노출 | 클릭률 | 총비용 | 전환 | 전환매출액 | 기간 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 주식회사 밸리브 · 5_센트올 | shopping | ADVoost 쇼핑 · 성과형 디스플레이 | 90,843 | 12,988,555 | 0.70 | 49,085,957 | 3,536 | 206,253,379 | 2025.12.10 – 2026.08.12 |
| 2 | 주식회사 에이치앤에프 · A_더리얼 | shopping | 성과형 디스플레이 | 75,450 | 17,871,270 | 0.42 | 94,473,795 | 11,886 | 840,899,760 | 2026.04.13 – 12.03 |
| 3 | barunls | shopping | 파워링크 · 쇼핑검색 · ADVoost 쇼핑 | 1,771 | 312,512 | 0.57 | 586,849 | 80 | 2,094,200 | - |
| 4 | 바른상회 | shopping | 파워링크 · 쇼핑검색 · ADVoost 쇼핑 | 4,170 | 229,636 | 1.82 | 1,982,855 | 440 | 36,977,790 | 2026.06.19 – 12.03 |
| 5 | 주식회사 에이치앤에프 · B_더리얼 | shopping | 성과형 디스플레이 | 13,052 | 2,632,459 | 0.50 | 15,017,821 | 1,874 | 117,520,930 | 2026.08.11 – 12.03 |
| 6 | (주)클릭나라 신계지점 | shopping | 파워링크 · 쇼핑검색 · ADVoost 쇼핑 · 성과형 디스플레이 | 11,629 | 2,046,659 | 0.57 | 14,456,527 | 614 | 470,030,600 | 2026.03.27 – 12.03 |
| 7 | 우렁총각 | living | 파워링크 | 1,766 | 94,610 | 1.87 | 2,197,106 | - | - | 2025.12.02 – 2026.12.03 |
| 8 | 디에스에스(DSS) | shopping | 쇼핑검색 | 310 | 14,603 | 2.12 | 43,461 | - | - | 2025.12.01 – 2026.01.01 |
| 9 | 22인터내셔널 | shopping | 파워링크 · 쇼핑검색 · ADVoost 쇼핑 | 175,107 | 22,702,112 | 0.77 | 112,222,551 | 25,320 | 6,284,002,600 | - |
| 10 | 코즈트레이딩 | shopping | 쇼핑검색 · ADVoost 쇼핑 | 3,071 | 947,202 | 0.32 | 1,658,617 | 706 | 28,929,397 | 2026.04.23 – 12.03 |
| 11 | 그리디센트 | etc | 파워링크 · 플레이스 | 2,251 | 151,882 | 1.48 | 791,318 | - | - | 2025.12.01 – 2026.04.29 |
| 12 | 오블리주 코리아 | etc | 파워링크 · 파워컨텐츠 | 14,470 | 658,122 | 2.20 | 39,639,856 | 599 | - | - |
| 13 | 패밀리 홈닥터 | living | 파워링크 · 플레이스 | 4,908 | 136,944 | 3.58 | 14,723,129 | - | - | 2026.02.24 – 09.30 |
| 14 | 주식회사 착한 | shopping | 파워링크 · 쇼핑검색 · 브랜드검색 · ADVoost 쇼핑 | 182,888 | 3,574,823 | 5.12 | 259,212,169 | 36,005 | 3,039,544,960 | - |
| 15 | 제주그린존 | living | 파워링크 · 플레이스 | 6,571 | 7,591,905 | 0.09 | 7,334,432 | - | - | - |
| 16 | 에이블마케팅 광고대행 성수 뚝섬역점 | marketing | 파워링크 · 플레이스 | 612 | 171,027 | 0.36 | 344,206 | - | - | 2025.12.01 – 2026.10.29 |
| 17 | 에이블마케팅 광고대행 성수 뚝섬역점 (두 번째 계정) | marketing | 파워링크 | 173 | 586,295 | 0.03 | 25,261 | - | - | 2026.07.04 – 07.13 |
| 18 | 주식회사 스마트윈드 · lunaria1019:naver | shopping | 쇼핑검색 · ADVoost 쇼핑 · 성과형 디스플레이 | 61,339 | 9,220,989 | 0.67 | 47,685,429 | 5,358 | 3,143,688,498 | 2025.12.01 – 2026.12.01 |
| 19 | 나도(NADO) | shopping | 쇼핑검색 · ADVoost 쇼핑 | 5,666 | 1,722,407 | 0.33 | 2,351,300 | 935 | 44,596,280 | 2026.06.09 – 12.03 |
| 20 | 포인트스키 | education | 파워링크 · 플레이스 · 파워컨텐츠 · 성과형 디스플레이 | 17,547 | 5,121,992 | 0.34 | 14,189,634 | 190 | 24,750,000 | - |
| 21 | 우곱집(안양점) | restaurant | 네이버 광고 | 실적 없음 | | | | | | |
| 22 | (주)에스엠지 | etc | 파워링크 | 3,491 | 1,151,513 | 0.30 | 4,786,117 | - | - | - |
| 23 | (주)에스에스플러스 | shopping | 파워링크 · 쇼핑검색 · 파워컨텐츠 · ADVoost 쇼핑 · 성과형 디스플레이 | 34,115 | 4,055,934 | 0.84 | 22,182,445 | 4,659 | 153,326,874 | - |
| 24 | 곤지암렌탈샵 코코넛 | leisure | 파워링크 · 쇼핑검색 · 플레이스 · 성과형 디스플레이 | 38,677 | 5,658,454 | 0.68 | 51,734,754 | 4,569 | 27,074,816 | - |
| 25 | 거제 에어컨청소 세탁기청소 우렁총각 | living | 파워링크 · 플레이스 | 1,533 | 1,516,971 | 0.10 | 965,649 | - | - | 2026.05.12 – 12.03 |
| 26 | 주식회사 에이치앤에프 · 더리얼 | shopping | 파워링크 · 쇼핑검색 · 브랜드검색 · ADVoost 쇼핑 · 성과형 디스플레이 | 71,856 | 15,155,717 | 0.47 | 35,968,363 | 10,899 | 746,215,070 | - |
| 27 | 루미북클럽초록지붕독서논술교습소 | education | 파워링크 · 플레이스 | 205 | 39,182 | 0.52 | 40,221 | - | - | - |
| 28 | 주식회사 바이터널 · 리쥬잇 | shopping | 파워링크 | 8 | 222 | 3.60 | 798 | - | - | 2026.10.07 – 12.03 |
| 29 | 링키영어아소비도래울학원 | education | 파워링크 · 플레이스 | 599 | 1,423,020 | 0.04 | 90,204 | - | - | 2026.10.23 – 12.03 |
| 30 | 미디엄템포 | shopping | 쇼핑검색 · ADVoost 쇼핑 · 성과형 디스플레이 | 31,135 | 1,302,287 | 2.39 | 17,842,534 | 6,421 | 277,892,540 | - |
| 31 | 주식회사 밸리브 · 밸리브(센트올) | shopping | 파워링크 · 쇼핑검색 · ADVoost 쇼핑 · 성과형 디스플레이 | 39,709 | 17,609,317 | 0.23 | 44,137,234 | 4,824 | 338,780,893 | - |
| 32 | (주)클릭나라 | shopping | 파워링크 · 쇼핑검색 · 파워컨텐츠 · ADVoost 쇼핑 · 성과형 디스플레이 | 741,935 | 173,667,598 | 0.43 | 357,821,755 | 64,914 | 90,224,747,375 | - |
| 33 | 주식회사 스마트윈드 · 스마트윈드 | shopping | 파워링크 · 쇼핑검색 · ADVoost 쇼핑 · 성과형 디스플레이 | 18,882 | 9,244,634 | 0.20 | 12,771,332 | 2,566 | 342,000,110 | 2026.08.28 – 12.03 |
| 34 | 아름 | shopping | 파워링크 · 쇼핑검색 · 플레이스 | 24,199 | 13,517,399 | 0.18 | 3,840,466 | 39 | 10,137,100 | - |
| 35 | 주식회사 바이터널 · 아무브 | shopping | 파워링크 | 136 | 293,122 | 0.05 | 13,106 | - | - | 2026.09.30 – 12.03 |
| 36 | 애니베어코리아 | shopping | 파워링크 · 쇼핑검색 | 3,101 | 1,639,582 | 0.19 | 3,598,939 | 183 | 3,291,850 | 2026.09.24 – 12.01 |
| 37 | 애니베어 | shopping | 파워링크 · ADVoost 쇼핑 | 1,452 | 261,138 | 0.56 | 1,097,716 | 343 | 6,190,590 | 2026.10.17 – 11.27 |
| 38 | 우이며녹 백합칼국수 마시란점 | restaurant | 파워링크 · 플레이스 | 47,051 | 3,301,905 | 1.42 | 21,365,975 | - | - | - |
| 39 | 우이며녹 백합칼국수 마시란점 (두 번째 계정) | restaurant | 네이버 광고 | 실적 없음 | | | | | | |
| 40 | 천궁 | restaurant | 파워링크 · 플레이스 | 23,733 | 1,710,494 | 1.39 | 7,405,958 | - | - | 2026.05.28 – 11.04 |
| 41 | 한강캠핑 | leisure | 파워링크 · 플레이스 | 27,967 | 1,894,513 | 1.48 | 3,316,648 | - | - | 2026.06.17 – 12.03 |

표의 합계(점검용): 클릭 1,783,378 / 노출 342,219,006 / 총비용 1,267,002,487(카드에 적힌 원 단위 값의 합. 수집 자료의 합계 1,267,002,484는 반올림 전 값을 더한 것이라 3원 다르다) / 전환 186,960 / 전환매출액 106,368,945,612. 전환이 적힌 카드 23개, 전환매출액이 적힌 카드 22개, 기간이 적힌 카드 23개.

이름에 대한 메모: 16·17번은 계정명이 로그인 아이디라서 NFR5에 따라 계정명을 붙이지 않고 FR1.3의 "(두 번째 계정)" 방식으로 구분한다. 6번과 32번은 사업자명이 서로 달라(신계지점 유무) 계정명을 붙이지 않는다.

### Step 2. 기준 표기 (`index.html`) — FR3.1, FR3.2

- [x] 131행의 당근 `p.reference-basis` 바로 뒤에 한 줄을 더한다: `<p class="reference-basis">네이버 운영 성과는 최근 1년(2025.12.01 – 2026.12.03) 네이버애즈 실제 광고 관리 화면 기준 · 41개 광고 계정 (별도 표기 제외)</p>`
- [x] `p.reference-note`의 "…업체 프로필 단골 수는 2026.12 조회 기준)," 뒤, "업종·지역·예산에 따라…" 앞에 문장을 넣는다: "네이버 수치는 네이버애즈 광고 관리 화면 기준이며(2025.12.01–2026.12.03, 2026.12 조회 · 클릭률은 클릭수 ÷ 노출수),". 당근 문장의 글자는 바꾸지 않는다.

### Step 3. 머리말 간격 (`style.css`) — NFR2, NFR4

- [x] `.reference-basis` 규칙 뒤에 더한다: `.reference-basis + .reference-basis { margin-top: 0.25rem; }` (속성은 한 줄에 하나).

### Step 4. 버전 표기 (`index.html`) — NFR3

- [x] `style.css?v=20261207a` → `style.css?v=20261207b`. `script.js?v=`는 그대로 둔다.

### Step 5. 스스로 점검 — FR1.1, FR5.1, NFR1

- [x] `index.html`에서 `data-media="naver"` 41개, `data-media="daangn"` 52개, `data-media="meta"` 1개인지 센다.
- [x] `git diff`에서 기존 카드 53개의 줄이 하나도 바뀌지 않았는지 확인한다.
- [x] `git diff --stat`으로 바뀐 파일이 `index.html`, `style.css` 두 개뿐인지 확인한다. 브라우저 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- `script.js` 변경, 기존 카드 변경, 같은 광고주의 계정 합치기, 이미지 추가
- 광고 계정 ID, 로그인 아이디, 비즈머니 잔액 표기 (NFR5)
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
