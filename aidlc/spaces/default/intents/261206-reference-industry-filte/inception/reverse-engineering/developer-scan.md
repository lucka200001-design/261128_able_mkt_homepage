# Developer Code Scan — able_mkt_homepage

- 스캔 범위: Full rescan (`./`)
- 기준 커밋: `6cb0f8585325dfc881f4162dee97109a3b09b3b1`
- 스캔 시각: 2026-12-06T11:56:26Z
- 방식: 읽기 전용. 프로젝트의 테스트·빌드·프로그램은 실행하지 않았다.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - `index.html` (566줄, 전체 정독)
  - `style.css` (768줄, 전체 정독)
  - `script.js` (49줄, 전체 정독)
  - `README.md` (13줄, 전체 정독)
  - `.gitignore` (프로젝트 고유 규칙 없음을 확인)
- **Skimmed only**:
  - `assets/` — 이미지 8개(PNG 7, JPG 1). 바이너리라 내용은 열지 않았고, 파일명과 `index.html`에서의 참조 관계(`src`, `alt`)만 확인했다.
- **Left out**:
  - 없음. 빌드 산출물, 의존성 폴더, IDE·도구 캐시에 해당하는 폴더가 저장소에 존재하지 않는다.

### Packages Found
- (루트) 정적 사이트 — 단일 페이지 웹사이트 — HTML / CSS / JavaScript — ABLE MKT(네이버·당근 마케팅, SNS 운영 대행)의 소개·레퍼런스·문의 홈페이지
  - `index.html` — Static/Asset(마크업 겸 콘텐츠 데이터) — 페이지의 모든 구조와 문구, 레퍼런스 데이터가 하드코딩되어 있다
  - `style.css` — Static/Asset(스타일시트) — 전체 레이아웃, 반응형 규칙
  - `script.js` — Controller/Handler(브라우저 DOM 이벤트) — 메뉴 토글, 연도 표기, 이미지 슬라이더
  - `assets/` — Static/Asset(이미지) — 레퍼런스·서비스 소개 이미지 8개
  - `README.md` — 문서

패키지 매니저 매니페스트(`package.json` 등)는 없다. 모듈 시스템(`import`/`export`)도 쓰지 않는다.

### Build System
- **Type**: 없음 (빌드 단계 없는 정적 파일)
- **Config Files**: 없음
- **Build Dependencies**: 없음. 런타임 로딩 관계만 존재한다.
  - `index.html` → `style.css?v=20261203b` (`<link rel="stylesheet">`, 11행. 쿼리 문자열로 캐시 무효화)
  - `index.html` → `script.js` (`<script defer>`, 12행. 버전 쿼리 없음)
  - `index.html` → `assets/*` 이미지 8개 (`<img loading="lazy">`)
  - `style.css` → Google Fonts (`@import url(...)`, 1행. DM Sans, Noto Sans KR)
- **배포**: GitHub Pages가 `main` 브랜치를 그대로 서빙한다(워크플로 파일 없음, 프로젝트 규칙 기준).

### APIs Discovered
- 서버 API — 없음 — 0개 (백엔드, `fetch`, XHR, 폼 전송 모두 없음)
- 외부 연결(브라우저가 직접 여는 링크/리소스):
  - `tel:+821098144485` — `index.html` 43, 553, 563행 — 3곳
  - `https://www.daangn.com/kr/local-profile/ik3c7n16mzva/` — `index.html` 221행 — 1곳 (`target="_blank" rel="noopener"`)
  - `https://fonts.googleapis.com/css2?...` — `style.css` 1행 — 1곳
- 내부 계약(HTML ↔ JS 사이의 DOM 약속) — `script.js`가 의존하는 선택자:
  - `.menu-toggle`, `#primary-navigation`, `#current-year` (없으면 스크립트 최상단에서 예외 발생)
  - `[data-slider]` 내부의 `.slider-track`, `.slider-prev`, `.slider-next`, `.slider-dots span`
  - 상태 클래스: `.is-open`(내비게이션), `.is-active`(슬라이더 점)
- 페이지 내 앵커: `#about`, `#services`, `#references`, `#contact`

### Frameworks & Libraries
- 프레임워크 — 없음 — 순수 HTML5 / CSS3 / 바닐라 JavaScript(ES2015+ 문법: `const`, 화살표 함수, `NodeList.forEach`, `Element.closest`)
- Google Fonts (DM Sans, Noto Sans KR) — 버전 고정 없음(CDN) — 웹폰트
- 그 외 서드파티 라이브러리, 분석 스크립트, 태그 매니저 없음

### Test Coverage
- **Test Directories**: 없음
- **Test Frameworks**: 없음
- **Coverage Config**: absent

### Code Quality Indicators
- **Linting**: 없음 (ESLint, Stylelint, Prettier, EditorConfig 설정 파일 모두 없음). 코드 자체는 2칸 들여쓰기로 일관되게 정리되어 있다.
- **CI/CD**: 파이프라인 파일 없음. GitHub Pages의 브랜치 직접 배포만 사용한다.
- **Documentation**: `README.md` 있음(용도, 로컬에서 여는 방법, 문의처). 코드 주석은 없다.
- **접근성**: `lang="ko"`, `aria-label`, `aria-expanded`/`aria-controls`, `aria-labelledby`, `:focus-visible` 스타일, 이미지 `alt`가 갖춰져 있다.
- **빠른 평가(good/fair/poor)**: 이름 명료성 good · 함수 크기 good · 오류 처리 fair · 테스트 poor · 중복 fair(카드 마크업 반복) · 죽은 코드 good

### 레퍼런스 카드 상세 (의도 관련 영역)

`index.html`의 `<section id="references" class="references section">`(114–545행) 안에 서로 다른 두 종류의 카드 묶음이 있다.

**A. 대표 레퍼런스 카드 — `.reference-grid` (120–244행), 6개**

```html
<article class="reference-card">
  <div class="reference-art reference-art--{social|report|camping|contain}"> <img ... /> </div>
  <div class="reference-copy">
    <p class="reference-tag">채널 · 업종</p>
    <h3>광고주명</h3>
    <ul class="reference-stats"> <li><strong>수치</strong><span>설명</span></li> ... </ul>  <!-- 1번 카드에는 없음 -->
    <p>설명 문장</p>
  </div>
</article>
```

| # | 행 | `.reference-tag` | `h3` |
|---|---|---|---|
| 1 | 121 | 인스타그램 · 카드뉴스 | 에이블바이오 · 식품 브랜드 |
| 2 | 135 | 당근 전문가모드 · 변호사업 | 법률사무소 류 (슬라이더, `data-slider`) |
| 3 | 165 | 당근 전문가모드 · 음식점업 | 천궁 |
| 4 | 184 | 당근 전문가모드 · 보험 리쿠르팅 | 보험 리쿠르팅 A사 |
| 5 | 203 | 당근 · 캠핑/글램핑 | 파주 한강캠핑 |
| 6 | 225 | 당근 · 중고 농기계·철거·정리 | 늘푸른그린케어 |

태그는 "채널 · 업종" 형식이며, 1번 카드는 업종이 태그가 아니라 `h3`에 들어 있다.

**B. 운영 성과 카드 — `.results` > `ul.results-grid` (246–540행), 47개**

```html
<li class="result-card">
  <p class="result-tag">업종</p>
  <h4>광고주명</h4>
  <strong class="result-key">핵심 수치</strong>
  <p class="result-sub">보조 수치</p>
  <p class="result-period">기간 표기</p>  <!-- 47개 중 5개에만 있음 -->
</li>
```

- 카드 수 47은 `.results-head`의 문구 "47개 광고주"(249행)와 일치한다. 카드를 필터로 숨겨도 이 문구는 고정 텍스트라 자동으로 바뀌지 않는다.
- 업종을 구분할 수 있는 유일한 단서는 `.result-tag`의 **표시용 한국어 텍스트**다. `data-*` 속성, `id`, 업종별 클래스는 어느 카드에도 없다(`data-slider`가 페이지의 유일한 `data-*` 속성).
- `.result-tag` 값은 47개 카드에 38가지가 쓰였다.

| 태그 값 | 카드 수 |
|---|---|
| 렌터카 | 4 |
| 장기렌트 | 2 |
| 마케팅/광고 | 2 |
| 변호사업 | 2 |
| 에어컨 청소 | 2 |
| 자동차 | 2 |
| 배관 설비 | 2 |
| 그 외 31가지 (각 1개) | 31 |

  각 1개인 값: 오토바이, 리드 수집, 식품 · 상품 판매, 공유창고, 피부·미용 의원, 보험 리쿠르팅, 물류·보관, 부동산 분양, 숙박 · 펜션, 온라인몰, 교육 · 교습소, 꽃집 · 화환 자사몰, 병원 · 탈모치료, 보험 · 채용, IT 교육 · 홈페이지 제작, 뷰티 · 속눈썹 · 왁싱, 반려동물 용품, 법률 서비스, 음식점 · 중식, 음식점 · 해물칼국수, 안경원, 매트리스 · 홈케어, 청소 서비스, 자동차 · 타이어, 헬스 · PT, 수산물 · 건어물, 학원 · 영어, 식품 브랜드, 생활용품 자사몰, 한복, 음식점 · 주점

- 태그는 자유 서술이라 그대로는 필터 분류로 쓰기 어렵다.
  - 같은 계열이 다른 이름으로 흩어져 있다: 변호사업 / 법률 서비스, 렌터카 / 장기렌트, 자동차 / 자동차 · 타이어 / 오토바이, 음식점 · 중식 / 음식점 · 해물칼국수 / 음식점 · 주점, 보험 리쿠르팅 / 보험 · 채용, 에어컨 청소 / 청소 서비스, 피부·미용 의원 / 병원 · 탈모치료, 교육 · 교습소 / 학원 · 영어 / IT 교육 · 홈페이지 제작.
  - 구분자 표기가 섞여 있다: ` · `(공백 포함), `·`(공백 없음), `/`.
  - "리드 수집"(세이버, 265행)은 업종이 아니라 캠페인 목적이다.
- 카드 순서는 마크업 순서 그대로이며 정렬·그룹 로직은 없다.

**스타일 (`style.css`)**
- `.reference-grid`: 3열 그리드(319행), 700px 이하 1열(743행)
- `.results-grid`: 4열(532행) → 1100px 이하 3열(668행) → 700px 이하 2열(747행) → 420px 이하 1열(674행, `!important`)
- `.result-card`: `display: flex; flex-direction: column`(541행). 카드를 숨기려면 이 `display` 값을 덮어써야 한다.
- 재사용할 만한 기존 표현: 알약형 버튼(`border-radius: 999px`, `.nav-cta`, `.menu-toggle`, `.button`), 강조색 `--accent: #c9f267`, 보조색 `--muted: #64716b`, 테두리 `#dce1d8`/`#e1e5de`, 상태 클래스 접두 `is-`(`is-open`, `is-active`), 포커스 스타일 `a:focus-visible, button:focus-visible`(37행).
- 필터, 탭, 칩, 숨김(`[hidden]`, `.is-hidden`)에 해당하는 규칙은 현재 없다.

**스크립트 (`script.js`)**
- 레퍼런스 카드를 다루는 코드는 슬라이더(20–49행)뿐이다. `.reference-card`, `.result-card`, `.reference-tag`, `.result-tag`를 참조하는 코드는 없다.
- 슬라이더는 `document.querySelectorAll("[data-slider]").forEach(...)` 형태의 "data 속성으로 대상 표시 → 요소별 초기화" 패턴이며, 필수 요소가 없으면 `return`으로 건너뛴다(25행). 새 기능이 따를 수 있는 기존 관례다.
- 슬라이더는 `track.clientWidth`로 위치를 계산한다(28, 38행). 슬라이더가 든 카드(2번)가 `display: none`으로 숨겨진 동안에는 `clientWidth`가 0이 된다.

### Technical Debt Signals
- 콘텐츠와 마크업이 분리되어 있지 않다: 53개 카드(6 + 47)의 데이터가 `index.html`에 손으로 반복 작성되어 있고, 카드 수 문구("47개 광고주", 249행)와 기준 기간(249, 543행)도 수동으로 맞춘다.
- 업종 분류에 통제된 어휘가 없다: `.result-tag`가 자유 텍스트이고 표기 규칙이 일정하지 않다(위 상세 참조).
- `script.js` 상단(5, 7, 13행)은 `#current-year`, `.menu-toggle`, `#primary-navigation`이 없으면 `TypeError`로 중단되며, 그 뒤의 슬라이더 초기화도 실행되지 않는다. 스크립트 끝에 새 코드를 붙이면 같은 영향을 받는다.
- 캐시 무효화가 한쪽에만 있다: `style.css?v=20261203b`는 버전 쿼리가 있으나 `script.js`에는 없다(11–12행). 배포 후 스크립트가 옛 버전으로 남을 수 있다.
- 미디어 쿼리 순서: 420px 규칙(674행)이 700px 규칙(680행)보다 앞에 있어 `!important`로 우선순위를 맞추고 있다.
- 웹폰트를 CSS `@import`로 불러온다(렌더링 차단, 외부 CDN 의존, 무결성 고정 없음).
- 전화번호 `+821098144485`가 `index.html` 3곳과 `README.md`에 하드코딩되어 있다.
- 자동화 검증이 전혀 없다(테스트, 린트, 링크 검사, CI). `main`에 push하면 곧바로 운영에 반영된다.
- 파비콘과 Open Graph 메타 태그가 없다.
- TODO/FIXME/HACK 주석, 린트 억제 주석, 자격 증명 하드코딩은 발견되지 않았다.

## Handoff Summary
- **Intent-relevant finding**: 업종 필터의 대상이 될 카드는 `index.html` `#references` 섹션의 두 묶음이다 — `.reference-grid`의 `article.reference-card` 6개(121–243행)와 `.results-grid`의 `li.result-card` 47개(252–538행). 업종 정보는 `.result-tag`(38가지 자유 텍스트)와 `.reference-tag`("채널 · 업종")의 표시 텍스트로만 존재하고, `data-*` 속성이나 업종 클래스는 없다. `script.js`와 `style.css`에는 필터·숨김 관련 코드가 없으므로, 필터를 넣으려면 (1) 카드에 업종 분류 값을 부여하고 (2) 필터 UI 마크업·스타일과 (3) 필터 스크립트를 새로 추가해야 한다.
- **Risks / follow-up**:
  - 38가지 태그를 몇 개의 업종 묶음으로 정리할지, "리드 수집"처럼 업종이 아닌 태그를 어디에 둘지는 요구사항 단계에서 정해야 한다. 화면에 보이는 태그 문구를 바꿀지 여부도 함께 결정이 필요하다.
  - 필터 대상이 운영 성과 카드 47개만인지, 대표 레퍼런스 카드 6개까지 포함하는지 확정이 필요하다.
  - 프로젝트 규칙상 성과 수치는 실제 리포트 기준으로만 표기하고 기준 시점을 밝혀야 한다. 필터는 수치와 `.reference-note`(542행), "47개 광고주" 문구의 의미를 바꾸지 않아야 한다.
  - `.result-card`는 `display: flex`이고 `.results-grid`는 420px 이하에서 `!important`를 쓴다. 숨김 처리 방식을 정할 때 이 두 규칙과 충돌하지 않는지 확인해야 한다.
  - 슬라이더가 든 카드를 숨겼다 다시 보이면 `clientWidth` 기반 위치 계산이 어긋날 수 있다.
  - `script.js`에는 버전 쿼리가 없어 배포 후 캐시된 옛 스크립트가 새 마크업과 함께 쓰일 수 있다.
  - 테스트와 CI가 없으므로 변경 검증은 브라우저에서 직접 확인하는 방식 외에 기존 수단이 없다.
