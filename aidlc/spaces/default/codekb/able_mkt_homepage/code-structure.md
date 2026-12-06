# Code Structure

## 디렉터리 구성

```
./
├── index.html      # 페이지 구조와 모든 콘텐츠 (571줄)
├── style.css       # 전체 스타일과 반응형 규칙 (844줄)
├── script.js       # 메뉴 토글, 연도 표기, 슬라이더, 업종 필터 (242줄)
├── README.md       # 프로젝트 소개 (13줄)
├── .gitignore      # 프로젝트 고유 규칙 없음
└── assets/         # 이미지 8개
    ├── ablebio-social-card.png
    ├── cheongung-daangn-review.png
    ├── daangn-free-setup-reference.png
    ├── greencare-daangn-chat.png
    ├── hangang-camping-daangn.jpg
    ├── insurance-recruiting-daangn-report.png
    ├── ryu-law-daangn-chat.png
    └── ryu-law-daangn-report.png
```

패키지, 모듈, 하위 소스 디렉터리는 없다.

## 파일 분류

| 파일 | 분류 | 역할 |
|---|---|---|
| `index.html` | Static/Asset (마크업 겸 콘텐츠 데이터) | 단일 페이지 전체. 레퍼런스 데이터가 여기에 직접 적혀 있다 |
| `style.css` | Static/Asset (스타일시트) | 레이아웃, 색, 타이포그래피, 반응형 |
| `script.js` | Controller/Handler (브라우저 DOM 이벤트) | 사용자 동작 처리 |
| `assets/*` | Static/Asset (이미지) | 레퍼런스·서비스 소개 이미지 |
| `README.md` | 문서 | 용도와 여는 방법 |

Model, Service, Repository, Middleware, Migration, Test, Configuration에 해당하는 파일은 없다.

## `index.html` 구조

| 행 | 요소 | 내용 |
|---|---|---|
| 3–13 | `head` | 문자셋, 뷰포트, 설명 메타, 제목, `style.css?v=20261206a`, `script.js?v=20261206a`(defer) |
| 15–31 | `header.site-header` | 브랜드 링크, `button.menu-toggle`, `nav#primary-navigation.navigation` |
| 34–46 | `section.hero` | `h1#hero-title`, `.hero-copy`, `.hero-actions`(버튼 2개), `.hero-mark` |
| 48–55 | `section#about.intro.section` | 소개 문단 |
| 57–112 | `section#services.services.section` | `.service-grid` > `article.service-card` 3개, `article.service-feature`, `a.services-cta` |
| 114–550 | `section#references.references.section` | 아래 상세 |
| 552–563 | `section#contact.contact.section` | `a.contact-link`(전화) |
| 566–569 | `footer.site-footer` | 브랜드, 전화 링크, `span#current-year` |

### 레퍼런스 섹션 (114–550행)

| 행 | 요소 | 내용 |
|---|---|---|
| 115–119 | `p.eyebrow`, `h2`, `p.section-lead` | 섹션 머리말 |
| 120–123 | `div.industry-filter` | 업종 필터. 아래 "업종 필터 마크업" |
| 124–248 | `div.reference-grid` | `article.reference-card` 6개 |
| 250–545 | `div.results` | `div.results-head`(제목, 기간·광고주 수 문구) + `ul.results-grid` > `li.result-card` 47개 + `p.results-empty` |
| 547–549 | `p.reference-note` | 수치 기준 시점 안내문 |

**업종 필터 마크업 (120–123, 544행)**

```html
<div class="industry-filter" data-industry-filter hidden>
  <div class="industry-chips" role="group" aria-label="업종 필터" data-industry-chips></div>
  <p class="industry-count" role="status" aria-live="polite" data-industry-count></p>
</div>
...
<p class="results-empty" data-results-empty hidden>선택한 업종의 운영 성과 카드가 없습니다.</p>
```

칩 그릇은 비어 있고, 칩 12개는 `script.js`가 만든다. 만들어진 칩의 모양:

```html
<button class="industry-chip" type="button" data-industry-chip="vehicle" aria-pressed="false">
  <span class="industry-chip-check" aria-hidden="true">✓</span>
  <span class="industry-chip-label">차량·렌트</span>
  <span class="industry-chip-count">10</span>
</button>
```

**대표 레퍼런스 카드 (`article.reference-card`)**

```html
<article class="reference-card" data-industry="restaurant">
  <div class="reference-art reference-art--report">
    <img src="assets/..." alt="..." loading="lazy" />
  </div>
  <div class="reference-copy">
    <p class="reference-tag">당근 전문가모드 · 음식점업</p>
    <h3>천궁</h3>
    <ul class="reference-stats">
      <li><strong>2,381회</strong><span>클릭 (평균 클릭률 2.67%)</span></li>
    </ul>
    <p>설명 문장</p>
  </div>
</article>
```

| # | 행 | `data-industry` | `.reference-art` 변형 | `.reference-tag` | `h3` | 비고 |
|---|---|---|---|---|---|---|
| 1 | 125 | `shopping` | `--social` | 인스타그램 · 카드뉴스 | 에이블바이오 · 식품 브랜드 | `.reference-stats` 없음 |
| 2 | 139 | `law` | `--report` + `.reference-slider` | 당근 전문가모드 · 변호사업 | 법률사무소 류 | `data-slider`, 이미지 2장 |
| 3 | 169 | `restaurant` | `--report` | 당근 전문가모드 · 음식점업 | 천궁 | |
| 4 | 188 | `insurance` | `--report` | 당근 전문가모드 · 보험 리쿠르팅 | 보험 리쿠르팅 A사 | |
| 5 | 207 | `leisure` | `--camping` | 당근 · 캠핑/글램핑 | 파주 한강캠핑 | 외부 링크 `a.reference-link` |
| 6 | 229 | `living` | `--contain` | 당근 · 중고 농기계·철거·정리 | 늘푸른그린케어 | |

**운영 성과 카드 (`li.result-card`)**

```html
<li class="result-card" data-industry="vehicle">
  <p class="result-tag">렌터카</p>
  <h4>에이블파주렌트</h4>
  <strong class="result-key">문의·예약 22건</strong>
  <p class="result-sub">채팅 19 · 전화 2 · 예약 1 / 단골 32명</p>
  <p class="result-period">2025.11.03 – 11.30 기준</p> <!-- 5개 카드에만 있음 -->
</li>
```

- 47개. 첫 카드 256행, 마지막 카드 536행.
- `.result-period`가 있는 카드 5개: 삼팔플라워(393행), 위드에스마케팅(400행), 연세모에버의원(407행), 당나발포차(534행), 솔로몬 하수배관고압세척(541행).
- 카드에 `id`와 업종별 클래스는 없다. 큰 업종은 `data-industry`로, 세부 업종은 `.result-tag`의 텍스트로 표현된다.

**`data-industry` 값 분포 (카드 53개, 11가지 값)**

| 식별자 | 칩 이름 | 대표 카드 | 성과 카드 | 합계 | 성과 카드의 세부 태그 |
|---|---|---|---|---|---|
| `vehicle` | 차량·렌트 | 0 | 10 | 10 | 렌터카(4), 장기렌트(2), 자동차(2), 자동차 · 타이어, 오토바이 |
| `shopping` | 식품·쇼핑 | 1 | 8 | 9 | 식품 · 상품 판매, 온라인몰, 꽃집 · 화환 자사몰, 반려동물 용품, 수산물 · 건어물, 식품 브랜드, 생활용품 자사몰, 한복 |
| `living` | 청소·생활 서비스 | 1 | 6 | 7 | 에어컨 청소(2), 배관 설비(2), 매트리스 · 홈케어, 청소 서비스 |
| `health` | 의료·뷰티·건강 | 0 | 5 | 5 | 피부·미용 의원, 병원 · 탈모치료, 뷰티 · 속눈썹 · 왁싱, 안경원, 헬스 · PT |
| `restaurant` | 음식점 | 1 | 3 | 4 | 음식점 · 중식, 음식점 · 해물칼국수, 음식점 · 주점 |
| `law` | 법률 | 1 | 3 | 4 | 변호사업(2), 법률 서비스 |
| `education` | 교육 | 0 | 3 | 3 | 교육 · 교습소, IT 교육 · 홈페이지 제작, 학원 · 영어 |
| `insurance` | 보험 | 1 | 2 | 3 | 보험 리쿠르팅, 보험 · 채용 |
| `marketing` | 마케팅·광고 | 0 | 2 | 2 | 마케팅/광고(2) |
| `leisure` | 숙박·레저 | 1 | 1 | 2 | 숙박 · 펜션 |
| `etc` | 기타 | 0 | 4 | 4 | 리드 수집, 공유창고, 물류·보관, 부동산 분양 |

모든 업종에 성과 카드가 1개 이상 있다. 대표 카드가 없는 업종은 `vehicle`, `health`, `education`, `marketing`, `etc`다.

**세부 업종 표기(`.result-tag`)의 특징**

- 47개 카드에 38가지 자유 텍스트가 쓰인다. 구분자가 세 가지로 섞여 있다: ` · `(앞뒤 공백), `·`(공백 없음), `/`.
- "리드 수집"(세이버)은 업종이 아니라 캠페인 목적이며 `etc`로 묶여 있다.
- 대표 레퍼런스 카드의 태그는 "채널 · 업종" 형식이라 성과 카드의 태그와 구조가 다르다.
- 화면에서는 `script.js`의 `labelTag`가 태그 앞에 큰 업종 이름을 붙이므로, 마크업의 텍스트와 화면에 보이는 텍스트가 다르다(예: 마크업 "장기렌트" → 화면 "차량·렌트 · 장기렌트").

## `style.css` 구조

| 행 | 영역 | 주요 선택자 |
|---|---|---|
| 1 | 웹폰트 | `@import` Google Fonts |
| 3–41 | 전역 | `:root`(변수 `--accent`, `--muted`), `*`, `html`, `body`, `a`, `:focus-visible` |
| 43–81 | 헤더·내비게이션 | `.site-header`, `.brand`, `.navigation`, `.nav-cta`, `.menu-toggle` |
| 83–166 | 히어로 | `.hero`, `.eyebrow`, `.hero-copy`, `.hero-actions`, `.button`, `.button-secondary`, `.hero-mark` |
| 168–187 | 공통 섹션·소개 | `.section`, `.intro` |
| 189–307 | 서비스 | `.services`, `.service-grid`, `.service-card`, `.service-number`, `.service-list`, `.service-feature*`, `.services-cta` |
| 309–317 | 레퍼런스 머리 | `.references`, `.section-lead` |
| 319–321 | 숨김 | `[hidden] { display: none !important; }` |
| 323–393 | 업종 필터 | `.industry-filter`, `.industry-chips`, `.industry-chip`, `.industry-chip-count`, `.industry-chip-check`, `.industry-chip[aria-pressed="true"]`, `.industry-count`, `.tag-industry`, `.results-empty` |
| 395–590 | 대표 레퍼런스 | `.reference-grid`, `.reference-card`, `.reference-art*`, `.reference-slider`, `.slider-*`, `.reference-link`, `.reference-stats`, `.reference-copy`, `.reference-tag` |
| 592–676 | 운영 성과 | `.results`, `.results-head`, `.results-grid`, `.result-card`, `.result-tag`, `.result-key`, `.result-sub`, `.result-period`, `.reference-note` |
| 678–742 | 문의·푸터 | `.contact`, `.contact-link`, `.contact-arrow`, `.site-footer` |
| 744–844 | 반응형 | `@media (max-width: 1100px)`, `(max-width: 420px)`, `(max-width: 700px)` |

**업종 필터 스타일 (319–393행)**

| 행 | 선택자 | 내용 |
|---|---|---|
| 319–321 | `[hidden]` | 전역 규칙. 카드의 `display: flex`와 그리드 배치를 이긴다 |
| 327–331 | `.industry-chips` | `display: flex; flex-wrap: wrap; gap: 0.5rem` |
| 333–348 | `.industry-chip` | 알약 모양(`border-radius: 999px`), `min-height: 2.5rem`, 흰 배경, `white-space: nowrap` |
| 356–358 | `.industry-chip-check` | 기본 `display: none` |
| 360–373 | `.industry-chip[aria-pressed="true"]` | 배경 `#17231e`, 흰 글자, 굵게. 안의 `✓`가 보이고 개수 글자가 밝아진다 |
| 375–379 | `.industry-count` | 개수 문구(보조색, 0.85rem) |
| 381–383 | `.tag-industry` | 태그 속 큰 업종 이름을 본문색으로 |
| 385–393 | `.results-empty` | 점선 테두리 안내문 |

필터 전용 미디어 쿼리는 없다. 칩은 줄바꿈으로 흐른다.

**카드 그리드의 반응형 동작**

| 화면 폭 | `.reference-grid` | `.results-grid` |
|---|---|---|
| 1100px 초과 | 3열 | 4열 |
| 701–1100px | 3열 | 3열 |
| 421–700px | 1열 | 2열 |
| 420px 이하 | 1열 | 1열 (`!important`) |

`.result-card`는 `display: flex; flex-direction: column`이고 `.reference-card`는 기본 블록에 `overflow: hidden`이다. 숨겨진 카드는 그리드 칸을 차지하지 않아 남은 카드가 앞에서부터 채워진다.

## `script.js` 구조

| 행 | 기능 | 내용 |
|---|---|---|
| 1–3 | 요소 조회 | `.menu-toggle`, `#primary-navigation`, `#current-year` |
| 5 | 연도 표기 | `currentYear.textContent`에 현재 연도 |
| 7–11 | 메뉴 토글 | `aria-expanded` 반전, `.is-open` 토글 |
| 13–18 | 메뉴 닫기 | 내비게이션 안의 `a` 클릭 시 닫기(이벤트 위임, `closest("a")`) |
| 20–49 | 슬라이더 | `[data-slider]`마다 초기화: 이전/다음 버튼, 스크롤 이벤트, 좌우 화살표 키, 점 표시 갱신 |
| 51–242 | 업종 필터 | `[data-industry-filter]`마다 초기화. 아래 상세 |

전역 스코프에 `const` 3개를 선언하는 일반 스크립트다(모듈 아님, IIFE 없음). `defer`로 로드되어 DOM 파싱 뒤에 실행된다.

### 업종 필터 블록 (51–242행)

하나의 `forEach` 콜백 안에 상수, 상태, 함수가 모두 들어 있다(클로저).

| 행 | 이름 | 종류 | 내용 |
|---|---|---|---|
| 52–55 | `chipGroup`, `countLine`, `section` | 요소, 가드 | 하나라도 없으면 이 필터를 건너뛴다 |
| 59–71 | `industries` | 상수 | `{ id, label }` 11개. 칩 순서이자 주소에 쓰는 순서 |
| 72–75 | `allChipId`, `fallbackIndustryId`, `tagSeparator`, `industryIds` | 상수 | `"all"`, `"etc"`, `" · "`, 식별자 배열 |
| 77–79 | `referenceGrid`, `resultsEmpty`, `sliderTracks` | 요소 | 섹션 안에서 조회. 없어도 동작한다 |
| 82–85 | `industryOf(card)` | 함수 | `data-industry`를 읽어 목록에 없으면 `etc` |
| 87–91 | `cards` | 데이터 | `.reference-card, .result-card` → `{ element, industryId, isReference }` |
| 92 | `selectedIds` | **상태** | `Set`. 비어 있으면 "전체" |
| 93 | `chips` | 데이터 | 만든 칩 버튼 배열 |
| 95–117 | `createChip(id, label, count)` | 함수 | 칩 버튼 생성(`createElement`, `textContent`) |
| 120–140 | `labelTag(card)` | 함수 | 태그 앞에 `span.tag-industry` 삽입. 세부 표현이 큰 업종 이름과 같으면 한 번만, 그 이름으로 시작하면 겹치는 앞부분을 뺀다 |
| 142–146 | `readSelectionFromAddress()` | 함수 | `?industry=`를 쉼표로 나누고 소문자로 맞춰, 유효한 식별자만 `industries` 순서로 반환 |
| 149–163 | `writeSelectionToAddress()` | 함수 | `industry` 외 파라미터와 `#`는 그대로 두고 `history.replaceState`. 실패하면 `console.warn` |
| 165–194 | `render()` | 함수 | 칩 `aria-pressed`, 카드 `hidden`, `.reference-grid`와 `.results-empty`의 `hidden`, 개수 문구, 슬라이더 표시 맞춤 |
| 196–202 | `toggleSelection(id)` | 함수 | "전체"면 `clear`, 있으면 `delete`, 없으면 `add`. 이어서 `render`, `writeSelectionToAddress` |
| 204–206 | `scrollToSection()` | 함수 | `scrollIntoView({ behavior: "instant", block: "start" })` |
| 208–220 | 칩 만들기 | 실행 | "전체" + 11개. 칩마다 `click` 리스너 |
| 222 | 태그 표기 | 실행 | `cards.forEach(labelTag)` |
| 224–227 | 첫 상태 | 실행 | 주소 값 → `selectedIds` → `render()` → `filter.hidden = false` |
| 230–241 | 열 때 위치 맞춤 | 실행 | 유효한 업종이 있고 `#`가 없을 때만. `load` 때 한 번 더(방문자가 움직이지 않았을 때) |

선택 개수에 대한 전제가 놓인 곳: 92행(`Set`), 144–145행(쉼표 나누기, 여러 값 반환), 154–155행(`join(",")`), 166·173·178행(`size`, `has`), 197–199행(넣고 빼기), 224–225·230행(`initialIds` 배열).

## 코드 패턴과 관례

- **이름 규칙**: 클래스는 소문자 케밥 표기. 블록-요소는 하이픈(`reference-card`, `industry-chip-count`), 변형은 이중 하이픈(`reference-art--report`), 상태는 `is-` 접두(`is-open`, `is-active`). JavaScript 식별자는 camelCase. 필터의 칩 상태는 클래스 대신 `aria-pressed` 속성으로만 표현한다.
- **동작 대상 표시**: 스크립트가 다룰 요소는 `data-*` 속성으로 표시하고(`data-slider`, `data-industry-filter`), `querySelectorAll(...).forEach(...)`로 요소별 초기화한다. 필수 하위 요소가 없으면 조용히 건너뛴다(`script.js` 25, 55행).
- **이벤트 처리**: `addEventListener`만 사용한다. 인라인 핸들러는 없다. 목록형 요소에는 이벤트 위임을 쓰고(13행), 칩에는 칩마다 리스너를 붙인다(217행).
- **DOM 생성**: `createElement`와 `textContent`, `append`만 쓴다. `innerHTML`은 쓰지 않는다.
- **접근성**: 토글 버튼에 `aria-expanded`/`aria-controls`, 버튼에 `aria-label`, 장식 요소에 `aria-hidden="true"`, 키보드 포커스 스타일을 둔다. 필터는 칩 묶음에 `role="group"`과 `aria-label`, 칩에 `aria-pressed`, 개수 문구에 `role="status"`와 `aria-live="polite"`를 둔다.
- **주석**: 필터 블록에만 한국어 주석이 있으며 "왜"를 설명한다(57–58, 81, 119, 148, 192, 229, 237행).
- **형식**: 들여쓰기 2칸, 큰따옴표, 세미콜론 사용. CSS 속성은 선택자마다 한 줄에 하나.
- **색·모양**: 배경 `#f7f8f5`, 본문색 `#17231e`, 강조 `--accent: #c9f267`, 보조 `--muted: #64716b`, 태그색 `#75826f`, 테두리 `#dce1d8`/`#e1e5de`, 성과 카드 포인트 `#ff6f0f`. 버튼류는 `border-radius: 999px`, 카드는 `0.9rem`–`1rem`.
- **캐시 무효화**: 스타일시트와 스크립트 주소에 날짜형 버전 쿼리(`?v=20261206a`)를 붙이고 변경 때 손으로 올린다.
