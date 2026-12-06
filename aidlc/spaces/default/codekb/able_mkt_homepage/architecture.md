# Architecture

## Architecture Analysis

### System Overview

서버, 빌드, 데이터 저장소가 없는 **정적 단일 페이지 웹사이트**다. 브라우저가 `index.html` 하나를 받아 `style.css`, `script.js`, `assets/`의 이미지 8개, 그리고 Google Fonts를 불러온다. 페이지의 모든 문구와 레퍼런스 데이터는 `index.html`에 직접 적혀 있다.

### Architectural Style

**정적 사이트(서버리스 호스팅, 프레임워크 없음)**. 근거:

- 패키지 매니페스트, 빌드 설정, 번들러가 없다.
- `script.js`는 `import`/`export`, `fetch`, 저장소 API를 쓰지 않는다.
- 배포는 GitHub Pages가 `main` 브랜치의 파일을 그대로 서빙한다.

관심사는 파일 단위로 나뉜다: 구조와 콘텐츠(`index.html`), 표현(`style.css`), 동작(`script.js`), 미디어(`assets/`).

### Component Relationships

```mermaid
flowchart TD
    Visitor["방문자 브라우저"]
    Pages["GitHub Pages (main 브랜치)"]
    Html["index.html (구조 + 콘텐츠)"]
    Css["style.css (스타일)"]
    Js["script.js (동작)"]
    Assets["assets/ (이미지 8개)"]
    Fonts["Google Fonts"]
    Daangn["당근 업체 프로필"]
    Phone["전화 앱 (tel:)"]
    Address["주소의 industry 파라미터"]

    Visitor -->|"HTTPS 요청"| Pages
    Pages --> Html
    Html -->|"link rel=stylesheet"| Css
    Html -->|"script defer"| Js
    Html -->|"img loading=lazy"| Assets
    Css -->|"@import"| Fonts
    Js -->|"DOM 선택자, 상태 클래스, hidden 속성"| Html
    Js -->|"읽기와 replaceState 쓰기"| Address
    Html -->|"외부 링크"| Daangn
    Html -->|"tel: 링크"| Phone
```

<!-- Text fallback: 방문자 브라우저가 GitHub Pages에서 index.html을 받는다. index.html은 style.css(link), script.js(script defer), assets/ 이미지(img lazy)를 불러온다. style.css는 @import로 Google Fonts를 불러온다. script.js는 DOM 선택자, 상태 클래스, hidden 속성으로 index.html의 요소를 조작하고, 주소의 industry 파라미터를 읽고 history.replaceState로 쓴다. index.html에는 당근 업체 프로필로 가는 외부 링크와 전화 앱을 여는 tel: 링크가 있다. -->

### 페이지 구조

```mermaid
flowchart TD
    Body["body"]
    Header["header.site-header"]
    Main["main"]
    Footer["footer.site-footer"]
    Hero["section.hero"]
    About["section#about"]
    Services["section#services"]
    References["section#references"]
    Contact["section#contact"]
    Head["p.eyebrow, h2 광고주 레퍼런스, p.section-lead"]
    Filter["div.industry-filter"]
    Chips["div.industry-chips (칩 12개는 스크립트가 생성)"]
    Count["p.industry-count"]
    RefGrid["div.reference-grid (묶음 제목 없음)"]
    RefCard["article.reference-card x 6"]
    Results["div.results"]
    ResultsHead["div.results-head (h3 당근 전문가모드 운영 성과, 기간과 광고주 수 문구)"]
    ResultsGrid["ul.results-grid"]
    ResultCard["li.result-card x 47"]
    ResultsEmpty["p.results-empty"]
    Note["p.reference-note"]

    Body --> Header
    Body --> Main
    Body --> Footer
    Main --> Hero
    Main --> About
    Main --> Services
    Main --> References
    Main --> Contact
    References --> Head
    References --> Filter
    Filter --> Chips
    Filter --> Count
    References --> RefGrid
    RefGrid --> RefCard
    References --> Results
    Results --> ResultsHead
    Results --> ResultsGrid
    ResultsGrid --> ResultCard
    Results --> ResultsEmpty
    References --> Note
```

<!-- Text fallback: body 아래에 header.site-header, main, footer.site-footer가 있다. main에는 section.hero, section#about, section#services, section#references, section#contact가 순서대로 있다. section#references 안에는 머리말(p.eyebrow, h2 "광고주 레퍼런스", p.section-lead), div.industry-filter(div.industry-chips와 p.industry-count, 칩 12개는 스크립트가 만든다), 묶음 제목이 없는 div.reference-grid(article.reference-card 6개), div.results(h3 "당근 전문가모드 운영 성과"와 기간·광고주 수 문구가 든 div.results-head, ul.results-grid와 그 안의 li.result-card 47개, p.results-empty), p.reference-note가 순서대로 있다. -->

레퍼런스 섹션의 두 묶음(`div.reference-grid`, `div.results`)은 마크업에서 형제 요소로 떨어져 있고 스타일 규칙도 따로다. 둘을 한 번에 다루는 것은 업종 필터 스크립트뿐이다. 두 묶음의 차이는 `code-structure.md`의 "두 묶음 비교"에 있다.

### Data Flow

서버와 오가는 데이터는 없다. 모든 콘텐츠는 작성 시점에 `index.html`에 고정된다.

1. 운영자가 당근 광고 관리 화면과 업체 프로필에서 수치를 확인한다.
2. `index.html`에 카드 마크업을 손으로 추가하거나 고치고(큰 업종 값 `data-industry` 포함), 필요하면 이미지를 `assets/`에 넣는다.
3. `main`에 push하면 GitHub Pages가 1~2분 안에 반영한다.
4. 방문자 브라우저는 받은 HTML을 표시한다. `script.js`가 바꾸는 것은 푸터 연도, 메뉴 열림 상태, 슬라이더 위치, 그리고 업종 필터가 다루는 값(칩 생성, 카드 태그 표기, 카드 숨김, 개수 문구)이다.

브라우저에 저장되는 상태는 없다(쿠키, `localStorage` 미사용). 화면 상태는 다음 두 곳에 있다.

- DOM의 속성과 클래스: `aria-expanded`, `.is-open`, `.is-active`, 버튼의 `disabled`, 슬라이더의 `scrollLeft`, 칩의 `aria-pressed`, 카드와 그리드의 `hidden`.
- **주소의 `?industry=` 파라미터**: 고른 업종의 식별자 하나. 페이지에서 유일하게 새로 고침과 공유를 넘어 이어지는 상태다. 필터 스크립트 안의 `selectedId`(식별자 문자열 또는 `null`)가 원본이고, 주소는 그 사본이다.

업종 필터 안의 흐름은 한 방향이다: 칩 클릭 또는 주소 읽기 → `selectedId` 변경 → `render()`가 칩, 카드, 개수 문구를 다시 맞춤 → `writeSelectionToAddress()`가 주소에 반영.

### Key Design Decisions

| 결정 | 근거 (코드) | 영향 |
|---|---|---|
| 빌드 없는 순수 HTML/CSS/JS | 매니페스트·설정 파일 없음 | 누구나 파일만 고쳐 배포할 수 있다. 반복 마크업을 줄일 템플릿 수단은 없다. |
| 콘텐츠를 마크업에 직접 기입 | `index.html` 124–543행 | 카드 추가가 단순하다. |
| 레퍼런스를 형식이 다른 두 묶음으로 나눔 | `index.html` 124–248행(`div.reference-grid`), 250–545행(`div.results`), `style.css` 395–590, 592–669행 | 이미지가 있는 사례는 크게, 수치만 있는 사례는 촘촘하게 보인다. 묶음 사이에 요소·제목 단계·태그 형식·수치 형식·열 수가 모두 달라, 카드를 옮기거나 한 목록으로 합치려면 마크업과 스타일을 함께 바꿔야 한다. |
| 카드의 큰 업종을 `data-industry` 속성으로 구조화 | `index.html` 125–536행(53곳), `script.js` 82–85행 | 필터가 표시 문구가 아닌 통제된 값 11가지를 읽는다. 값이 없거나 틀리면 `etc`로 묶여 카드가 사라지지 않는다. |
| 업종의 식별자·이름·순서를 스크립트 한 곳에서 정의 | `script.js` 59–71행 | 칩과 태그 표기가 한 목록을 따른다. 식별자는 공유된 주소에 쓰이므로 바꾸지 않는다. |
| 칩은 스크립트가 만들고 필터 뿌리는 `hidden`으로 시작 | `index.html` 120행, `script.js` 210–222, 229행 | 스크립트가 실행되지 않으면 필터가 보이지 않고 카드 53개가 그대로 다 보인다. |
| 숨김은 `hidden` 속성 + `[hidden] { display: none !important }` | `style.css` 319–321행, `script.js` 180, 187–188행 | `.result-card`의 `display: flex`와 그리드 규칙에 관계없이 숨겨진다. 페이지 전체의 `hidden`에 적용되는 전역 규칙이다. |
| 필터가 두 묶음을 한 배열로 다루되 빈 상태는 묶음별로 처리 | `script.js` 87–91, 187–188행 | 카드 숨김과 개수 문구는 묶음 구조와 무관하다. 빈 상태 처리(`.reference-grid` 숨김, `[data-results-empty]` 표시)만 묶음 구조에 묶여 있다. |
| 선택 상태를 주소에 `replaceState`로 남김 | `script.js` 144–164행 | 공유와 새로 고침에 선택이 유지된다. 뒤로 가기 기록은 쌓이지 않는다. |
| 한 번에 한 업종만 선택(`selectedId` 하나, 주소 값 하나) | `script.js` 93, 144–148, 156, 198–204행 | 선택 규칙이 `selectIndustry` 한 함수에 모여 있다. 여러 값이 든 예전 주소는 칩 순서상 가장 앞의 업종으로 연다. |
| data 속성으로 동작 대상 표시 | `data-slider`, `data-industry-filter`, `data-industry-chips`, `data-industry-count`, `data-results-empty` | 동작이 필요한 요소만 마크업에서 선언하고 스크립트는 요소별로 초기화한다. |
| 상태는 `is-` 접두 클래스와 ARIA 속성으로 표현 | `.is-open`, `.is-active`, `aria-expanded`, `aria-pressed` | 스타일과 접근성 상태가 한 곳에서 관리된다. 눌린 칩의 모양도 `[aria-pressed="true"]` 선택자에 걸려 있다. |
| CSS scroll-snap 기반 슬라이더 | `style.css` 453–479행, `script.js` 37–39행 | 스크립트 없이도 좌우로 넘길 수 있고, 스크립트는 버튼·점 표시만 보탠다. |
| CSS Grid + 미디어 쿼리 반응형 | `style.css` 395, 608, 744–844행 | 열 수가 화면 폭에 따라 4→3→2→1(성과 카드), 3→1(대표 카드)로 바뀐다. |
| 스타일시트와 스크립트 모두 버전 쿼리로 캐시 무효화 | `index.html` 11–12행 (`style.css?v=20261206a`, `script.js?v=20261206b`) | 변경할 때 해당 값을 손으로 올려야 새 파일이 쓰인다. |

### Improvement Opportunities

- `script.js` 상단의 필수 요소 접근에 존재 확인을 넣으면, 한 요소가 빠져도 나머지 동작(필터 포함)이 멈추지 않는다.
- "47개 광고주" 문구를 카드 수에서 계산하면 손으로 맞출 값이 하나 줄어든다.
- 기준 기간이 두 곳(`index.html` 253, 548행)에 따로 적혀 있다. 한 곳으로 모으면 어긋날 일이 없다.
- 필터의 빈 상태 처리를 묶음 구조가 아닌 "보이는 카드 수"에만 묶으면 묶음 배치를 바꿀 때 스크립트가 닿지 않는다.
- 미디어 쿼리를 폭 순서대로 정리하면 `!important`가 필요 없어진다.
- 링크·마크업 검사 정도의 가벼운 자동 검증이 있으면 `main` 직접 배포의 위험이 줄어든다.

## Interaction Diagrams

### 방문자가 레퍼런스를 보고 전화 문의에 이르는 흐름

```mermaid
sequenceDiagram
    actor Visitor as 방문자
    participant Browser as 브라우저
    participant Pages as GitHub Pages
    participant Fonts as Google Fonts
    participant Phone as 전화 앱

    Visitor->>Browser: 홈페이지 주소 입력
    Browser->>Pages: GET index.html
    Pages-->>Browser: index.html
    Browser->>Pages: GET style.css, script.js
    Pages-->>Browser: 스타일과 스크립트
    Browser->>Fonts: GET 웹폰트 CSS
    Fonts-->>Browser: DM Sans, Noto Sans KR
    Browser->>Browser: script.js 실행 (연도 표기, 메뉴와 슬라이더와 업종 필터 초기화)
    Visitor->>Browser: 광고주 레퍼런스 보기 버튼 클릭
    Browser->>Browser: 레퍼런스 섹션으로 부드럽게 스크롤
    Browser->>Pages: GET assets 이미지 (화면에 가까워질 때 지연 로딩)
    Pages-->>Browser: 이미지
    Visitor->>Browser: 대표 레퍼런스 카드 6개를 본 뒤 아래로 내려 운영 성과 카드 47개 열람
    Visitor->>Browser: 업종 칩을 눌러 자기 업종 사례만 열람
    Visitor->>Browser: 전화 문의 버튼 또는 문의 카드 클릭
    Browser->>Phone: tel 링크로 전화 걸기
```

<!-- Text fallback: 방문자가 주소를 입력하면 브라우저가 GitHub Pages에서 index.html, style.css, script.js를 받고 Google Fonts에서 웹폰트를 받는다. script.js가 실행되어 연도를 표기하고 메뉴, 슬라이더, 업종 필터를 초기화한다. 방문자가 "광고주 레퍼런스 보기"를 누르면 #references로 스크롤되고, 이미지가 지연 로딩된다. 방문자는 대표 레퍼런스 카드 6개를 먼저 보고 아래로 내려가 운영 성과 카드 47개를 본다. 업종 칩을 눌러 자기 업종 사례만 본 뒤 "전화 문의"나 문의 카드를 눌러 전화 앱(tel:+821098144485)을 연다. -->

### 업종 칩 선택 (한 번에 한 업종)

```mermaid
sequenceDiagram
    actor Visitor as 방문자
    participant Chip as button.industry-chip
    participant Script as script.js 필터 블록
    participant Cards as 카드 53개 (대표 6 + 성과 47)
    participant Count as p.industry-count
    participant Address as 주소 표시줄

    Visitor->>Chip: 업종 칩 클릭
    Chip->>Script: click 이벤트로 selectIndustry(id) 호출
    Script->>Script: 전체 칩이거나 이미 고른 칩이면 selectedId를 null로, 아니면 누른 업종으로 바꿈
    Script->>Chip: 모든 칩의 aria-pressed 갱신 (선택이 없으면 전체 칩만 true)
    Script->>Cards: 고른 업종이 아닌 카드에 hidden 설정 (두 묶음 모두)
    Script->>Cards: 보이는 대표 카드가 0이면 reference-grid도 hidden
    Script->>Cards: 보이는 성과 카드가 0이면 results-empty 표시
    Script->>Count: 전체 53개 사례 또는 53개 중 N개 사례
    Script->>Cards: 슬라이더 트랙에 scroll 이벤트를 보내 버튼과 점 표시 맞춤
    Script->>Address: replaceState로 industry 값만 교체 (선택이 없으면 제거)
```

<!-- Text fallback: 방문자가 업종 칩을 누르면 script.js의 selectIndustry(id)가 호출된다. "전체" 칩이거나 이미 고른 칩이면 selectedId를 null로, 그 밖에는 누른 업종 하나로 바꾼다(바뀌는 것이 없으면 아무 일도 하지 않는다). 이어서 render()가 모든 칩의 aria-pressed를 맞추고(선택이 없으면 "전체" 칩만 true), 두 묶음의 카드 53개 중 고른 업종이 아닌 카드에 hidden을 설정하고, 보이는 대표 카드가 0이면 div.reference-grid도 숨기며, 보이는 성과 카드가 0이면 p.results-empty를 보인다. 개수 문구는 "전체 53개 사례" 또는 "53개 중 N개 사례"가 된다. 슬라이더 트랙에 scroll 이벤트를 보내 버튼과 점 표시를 실제 위치에 맞춘다. 마지막으로 writeSelectionToAddress()가 history.replaceState로 주소의 industry 값만 바꾸고, 선택이 없으면 그 파라미터를 지운다. -->

### 업종이 골라진 주소로 열기

```mermaid
sequenceDiagram
    actor Visitor as 방문자
    participant Browser as 브라우저
    participant Script as script.js 필터 블록
    participant Section as section#references

    Visitor->>Browser: industry 값이 든 주소 열기
    Browser->>Script: DOM 파싱 뒤 실행 (defer)
    Script->>Script: 칩 12개 생성, 카드 태그에 큰 업종 이름 붙임
    Script->>Browser: 주소에서 industry 값 읽기
    Script->>Script: 쉼표로 나눈 값 중 칩 순서상 가장 앞의 유효한 식별자 하나를 selectedId로 정함
    Script->>Section: render 실행 후 필터의 hidden 해제
    alt 유효한 업종이 있고 주소에 해시가 없음
        Script->>Section: scrollIntoView (instant)
        Browser->>Script: load 이벤트
        Script->>Section: 방문자가 아직 움직이지 않았으면 한 번 더 scrollIntoView
    else 유효한 업종이 없거나 해시가 있음
        Script->>Section: 위치를 옮기지 않음
    end
```

<!-- Text fallback: 방문자가 industry 값이 든 주소를 열면 script.js가 DOM 파싱 뒤(defer) 실행된다. 필터 블록은 칩 12개를 만들고 카드 태그에 큰 업종 이름을 붙인 다음, 주소의 industry 값을 쉼표로 나눠 칩 순서상 가장 앞의 유효한 식별자 하나를 selectedId로 정하고(없으면 null) render()를 실행한 뒤 필터의 hidden을 푼다. 유효한 업종이 있고 주소에 # 표기가 없으면 section#references로 즉시 이동하고, load 이벤트 때 방문자가 아직 휠, 터치, 키를 쓰지 않았으면 한 번 더 맞춘다(이미지가 늦게 불러와져 위치가 밀리는 것을 보정). 유효한 업종이 없거나 # 표기가 있으면 위치를 옮기지 않는다. -->

### 모바일 메뉴 토글

```mermaid
sequenceDiagram
    actor Visitor as 방문자
    participant Toggle as button.menu-toggle
    participant Script as script.js
    participant Nav as nav#primary-navigation

    Visitor->>Toggle: 클릭
    Toggle->>Script: click 이벤트
    Script->>Toggle: aria-expanded 값을 반대로 설정
    Script->>Nav: is-open 클래스 토글
    Visitor->>Nav: 메뉴 링크 클릭
    Nav->>Script: click 이벤트 (a 요소 여부 확인)
    Script->>Toggle: aria-expanded를 false로 설정
    Script->>Nav: is-open 클래스 제거
```

<!-- Text fallback: 방문자가 button.menu-toggle을 누르면 script.js가 aria-expanded 값을 반대로 바꾸고 nav#primary-navigation의 is-open 클래스를 토글한다. 방문자가 메뉴 안의 링크를 누르면 script.js가 a 요소인지 확인한 뒤 aria-expanded를 false로 되돌리고 is-open 클래스를 제거한다. -->

### 레퍼런스 이미지 슬라이더

```mermaid
sequenceDiagram
    actor Visitor as 방문자
    participant Btn as slider-prev / slider-next
    participant Script as script.js
    participant Track as div.slider-track
    participant Dots as slider-dots span

    Script->>Track: 초기화 시 슬라이드 수 계산
    Script->>Btn: 첫 위치에 맞춰 disabled 설정
    Visitor->>Btn: 다음 버튼 클릭
    Btn->>Script: click 이벤트
    Script->>Track: scrollTo(index x clientWidth)
    Track->>Script: scroll 이벤트
    Script->>Btn: 처음과 끝에서 disabled 갱신
    Script->>Dots: 현재 위치 점에 is-active 적용
    Visitor->>Track: 좌우 화살표 키 또는 터치로 넘기기
    Track->>Script: keydown 또는 scroll 이벤트
    Script->>Dots: is-active 갱신
```

<!-- Text fallback: script.js는 초기화할 때 div.slider-track의 슬라이드 수를 세고 이전/다음 버튼의 disabled 상태를 맞춘다. 방문자가 다음 버튼을 누르면 script.js가 track을 index x clientWidth 위치로 스크롤한다. track의 scroll 이벤트가 오면 script.js가 버튼의 disabled와 점의 is-active를 갱신한다. 좌우 화살표 키나 터치로 넘겨도 같은 방식으로 갱신된다. 업종 필터의 render()도 같은 scroll 이벤트를 보내 이 갱신을 일으킨다. -->
