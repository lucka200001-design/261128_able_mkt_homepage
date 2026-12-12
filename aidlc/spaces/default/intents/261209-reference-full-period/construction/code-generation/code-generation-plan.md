# Code Generation Plan: 광고주 레퍼런스 수치를 전체 기간으로 변경

## Summary

- Builds: 네이버 카드 41개의 수치를 조회 가능한 전체 기간(2024.12.08 – 2026.12.03)의 값으로 바꾸고, 네이버 머리말과 하단 안내 문구의 기간 표기를 맞춘다. 당근은 수집해 보니 일부 광고주만 조회되어 이번에는 바꾸지 않는다(Step 2 참고)
- Touches: `index.html`의 레퍼런스 섹션만. `style.css`와 `script.js`는 바꾸지 않는다. 새 사이트 파일 없음. 수집한 수치는 이 기록 폴더의 `collected-data.md`와 `collect/`에 남긴다
- Tests: 자동 테스트 없음(팀 규칙). 브라우저 확인 항목 목록 1개, 15개 항목을 화면 폭 네 구간에서 확인

## 근거로 삼은 것

- `requirements.md` (FR1–FR4, NFR1–NFR5)
- 담당자의 답: 네이버와 당근 모두 다시 수집(Q1: B), 끝 날짜 2026.12.03 유지(Q2: B)
- 앞선 네이버 수집 결과(2026-12-07, 41개 계정, 2025.12.01 – 2026.12.03)와 그때 쓴 방법: 네이버애즈 대시보드의 일별 수치를 계정별로 합한다
- 당근 조회 한도: 한 번에 31일, 최근 13개월
- 팀 규칙(`team.md`): 들여쓰기 2칸, 큰따옴표, 케밥 표기, 화면 문구 한국어

## 지금 코드

- `index.html` 131–132행: 머리말 두 줄(`p.reference-basis`). 둘 다 "최근 1년(2025.12.01 – 2026.12.03)".
- `index.html` 148–215행: 대표 카드 가운데 당근 전문가모드 3건(법률사무소 류, 천궁, 보험 리쿠르팅 A사).
- `index.html` 257–543행: 당근 운영 성과 카드(`li.result-card[data-media="daangn"]`). 카드마다 적힌 항목이 다르다. 기간을 따로 적은 카드 5개.
- `index.html` 544–810행: 네이버 카드 41개(`li.result-card[data-media="naver"]`).
- `index.html` 814–816행: 하단 안내 문구(`p.reference-note`).

## 구현 단계

테스트 순서는 팀의 Testing Posture대로 "먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 확인"이다. 자동 테스트와 테스트 설정 파일은 팀 규칙상 만들지 않는다. 데이터 저장소, 서버, API 계층은 이 사이트에 없어 해당 단계가 없다.

### Step 1. 네이버 수치 수집 — FR1.1, FR1.3–FR1.5, NFR4, NFR5

- [x] 네이버애즈에 로그인된 브라우저에서 광고 계정 41개의 대시보드 일별 수치를 읽는다. 읽기만 한다. 설정, 캠페인, 예산, 입찰, 결제를 바꾸지 않고 비밀번호를 입력하지 않는다.
- [x] 기간은 계정마다 조회가 허용되는 가장 이른 날짜부터 2026.12.03까지다. 조회가 허용되는 가장 이른 날짜와, 그보다 앞선 실적이 잘렸는지 여부를 함께 적는다. → 실적은 2024.12.08부터만 나온다(최근 2년 보관). 12개 계정이 그 날짜에서 시작한다.
- [x] 계정별로 노출수, 클릭수, 총비용, 전환수, 전환매출액의 합과 실적이 있는 첫 날·마지막 날, 노출이 있었던 광고 유형을 적는다. → `collect/naver-raw.txt`, `collect/naver-table.md`
- [x] 2025.12.01 – 2026.12.03 구간의 합이 앞선 수집 결과, 그리고 지금 카드의 글자와 같은지 계정별로 대조한다. → 41개 모두 같다.

### Step 2. 당근 수치 수집 — FR2.1–FR2.4, NFR5 (이번에는 반영하지 않음)

- [x] 당근 광고 조회 도구로 광고 계정 목록을 읽는다. → 지금 연결된 로그인으로는 28개 계정만 보인다. 레퍼런스의 50개 광고주 가운데 26개쯤은 다른 로그인의 계정이라 조회할 수 없다.
- [x] 조회가 허용되는 가장 이른 날짜를 확인한다. → 2025.11.09. 지금 기준(2025.12.01)보다 22일 길다.
- [x] 조회되는 계정의 새 구간(2025.11.09 – 11.30) 실적을 확인한다. → 하브안경 하나만 실적이 있다.
- 일부 광고주만 바꾸면 머리말의 기간과 카드가 어긋나므로, 당근 카드와 당근 머리말은 이번에 바꾸지 않는다. FR2.1–FR2.4는 미완료로 남기고 담당자에게 알린다. 자세한 내용은 `collected-data.md`.

### Step 3. 카드 수치 (`index.html`) — FR1.1–FR1.5, FR4.1

- [x] 프로젝트 폴더에서 아래 명령으로 네이버 카드 41개를 바꾼다(`--write`를 빼면 바꾸지 않고 점검만 한다). 스크립트는 카드의 이름, 순서, `data-media`, `data-industry`를 건드리지 않는다.

```
python aidlc/spaces/default/intents/261209-reference-full-period/construction/code-generation/collect/apply_naver.py aidlc/spaces/default/intents/261209-reference-full-period/construction/code-generation/collect/naver-raw.txt index.html aidlc/spaces/default/intents/261209-reference-full-period/construction/code-generation/collect/naver-table.md --write
```

- [x] 결과: `strong.result-key`("클릭 N회"), `p.result-sub`("노출 …회 · 클릭률 …% · 총비용 …원[ · 전환 …건][ · 전환매출액 …원]"), 실적이 있는 카드 39개 모두의 `p.result-period`("YYYY.MM.DD – YYYY.MM.DD 운영", 같은 해면 뒤쪽은 "MM.DD"), 태그 3개 추가(lunaria1019 파워링크, 포인트스키 ADVoost 쇼핑, 아름 ADVoost 쇼핑).
- [x] 실적이 없는 네이버 카드 2개는 지금 글자("기간 중 집행 실적 없음") 그대로 둔다. 조회 가능한 기간이 2년으로 한정되어 "기간 중"이 여전히 맞는 말이다.
- [x] 당근 카드와 메타 카드는 바꾸지 않는다.

### Step 4. 기준 표기 (`index.html`) — FR3.1, FR3.2

- [x] 머리말 첫 줄(당근)은 바꾸지 않는다.
- [x] 머리말 둘째 줄: "네이버 운영 성과는 조회 가능한 전체 기간(최근 2년, 2024.12.08 – 2026.12.03) 네이버애즈 실제 광고 관리 화면 기준 · 41개 광고 계정 (운영 기간은 카드별 표기)".
- [x] 하단 안내 문구에서 네이버 부분의 "(2025.12.01–2026.12.03, 2026.12 조회 · 클릭률은 클릭수 ÷ 노출수)"를 "(2024.12.08–2026.12.03, 2026.12 조회 · 클릭률은 클릭수 ÷ 노출수)"로 바꾼다. 당근 부분과 나머지 글자는 그대로 둔다.

### Step 5. 스스로 점검 — FR1.2, FR4.1, FR4.2, NFR1, NFR3, NFR4

- [x] Step 3의 명령을 `--write` 없이 한 번 더 돌리면 "problems"가 41건 나오는 것이 정상이다(카드가 이미 새 값이라 예전 구간과 다르다). 대신 `index.html`의 네이버 카드 41개를 `collect/naver-table.md`와 대조한다(이름 순서, 클릭, 노출, 클릭률, 총비용, 전환, 전환매출액, 기간). 불일치 0.
- [x] `index.html`에서 "최근 1년"이 당근 머리말 한 곳에만 남아 있는지, 광고 계정 ID와 로그인 아이디가 새로 들어가지 않았는지 찾는다.
- [x] `git diff --stat`으로 바뀐 사이트 파일이 `index.html` 하나인지, 당근·메타 카드가 diff에 없는지 확인한다. `style.css`와 `script.js`를 바꾸지 않았으므로 버전 표기는 그대로 둔다. 브라우저 확인은 Build and Test 단계에서 한다.

## 하지 않는 것

- 자동 테스트, 테스트 설정 파일, `package.json`, 라이브러리 추가 (팀 규칙, NFR1)
- 카드 추가·삭제, 이름·업종 변경, 이미지 교체, 메타 카드와 업체 프로필 수치 변경
- 당근 카드와 당근 머리말 변경 (Step 2의 사유)
- 광고 계정의 어떤 설정 변경도 하지 않는다 (NFR5)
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
