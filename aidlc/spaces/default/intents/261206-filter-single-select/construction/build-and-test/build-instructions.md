# Build Instructions: 업종 필터를 택1로 변경

## 빌드

빌드 단계가 없다. `index.html`, `style.css`, `script.js`가 그대로 서빙된다. 설치할 것도 없다.

## 문법 확인(선택)

Node가 있으면 `node --check script.js`. 오류가 없으면 아무것도 출력하지 않는다.

## 로컬에서 열기

1. 프로젝트 폴더에서 `python -m http.server 8000 --bind 127.0.0.1`
2. 브라우저에서 `http://127.0.0.1:8000/`
3. 확인이 끝나면 서버를 끈다.

`index.html`을 파일로 직접 열어도 필터는 동작한다. 주소 관련 항목(확인 항목 C)은 위 로컬 주소에서 확인한다.

## 확인

`../code-generation/unit-test-instructions.md`의 39개 항목을 화면 폭 네 구간에서 확인한다.

## 배포

`main`에 push하면 GitHub Pages가 1~2분 안에 반영한다. `script.js`를 바꾸면 `index.html`의 `script.js?v=` 값을 올린다.

## 되돌리기

`git revert 15b35d4` 뒤 `git push origin main`. 되돌리면 여러 업종을 함께 고르는 이전 동작으로 돌아간다.
