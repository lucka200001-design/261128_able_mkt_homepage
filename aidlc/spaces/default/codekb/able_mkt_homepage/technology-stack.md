# 기술 스택 — able_mkt_homepage

| 영역 | 기술 | 버전 | 근거 |
|---|---|---|---|
| 마크업 | HTML5 | `<!doctype html>` (Living Standard) | `index.html` 1행 |
| 스타일 | CSS3 (Grid, Flexbox, 커스텀 프로퍼티, `clamp()`, `min()`, `aspect-ratio`, `:focus-visible`) | 표준 | `style.css` |
| 스크립트 | JavaScript (바닐라, ES2015+: `const`, 화살표 함수) | 별도 트랜스파일 없음 | `script.js` |
| 웹폰트 | Google Fonts — DM Sans, Noto Sans KR (400/500/600/700) | CSS2 API, 버전 고정 없음 | `style.css` 1행 |
| 호스팅 | GitHub Pages | — | 프로젝트 메모리(저장소에 설정 파일 없음) |
| 버전 관리 | Git | — | `.git/` |

## 사용하지 않는 것

- 프레임워크(React/Vue 등), JS 라이브러리, CSS 프레임워크·전처리기 — 없음
- 패키지 매니저(`package.json` 등)·번들러·빌드 도구 — 없음
- 테스트 프레임워크, 린터·포매터 설정 — 없음
- 서버 런타임, 데이터베이스, 분석·태그 스크립트 — 없음

## 브라우저 호환성 메모 **[가정]**

`aspect-ratio`, `:focus-visible`, `min()`/`clamp()`, `Element.closest`, `classList.toggle(token, force)`를 사용하므로 최신 에버그린 브라우저(Chrome·Edge·Safari·Firefox 최근 버전)를 전제로 한다. 지원 범위가 문서로 명시되어 있지는 않다.

## 콘텐츠 언어

한국어(`lang="ko"`). 줄바꿈 품질을 위해 `body { word-break: keep-all; }` 적용(`style.css` 29행, 커밋 `2f21fbb` "Improve Korean text wrapping").
