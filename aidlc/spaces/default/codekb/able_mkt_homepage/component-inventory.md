# Component Inventory

모듈·패키지 경계가 없는 정적 사이트이므로 컴포넌트는 파일 단위로 정의한다. 컴포넌트는 5개다.

| 컴포넌트 | 종류 | 크기 | 의존 대상 |
|---|---|---|---|
| index.html | 마크업 + 콘텐츠 | 571줄 | style.css, script.js, assets/ |
| style.css | 스타일시트 | 844줄 | Google Fonts |
| script.js | 브라우저 스크립트 | 242줄 | index.html의 DOM 구조, 주소의 `?industry=` |
| assets/ | 이미지 | 8개 파일 | 없음 |
| README.md | 문서 | 13줄 | 없음 |

## index.html

- **책임**: 페이지의 구조와 모든 콘텐츠를 담는다. 레퍼런스 데이터(카드의 큰 업종 값 포함)의 유일한 보관처다.
- **의존**: `style.css?v=20261206a`, `script.js?v=20261206a`, `assets/`의 이미지 8개.
- **의존받음**: `script.js`(선택자, `data-*` 속성), `style.css`(클래스 구조).

하위 영역:

| 영역 | 선택자 | 행 | 책임 | 스크립트 동작 |
|---|---|---|---|---|
| 헤더 | `header.site-header` | 15–31 | 브랜드, 주요 메뉴 | 메뉴 토글 |
| 히어로 | `section.hero` | 34–46 | 핵심 메시지, 행동 버튼 2개 | 없음 |
| 소개 | `section#about` | 48–55 | 회사 소개 | 없음 |
| 서비스 | `section#services` | 57–112 | 서비스 카드 3개, 세팅 안내 소재 블록, 상담 링크 | 없음 |
| 업종 필터 | `div.industry-filter` | 120–123 | 칩 그릇과 개수 문구. 처음에는 `hidden` | 칩 생성, 선택, 개수 문구 |
| 대표 레퍼런스 | `div.reference-grid` | 124–248 | `article.reference-card` 6개 | 2번 카드의 슬라이더, 업종 필터의 숨김과 태그 표기 |
| 운영 성과 | `div.results` | 250–545 | `li.result-card` 47개, 머리말, `p.results-empty` | 업종 필터의 숨김과 태그 표기 |
| 기준 안내문 | `p.reference-note` | 547–549 | 수치 출처와 기준 시점 | 없음 |
| 문의 | `section#contact` | 552–563 | 전화 문의 카드 | 없음 |
| 푸터 | `footer.site-footer` | 566–569 | 연락처, 저작권 연도 | 연도 표기 |

카드형 요소 집계:

| 카드 | 선택자 | 개수 | 구분 정보 |
|---|---|---|---|
| 서비스 카드 | `article.service-card` | 3 | `.service-number` (01 / NAVER 등) |
| 서비스 소개 블록 | `article.service-feature` | 1 | 없음 |
| 대표 레퍼런스 카드 | `article.reference-card` | 6 | `data-industry`(큰 업종), `.reference-tag` ("채널 · 업종") |
| 운영 성과 카드 | `li.result-card` | 47 | `data-industry`(큰 업종, 11가지 값), `.result-tag` (세부 업종, 38가지 값) |

카드의 필드 구성, `data-industry` 분포, 태그 값 목록은 `code-structure.md`의 "레퍼런스 섹션"에 있다.

## style.css

- **책임**: 전체 시각 표현과 반응형 레이아웃.
- **의존**: Google Fonts(`@import`, 1행).
- **의존받음**: `index.html`(클래스), `script.js`(상태 클래스 `is-open`, `is-active`, `disabled` 스타일, `hidden`, 칩의 `aria-pressed`, 스크립트가 만드는 `.industry-chip*`와 `.tag-industry`).

스타일 묶음:

| 묶음 | 행 | 대표 선택자 |
|---|---|---|
| 전역·변수 | 1–41 | `:root`, `--accent`, `--muted`, `:focus-visible` |
| 헤더·내비게이션 | 43–81 | `.site-header`, `.navigation`, `.nav-cta`, `.menu-toggle` |
| 히어로·버튼 | 83–166 | `.hero`, `.button`, `.button-secondary` |
| 섹션 공통·소개 | 168–187 | `.section`, `.intro` |
| 서비스 | 189–307 | `.service-grid`, `.service-card`, `.service-feature` |
| 숨김 | 319–321 | `[hidden]` |
| 업종 필터 | 323–393 | `.industry-filter`, `.industry-chips`, `.industry-chip`, `.industry-chip[aria-pressed="true"]`, `.industry-count`, `.tag-industry`, `.results-empty` |
| 대표 레퍼런스 | 395–590 | `.reference-grid`, `.reference-card`, `.reference-art--*`, `.reference-tag`, `.reference-stats` |
| 슬라이더 | 449–532 | `.reference-slider`, `.slider-track`, `.slider-btn`, `.slider-dots` |
| 운영 성과 | 592–676 | `.results-grid`, `.result-card`, `.result-tag`, `.result-key`, `.reference-note` |
| 문의·푸터 | 678–742 | `.contact`, `.contact-link`, `.site-footer` |
| 반응형 | 744–844 | 1100px, 420px, 700px 기준 |

필터 전용 반응형 규칙은 없다.

## script.js

- **책임**: 사용자 동작 처리 네 가지(연도 표기, 메뉴, 슬라이더, 업종 필터).
- **의존**: `index.html`의 선택자(`api-documentation.md`의 "내부 계약: HTML ↔ JavaScript" 참조), 주소의 `?industry=`. 외부 라이브러리 없음.
- **의존받음**: 없음.

| 기능 | 행 | 입력 | 결과 |
|---|---|---|---|
| 연도 표기 | 5 | 현재 날짜 | `#current-year`에 연도 표시 |
| 메뉴 토글 | 7–11 | `.menu-toggle` 클릭 | `aria-expanded` 반전, `.is-open` 토글 |
| 메뉴 닫기 | 13–18 | 내비게이션 안 링크 클릭 | 메뉴 닫힘 |
| 슬라이더 | 20–49 | 버튼 클릭, 스크롤, 좌우 화살표 키 | 슬라이드 이동, 버튼 `disabled`와 점 `is-active` 갱신 |
| 업종 필터 | 51–242 | 칩 클릭, 주소의 `?industry=` | 칩 12개 생성, 카드 숨김, 개수 문구, 태그 표기, 주소 갱신, 열 때 위치 맞춤 |

업종 필터의 구성 요소:

| 이름 | 행 | 책임 | 선택 개수 전제 |
|---|---|---|---|
| `industries` 외 상수 | 59–75 | 업종 식별자·이름·순서, "전체"와 "기타" 식별자 | 없음 |
| `industryOf` | 82–85 | 카드의 큰 업종 판정(없으면 `etc`) | 없음 |
| `cards` | 87–91 | 필터 대상 카드 53개 | 없음 |
| `selectedIds` | 92 | 선택 상태(Set). 비면 "전체" | **여러 개** |
| `createChip` | 95–117 | 칩 버튼 생성(`✓`, 이름, 개수) | `✓` 표시가 여러 개 선택의 표현 |
| `labelTag` | 120–140 | 태그에 큰 업종 이름 표기 | 없음 |
| `readSelectionFromAddress` | 142–146 | 주소 → 유효한 식별자 배열 | **쉼표 목록** |
| `writeSelectionToAddress` | 149–163 | 선택 → 주소(`replaceState`) | **쉼표로 이음** |
| `render` | 165–194 | 칩·카드·그리드·안내문·개수 문구·슬라이더 표시 맞춤 | `size`, `has`로 판정 |
| `toggleSelection` | 196–202 | 칩 클릭 처리 | **넣고 빼기** |
| `scrollToSection` | 204–206 | 섹션으로 즉시 이동 | 없음 |
| 초기화 | 208–241 | 칩 만들기, 태그 표기, 첫 상태, 열 때 위치 맞춤 | `initialIds` 배열 |

동작 규약은 `api-documentation.md`의 "주소 파라미터"와 "업종 필터 계약"에, 흐름은 `architecture.md`의 "Interaction Diagrams"에 있다.

## assets/

- **책임**: 페이지에 쓰이는 이미지 보관. 8개 모두 `index.html`에서 참조되며, 참조되지 않는 파일은 없다.
- **의존**: 없음.
- **의존받음**: `index.html`.

| 파일 | 쓰이는 곳 (`index.html`) | 용도 |
|---|---|---|
| `daangn-free-setup-reference.png` | 98행, 서비스 소개 블록 | 당근 광고 세팅 안내 소재 |
| `ablebio-social-card.png` | 128행, 대표 카드 1 | 에이블바이오 카드뉴스 |
| `ryu-law-daangn-report.png` | 143행, 대표 카드 2 (슬라이드 1) | 법률사무소 류 운영 리포트 |
| `ryu-law-daangn-chat.png` | 149행, 대표 카드 2 (슬라이드 2) | 법률사무소 류 상담 채팅 목록 |
| `cheongung-daangn-review.png` | 172행, 대표 카드 3 | 천궁 매장과 고객 후기 |
| `insurance-recruiting-daangn-report.png` | 191행, 대표 카드 4 | 보험 리쿠르팅 운영 화면 |
| `hangang-camping-daangn.jpg` | 210행, 대표 카드 5 | 파주 한강캠핑 전경 |
| `greencare-daangn-chat.png` | 232행, 대표 카드 6 | 늘푸른그린케어 소식과 채팅 |

운영 성과 카드 47개에는 이미지가 없다. 이번 실행에서는 파일 목록과 참조 행만 다시 확인했다.

## README.md

- **책임**: 프로젝트 용도, 로컬에서 여는 방법(`index.html`을 브라우저로 열기), 문의처 안내. 업종 필터에 대한 설명은 없다.
- **의존**: 없음.
- **의존받음**: 없음.
