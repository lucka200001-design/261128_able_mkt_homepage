# Build Instructions: 홈페이지에 주소 추가

## 빌드

빌드 단계가 없다. `index.html`, `style.css`, `script.js`가 그대로 서빙된다.

## 로컬에서 보기

1. 프로젝트 폴더에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행한다.
2. 브라우저에서 `http://127.0.0.1:8000/#contact`를 연다. 주소는 문의 섹션과 맨 아래 푸터에 있다.
3. 확인이 끝나면 서버를 끈다.

## 배포

`main`에 push하면 GitHub Pages에 1~2분 안에 반영된다. 운영 주소: https://lucka200001-design.github.io/261128_able_mkt_homepage/

## 되돌리기

`git revert 98efa50` 뒤 push.
