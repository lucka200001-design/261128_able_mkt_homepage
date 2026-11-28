# API 문서 — able_mkt_homepage

## 요약

이 저장소에는 **서버 API, REST/GraphQL/gRPC 엔드포인트, 폼 제출 대상이 없다.** 아래는 사이트가 외부와 맺는 인터페이스(정적 파일 경로, 링크 계약, 외부 리소스)와 내부 인터페이스(JS가 의존하는 DOM 계약)를 정리한 것이다.

## 1. 정적 파일 경로 (호스팅이 제공하는 HTTP GET)

GitHub Pages가 저장소 파일을 그대로 서빙한다(프로젝트 메모리 기준). 인증·요청 파라미터·속도 제한 설정은 없다.

| 경로 | 콘텐츠 | 참조 위치 |
|---|---|---|
| `/` (`index.html`) | 페이지 | 진입점 |
| `/style.css` | 스타일시트 | `index.html` 11행 |
| `/script.js` | 스크립트 | `index.html` 12행 |
| `/assets/daangn-free-setup-reference.png` | 서비스 feature 이미지 | 98행 |
| `/assets/daangn-ad-reference.png` | 레퍼런스 1 | 124행 |
| `/assets/ablebio-social-card.png` | 레퍼런스 2 | 138행 |
| `/assets/ryu-law-daangn-report.png` | 레퍼런스 3 | 152행 |
| `/assets/cheongung-daangn-review.png` | 레퍼런스 4 | 171행 |
| `/assets/hangang-camping-daangn.jpg` | 레퍼런스 5 | 190행 |

모든 참조는 상대 경로이므로 GitHub Pages의 하위 경로(`/261128_able_mkt_homepage/`)에서도 동작한다.

## 2. 페이지 내 앵커 (딥링크 계약)

외부에서 `<사이트 URL>#<id>`로 특정 섹션에 바로 연결할 수 있다. 이 `id`를 바꾸면 메뉴·CTA·외부 공유 링크가 깨진다.

| 앵커 | 대상 | 이 앵커를 가리키는 링크 |
|---|---|---|
| `#about` | 소개 섹션 | 메뉴 "소개" |
| `#services` | 서비스 섹션 | 메뉴 "서비스" |
| `#references` | 광고주 레퍼런스 | 메뉴 "레퍼런스", 히어로 CTA |
| `#contact` | 문의 섹션 | 메뉴 "문의하기", 서비스 CTA |
| `#` | 페이지 최상단 | 헤더·푸터 브랜드 로고 |

## 3. 외부 링크·프로토콜

| 종류 | 값 | 위치 | 속성 |
|---|---|---|---|
| 전화 | `tel:+821098144485` | `index.html` 43, 221, 231행 | — |
| 외부 웹 | `https://www.daangn.com/kr/local-profile/ik3c7n16mzva/` | 205행 | `target="_blank" rel="noopener"` |

## 4. 외부 리소스 (사이트가 호출하는 쪽)

| 리소스 | 요청 | 위치 | 실패 시 동작 |
|---|---|---|---|
| Google Fonts CSS2 API | `GET https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;600;700&display=swap` | `style.css` 1행 | `font-family` 대체 폰트(`sans-serif`)로 표시. `display=swap`으로 텍스트는 먼저 보임 |

## 5. 내부 인터페이스: `script.js` ↔ `index.html` DOM 계약

`script.js`는 아래 선택자가 문서에 정확히 존재한다고 가정한다(존재 확인 코드 없음). 하나라도 없으면 스크립트 실행이 예외로 중단된다.

| 선택자 | 필수 속성/구조 | 사용 |
|---|---|---|
| `.menu-toggle` | `aria-expanded` 속성(`"true"`/`"false"`) | 클릭 리스너, 상태 읽기·쓰기 |
| `#primary-navigation` | 자식 `<a>` 링크 | 클릭 리스너(위임), `is-open` 클래스 토글 |
| `#current-year` | 텍스트를 넣을 요소 | 연도 기록 |

CSS 계약: `.navigation.is-open`은 `@media (max-width: 700px)` 안에서만 의미가 있다(`style.css` 526–529행). 데스크톱에서는 `is-open` 여부와 무관하게 메뉴가 항상 보인다.

## 6. 메타데이터 (검색엔진·공유 대상)

| 항목 | 값 |
|---|---|
| `<title>` | 네이버·당근 마케팅 전문 \| ABLE MKT |
| `meta description` | 네이버·당근 마케팅과 브랜드 SNS 운영, ABLE MKT와 함께하세요. |
| Open Graph / Twitter 카드 / canonical / favicon | 없음 |
