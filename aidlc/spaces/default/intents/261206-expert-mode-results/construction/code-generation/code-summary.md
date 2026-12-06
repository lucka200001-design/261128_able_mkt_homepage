# Code Summary: 광고주 레퍼런스에 당근 전문가모드 운영 성과 통합

## 바뀐 파일

| 파일 | 바뀐 것 | 크기 |
|---|---|---|
| `index.html` | 레퍼런스 섹션의 묶음 구조, 머리말, 안내 문구, 버전 표기 두 곳 | 대부분 들여쓰기 변경(운영 성과 카드 47개가 2칸 앞으로) |
| `style.css` | 카드 그리드, 좁은 대표 카드, 묶음 관련 규칙 삭제 | 68줄 변경 |
| `script.js` | 필터의 묶음 처리 | 11줄 변경 |

합계 332줄 추가, 365줄 삭제. 새 파일은 없다. 아직 커밋하지 않았다(Build and Test에서 확인 항목을 통과한 뒤 커밋·push한다).

## 무엇이 어떻게 바뀌었나

| 계획 단계 | 바뀐 곳 | 내용 | 요구사항 |
|---|---|---|---|
| Step 1 | `index.html` | `div.reference-grid` → `ul.reference-grid`. 대표 카드 6개는 `article` → `li`. 운영 성과 카드 47개를 순서 그대로 그 뒤로 옮김. `div.results`, `div.results-head`, 소제목 `h3`, `ul.results-grid` 삭제 | FR1.1–FR1.4, NFR3 |
| Step 2 | `index.html` | 필터와 목록 사이에 `p.reference-basis`("… 50개 광고주 (별도 표기 제외)"). 목록 뒤에 `p.reference-empty[data-reference-empty]`("선택한 업종의 사례가 없습니다.") | FR3.1–FR3.4, FR4.3 |
| Step 3 | `index.html` | 운영 성과 카드 이름 `h4` → `h3` 47곳 | NFR2 |
| Step 4 | `style.css` | `.reference-grid` 4열(1100px 이하 3열, 700px 이하 2열, 420px 이하 1열), 간격 0.75rem. `.results*` 규칙 삭제, `.results-empty` → `.reference-empty`, `.reference-basis` 추가, `.result-card h4` → `.result-card h3`. 420px 규칙을 파일 끝으로 옮겨 `!important` 삭제 | FR2.3, FR2.4, NFR6 |
| Step 5 | `style.css` | `.reference-copy` 여백 축소와 `overflow-wrap: anywhere`, `.reference-stats` 여백 축소, `.reference-stats li`에 `flex-wrap: wrap`, `.reference-stats strong`의 `min-width` 삭제 | FR2.1, FR2.4, FR2.5 |
| Step 6 | `script.js` | `resultsEmpty` → `referenceEmpty`, `isReference`·`visibleReferenceCount`·`visibleResultCount` 삭제. 목록과 안내 문구의 숨김을 `visibleCount` 하나로 정함 | FR4.1–FR4.3 |
| Step 7 | `index.html` | `style.css?v=20261206b`, `script.js?v=20261206c` | NFR5 |

## 점검한 것 (파일로 확인할 수 있는 것)

- `index.html`: `ul.reference-grid` 1개, `li.reference-card` 6개, `li.result-card` 47개, 섹션 안 `h3` 53개, `h4` 0개, `results`로 시작하는 클래스 0개, `data-results-empty` 0개.
- 카드 글자: 레퍼런스 섹션을 변경 전과 후로 뽑아 들여쓰기를 떼고 태그 이름만 맞춰 비교하면 차이는 세 군데(머리말, 묶음 요소 삭제, 안내 문구)뿐이다. 카드 53개의 글자·수치·`data-industry`·`alt`·순서는 같다.
- `style.css`, `script.js`에 `results-grid`, `results-head`, `results-empty`, `resultsEmpty`, `isReference`, `visibleReferenceCount`, `visibleResultCount`가 남아 있지 않다.
- `node --check script.js`: 문법 오류 없음.
- 숨긴 카드: `style.css`에 이미 있는 전역 규칙 `[hidden] { display: none !important; }`이 `.result-card`의 `display: flex`를 이긴다. 새 규칙을 더하지 않았다.
- 바뀐 파일은 `index.html`, `style.css`, `script.js` 세 개뿐이다.

## 계획과 다른 점

없다. 계획이 정하지 않아 정한 것: `.reference-basis` 규칙의 위치(`.reference-empty` 바로 앞).

## 아직 확인하지 않은 것

브라우저에서의 모양과 동작은 이 단계에서 보지 않았다. `unit-test-instructions.md`의 34개 항목은 Build and Test 단계에서 확인한다. 특히 볼 것:

- 4열·3열·2열에서 좁아진 대표 카드의 수치 목록과 설명 문장이 넘치지 않는지(B5), `overflow-wrap: anywhere`로 낱말이 어색하게 끊기지 않는지
- 같은 줄의 큰 카드와 작은 카드의 높이(B4), 슬라이더(B7, D9), 업종별 첫 카드 위치(D4, D5)
- 큰 카드(`border-radius: 1rem`)와 작은 카드(`0.9rem`)의 모서리 반경이 0.1rem 다르다. 계획에 없어 맞추지 않았다.

## 요구사항 대응

- 코드로 구현: FR1.1–FR1.4, FR2.3–FR2.5, FR3.1, FR3.2, FR4.2, FR4.3, NFR2, NFR3, NFR5, NFR6.
- 바꾸지 않아서 지켜지는 것: FR2.1, FR2.2, FR3.3–FR3.5(카드 내용과 하단 안내 문구 그대로), FR4.1, FR4.4, FR5.1, FR5.2, NFR7(필터의 나머지 코드와 1–49행 그대로), NFR1(도구를 들이지 않음), NFR4(`alt`, `loading`, `aria-label` 그대로).
