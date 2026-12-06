# Code Summary: 필터에 매체 분류 추가

계획(`code-generation-plan.md`)의 Step 1–6을 모두 구현했다. 브라우저 확인은 아직 하지 않았고 Build and Test 단계에서 한다. 커밋과 push도 아직 하지 않았다.

## 바뀐 파일

| 파일 | 바뀐 것 | 요구사항 |
|---|---|---|
| `index.html` | 필터 영역을 매체 줄·업종 줄(각각 이름표 "매체", "업종")로 바꿈. 카드 53개에 `data-media`(`meta` 1, `daangn` 52). 안내 문구 "선택한 조건의 사례가 없습니다.". 버전 표기 `style.css?v=20261207a`, `script.js?v=20261207a` | FR1.1, FR1.5, FR2.1, FR2.2, FR3.3, NFR2, NFR4 |
| `script.js` | 필터 블록: 매체 목록(`naver`, `daangn`, `meta`, `kakao`), 매체 칩 5개, 선택 상태 둘(`selectedMediaId`, `selectedIndustryId`), 두 조건을 모두 만족하는 카드만 보이게 함, 주소의 `media`·`industry` 읽기와 쓰기 | FR1.2, FR1.3, FR1.4, FR3.1–FR3.5, FR4.1–FR4.4, NFR3 |
| `style.css` | `.filter-row`, `.filter-row + .filter-row`, `.filter-label`, `.filter-row .industry-chips` 규칙 추가. 칩 규칙은 그대로 | FR1.5, NFR6 |

새 파일, 라이브러리, 테스트 도구는 없다(NFR1). `script.js` 1–49행(연도, 메뉴, 슬라이더), 업종 목록, 카드 태그 표시는 바꾸지 않았다(FR5.1).

## 스스로 점검한 것

- `data-media="meta"` 1개, `data-media="daangn"` 52개, `data-industry=` 53개.
- `git diff index.html`에서 카드 안의 바뀐 것은 `li`의 `data-media` 추가뿐이다.
- `node --check script.js` 통과.
- 사이트 파일 중 바뀐 것은 `index.html`, `script.js`, `style.css` 세 개뿐이다.

## 계획에 적지 않고 정한 것

- 매체 칩 자리(`[data-media-chips]`)가 없는 화면에서는 주소의 `media` 값을 적용하지 않는다. 칩이 없는데 매체로 걸러지면 방문자가 풀 방법이 없기 때문이다. 지금 `index.html`에는 칩 자리가 있어 동작에 차이가 없다.
- `data-media` 값이 없거나 목록에 없는 카드는 매체 "전체"에서만 보인다(지금은 그런 카드가 없다).
- 주소에 남는 순서는 `media`, `industry`다.

## 아직 확인하지 않은 것

- 화면 폭 네 구간에서의 모양과 동작(확인 항목 27개)은 다음 단계에서 브라우저로 확인한다.
