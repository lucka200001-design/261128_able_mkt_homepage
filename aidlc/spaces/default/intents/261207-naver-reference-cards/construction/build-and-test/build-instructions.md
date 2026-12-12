# Build Instructions: 네이버 광고 성과 카드

## 빌드

빌드 단계가 없다. `index.html`, `style.css`, `script.js`가 그대로 서빙된다.

## 로컬에서 보기

1. 프로젝트 폴더에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행한다.
2. 브라우저에서 `http://127.0.0.1:8000/`을 연다. 네이버 카드만 보려면 `http://127.0.0.1:8000/?media=naver`.
3. 확인이 끝나면 서버를 끈다.

## 배포

`main`에 push하면 GitHub Pages에 1~2분 안에 반영된다. 운영 주소: https://lucka200001-design.github.io/261128_able_mkt_homepage/

## 되돌리기

`git revert 8ecfc1b` 뒤 push.
