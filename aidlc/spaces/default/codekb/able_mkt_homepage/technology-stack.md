# Technology Stack

## 요약

프레임워크, 패키지 매니저, 빌드 도구 없이 브라우저 표준 기술만 쓰는 정적 사이트다.

## 언어

| 언어 | 파일 | 사용 수준 |
|---|---|---|
| HTML5 | `index.html` | 시맨틱 요소(`header`, `nav`, `main`, `section`, `article`, `footer`), ARIA 속성, `loading="lazy"`, `hidden` 속성, `data-*` 속성 |
| CSS3 | `style.css` | 사용자 정의 속성(변수), Grid, Flexbox, `clamp()`, `aspect-ratio`, scroll-snap, `:focus-visible`, 속성 선택자(`[hidden]`, `[aria-pressed="true"]`), 미디어 쿼리 |
| JavaScript (ES2015+) | `script.js` | `const`/`let`, 화살표 함수, 템플릿 리터럴, `Array.from`, 순수 DOM API |

TypeScript, JSX, CSS 전처리기는 쓰지 않는다.

## 프레임워크와 라이브러리

| 이름 | 버전 | 용도 |
|---|---|---|
| (프레임워크 없음) | — | — |
| Google Fonts: DM Sans | 버전 고정 없음 (CDN), 굵기 400/500/600/700 | 영문·숫자 글꼴 |
| Google Fonts: Noto Sans KR | 버전 고정 없음 (CDN), 굵기 400/500/600/700 | 한글 글꼴 |

JavaScript 라이브러리, CSS 프레임워크, 아이콘 세트, 분석·추적 스크립트는 없다.

## 사용 중인 브라우저 API

| API | 위치 (`script.js`) |
|---|---|
| `document.querySelector`, `querySelectorAll` | 1–3, 20–24, 51–54, 77–79, 87, 122행 |
| `NodeList.prototype.forEach` | 20, 34, 51, 194행 |
| `Element.closest` | 14, 54행 |
| `classList.toggle(name, force)`, `classList.remove`, `classList.contains` | 10, 16, 34, 90행 |
| `getAttribute`, `setAttribute` | 8, 9, 15, 83, 100–101, 105, 173, 175행 |
| `addEventListener` (옵션 `{ passive: true }`, `{ once: true }`) | 7, 13, 41–44, 219, 235, 240행 |
| `Element.scrollTo({ left })`, `scrollLeft`, `clientWidth` | 28, 38행 |
| `KeyboardEvent.key` | 45–46행 |
| `Date` | 5행 |
| `document.createElement`, `Element.append`, `textContent` | 97–116, 135–140행 |
| `HTMLElement.hidden` | 180, 187–188, 229행 |
| `Array.prototype.find`, `includes`, `filter`, `map` | 75, 84, 87, 125, 146–147, 152–155, 210–216행 |
| `URLSearchParams`, `window.location` (`search`, `pathname`, `hash`) | 145, 152, 160, 232행 |
| `history.replaceState`, `history.state` | 160행 |
| `Element.scrollIntoView({ behavior: "instant", block: "start" })` | 207행 |
| `EventTarget.dispatchEvent(new Event("scroll"))` | 194행 |
| `console.warn` | 162행 |

모두 현재 주요 브라우저에서 지원되는 표준 API이며 폴리필은 없다. `html`에 `scroll-behavior: smooth`가 걸려 있어, 열 때 위치 맞춤은 `behavior: "instant"`로 부드러운 스크롤을 끈다. 업종 필터가 택1로 바뀌면서(커밋 15b35d4) `Set`은 더 쓰지 않는다.

## 빌드와 도구

| 항목 | 상태 |
|---|---|
| 패키지 매니저 | 없음 |
| 번들러·트랜스파일러 | 없음 |
| 린터·포매터 | 없음 |
| 테스트 프레임워크 | 없음 |
| 타입 검사 | 없음 |

로컬 확인은 `index.html`을 브라우저로 직접 여는 방식이다(`README.md`). 모든 경로가 상대 경로라 파일 주소(`file://`)로도 동작한다. 파일 주소에서 `history.replaceState`가 막히는 브라우저에서는 주소 갱신만 실패하고 필터는 동작한다(`script.js` 159–163행의 `try`/`catch`).

## 호스팅과 배포

| 항목 | 내용 |
|---|---|
| 호스팅 | GitHub Pages |
| 주소 | https://lucka200001-design.github.io/261128_able_mkt_homepage/ |
| 배포 방식 | `main` 브랜치를 그대로 서빙. 워크플로 파일 없음 |
| 반영 시간 | push 후 1~2분 |
| 환경 구분 | 운영 하나뿐 (스테이징 없음) |
| 캐시 무효화 | `style.css?v=20261206a`, `script.js?v=20261206b`. 바꾼 파일의 버전 쿼리를 손으로 변경한다(`index.html` 11–12행) |

## 데이터와 저장소

데이터베이스, 외부 데이터 파일(JSON 등), 브라우저 저장소(`localStorage`, 쿠키)를 쓰지 않는다. 콘텐츠 데이터는 `index.html`의 마크업이 전부다. 방문 사이에 이어지는 상태는 주소의 `?industry=` 파라미터뿐이다.

## 버전 관리

Git. 기본 브랜치 `main`에 직접 커밋한다. 분석 기준 커밋은 `98f73eb8759e6d518e10f03205767f17d2e32c4b`이다.
