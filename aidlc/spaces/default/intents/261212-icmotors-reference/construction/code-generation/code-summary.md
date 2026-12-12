# Code Summary: 아이씨모터스 레퍼런스 카드

## 바꾼 파일

- `assets/icmotors-daangn-01.jpg` … `-15.jpg` (새 파일 15개): 광고 소재 원본. 최근 소재부터 넣었고, 긴 변 900px 이하이며 34–146KB다.
- `assets/icmotors-daangn-preview-01.jpg` … `-19.jpg` (새 파일 19개): 운영된 소재 19개의 소재 미리보기다. 720×720 #F3F4F6 바탕이고 20–27KB다.
- `index.html`
  - 간판스타 카드 바로 뒤에 아이씨모터스 레퍼런스 카드를 추가했다.
    - `data-media="daangn"`, `data-industry="vehicle"`
    - 슬라이더 34장, 점 34개
    - 수치 6줄
    - 설명: 기준 시점과 표기하지 않은 수치의 이유
    - "당근 프로필 보기" 링크(새 탭)
  - `style.css?v=20261207c` → `20261212a`
- `style.css`: `.slider-dots`에 `flex-wrap: wrap`, `justify-content: center`, `width: max-content`, `max-width: 100%`를 추가했다.

## 계획과 다른 점

- 계획에는 `style.css`를 바꾸지 않는다고 적었다. 그런데 점 34개가 슬라이더 폭(약 280px)을 넘쳐서 점을 줄바꿈하게 했다.
- 기존 슬라이더(점 2, 8, 15개)는 네 화면 폭 모두에서 그대로 한 줄이다.
- 34개 점은 2–3줄로 나뉜다.
- 팀 규칙에 따라 캐시 버전을 올렸다.

## 건드리지 않은 것

- 기존 '전문가모드 성과'의 아이씨모터스 결과 카드(클릭 123,614회)
- `script.js`
- 다른 카드의 글자
