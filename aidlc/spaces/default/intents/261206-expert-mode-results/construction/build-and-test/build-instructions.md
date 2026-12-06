# Build Instructions: 광고주 레퍼런스에 당근 전문가모드 운영 성과 통합

## 빌드

빌드 단계가 없다. `index.html`, `style.css`, `script.js`가 그대로 서빙된다. 패키지 매니저와 설치할 것이 없다.

## 로컬에서 열기

1. 프로젝트 폴더에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행한다.
2. 브라우저에서 `http://127.0.0.1:8000/`을 연다.
3. 확인이 끝나면 서버를 끈다.

`style.css`나 `script.js`를 고친 뒤 같은 `?v=` 값으로 다시 열면 브라우저가 예전 파일을 쓸 수 있다. 강력 새로고침을 하거나 `?v=` 값을 올린다.

## 문법 확인

`node --check script.js` (Node가 있을 때). 이번 변경에서 통과했다.

## 배포

`main`에 push하면 GitHub Pages가 1~2분 안에 반영한다. 주소: https://lucka200001-design.github.io/261128_able_mkt_homepage/

## 되돌리기

`git revert 45b865b` 뒤 `git push origin main`.
