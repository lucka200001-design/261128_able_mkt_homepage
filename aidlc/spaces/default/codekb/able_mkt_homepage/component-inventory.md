# 컴포넌트 목록 — able_mkt_homepage

프레임워크 컴포넌트는 없으므로, 여기서 "컴포넌트"는 `index.html`의 페이지 영역과 파일 단위 모듈을 뜻한다. 아래 각 제목은 `reverse-engineering-timestamp.md`의 `analyzed.components`와 글자 그대로 일치한다.

## 페이지 영역

### site-header
- **위치**: `index.html` 15–31행, `style.css` 43–81, 496–534행
- **책임**: 브랜드 로고(`#` 링크), 주요 메뉴 4개(소개·서비스·레퍼런스·문의하기), 700px 이하에서 메뉴 버튼 표시
- **의존**: `script.js`(메뉴 토글), 앵커 대상 `about`·`services`·`references`·`contact`

### hero
- **위치**: `index.html` 34–46행, `style.css` 83–166, 536–544행
- **책임**: 메인 카피(`#hero-title`), 보조 문구, CTA 2개("광고주 레퍼런스 보기" → `#references`, "전화 문의" → `tel:`), 장식용 대형 글자 `A`
- **의존**: `--accent` 색상, `references` 앵커

### about
- **위치**: `index.html` 48–55행 (`#about`), `style.css` 172–187행
- **책임**: 회사 소개 문단
- **의존**: 없음

### services
- **위치**: `index.html` 57–112행 (`#services`), `style.css` 189–307, 550–565행
- **책임**: 서비스 카드 3개(NAVER / KARROT / SOCIAL, 각 세부 항목 3개), '당근 광고 세팅 안내 소재' `service-feature` 블록, 상담 CTA(→ `#contact`)
- **의존**: `assets/daangn-free-setup-reference.png`, `contact` 앵커

### references
- **위치**: `index.html` 114–213행 (`#references`), `style.css` 309–428, 559–561행
- **책임**: 광고주 레퍼런스 카드 5개(지역 광고 운영 크리에이티브, 에이블바이오, 법률사무소 류, 천궁, 파주 한강캠핑), 성과 수치 목록(`.reference-stats`) 3개, 당근 프로필 외부 링크, 수치 기준 주석(`.reference-note`, 2026년 11월 기준)
- **의존**: `assets/` 이미지 5개, 외부 URL `https://www.daangn.com/kr/local-profile/ik3c7n16mzva/`

### contact
- **위치**: `index.html` 215–226행 (`#contact`), `style.css` 430–478, 567–574행
- **책임**: 상담 안내 문구, 담당자(박수현)·전화번호 카드(`tel:` 링크)
- **의존**: 없음

### site-footer
- **위치**: `index.html` 229–232행, `style.css` 480–494, 576–579행
- **책임**: 브랜드 로고, 전화번호 링크, `© <연도> ABLE MKT`
- **의존**: `script.js`(`#current-year` 채움)

## 파일 모듈

### script.js
- **위치**: `script.js` (18행)
- **책임**: (1) 로드 시 `#current-year`에 현재 연도 기록, (2) `.menu-toggle` 클릭 시 `aria-expanded`와 `.navigation.is-open` 토글, (3) 내비게이션 안의 링크 클릭 시 메뉴 닫기
- **의존**: DOM 요소 `.menu-toggle`, `#primary-navigation`, `#current-year` (계약은 `api-documentation.md` 5절)

### style.css
- **위치**: `style.css` (580행)
- **책임**: 전체 시각 디자인, 커스텀 프로퍼티(`--accent`, `--muted`), 700px 반응형 분기, 포커스 스타일
- **의존**: Google Fonts(`@import`)

### assets
- **위치**: `assets/`
- **책임**: 서비스·레퍼런스 카드 이미지

| 파일 | 크기 | 사용처 | `alt` 요지 |
|---|---|---|---|
| `daangn-free-setup-reference.png` | 145,890 B | services · service-feature | 당근 광고 무료 세팅·전문가 운영 안내 소재 |
| `daangn-ad-reference.png` | 96,464 B | references 1 | 당근 전문가모드 광고 대행·운영 안내 소재 |
| `ablebio-social-card.png` | 2,315,169 B | references 2 | 에이블바이오 해산물 제품 카드뉴스 |
| `ryu-law-daangn-report.png` | 253,449 B | references 3 | 법률사무소 류 캠페인 운영 화면·문의 리포트 |
| `cheongung-daangn-review.png` | 426,585 B | references 4 | 천궁 매장 사진과 고객 후기 |
| `hangang-camping-daangn.jpg` | 183,700 B | references 5 | 파주 한강캠핑 글램핑 텐트와 카라반 |

- **의존**: 없음 (`index.html`에서 참조됨)

## 의존 관계 요약

```text
index.html -> [style.css, script.js, assets/*]
style.css  -> [Google Fonts]
script.js  -> [index.html DOM: .menu-toggle, #primary-navigation, #current-year]
```

순환 참조 없음.
