# API Documentation

## 요약

이 프로젝트에는 **서버 API가 없다**. HTTP 엔드포인트, GraphQL, RPC, 폼 전송, `fetch`/XHR 호출이 모두 없다. 인증·권한·요청 제한에 해당하는 것도 없다.

대신 변경 시 지켜야 하는 계약은 네 가지다: 외부로 나가는 링크와 리소스, 주소 파라미터 `?industry=`, HTML과 JavaScript 사이의 DOM 계약, HTML과 CSS 사이의 클래스 계약.

## 외부 연결

브라우저가 직접 여는 주소이며, 서버가 중계하지 않는다.

| 대상 | 주소 | 위치 | 용도 |
|---|---|---|---|
| 전화 | `tel:+821098144485` | `index.html` 43, 558, 568행 | 상담 문의(유일한 전환 수단) |
| 당근 업체 프로필 | `https://www.daangn.com/kr/local-profile/ik3c7n16mzva/` | `index.html` 225행 | 파주 한강캠핑 프로필. `target="_blank" rel="noopener"` |
| Google Fonts | `https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;600;700&display=swap` | `style.css` 1행 | 웹폰트 |

## 페이지 내 앵커

| 앵커 | 대상 | 링크 위치 (`index.html`) |
|---|---|---|
| `#about` | 소개 섹션 | 26행 |
| `#services` | 서비스 섹션 | 27행 |
| `#references` | 레퍼런스 섹션 | 28, 42행 |
| `#contact` | 문의 섹션 | 29, 109행 |
| `#` | 페이지 맨 위 | 16, 567행 |

`html { scroll-behavior: smooth; }`(`style.css` 22–24행)로 앵커 이동이 부드럽게 스크롤된다.

## 주소 파라미터: `?industry=`

페이지가 받는 유일한 입력이며, 외부에 공유되는 **공개 계약**이다. 처리 위치는 `script.js` 142–163행이다.

| 항목 | 현재 규약 |
|---|---|
| 형식 | `?industry=<식별자>[,<식별자>...]` 예: `?industry=vehicle`, `?industry=vehicle,law` |
| 식별자 | `vehicle`, `shopping`, `living`, `health`, `restaurant`, `law`, `education`, `insurance`, `marketing`, `leisure`, `etc` (`script.js` 59–71행). 공유된 주소에 쓰이므로 바꾸지 않는다 |
| 읽기 | `URLSearchParams`로 값을 얻어 쉼표로 나누고, 앞뒤 공백을 떼고 소문자로 맞춘다. 목록에 없는 값은 버린다. 결과는 **주소에 적힌 순서가 아니라 `industries` 순서**다 |
| 값이 없거나 모두 무효 | "전체" 상태로 연다. 오류는 없다 |
| 쓰기 | 칩을 누를 때마다 `history.replaceState`로 기록한다. 고른 식별자를 `industries` 순서로 쉼표로 잇는다. 선택이 없으면 `industry` 파라미터를 지운다 |
| 다른 파라미터와 `#` | 그대로 둔다. `industry`는 항상 맨 뒤로 옮겨 적힌다 |
| 쓰기 실패 | `console.warn`만 남기고 필터는 계속 동작한다(`script.js` 158–162행) |
| 열 때 위치 | 유효한 식별자가 1개 이상이고 `#`가 없으면 `section#references`로 즉시 이동한다. `#`가 있으면 그쪽을 따른다 |
| 뒤로 가기 | 기록을 쌓지 않는다(`replaceState`). 칩을 누른 뒤 뒤로 가도 이전 선택으로 돌아가지 않는다 |

`all`은 칩의 내부 식별자일 뿐 주소 값으로는 쓰이지 않는다(`?industry=all`은 무효 값이라 "전체"로 열린다).

## 내부 계약: HTML ↔ JavaScript

`script.js`가 찾는 요소와, 없을 때의 동작이다.

| 선택자 | 사용 위치 (`script.js`) | 필수 여부 | 없을 때 |
|---|---|---|---|
| `.menu-toggle` | 1, 7행 | 필수 | 7행에서 `TypeError`, 이후 코드 전부 중단 |
| `#primary-navigation` | 2, 13행 | 필수 | 13행에서 `TypeError`, 슬라이더와 필터 초기화 중단 |
| `#current-year` | 3, 5행 | 필수 | 5행에서 `TypeError`, 이후 코드 전부 중단 |
| `[data-slider]` | 20행 | 선택 | 초기화할 대상이 없을 뿐 오류는 없다 |
| `.slider-track` | 21행 | 슬라이더마다 필수 | 해당 슬라이더만 건너뜀 |
| `.slider-prev`, `.slider-next` | 22–23행 | 슬라이더마다 필수 | 해당 슬라이더만 건너뜀 |
| `.slider-dots span` | 24행 | 선택 | 점 표시만 갱신되지 않음 |
| `[data-industry-filter]` | 51행 | 선택 | 필터가 만들어지지 않고 카드가 모두 보인다 |
| `[data-industry-chips]`, `[data-industry-count]` | 52–53행 | 필터마다 필수 | 해당 필터를 건너뜀(필터는 `hidden`인 채 남는다) |
| 조상 `section` | 54행 | 필터마다 필수 | 해당 필터를 건너뜀 |
| `.reference-card`, `.result-card` | 87행 | 선택 | 카드가 없으면 모든 칩의 개수가 0 |
| `.result-tag`, `.reference-tag` | 121행 | 카드마다 선택 | 그 카드의 태그 표기만 건너뜀 |
| `.reference-grid` | 77, 186행 | 선택 | 그리드 숨김만 생략 |
| `[data-results-empty]` | 78, 187행 | 선택 | 안내문 표시만 생략 |
| `[data-slider] .slider-track` | 79, 193행 | 선택 | 슬라이더 표시 맞춤만 생략 |

`script.js`가 쓰는 상태 값:

| 값 | 대상 | 의미 |
|---|---|---|
| `aria-expanded="true|false"` | `.menu-toggle` | 모바일 메뉴 열림 여부 |
| 클래스 `is-open` | `#primary-navigation` | 700px 이하에서 메뉴 표시(`style.css` 786–789행) |
| 클래스 `is-active` | `.slider-dots span` | 현재 슬라이드 표시(`style.css` 530–532행) |
| `disabled` | `.slider-prev`, `.slider-next` | 처음·끝 슬라이드에서 버튼 비활성(`style.css` 500–503행) |
| `aria-pressed="true|false"` | `.industry-chip` | 칩이 골라졌는지. 선택이 없으면 "전체" 칩만 `true` |
| `hidden` | `.industry-filter`, `.reference-card`, `.result-card`, `.reference-grid`, `.results-empty` | 화면에서 숨김(`style.css` 319–321행) |

슬라이더 규약:

- `.slider-track`의 직계 자식 수가 슬라이드 수다(`track.children.length`, 27행).
- 현재 위치는 `Math.round(track.scrollLeft / track.clientWidth)`로 계산한다(28행). 트랙의 폭이 0이면(예: 조상이 `display: none`) 계산이 성립하지 않는다. 필터가 카드를 숨겼다 보일 때를 위해 `render()`가 트랙에 `scroll` 이벤트를 보내 다시 계산시킨다(193행).
- `.slider-dots`의 `span` 수는 마크업에서 슬라이드 수와 손으로 맞춘다(`index.html` 156행).

## 업종 필터 계약

**카드가 지켜야 하는 것**

| 항목 | 규약 |
|---|---|
| `data-industry` | 위 식별자 11개 중 하나. 카드당 값 하나. 비었거나 목록에 없으면 `etc`로 취급한다 |
| 대상 카드 | `section` 안의 `.reference-card`와 `.result-card` 전부(현재 53개) |
| 태그 | `.result-tag` 또는 `.reference-tag`에는 세부 업종만 적는다. 큰 업종 이름은 스크립트가 붙인다 |

**선택 동작 (현재)**

| 동작 | 결과 | 위치 (`script.js`) |
|---|---|---|
| 고르지 않은 업종 칩 클릭 | 그 업종을 선택에 **더한다**(기존 선택 유지) | 199행 |
| 고른 업종 칩 클릭 | 그 업종만 선택에서 뺀다. 마지막 하나를 빼면 "전체"가 된다 | 198행 |
| "전체" 칩 클릭 | 선택을 모두 비운다 | 197행 |
| 표시 | 선택이 없으면 전부, 있으면 고른 업종 중 하나에 속하는 카드 | 178행 |
| 칩의 `aria-pressed` | 업종 칩은 선택에 들어 있으면 `true`. "전체" 칩은 선택이 없을 때만 `true` | 173행 |

**화면 문구**

| 문구 | 조건 | 위치 |
|---|---|---|
| `전체 53개 사례` | 선택 없음. 53은 `cards.length` | `script.js` 189행 |
| `53개 중 N개 사례` | 선택 있음. N은 보이는 카드 수(대표 + 성과) | `script.js` 190행 |
| 칩 속 숫자 | 그 업종의 카드 수. "전체" 칩은 `cards.length`. 선택에 따라 바뀌지 않는다 | `script.js` 208–214행 |
| `선택한 업종의 운영 성과 카드가 없습니다.` | 보이는 성과 카드가 0개일 때 | `index.html` 544행 |
| 태그의 큰 업종 이름 | 모든 카드. `<큰 업종> · <세부 표현>` | `script.js` 120–140행 |

개수 문구는 `role="status"`와 `aria-live="polite"`라 바뀔 때 보조 기술이 읽어 준다.

## 내부 계약: HTML ↔ CSS

레퍼런스 영역에서 마크업이 지켜야 스타일이 유지되는 구조다.

| 구조 | 규칙 위치 (`style.css`) | 비고 |
|---|---|---|
| `.industry-chip[aria-pressed="true"]` | 360–373행 | 눌린 칩의 모양과 `✓` 표시가 이 속성 선택자에 걸려 있다. 속성을 바꾸면 선택자도 바꿔야 한다 |
| `.industry-chip` > `.industry-chip-check` + `.industry-chip-label` + `.industry-chip-count` | 333–373행 | 스크립트가 만드는 구조(`script.js` 95–117행) |
| `.tag-industry` | 381–383행 | 스크립트가 태그 안에 넣는 `span` |
| `[hidden]` | 319–321행 | 전역. `!important` |
| `.reference-grid` > `.reference-card` | 395–407행 | 그리드의 직계 자식이어야 열 배치가 적용된다 |
| `.reference-card` > `.reference-art` + `.reference-copy` | 409–419, 567–569행 | 이미지 영역은 1:1 비율 |
| `.reference-copy > p:last-child` | 585–590행 | 설명 문장은 마지막 `p`여야 한다 |
| `.results-grid` > `.result-card` | 608–624행 | `ul`의 직계 `li`. 카드는 `display: flex` |
| `.result-key::before` | 648–656행 | 핵심 수치 위의 주황색 막대 |
| `.results-head p` | 602–606행 | 기간·광고주 수 문구 |

## 콘텐츠 계약

코드가 강제하지는 않지만 프로젝트 규칙과 문구가 서로 묶여 있어 함께 맞춰야 하는 값이다.

| 항목 | 위치 (`index.html`) | 맞춰야 하는 것 |
|---|---|---|
| "47개 광고주" | 253행 | `li.result-card`의 개수. 필터 상태와 무관한 고정 문구다 |
| 기준 기간 "2025.12.01 – 2026.12.03" | 253, 548행 | 두 곳의 표기가 같아야 한다 |
| 카드별 예외 기간 | `.result-period` 5곳 | 기준 기간과 다른 카드에만 표기 |
| 수치 기준 안내문 | 547–549행 | 성과 수치의 출처와 기준 시점(프로젝트 규칙으로 필수) |
| 카드의 `data-industry` | 125–536행 | `script.js` 59–71행의 식별자 목록 |
| 캐시 버전 | 11–12행 | `style.css`, `script.js`를 바꿀 때 각각의 `?v=` 값 |
