# 코드 구조 — able_mkt_homepage

## 디렉터리 구성

```text
able_mkt_homepage/
├── index.html      (234행, 11,420 bytes) — 페이지 마크업과 모든 콘텐츠
├── style.css       (580행,  9,467 bytes) — 전체 스타일, 반응형 미디어쿼리 1개
├── script.js       ( 18행,    694 bytes) — 모바일 메뉴 토글, 저작권 연도
├── README.md       ( 14행) — 소개, 로컬 실행, 문의처
├── .gitignore      — AI-DLC 마커 블록만 포함(프로젝트 고유 항목 없음)
└── assets/         — 콘텐츠 이미지 6개 (약 3.4MB)
```

AI-DLC 설치물(`.claude/`, `aidlc/`)과 `.git/`은 프로젝트 코드가 아니므로 문서화 대상에서 제외했다.

## 파일 분류

| 파일 | 분류 | 역할 |
|---|---|---|
| `index.html` | Static/Asset (템플릿 겸 콘텐츠) | 문서 구조, 메타데이터, 모든 텍스트·수치·링크 |
| `style.css` | Static/Asset (스타일시트) | 레이아웃, 타이포그래피, 색상, 반응형 |
| `script.js` | Controller/Handler (UI 이벤트) + Utility | 메뉴 버튼·내비게이션 클릭 처리, 연도 표기 |
| `README.md` | 문서 | 프로젝트 설명 |
| `assets/*.png`, `assets/*.jpg` | Static/Asset (이미지) | 서비스·레퍼런스 카드 이미지 |

Model/Repository/Middleware/Test/Migration/Configuration 분류에 해당하는 파일은 없다.

## `index.html` 구조

| 행 | 요소 | 클래스/ID |
|---|---|---|
| 3–13 | `<head>`: charset, viewport, description, title, CSS, JS(`defer`) | — |
| 15–31 | `<header>` | `.site-header`, `.brand`, `.menu-toggle`, `#primary-navigation.navigation`, `.nav-cta` |
| 34–46 | 히어로 `<section>` | `.hero`, `#hero-title`, `.hero-copy`, `.hero-actions`, `.button`, `.button-secondary`, `.hero-mark` |
| 48–55 | 소개 | `#about.intro.section` |
| 57–112 | 서비스 | `#services.services.section`, `.service-grid`, `.service-card`×3, `.service-number`, `.service-list`, `.service-feature`, `.service-feature-art`, `.service-feature-copy`, `.services-cta` |
| 114–213 | 광고주 레퍼런스 | `#references.references.section`, `.reference-grid`, `.reference-card`×5, `.reference-art--{karrot,social,report,camping}`, `.reference-copy`, `.reference-tag`, `.reference-stats`, `.reference-link`, `.reference-note` |
| 215–226 | 문의 | `#contact.contact.section`, `#contact-title`, `.contact-link`, `.contact-arrow` |
| 229–232 | `<footer>` | `.site-footer`, `#current-year` |

## `style.css` 구조

| 행 | 블록 |
|---|---|
| 1 | Google Fonts `@import` |
| 3–16 | `:root` — 기본 폰트·색상, 커스텀 프로퍼티 `--accent: #c9f267`, `--muted: #64716b` |
| 18–41 | 리셋·기본(`box-sizing`, `scroll-behavior: smooth`, `word-break: keep-all`, 포커스 외곽선) |
| 43–81 | 헤더·푸터 공통, 브랜드, 내비게이션 |
| 83–166 | 히어로, `.eyebrow`, 제목, 버튼, 배경 글자 `A` |
| 168–187 | 섹션 공통 여백, 소개 |
| 189–307 | 서비스 카드·목록·feature 블록·CTA |
| 309–428 | 레퍼런스 그리드·카드·이미지 변형·수치 목록·주석 |
| 430–494 | 문의, 푸터 |
| 496–580 | `@media (max-width: 700px)` — 모바일 레이아웃 |

## `script.js` 구조

```text
상수: menuToggle(.menu-toggle), navigation(#primary-navigation), currentYear(#current-year)
1. 즉시 실행: currentYear.textContent = 현재 연도
2. menuToggle click → aria-expanded 반전 + navigation.is-open 토글
3. navigation click(이벤트 위임) → <a> 클릭이면 메뉴 닫기
```

## 코드 패턴

- **BEM 유사 클래스 명명**: 블록-요소(`reference-card`, `reference-copy`)와 변형 수식어(`reference-art--karrot`, `button-secondary`)
- **유틸리티 클래스**: `.section`(공통 여백), `.eyebrow`(섹션 상단 라벨), `.section-lead`
- **ARIA 상태 기반 토글**: `aria-expanded`를 상태 원천으로 쓰고 CSS 클래스를 동기화
- **이벤트 위임**: 내비게이션 링크마다 리스너를 달지 않고 컨테이너에서 `closest("a")`로 판별
- **장식 요소 숨김**: 화살표·배경 글자에 `aria-hidden="true"`
- **반복 마크업**: 서비스·레퍼런스 카드는 동일 구조 HTML 블록 복사로 구성(컴포넌트화 수단 없음)
- 코드 주석 없음, 2칸 들여쓰기·큰따옴표 일관
