# 의존성 — able_mkt_homepage

## 외부 의존성

패키지 의존성은 없다(매니페스트 파일 없음). 런타임에 사이트가 의존하는 외부 대상은 다음과 같다.

| 대상 | 유형 | 위치 | 영향 범위 | 장애 시 |
|---|---|---|---|---|
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com` **[가정]**: 폰트 파일 호스트) | 런타임 CSS/폰트 | `style.css` 1행 | 전체 타이포그래피 | 시스템 `sans-serif`로 대체 표시 |
| GitHub Pages | 호스팅 | 프로젝트 메모리 | 사이트 전체 | 사이트 접근 불가 |
| 당근 업체 프로필 `https://www.daangn.com/kr/local-profile/ik3c7n16mzva/` | 외부 링크 | `index.html` 205행 | 레퍼런스 5의 링크 하나 | 링크만 깨짐 |
| 전화 앱 (`tel:` 스킴) | OS 프로토콜 핸들러 | `index.html` 43, 221, 231행 | 문의 전환 | 데스크톱 등 핸들러 없는 환경에서는 동작 안 함 |

## 내부 의존성

```text
index.html
├── style.css            (link rel=stylesheet)
│   └── Google Fonts     (@import)
├── script.js            (script defer)
│   └── index.html DOM   (.menu-toggle, #primary-navigation, #current-year)
└── assets/
    ├── daangn-free-setup-reference.png
    ├── daangn-ad-reference.png
    ├── ablebio-social-card.png
    ├── ryu-law-daangn-report.png
    ├── cheongung-daangn-review.png
    └── hangang-camping-daangn.jpg
```

- `script.js`와 `style.css`는 서로 직접 참조하지 않지만, 클래스 이름 `is-open`과 속성 `aria-expanded`를 공유 계약으로 갖는다.
- `assets/`의 6개 파일은 모두 `index.html`에서 참조된다(미사용 자산 없음). `index.html`이 참조하는 자산은 모두 존재한다(누락 없음).
- 순환 의존 없음.

## 콘텐츠 데이터 의존성

| 데이터 | 출처 | 위치 |
|---|---|---|
| 레퍼런스 성과 수치 | 당근 전문가모드 운영 리포트·당근 업체 프로필, 2026년 11월 기준 (페이지 주석 및 프로젝트 DECIDED 규칙) | `index.html` 160–202, 211행 |
| 연락처 | 하드코딩 | `index.html` 43, 221–223, 231행, `README.md` 13행 |

수치가 갱신되면 HTML을 직접 수정하고 주석의 기준 시점도 함께 바꿔야 한다.
