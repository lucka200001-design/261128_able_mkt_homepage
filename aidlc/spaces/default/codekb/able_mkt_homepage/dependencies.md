# Dependencies

## 외부 의존성

패키지 매니페스트가 없으므로 설치형 의존성은 없다. 런타임에 브라우저가 불러오는 외부 리소스만 있다.

| 대상 | 종류 | 불러오는 곳 | 버전 고정 | 장애 시 영향 |
|---|---|---|---|---|
| Google Fonts (`fonts.googleapis.com`) | 웹폰트 CSS | `style.css` 1행 (`@import`) | 없음 | 글꼴이 `sans-serif` 기본 글꼴로 대체된다. `@import`가 응답할 때까지 스타일 적용이 늦어질 수 있다 |
| GitHub Pages | 호스팅 | — | — | 사이트 전체 접속 불가 |

외부로 나가는 링크(의존성은 아니지만 대상이 바뀌면 깨지는 것):

| 대상 | 위치 (`index.html`) |
|---|---|
| `https://www.daangn.com/kr/local-profile/ik3c7n16mzva/` | 225행 |
| `tel:+821098144485` | 43, 558, 568행 |

밖에서 들어오는 의존(이 페이지를 가리키는 것):

| 대상 | 내용 |
|---|---|
| 공유된 `?industry=` 주소 | 운영자가 상담 때 보낸 주소나 방문자가 저장한 주소. 식별자와 형식이 바뀌면 그 주소가 뜻한 대로 열리지 않는다. 형식은 `api-documentation.md`의 "주소 파라미터" 참조 |
| `#references` 앵커 | 페이지 안의 메뉴와 히어로 버튼(`index.html` 28, 42행), 그리고 밖에서 공유된 주소가 가리킬 수 있다 |

알려진 취약점 점검 대상이 되는 서드파티 코드(JavaScript 라이브러리)는 없다.

## 내부 의존성

```mermaid
flowchart LR
    Html["index.html"]
    Css["style.css"]
    Js["script.js"]
    Assets["assets/"]
    Fonts["Google Fonts"]
    Address["주소의 industry 파라미터"]

    Html -->|"스타일 로드"| Css
    Html -->|"스크립트 로드"| Js
    Html -->|"이미지 8개"| Assets
    Css -->|"@import"| Fonts
    Js -.->|"선택자와 data 속성으로 요소 조회"| Html
    Css -.->|"클래스 구조에 의존"| Html
    Css -.->|"스크립트가 만드는 칩 구조와 aria-pressed에 의존"| Js
    Js -.->|"읽기와 쓰기"| Address
```

<!-- Text fallback: index.html은 style.css, script.js, assets/의 이미지 8개를 불러온다. style.css는 @import로 Google Fonts를 불러온다. script.js는 선택자와 data 속성으로 index.html의 요소를 조회하고, style.css는 index.html의 클래스 구조에 의존한다. style.css는 script.js가 만드는 칩 구조와 aria-pressed 값에도 의존한다. script.js는 주소의 industry 파라미터를 읽고 쓴다(점선은 로드 관계가 아닌 구조적 의존). -->

인접 목록:

| 파일 | 의존 대상 |
|---|---|
| `index.html` | `style.css`, `script.js`, `assets/` 이미지 8개 |
| `style.css` | Google Fonts, `index.html`의 클래스 이름, `script.js`가 만드는 `.industry-chip*`·`.tag-industry`와 `aria-pressed` |
| `script.js` | `index.html`의 요소(`.menu-toggle`, `#primary-navigation`, `#current-year`, `[data-slider]`와 그 하위 요소, `[data-industry-filter]`와 그 하위 요소, `.reference-card`, `.result-card`, `.reference-tag`, `.result-tag`, `.reference-grid`, `[data-results-empty]`), 카드의 `data-industry` 값, 주소의 `?industry=` |
| `assets/*` | 없음 |
| `README.md` | 없음 |

`script.js` 안의 의존: 업종 필터 블록(51–244행)은 슬라이더 블록(20–49행)이 `.slider-track`에 붙인 `scroll` 리스너에 기대어 슬라이더 표시를 맞춘다(194행). 두 블록은 변수를 공유하지 않고 DOM 이벤트로만 이어진다.

순환 `import`는 없다(모듈 시스템을 쓰지 않는다). 다만 `index.html`과 `script.js`, `index.html`과 `style.css`, `script.js`와 `style.css`는 이름으로 서로 묶여 있어, 클래스·`id`·속성 이름을 바꾸면 양쪽을 함께 고쳐야 한다.

## 함께 바꿔야 하는 묶음

레퍼런스 영역을 고칠 때 한쪽만 바꾸면 어긋나는 조합이다.

| 바꾸는 것 | 함께 확인할 것 |
|---|---|
| `li.result-card` 추가·삭제 | `index.html` 253행의 "47개 광고주" 문구. 새 카드의 `data-industry` 값(칩 개수와 "53개" 문구는 스크립트가 센다) |
| 카드를 한 묶음에서 다른 묶음으로 옮기기 | 카드 요소와 클래스(`article.reference-card` ↔ `li.result-card`), 제목 단계(`h3` ↔ `h4`), 태그 형식("채널 · 업종" ↔ 세부 업종), 수치 형식(`.reference-stats` 3줄 ↔ `.result-key` + `.result-sub`), "47개 광고주" 문구. 필터의 칩 개수와 "53개"는 그대로다 |
| 두 묶음의 제목·머리말 | `index.html` 116–119행(섹션 제목과 소개 문구), 252–253행(`h3`와 기간·광고주 수 문구), 548행(안내문). 제목 단계가 바뀌면 `style.css` 596–606행의 `.results-head h3`, `.results-head p` |
| 두 묶음의 배치·감싸는 요소 | `script.js` 77–78, 187–188행(`.reference-grid` 숨김과 `[data-results-empty]` 표시), 54행(필터와 카드가 같은 `section` 안에 있어야 함), `style.css` 395–400, 592–594, 608–615행과 744–754, 819–825행의 열 규칙 |
| 운영 성과 기준 기간 | `index.html` 253행과 548행 두 곳 |
| 업종 추가·이름 변경 | `script.js` 59–71행의 `industries`와 카드의 `data-industry`. 식별자는 공유된 주소에 쓰이므로 바꾸지 않는다 |
| 필터의 선택 규칙 | `script.js` 93, 144–148, 156, 174, 179, 198–204, 226–227, 232행. 주소 형식이 달라지면 이미 공유된 주소의 처리 |
| 칩의 눌림 표현(`aria-pressed`, `✓`) | `script.js` 101–106, 175행, `style.css` 356–373행, `index.html` 121행의 `role="group"` |
| `.result-card`의 표시 방식 | `style.css` 617–624행(`display: flex`), 744–754행과 823–825행의 그리드 열 규칙(420px 규칙은 `!important`), 319–321행의 `[hidden]` |
| `.reference-card`의 표시 방식 | `style.css` 395–407행, 819–821행. 2번 카드는 슬라이더가 있어 폭 계산(`script.js` 28, 38행)과 필터의 표시 맞춤(194행)의 영향을 받는다 |
| 카드·태그 클래스 이름 | `script.js` 87, 90, 122행(`.reference-card`, `.result-card`, `.result-tag`, `.reference-tag`) |
| 슬라이드 이미지 수 | `index.html` 156행의 `.slider-dots` `span` 수 |
| `script.js` 변경 | `index.html` 12행의 `?v=` 값 |
| `style.css` 변경 | `index.html` 11행의 `?v=` 값 |
| 전화번호 | `index.html` 43, 558, 560, 568행과 `README.md` 13행 |

## 의존성 위험

| 위험 | 수준 | 설명 |
|---|---|---|
| 웹폰트 CDN 의존 | 낮음 | 실패해도 기본 글꼴로 읽을 수 있다 |
| 이름 기반 결합 | 중간 | 선택자·클래스·속성 이름이 세 파일에 흩어져 있고 이를 검증하는 도구가 없다 |
| 필수 요소 누락 시 스크립트 전체 중단 | 중간 | `script.js` 5, 7, 13행은 요소 존재를 확인하지 않는다. 실패하면 파일 끝의 업종 필터도 실행되지 않아 필터가 숨겨진 채 남는다(카드는 모두 보인다) |
| 수동 동기화 값 | 중간 | 광고주 수, 기준 기간, 캐시 버전 2개, 카드의 `data-industry`를 사람이 맞춘다 |
| 공유된 주소와의 호환 | 중간 | `?industry=`의 식별자와 형식은 밖에 나가 있는 값이다. 바꿀 때 이전 주소가 어떻게 열릴지 정해야 한다 |
| 묶음 구조에 묶인 빈 상태 처리 | 낮음 | 묶음을 합치거나 이름을 바꾸면 `.reference-grid` 숨김과 안내문 표시가 조용히 동작하지 않게 된다(오류는 나지 않는다) |
