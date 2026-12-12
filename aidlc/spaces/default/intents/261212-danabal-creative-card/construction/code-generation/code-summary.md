# Code Summary: 당나발포차 광고 소재 레퍼런스

## 만든 것

당나발포차의 수치 없는 작은 카드를 광고 소재 4장을 넘겨 보는 큰 카드로 바꿨다. 늘푸른그린케어 다음에 있다.

- 슬라이드: 맥주잔 메뉴 사진, 국물 요리 사진, 가맹점 모집 소재, 브랜드 로고. 점 표시 4개
- 글: 태그 "당근 전문가모드 · 음식점업", 항목 세 줄(2025.01 – 03 제작 시기, 캠페인 4개, 소재 10개), 설명 한 줄과 "성과 수치는 … 표기하지 않음" 안내
- 성과 수치는 넣지 않았다. 캠페인이 당근의 조회 가능 기간(최근 13개월) 밖이다

## 바뀐 파일

| 파일 | 바뀐 곳 | 요구사항 |
|---|---|---|
| `index.html` | 당나발포차 `li.result-card` 삭제, `li.reference-card` 추가 | FR1–FR4, NFR3 |
| `assets/danabal-daangn-beer.jpg` (226KB) | 새 이미지 | FR2, NFR1 |
| `assets/danabal-daangn-menu.jpg` (229KB) | 새 이미지 | FR2, NFR1 |
| `assets/danabal-daangn-franchise.jpg` (184KB) | 새 이미지 | FR2, NFR1 |
| `assets/danabal-daangn-logo.jpg` (67KB) | 새 이미지 | FR2, NFR1 |

`style.css`, `script.js`는 바꾸지 않았다. 기존 `reference-slider`가 슬라이드 수를 세므로 4장도 그대로 동작한다. 버전 표기도 그대로다.

## 알아 둘 것

- 이미지는 당근 광고 관리 화면의 소재 원본(900px로 축소, JPEG 82)이다. 수집은 읽기만 했다.
- 받은 소재 8종 중 같은 맥주잔 사진의 다른 버전 2장, 브랜드 소개 페이지, 다른 크기의 로고 1장은 쓰지 않았다.
