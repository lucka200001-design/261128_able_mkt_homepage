# 아키텍처 — able_mkt_homepage

## Architecture Analysis

### System Overview

빌드 단계가 없는 단일 페이지 정적 웹사이트이다. 브라우저가 GitHub Pages(프로젝트 메모리 기준)에서 `index.html`을 받고, 그 문서가 `style.css`, `script.js`, `assets/` 이미지를 상대 경로로 불러온다. 외부 의존은 Google Fonts(CSS `@import`)와 당근 업체 프로필 외부 링크 하나뿐이다. 서버 측 로직, 데이터베이스, API, 폼 제출은 없다.

### Architectural Style

**정적 모놀리식 단일 페이지(Static single-page site)**. 근거:

- HTML 문서 1개(`index.html`)에 모든 콘텐츠가 하드코딩됨 — 템플릿 엔진·CMS·데이터 파일 없음
- 스타일시트 1개, 스크립트 1개, 모듈 시스템 없음(`<script src="script.js" defer>`, `import`/`export` 없음)
- 섹션 간 이동은 같은 문서 내 앵커(`#about` 등)와 `scroll-behavior: smooth`로 처리 — 클라이언트 라우팅 없음
- JS는 점진적 향상(progressive enhancement) 역할만 함: 모바일 메뉴 토글, 연도 표기

### Component Relationships

```mermaid
flowchart LR
    Browser["브라우저"] -->|"GET /"| Pages["GitHub Pages (main 브랜치)"]
    Pages --> HTML["index.html"]
    HTML -->|"link rel=stylesheet"| CSS["style.css"]
    HTML -->|"script defer"| JS["script.js"]
    HTML -->|"img src"| Assets["assets/ 이미지 6개"]
    CSS -->|"@import"| Fonts["Google Fonts (DM Sans, Noto Sans KR)"]
    JS -->|"querySelector / classList"| HTML
    HTML -->|"tel: 링크"| Phone["전화 앱"]
    HTML -->|"외부 링크 target=_blank"| Daangn["당근 업체 프로필"]
```

<!-- 텍스트 대체: 브라우저 → GitHub Pages → index.html. index.html은 style.css(스타일시트 링크), script.js(defer 스크립트), assets/ 이미지 6개(img)를 불러온다. style.css는 Google Fonts를 @import한다. script.js는 index.html의 DOM을 조작한다. index.html의 tel: 링크는 전화 앱으로, 외부 링크는 당근 업체 프로필로 연결된다. -->

페이지 내부 영역 구성:

```mermaid
flowchart TB
    Header["site-header (로고, 내비게이션, 메뉴 버튼)"]
    Hero["hero (메인 카피, CTA 2개)"]
    About["about (#about)"]
    Services["services (#services: 카드 3개 + service-feature + CTA)"]
    References["references (#references: 카드 5개 + reference-note)"]
    Contact["contact (#contact: 전화 카드)"]
    Footer["site-footer (전화, 저작권 연도)"]
    Header --> Hero --> About --> Services --> References --> Contact --> Footer
    Header -.->|"앵커 링크"| About
    Header -.->|"앵커 링크"| Services
    Header -.->|"앵커 링크"| References
    Header -.->|"앵커 링크"| Contact
    Hero -.->|"CTA"| References
    Services -.->|"CTA"| Contact
```

<!-- 텍스트 대체: 문서 순서는 site-header → hero → about → services → references → contact → site-footer. 헤더 메뉴는 about/services/references/contact로 앵커 이동하고, 히어로 CTA는 references로, 서비스 CTA는 contact로 이동한다. -->

### Data Flow

- 콘텐츠 데이터(서비스 설명, 레퍼런스 수치, 연락처)는 `index.html`에 정적으로 들어 있으며 런타임에 외부에서 가져오지 않는다.
- 런타임에 바뀌는 값은 하나: `script.js`가 `new Date().getFullYear()` 결과를 `#current-year`에 기록한다.
- UI 상태는 하나: 모바일 메뉴 열림 여부. 진실의 원천은 `.menu-toggle`의 `aria-expanded` 속성이고, `.navigation.is-open` 클래스가 이를 따라간다.
- 사용자 데이터 수집·저장·전송 없음(쿠키, `localStorage`, 분석 스크립트, 폼 모두 없음).

### Key Design Decisions

코드에서 관찰되는 결정과 그 함의이다. 결정 배경은 코드에 기록되어 있지 않으므로 대안 비교는 **[가정]** 수준의 분석이다.

| 결정 | 함의 | 고려 가능했던 대안 **[가정]** |
|---|---|---|
| 빌드 없는 순수 HTML/CSS/JS | 의존성·빌드 실패 위험 없음, 누구나 수정 가능. 대신 콘텐츠 중복(전화번호 3회 등)을 구조적으로 줄일 수단이 없음 | 정적 사이트 생성기(Eleventy/Astro 등), 노코드 빌더 |
| 콘텐츠를 HTML에 하드코딩 | 레퍼런스 추가 시 HTML 블록 복사가 필요. 수치 변경 이력은 git 커밋으로만 추적됨 | JSON/Markdown 데이터 파일 + 렌더링 |
| 전화(`tel:`)만으로 전환 | 서버·개인정보 처리 부담 없음. 모바일 외 환경에서는 전환 수단이 약함 | 문의 폼(외부 폼 서비스), 카카오톡 채널 링크 |
| 모바일 메뉴를 CSS `display:none` + JS 토글로 구현 | 단순함. JS 비활성 시 모바일 메뉴 접근 불가 | `<details>` 기반 무JS 메뉴, `:target` 기법 |
| GitHub Pages `main` 직접 배포 | 푸시가 곧 운영 반영 — 검증 단계 없음 | Actions 워크플로로 링크·HTML 검사 후 배포 |

보안·컴플라이언스 관점: 서버 코드와 사용자 입력이 없어 공격 표면이 매우 작다. 외부 링크는 `rel="noopener"`로 처리되어 있다. 레퍼런스 성과 수치와 고객 후기 이미지는 광고 표기의 정확성 문제가 될 수 있으므로, 수치는 실제 리포트 기준으로만 기재하고 기준 시점을 밝히는 프로젝트 규칙(DECIDED)이 이를 다룬다.

### Improvement Opportunities

- 대용량 이미지(`assets/ablebio-social-card.png` 약 2.3MB) 최적화 및 `<img>` `width`/`height` 지정
- 웹폰트를 `@import` 대신 `<link rel="preconnect">` + `<link rel="stylesheet">`로 로드
- JS 비활성 환경에서도 모바일 메뉴 접근 가능하도록 개선, Escape 키로 닫기
- Open Graph 메타·파비콘·`canonical` 추가
- 최소한의 자동 검사(HTML 유효성, 링크 확인)를 배포 전에 실행

상세 근거는 `code-quality-assessment.md` 참조.

## Interaction Diagrams

### 1. 페이지 로드

```mermaid
sequenceDiagram
    participant U as 방문자
    participant B as 브라우저
    participant GP as GitHub Pages
    participant GF as Google Fonts
    U->>B: 사이트 URL 열기
    B->>GP: GET index.html
    GP-->>B: index.html
    B->>GP: GET style.css
    B->>GP: GET script.js (defer)
    GP-->>B: style.css
    B->>GF: GET css2?family=DM+Sans...Noto+Sans+KR (@import)
    GF-->>B: 폰트 CSS 및 폰트 파일
    GP-->>B: script.js
    B->>B: DOM 파싱 완료 후 script.js 실행
    B->>B: #current-year에 현재 연도 기록
    B->>GP: GET assets/* (loading=lazy, 화면 근처 도달 시)
    GP-->>B: 이미지
```

<!-- 텍스트 대체: 방문자가 URL을 열면 브라우저가 GitHub Pages에서 index.html을 받고, style.css와 script.js(defer)를 요청한다. style.css가 Google Fonts를 @import하여 폰트를 받는다. DOM 파싱 후 script.js가 실행되어 현재 연도를 표기한다. 이미지는 지연 로딩으로 화면 근처에서 요청된다. -->

### 2. 모바일 메뉴 열기·이동·닫기 (화면 폭 700px 이하)

```mermaid
sequenceDiagram
    participant U as 방문자
    participant T as .menu-toggle
    participant S as script.js
    participant N as primary-navigation
    U->>T: 메뉴 버튼 클릭
    T->>S: click 이벤트
    S->>T: aria-expanded = "true"
    S->>N: classList.toggle("is-open", true)
    N-->>U: 메뉴 표시 (display:flex, column)
    U->>N: "서비스" 링크 클릭
    N->>S: click 이벤트 (closest("a") 일치)
    S->>T: aria-expanded = "false"
    S->>N: classList.remove("is-open")
    N-->>U: 메뉴 숨김, #services로 부드럽게 스크롤
```

<!-- 텍스트 대체: 방문자가 메뉴 버튼을 누르면 script.js가 aria-expanded를 true로 바꾸고 내비게이션에 is-open을 붙여 메뉴를 보여준다. 메뉴 안의 링크를 누르면 aria-expanded를 false로 바꾸고 is-open을 제거하며, 브라우저는 해당 앵커로 부드럽게 스크롤한다. -->

### 3. 문의 전환 (핵심 비즈니스 트랜잭션)

```mermaid
flowchart LR
    Visit["방문"] --> HeroCTA{"히어로 CTA 선택"}
    HeroCTA -->|"광고주 레퍼런스 보기"| Ref["#references 열람"]
    HeroCTA -->|"전화 문의"| Tel["tel:+821098144485"]
    Visit --> Svc["#services 열람"]
    Svc -->|"운영 상담하기 CTA"| Contact["#contact"]
    Ref --> Contact
    Contact -->|"전화 카드 클릭"| Tel
    Visit -->|"푸터 전화번호"| Tel
    Tel --> Call["담당자 박수현에게 전화 연결"]
```

<!-- 텍스트 대체: 방문자는 히어로에서 레퍼런스 보기 또는 전화 문의를 선택한다. 서비스 섹션의 상담 CTA와 레퍼런스 열람은 문의 섹션으로 이어지고, 문의 섹션의 전화 카드와 푸터 전화번호는 모두 tel:+821098144485로 담당자 전화에 연결된다. 서버로 전송되는 단계는 없다. -->
