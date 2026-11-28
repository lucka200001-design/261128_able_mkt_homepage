# 개발자 코드 스캔 핸드오프 — able_mkt_homepage

- 스캔 기준 커밋: `7e74ae063f0ca39adb493bcc56c28c6be1eea353`
- 스캔 범위: 전체 저장소(full), 스냅샷 경로 `./`
- 깊이: Standard
- 방식: 읽기 전용. 프로젝트의 빌드·테스트·프로그램은 실행하지 않음.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - `index.html`
  - `style.css`
  - `script.js`
  - `README.md`
  - `assets/` (6개 이미지 파일: 파일명·크기·`index.html`의 참조 위치와 `alt` 텍스트 기준으로 확인. 이미지 픽셀 내용 자체는 열어보지 않음)
  - `.gitignore` (AI-DLC 마커 블록 외 프로젝트 고유 항목 유무만 확인 — 고유 항목 없음)
- **Skimmed only**: 없음
- **Left out**:
  - `.git/` (VCS 내부 데이터. `git log`로 커밋 이력만 확인)
  - `.claude/` (AI-DLC 설치물)
  - `aidlc/` (AI-DLC 워크스페이스)
  - `.gitignore`의 `# BEGIN AI-DLC:gitignore` ~ `# END AI-DLC:gitignore` 블록 (AI-DLC 소유)

### Packages Found
- `able_mkt_homepage` — 정적 웹사이트(단일 페이지) — HTML5 / CSS3 / JavaScript(ES2015+, 바닐라) — ABLE MKT 마케팅 대행사의 서비스·광고주 레퍼런스·문의처 소개

### Build System
- **Type**: 없음 (빌드 도구·패키지 매니저 미사용. `package.json`, `Makefile`, 번들러 설정 등 없음)
- **Config Files**: 없음
- **Build Dependencies**: 없음. 런타임 참조 관계는 `index.html` → `style.css`, `script.js`(`defer`), `assets/*`

### APIs Discovered
- 서버/백엔드 API — 없음 — 0개
- 브라우저 DOM API 사용 — `script.js` — `document.querySelector` 3회, `addEventListener('click')` 2개, `Element.closest`, `classList.toggle/remove`, `setAttribute/getAttribute`, `Date#getFullYear`
- 외부 링크/프로토콜 — `index.html` — `tel:+821098144485` 링크 3개(43, 221, 231행), 외부 URL 1개(`https://www.daangn.com/kr/local-profile/ik3c7n16mzva/`, 205행), 페이지 내 앵커 `#about`, `#services`, `#references`, `#contact`, `#`
- 외부 리소스 — `style.css` 1행 — Google Fonts CSS(`DM Sans`, `Noto Sans KR`, 400–700) `@import`

### Frameworks & Libraries
- 없음 (프레임워크·JS 라이브러리 미사용)
- Google Fonts — 버전 없음(CSS2 API) — 웹폰트 `DM Sans`, `Noto Sans KR`

### Test Coverage
- **Test Directories**: 없음
- **Test Frameworks**: 없음
- **Coverage Config**: absent

### Code Quality Indicators
- **Linting**: 없음 (`.eslintrc`, `.prettierrc`, `.stylelintrc`, `.editorconfig` 모두 없음). 코드 자체는 2칸 들여쓰기·큰따옴표로 일관됨
- **CI/CD**: 파이프라인 파일 없음 (`.github/workflows/` 없음). 배포는 GitHub Pages가 `main` 브랜치를 직접 서빙하는 방식(프로젝트 메모리 기준, 코드로는 검증 불가)
- **Documentation**: `README.md` 존재(14행: 소개, 로컬 실행 방법, 문의처). 코드 주석 없음. README의 `assets/` 설명이 최신 레퍼런스(법률사무소 류·천궁·파주 한강캠핑)를 반영하지 않음

### Technical Debt Signals
- 대용량 이미지: `assets/ablebio-social-card.png` 약 2.3MB(2,315,169 bytes). 나머지 이미지 합계 약 1.1MB. 최적화(WebP/리사이즈) 없음
- `<img>`에 `width`/`height` 속성 없음 — 컨테이너 `aspect-ratio`로 일부 완화되지만 이미지 자체 크기 정보 없음 (`index.html` 97·123·137·151·170·189행)
- 전화번호 `010-9814-4485` / `tel:+821098144485`가 `index.html`에 3회(43, 221–223, 231행) + `README.md`에 하드코딩 — 변경 시 다중 수정 필요
- 웹폰트를 CSS `@import`로 로드(`style.css` 1행) — CSS 다운로드 후 폰트 CSS를 순차 요청하는 렌더 차단 체인
- 모바일(≤700px)에서 내비게이션은 JS로만 열림(`style.css` 512–529행, `script.js` 7–11행). JS 비활성 시 모바일 메뉴 접근 불가
- 모바일 메뉴: Escape 키·바깥 클릭으로 닫기 없음, 포커스 관리 없음 (`script.js`)
- `script.js`에 null 가드 없음 — 대상 요소(`.menu-toggle`, `#primary-navigation`, `#current-year`)가 사라지면 스크립트 전체가 예외로 중단
- 공유/SEO 메타 부족: Open Graph·Twitter 카드·`canonical`·파비콘 없음 (`index.html` 3–13행)
- 브랜드 로고 링크 `href="#"` (16, 230행)
- CSS 중복: `.reference-art--karrot`와 `.reference-art--report`가 동일 배경 `#11131c` (345–355행), 색상 값 하드코딩 다수(커스텀 프로퍼티는 `--accent`, `--muted` 2개뿐)
- `.contact-arrow`에 `!important` 사용 (`style.css` 477행)
- 자동화 테스트·린터·CI 전무

## Handoff Summary
- **Intent-relevant finding**: 이 저장소는 빌드 없는 단일 페이지 정적 사이트로, 모든 콘텐츠·요구사항이 `index.html` 한 파일의 6개 영역(헤더 15–31행, 히어로 34–46행, 소개 48–55행, 서비스 57–112행, 광고주 레퍼런스 114–213행, 문의 215–226행, 푸터 229–232행)에 하드코딩되어 있다. 동작은 `script.js`(18행)의 모바일 메뉴 토글과 저작권 연도 자동 표기 두 가지뿐이며, 서버 API·데이터 저장소·폼은 없다. 문의 전환 경로는 전부 `tel:` 링크다.
- **Risks / follow-up**:
  - 광고주 레퍼런스 성과 수치(법률사무소 류: 92건/118원/약 1.8만 원/광고비 약 166만 원, 천궁: 2,381회/2.67%/110원/24명·쿠폰 20건/광고비 약 26만 원, 파주 한강캠핑: 808명/★4.8/후기 11개)는 HTML에 직접 기재되어 있고, 하단 주석(211행)에 "2026년 11월 기준"이 명시됨. 내부 산술은 일치함(166만÷92≈1.8만, 2,381×110≈26.2만). 수치의 원본 리포트 대조는 코드로 불가 — 프로젝트 DECIDED 규칙상 실제 리포트 기준 유지 필요
  - '당근 광고 세팅 안내 소재'는 서비스 섹션의 `service-feature` 블록(95–108행)에 있으며 레퍼런스가 아님(프로젝트 DECIDED 규칙과 일치, 최신 커밋 `7e74ae0`에서 이동)
  - 자동화 테스트가 전혀 없으므로 이후 변경 검증은 수동 브라우저 확인 또는 새 테스트 도입 결정이 필요
