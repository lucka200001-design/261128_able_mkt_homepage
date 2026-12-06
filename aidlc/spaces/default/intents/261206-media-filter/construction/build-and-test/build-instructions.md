# Build Instructions: 필터에 매체 분류 추가

빌드 단계가 없다. `index.html`, `style.css`, `script.js`가 그대로 서빙된다.

## 로컬에서 보기

1. 프로젝트 폴더에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행한다.
2. 브라우저에서 `http://127.0.0.1:8000/`을 연다.
3. 확인이 끝나면 서버를 끈다.

## 문법 확인

- `node --check script.js` (Node가 있을 때). 이번 변경에서 통과했다.

## 배포

- `main`에 push하면 GitHub Pages가 1~2분 안에 반영한다.
- `style.css`나 `script.js`를 바꾸면 `index.html`의 `?v=` 값을 올린다. 이번 값: `style.css?v=20261207a`, `script.js?v=20261207a`.
- 되돌리기: `git revert 72bdea3` 뒤 push.
