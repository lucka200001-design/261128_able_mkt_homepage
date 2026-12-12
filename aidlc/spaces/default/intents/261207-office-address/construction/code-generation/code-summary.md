# Code Summary: 홈페이지에 주소 추가

## 만든 것

문의 섹션의 안내 문장 아래와 푸터에 같은 주소 목록을 넣었다.

- 파주 경기도 파주시 번뛰기길 23-18
- 일산 경기도 고양시 일산서구 중앙로 1559

## 바뀐 파일

| 파일 | 바뀐 곳 | 요구사항 |
|---|---|---|
| `index.html` | 문의 섹션에 `ul.office-list` | FR1.1, FR1.3–FR1.5, NFR4 |
| `index.html` | 푸터에 `ul.office-list` | FR1.2, FR1.3–FR1.5, NFR4 |
| `index.html` | `style.css?v=20261207b` → `20261207c` | NFR5 |
| `style.css` | `.office-list` 규칙 셋, 푸터 줄바꿈(`flex-wrap`)과 목록 폭 | NFR2, NFR3 |
| `style.css` | `.contact > div > p:last-child` → `p:last-of-type` | NFR2, FR2.1 |

`index.html` +9/−1줄, `style.css` +31/−1줄. `script.js`와 레퍼런스 카드는 바뀌지 않았다. 새 파일 없음.

## 알아 둘 것

- 안내 문장을 꾸미던 선택자를 바꿨다. 목록이 뒤에 붙으면 안내 문장이 마지막 자식이 아니게 되어 기존 선택자로는 꾸밈이 빠지기 때문이다. 모양이 그대로인지는 Build and Test에서 확인한다.
- 푸터의 주소는 701px 이상에서 로고와 전화번호 줄 아래에 한 줄을 통째로 차지하고, 700px 이하에서는 세로로 쌓인다.
- 계획과 달라진 것은 없다. 브라우저 확인, 커밋, push는 Build and Test 단계에서 한다.
