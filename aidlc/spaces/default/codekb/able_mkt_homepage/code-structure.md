# Code Structure

## 디렉터리 구성

```
./
├── index.html      # 페이지 구조와 모든 콘텐츠 (571줄)
├── style.css       # 전체 스타일과 반응형 규칙 (844줄)
├── script.js       # 메뉴 토글, 연도 표기, 슬라이더, 업종 필터 (244줄)
├── README.md       # 프로젝트 소개 (13줄)
├── .gitignore      # 프로젝트 고유 규칙 없음
└── assets/         # 이미지 8개
    ├── ablebio-social-card.png
    ├── cheongung-daangn-review.png
    ├── daangn-free-setup-reference.png
    ├── greencare-daangn-chat.png
    ├── hangang-camping-daangn.jpg
    ├── insurance-recruiting-daangn-report.png
    ├── ryu-law-daangn-chat.png
    └── ryu-law-daangn-report.png
```

패키지, 모듈, 하위 소스 디렉터리는 없다.

## 파일 분류

| 파일 | 분류 | 역할 |
|---|---|---|
| `index.html` | Static/Asset (마크업 겸 콘텐츠 데이터) | 단일 페이지 전체. 레퍼런스 데이터가 여기에 직접 적혀 있다 |
| `style.css` | Static/Asset (스타일시트) | 레이아웃, 색, 타이포그래피, 반응형 |
| `script.js` | Controller/Handler (브라우저 DOM 이벤트) | 사용자 동작 처리 |
| `assets/*` | Static/Asset (이미지) | 레퍼런스·서비스 소개 이미지 |
| `README.md` | 문서 | 용도와 여는 방법 |

Model, Service, Repository, Middleware, Migration, Test, Configuration에 해당하는 파일은 없다.

## `index.html` 구조

| 행 | 요소 | 내용 |
|---|---|---|
| 3–13 | `head` | 문자셋, 뷰포트, 설명 메타, 제목, `style.css?v=20261206a`, `script.js?v=20261206b`(defer) |
| 15–31 | `header.site-header` | 브랜드 링크, `button.menu-toggle`, `nav#primary-navigation.navigation` |
| 34–46 | `section.hero` | `h1#hero-title`, `.hero-copy`, `.hero-actions`(버튼 2개), `.hero-mark` |
| 48–55 | `section#about.intro.section` | 소개 문단 |
| 57–112 | `section#services.services.section` | `.service-grid` > `article.service-card` 3개, `article.service-feature`, `a.services-cta` |
| 114–550 | `section#references.references.section` | 아래 상세 |
| 552–563 | `section#contact.contact.section` | `a.contact-link`(전화) |
| 566–569 | `footer.site-footer` | 브랜드, 전화 링크, `span#current-year` |

### 레퍼런스 섹션 (114–550행)

섹션의 직계 자식은 순서대로 일곱 개다.

| 행 | 요소 | 내용 |
|---|---|---|
| 115 | `p.eyebrow` | "ADVERTISER REFERENCES" |
| 116 | `h2` | "광고주 레퍼런스" |
| 117–119 | `p.section-lead` | "공개 가능한 광고 소재와 브랜드 콘텐츠, 실제 운영 성과를 소개합니다." |
| 120–123 | `div.industry-filter` | 업종 필터. 아래 "업종 필터 마크업" |
| 124–248 | `div.reference-grid` | `article.reference-card` 6개. 묶음 제목 없음 |
| 250–545 | `div.results` | `div.results-head`(251–254행: `h3` + `p`) + `ul.results-grid`(255–543행) > `li.result-card` 47개 + `p.results-empty`(544행) |
| 547–549 | `p.reference-note` | 수치 기준 시점 안내문 |

**두 묶음 비교**

| 항목 | 대표 레퍼런스 (`div.reference-grid`) | 운영 성과 (`div.results`) |
|---|---|---|
| 화면의 묶음 제목 | 없음 | `h3` "당근 전문가모드 운영 성과" (252행) |
| 묶음 소개 문구 | 없음 | `div.results-head p` (253행): "최근 1년(2025.12.01 – 2026.12.03) 실제 광고 관리 화면 기준 · 47개 광고주 (별도 표기 제외)" |
| 그리드 요소 | `div` | `ul` (목록) |
| 카드 요소 | `article.reference-card` | `li.result-card` |
| 개수 | 6 | 47 |
| 이미지 | `div.reference-art` 1:1 영역 (슬라이더 1개 포함) | 없음 |
| 태그 | `p.reference-tag`: "채널 · 업종" | `p.result-tag`: 세부 업종만 |
| 이름 | `h3` | `h4` |
| 수치 | `ul.reference-stats` > `li` 3개(`strong` + `span`). 1번 카드는 없음 | `strong.result-key` 1개 + `p.result-sub` 1줄 |
| 설명 문장 | `div.reference-copy`의 마지막 `p` | 없음 |
| 기준 기간 | 카드에도 묶음에도 없음 | 묶음 머리말 + 예외 카드의 `p.result-period` |
| 열 수 | 3 / 3 / 1 / 1 | 4 / 3 / 2 / 1 |
| 위 여백 | `margin-top: 1.5rem` | `.results { margin-top: 4rem }` |
| 선택한 업종에 카드가 없을 때 | 그리드 전체 `hidden` | `p.results-empty` 표시 |

열 수는 화면 폭 1100px 초과 / 701–1100px / 421–700px / 420px 이하 순이다.

**업종 필터 마크업 (120–123, 544행)**

```html
<div class="industry-filter" data-industry-filter hidden>
  <div class="industry-chips" role="group" aria-label="업종 필터" data-industry-chips></div>
  <p class="industry-count" role="status" aria-live="polite" data-industry-count></p>
</div>
...
<p class="results-empty" data-results-empty hidden>선택한 업종의 운영 성과 카드가 없습니다.</p>
```

칩 그릇은 비어 있고, 칩 12개는 `script.js`가 만든다. 만들어진 칩의 모양:

```html
<button class="industry-chip" type="button" data-industry-chip="vehicle" aria-pressed="false">
  <span class="industry-chip-check" aria-hidden="true">✓</span>
  <span class="industry-chip-label">차량·렌트</span>
  <span class="industry-chip-count">10</span>
</button>
```

**대표 레퍼런스 카드 (`article.reference-card`)**

```html
<article class="reference-card" data-industry="restaurant">
  <div class="reference-art reference-art--report">
    <img src="assets/..." alt="..." loading="lazy" />
  </div>
  <div class="reference-copy">
    <p class="reference-tag">당근 전문가모드 · 음식점업</p>
    <h3>천궁</h3>
    <ul class="reference-stats">
      <li><strong>2,381회</strong><span>클릭 (평균 클릭률 2.67%)</span></li>
    </ul>
    <p>설명 문장</p>
  </div>
</article>
```

| # | 행 | `data-industry` | `.reference-art` 변형 | `.reference-tag` | `h3` | `.reference-stats` (`strong` / `span`) | 비고 |
|---|---|---|---|---|---|---|---|
| 1 | 125 | `shopping` | `--social` | 인스타그램 · 카드뉴스 | 에이블바이오 · 식품 브랜드 | 없음 | 당근 사례가 아님 |
| 2 | 139 | `law` | `--report` + `.reference-slider` | 당근 전문가모드 · 변호사업 | 법률사무소 류 | 92건 / 상담 문의 (채팅 77 + 전화 15) · 118원 / 평균 클릭당 비용 · 약 1.8만 원 / 문의 1건당 비용 | `data-slider`, 이미지 2장. 설명에 "광고비 약 166만 원" |
| 3 | 169 | `restaurant` | `--report` | 당근 전문가모드 · 음식점업 | 천궁 | 2,381회 / 클릭 (평균 클릭률 2.67%) · 110원 / 평균 클릭당 비용 · 24명 / 단골 등록 · 쿠폰 다운로드 20건 | 설명에 "광고비 약 26만 원" |
| 4 | 188 | `insurance` | `--report` | 당근 전문가모드 · 보험 리쿠르팅 | 보험 리쿠르팅 A사 | 7명 / 리드폼 잠재고객 (CVR 1.28%) · 21,464원 / 잠재고객 1명당 비용 · 545회 / 클릭 (광고비 150,249원, VAT 포함) | 상호 익명 |
| 5 | 207 | `leisure` | `--camping` | 당근 · 캠핑/글램핑 | 파주 한강캠핑 | 808명 / 당근 단골 · ★4.8 / 당근 후기 평점 (후기 11개) · 단골 혜택 / "당근 보고 오시면 한강라면 공짜" | 업체 프로필 기준. 외부 링크 `a.reference-link` |
| 6 | 229 | `living` | `--contain` | 당근 · 중고 농기계·철거·정리 | 늘푸른그린케어 | 취급 분야 · 단골 쿠폰 · 실제 문의 (숫자가 아닌 문구) | 업체 프로필·채팅 기준 |

- 태그에 "당근 전문가모드"가 든 카드는 3개(2, 3, 4번), "당근"만 든 카드는 2개(5, 6번), 당근이 아닌 카드는 1개(1번)다.
- 2–4번 카드의 수치에는 기준 기간이 카드 안에 없다. 섹션 맨 아래 안내문(548행)만 있다.

**운영 성과 카드 (`li.result-card`)**

```html
<li class="result-card" data-industry="vehicle">
  <p class="result-tag">렌터카</p>
  <h4>에이블파주렌트</h4>
  <strong class="result-key">문의·예약 22건</strong>
  <p class="result-sub">채팅 19 · 전화 2 · 예약 1 / 단골 32명</p>
  <p class="result-period">2025.11.03 – 11.30 기준</p> <!-- 5개 카드에만 있음 -->
</li>
```

- 47개. 첫 카드 256행, 마지막 카드 536행. 마크업에 적힌 순서대로 보인다(정렬 코드 없음).
- 카드에 `id`와 업종별 클래스는 없다. 큰 업종은 `data-industry`로, 세부 업종은 `.result-tag`의 텍스트로 표현된다.

| # | 행 | `data-industry` | `.result-tag` | `h4` | `.result-key` | `.result-period` |
|---|---|---|---|---|---|---|
| 1 | 256 | `vehicle` | 장기렌트 | 바로렌트 | 상담 문의 6,027건 | |
| 2 | 262 | `vehicle` | 오토바이 | 아이씨모터스 | 클릭 123,614회 | |
| 3 | 268 | `etc` | 리드 수집 | 세이버 | 잠재고객 55명 · 신청 19건 | |
| 4 | 274 | `vehicle` | 장기렌트 | 장기렌트-JP | 서비스 신청 120건 | |
| 5 | 280 | `shopping` | 식품 · 상품 판매 | 에이블바이오 | 상품 주문 48건 | |
| 6 | 286 | `marketing` | 마케팅/광고 | 에이블마케팅 | 상담 문의 106건 | |
| 7 | 292 | `law` | 변호사업 | 법무법인 류경 | 상담 문의 66건 | |
| 8 | 298 | `law` | 변호사업 | 체크레이즈 (데이법률사무소) | 상담 문의 52건 | |
| 9 | 304 | `etc` | 공유창고 | 미니창고다락 성수역2호점 | 클릭 18,563회 | |
| 10 | 310 | `living` | 에어컨 청소 | 우렁총각 | 견적·상담 문의 31건 | |
| 11 | 316 | `vehicle` | 자동차 | 디에이오토플랜 | 상담 문의 26건 | |
| 12 | 322 | `vehicle` | 렌터카 | 에이블파주렌트 | 문의·예약 22건 | |
| 13 | 328 | `health` | 피부·미용 의원 | 예쁨주의쁨의원 대전 | 문의·예약 20건 | |
| 14 | 334 | `insurance` | 보험 리쿠르팅 | 더금융서비스 더채움사업단 | 리드폼 잠재고객 14명 | |
| 15 | 340 | `etc` | 물류·보관 | 화전물류보관 | 문의 7건 | |
| 16 | 346 | `vehicle` | 렌터카 | 카딜리스렌트 | 클릭 4,589회 | |
| 17 | 352 | `etc` | 부동산 분양 | 화성 스위트엠 | 클릭률 3.81% | |
| 18 | 358 | `living` | 배관 설비 | 스피드설비 김해하수구막힘 | 클릭 1,745회 | |
| 19 | 364 | `leisure` | 숙박 · 펜션 | 간절곶등대펜션 | 클릭당 비용 106원 | |
| 20 | 370 | `shopping` | 온라인몰 | 클릭나라 | 클릭 1,448회 | |
| 21 | 376 | `vehicle` | 자동차 | 오토클립 | 클릭률 3.51% | |
| 22 | 382 | `education` | 교육 · 교습소 | 루미북클럽 초록지붕독서논술 | 문의 3건 | |
| 23 | 388 | `shopping` | 꽃집 · 화환 자사몰 | 삼팔플라워 | 상세페이지 조회 1,895회 | 2025.11.03 – 11.30 기준 |
| 24 | 395 | `marketing` | 마케팅/광고 | 위드에스마케팅 | 클릭당 비용 109원 | 2025.11.03 – 11.30 기준 |
| 25 | 402 | `health` | 병원 · 탈모치료 | 연세모에버의원 | 검색 광고 클릭률 3.21% | 2026.09.15 – 10.15 운영 |
| 26 | 409 | `insurance` | 보험 · 채용 | 삼성생명 리크루팅 (박민석) | 리드폼 잠재고객 49건 | |
| 27 | 415 | `education` | IT 교육 · 홈페이지 제작 | 제이에스모바일 | 리드폼 잠재고객 29건 | |
| 28 | 421 | `health` | 뷰티 · 속눈썹 · 왁싱 | 너는꽃 | 리드폼 잠재고객 18건 | |
| 29 | 427 | `shopping` | 반려동물 용품 | 애니베어 | 단골 132명 | |
| 30 | 433 | `law` | 법률 서비스 | 법무법인 대진 | 클릭 5,632회 | |
| 31 | 439 | `restaurant` | 음식점 · 중식 | 고짬뽕 | 클릭당 비용 114원 | |
| 32 | 445 | `restaurant` | 음식점 · 해물칼국수 | 황제해물섬해물칼국수 | 쿠폰 다운로드 63회 | |
| 33 | 451 | `health` | 안경원 | 하브안경 | 도달 212,187명 | |
| 34 | 457 | `vehicle` | 렌터카 | 다모아렌트 | 도달 556,652명 | |
| 35 | 463 | `living` | 에어컨 청소 | 제주그린존 | 상담 문의 15건 | |
| 36 | 469 | `living` | 매트리스 · 홈케어 | 비치움 강북에이스 | 클릭률 2.5% | |
| 37 | 475 | `living` | 청소 서비스 | 새로봄크린 | 클릭당 비용 109원 | |
| 38 | 481 | `vehicle` | 자동차 · 타이어 | 나병철타이어 | 상담 문의 10건 | |
| 39 | 487 | `health` | 헬스 · PT | DY FIT 잠실새내 | 클릭 1,235회 | |
| 40 | 493 | `shopping` | 수산물 · 건어물 | 해미읍성 건어물 | 상품 주문 2건 | |
| 41 | 499 | `education` | 학원 · 영어 | 링키영어 아소비 도래울학원 | 도달 37,391명 | |
| 42 | 505 | `shopping` | 식품 브랜드 | 마이미소 포이에마 | 도달 450,578명 | |
| 43 | 511 | `shopping` | 생활용품 자사몰 | 비움연구소 | 단골 43명 | |
| 44 | 517 | `shopping` | 한복 | 아름한복 | 채팅 문의 9건 | |
| 45 | 523 | `vehicle` | 렌터카 | 제이렌트카 (이재훈) | 리드폼 잠재고객 4건 | |
| 46 | 529 | `restaurant` | 음식점 · 주점 | 당나발포차 | 당근 광고 운영 사례 | 조회 가능 기간(최근 13개월) 이전 운영 |
| 47 | 536 | `living` | 배관 설비 | 솔로몬 하수배관고압세척 | 당근 광고 운영 사례 | 조회 가능 기간(최근 13개월) 이전 운영 |

보조 수치(`.result-sub`)는 카드마다 한 줄이며 표에서는 뺐다(각 카드의 넷째 줄).

- 핵심 수치의 종류가 카드마다 다르다: 문의·예약·신청 건수, 리드폼 잠재고객, 상품 주문, 클릭 수, 클릭률, 클릭당 비용, 도달, 단골, 쿠폰 다운로드, 상세페이지 조회.
- 46, 47번은 수치가 없다. 보조 줄은 둘 다 "당근 전문가모드 캠페인 세팅 및 운영"이다.
- 이름에 담당자 이름이 든 카드: 26번 "(박민석)", 45번 "(이재훈)". 8번의 괄호는 상호다.
- 25번은 핵심 수치가 "검색 광고" 기준이다.

**두 묶음에 모두 나오는 광고주**

| 광고주 | 대표 레퍼런스 | 운영 성과 | 비고 |
|---|---|---|---|
| 에이블바이오 | 1번(125행). 인스타그램 카드뉴스, 수치 없음 | 5번(280행). 상품 주문 48건 | 이름이 그대로 겹치는 유일한 광고주. 둘 다 `shopping` |

이름이 다르지만 업종이 같은 쌍은 법률사무소 류(대표 2번)와 법무법인 류경(성과 7번), 보험 리쿠르팅 A사(대표 4번)와 더금융서비스 더채움사업단·삼성생명 리크루팅(성과 14, 26번)이다. 같은 광고주인지는 코드에 드러나 있지 않고 수치도 서로 다르다. 천궁, 파주 한강캠핑, 늘푸른그린케어는 운영 성과에 없다.

**`data-industry` 값 분포 (카드 53개, 11가지 값)**

| 식별자 | 칩 이름 | 대표 카드 | 성과 카드 | 합계 | 성과 카드의 세부 태그 |
|---|---|---|---|---|---|
| `vehicle` | 차량·렌트 | 0 | 10 | 10 | 렌터카(4), 장기렌트(2), 자동차(2), 자동차 · 타이어, 오토바이 |
| `shopping` | 식품·쇼핑 | 1 | 8 | 9 | 식품 · 상품 판매, 온라인몰, 꽃집 · 화환 자사몰, 반려동물 용품, 수산물 · 건어물, 식품 브랜드, 생활용품 자사몰, 한복 |
| `living` | 청소·생활 서비스 | 1 | 6 | 7 | 에어컨 청소(2), 배관 설비(2), 매트리스 · 홈케어, 청소 서비스 |
| `health` | 의료·뷰티·건강 | 0 | 5 | 5 | 피부·미용 의원, 병원 · 탈모치료, 뷰티 · 속눈썹 · 왁싱, 안경원, 헬스 · PT |
| `restaurant` | 음식점 | 1 | 3 | 4 | 음식점 · 중식, 음식점 · 해물칼국수, 음식점 · 주점 |
| `law` | 법률 | 1 | 3 | 4 | 변호사업(2), 법률 서비스 |
| `education` | 교육 | 0 | 3 | 3 | 교육 · 교습소, IT 교육 · 홈페이지 제작, 학원 · 영어 |
| `insurance` | 보험 | 1 | 2 | 3 | 보험 리쿠르팅, 보험 · 채용 |
| `marketing` | 마케팅·광고 | 0 | 2 | 2 | 마케팅/광고(2) |
| `leisure` | 숙박·레저 | 1 | 1 | 2 | 숙박 · 펜션 |
| `etc` | 기타 | 0 | 4 | 4 | 리드 수집, 공유창고, 물류·보관, 부동산 분양 |

모든 업종에 성과 카드가 1개 이상 있다. 대표 카드가 없는 업종은 `vehicle`, `health`, `education`, `marketing`, `etc`다.

**세부 업종 표기(`.result-tag`)의 특징**

- 47개 카드에 38가지 자유 텍스트가 쓰인다. 구분자가 세 가지로 섞여 있다: ` · `(앞뒤 공백), `·`(공백 없음), `/`.
- "리드 수집"(세이버)은 업종이 아니라 캠페인 목적이며 `etc`로 묶여 있다.
- 대표 레퍼런스 카드의 태그는 "채널 · 업종" 형식이라 성과 카드의 태그와 구조가 다르다.
- 화면에서는 `script.js`의 `labelTag`가 태그 앞에 큰 업종 이름을 붙이므로, 마크업의 텍스트와 화면에 보이는 텍스트가 다르다. 성과 카드는 두 토막(마크업 "장기렌트" → 화면 "차량·렌트 · 장기렌트"), 대표 카드는 세 토막(마크업 "당근 전문가모드 · 변호사업" → 화면 "법률 · 당근 전문가모드 · 변호사업")이 된다.

**기준 시점 문구가 적힌 곳**

| 위치 | 행 | 내용 |
|---|---|---|
| 운영 성과 머리말 | 253 | 기간(2025.12.01 – 2026.12.03), 출처(실제 광고 관리 화면), "47개 광고주 (별도 표기 제외)" |
| 카드별 예외 | 393, 400, 407, 534, 541 | `p.result-period` 5개 |
| 섹션 맨 아래 안내문 | 548 | 출처(당근 전문가모드 실제 운영 화면, 당근 업체 프로필), 운영 성과 기간, 비용 VAT 포함, 업체 프로필 단골 수 2026.12 조회 기준, 결과가 달라질 수 있다는 안내, 이미지 속 프로모션 조건 안내 |

"47"은 손으로 적은 숫자다. 스크립트가 세는 것은 칩 속 숫자와 개수 문구("전체 53개 사례")뿐이다.

## `style.css` 구조

| 행 | 영역 | 주요 선택자 |
|---|---|---|
| 1 | 웹폰트 | `@import` Google Fonts |
| 3–41 | 전역 | `:root`(변수 `--accent`, `--muted`), `*`, `html`, `body`, `a`, `:focus-visible` |
| 43–81 | 헤더·내비게이션 | `.site-header`, `.brand`, `.navigation`, `.nav-cta`, `.menu-toggle` |
| 83–166 | 히어로 | `.hero`, `.eyebrow`, `.hero-copy`, `.hero-actions`, `.button`, `.button-secondary`, `.hero-mark` |
| 168–187 | 공통 섹션·소개 | `.section`, `.intro` |
| 189–307 | 서비스 | `.services`, `.service-grid`, `.service-card`, `.service-number`, `.service-list`, `.service-feature*`, `.services-cta` |
| 309–317 | 레퍼런스 머리 | `.references`, `.section-lead` |
| 319–321 | 숨김 | `[hidden] { display: none !important; }` |
| 323–393 | 업종 필터 | `.industry-filter`, `.industry-chips`, `.industry-chip`, `.industry-chip-count`, `.industry-chip-check`, `.industry-chip[aria-pressed="true"]`, `.industry-count`, `.tag-industry`, `.results-empty` |
| 395–590 | 대표 레퍼런스 | `.reference-grid`, `.reference-card`, `.reference-art*`, `.reference-slider`, `.slider-*`, `.reference-link`, `.reference-stats`, `.reference-copy`, `.reference-tag` |
| 592–676 | 운영 성과 | `.results`, `.results-head`, `.results-grid`, `.result-card`, `.result-tag`, `.result-key`, `.result-sub`, `.result-period`, `.reference-note` |
| 678–742 | 문의·푸터 | `.contact`, `.contact-link`, `.contact-arrow`, `.site-footer` |
| 744–844 | 반응형 | `@media (max-width: 1100px)`, `(max-width: 420px)`, `(max-width: 700px)` |

**업종 필터 스타일 (319–393행)**

| 행 | 선택자 | 내용 |
|---|---|---|
| 319–321 | `[hidden]` | 전역 규칙. 카드의 `display: flex`와 그리드 배치를 이긴다 |
| 327–331 | `.industry-chips` | `display: flex; flex-wrap: wrap; gap: 0.5rem` |
| 333–348 | `.industry-chip` | 알약 모양(`border-radius: 999px`), `min-height: 2.5rem`, 흰 배경, `white-space: nowrap` |
| 356–358 | `.industry-chip-check` | 기본 `display: none` |
| 360–373 | `.industry-chip[aria-pressed="true"]` | 배경 `#17231e`, 흰 글자, 굵게. 안의 `✓`가 보이고 개수 글자가 밝아진다 |
| 375–379 | `.industry-count` | 개수 문구(보조색, 0.85rem) |
| 381–383 | `.tag-industry` | 태그 속 큰 업종 이름을 본문색으로 |
| 385–393 | `.results-empty` | 점선 테두리 안내문 |

필터 전용 미디어 쿼리는 없다. 칩은 줄바꿈으로 흐른다.

**두 묶음의 카드 스타일**

| 항목 | 대표 레퍼런스 | 운영 성과 |
|---|---|---|
| 그리드 | `.reference-grid` 395–400행: 3열, `gap: 1rem` | `.results-grid` 608–615행: 4열, `gap: 0.75rem`, `list-style: none` |
| 카드 | `.reference-card` 402–407행: `overflow: hidden`, 테두리 `#e1e5de`, `border-radius: 1rem`, 흰 배경 | `.result-card` 617–624행: `display: flex; flex-direction: column`, 안쪽 여백 `1.2rem 1.25rem 1.3rem`, 테두리 `#e1e5de`, `border-radius: 0.9rem`, 흰 배경 |
| 이미지 | `.reference-art` 409–447행: `aspect-ratio: 1 / 1`. 변형 `--social`, `--report`, `--camping`, `--contain` | 없음 |
| 글 영역 | `.reference-copy` 567–569행: 안쪽 여백 `1.4rem 1.5rem 1.6rem` | 카드 자체 |
| 태그 | `.reference-tag` 571–577행: `#75826f`, 0.72rem, 굵게, 자간 0.08em | `.result-tag` 626–632행: `#75826f`, 0.7rem, 굵게, 자간 0.06em |
| 이름 | `.reference-copy h3` 579–583행: 1.1rem | `.result-card h4` 634–638행: 0.98rem |
| 수치 | `.reference-stats` 541–565행: 연한 배경 상자 안 3줄, `strong` 0.95rem(최소 폭 5.2rem) + 설명 0.8rem | `.result-key` 640–656행: 1.1rem, 위에 주황색 막대(`::before`, `#ff6f0f`). `.result-sub` 658–663행: 0.8rem |
| 설명 / 기간 | `.reference-copy > p:last-child` 585–590행: 0.88rem | `.result-period` 665–669행: `#9aa49d`, 0.72rem |
| 묶음 머리말 | 없음 | `.results` 592–594행(`margin-top: 4rem`), `.results-head h3` 596–600행(1.5rem), `.results-head p` 602–606행(0.85rem) |
| 안내문 | | `.reference-note` 671–676행: 0.78rem (두 묶음 아래 공통) |

**카드 그리드의 반응형 동작**

| 화면 폭 | `.reference-grid` | `.results-grid` |
|---|---|---|
| 1100px 초과 | 3열 | 4열 |
| 701–1100px | 3열 | 3열 |
| 421–700px | 1열 | 2열 |
| 420px 이하 | 1열 | 1열 (`!important`) |

`.result-card`는 `display: flex; flex-direction: column`이고 `.reference-card`는 기본 블록에 `overflow: hidden`이다. 숨겨진 카드는 그리드 칸을 차지하지 않아 남은 카드가 앞에서부터 채워진다.

## `script.js` 구조

| 행 | 기능 | 내용 |
|---|---|---|
| 1–3 | 요소 조회 | `.menu-toggle`, `#primary-navigation`, `#current-year` |
| 5 | 연도 표기 | `currentYear.textContent`에 현재 연도 |
| 7–11 | 메뉴 토글 | `aria-expanded` 반전, `.is-open` 토글 |
| 13–18 | 메뉴 닫기 | 내비게이션 안의 `a` 클릭 시 닫기(이벤트 위임, `closest("a")`) |
| 20–49 | 슬라이더 | `[data-slider]`마다 초기화: 이전/다음 버튼, 스크롤 이벤트, 좌우 화살표 키, 점 표시 갱신 |
| 51–244 | 업종 필터 | `[data-industry-filter]`마다 초기화. 아래 상세 |

전역 스코프에 `const` 3개를 선언하는 일반 스크립트다(모듈 아님, IIFE 없음). `defer`로 로드되어 DOM 파싱 뒤에 실행된다.

### 업종 필터 블록 (51–244행)

하나의 `forEach` 콜백 안에 상수, 상태, 함수가 모두 들어 있다(클로저).

| 행 | 이름 | 종류 | 내용 |
|---|---|---|---|
| 52–55 | `chipGroup`, `countLine`, `section` | 요소, 가드 | 하나라도 없으면 이 필터를 건너뛴다 |
| 59–71 | `industries` | 상수 | `{ id, label }` 11개. 칩 순서이자 예전 주소에서 하나를 고르는 우선순위 |
| 72–75 | `allChipId`, `fallbackIndustryId`, `tagSeparator`, `industryIds` | 상수 | `"all"`, `"etc"`, `" · "`, 식별자 배열 |
| 77–79 | `referenceGrid`, `resultsEmpty`, `sliderTracks` | 요소 | 섹션 안에서 조회. 없어도 동작한다 |
| 82–85 | `industryOf(card)` | 함수 | `data-industry`를 읽어 목록에 없으면 `etc` |
| 87–91 | `cards` | 데이터 | `.reference-card, .result-card` → `{ element, industryId, isReference }`. 두 묶음을 한 배열로 |
| 93 | `selectedId` | **상태** | `let`. 식별자 문자열 하나 또는 `null`("전체") |
| 94 | `chips` | 데이터 | 만든 칩 버튼 배열 |
| 96–118 | `createChip(id, label, count)` | 함수 | 칩 버튼 생성(`createElement`, `textContent`) |
| 121–141 | `labelTag(card)` | 함수 | `.result-tag` 또는 `.reference-tag` 앞에 `span.tag-industry` 삽입. 세부 표현이 큰 업종 이름과 같으면 한 번만, 그 이름으로 시작하면 겹치는 앞부분을 뺀다 |
| 144–148 | `readSelectionFromAddress()` | 함수 | `?industry=`를 쉼표로 나누고 소문자로 맞춰, `industries` 순서상 가장 앞의 유효한 식별자 하나 또는 `null`을 반환 |
| 151–164 | `writeSelectionToAddress()` | 함수 | `industry` 외 파라미터와 `#`는 그대로 두고 `history.replaceState`. 실패하면 `console.warn` |
| 166–195 | `render()` | 함수 | 칩 `aria-pressed`, 카드 `hidden`, `.reference-grid`와 `.results-empty`의 `hidden`, 개수 문구, 슬라이더 표시 맞춤 |
| 198–204 | `selectIndustry(id)` | 함수 | "전체"나 이미 고른 업종이면 `null`, 그 밖에는 누른 업종으로 바꾼다. 달라진 것이 없으면 끝낸다. 이어서 `render`, `writeSelectionToAddress` |
| 206–208 | `scrollToSection()` | 함수 | `scrollIntoView({ behavior: "instant", block: "start" })` |
| 210–222 | 칩 만들기 | 실행 | "전체" + 11개. 칩마다 `click` 리스너 |
| 224 | 태그 표기 | 실행 | `cards.forEach(labelTag)` |
| 226–229 | 첫 상태 | 실행 | 주소 값 → `selectedId` → `render()` → `filter.hidden = false` |
| 232–243 | 열 때 위치 맞춤 | 실행 | 유효한 업종이 있고 `#`가 없을 때만. `load` 때 한 번 더(방문자가 움직이지 않았을 때) |

`render()`가 묶음 구조에 기대는 곳은 두 줄이다: 187행(`referenceGrid.hidden = visibleReferenceCount === 0`)과 188행(`resultsEmpty.hidden = visibleResultCount > 0`). 나머지는 카드가 어느 묶음에 있든 같다.

## 코드 패턴과 관례

- **이름 규칙**: 클래스는 소문자 케밥 표기. 블록-요소는 하이픈(`reference-card`, `industry-chip-count`), 변형은 이중 하이픈(`reference-art--report`), 상태는 `is-` 접두(`is-open`, `is-active`). JavaScript 식별자는 camelCase. 필터의 칩 상태는 클래스 대신 `aria-pressed` 속성으로만 표현한다.
- **동작 대상 표시**: 스크립트가 다룰 요소는 `data-*` 속성으로 표시하고(`data-slider`, `data-industry-filter`), `querySelectorAll(...).forEach(...)`로 요소별 초기화한다. 필수 하위 요소가 없으면 조용히 건너뛴다(`script.js` 25, 55행).
- **이벤트 처리**: `addEventListener`만 사용한다. 인라인 핸들러는 없다. 목록형 요소에는 이벤트 위임을 쓰고(13행), 칩에는 칩마다 리스너를 붙인다(219행).
- **DOM 생성**: `createElement`와 `textContent`, `append`만 쓴다. `innerHTML`은 쓰지 않는다.
- **접근성**: 토글 버튼에 `aria-expanded`/`aria-controls`, 버튼에 `aria-label`, 장식 요소에 `aria-hidden="true"`, 키보드 포커스 스타일을 둔다. 필터는 칩 묶음에 `role="group"`과 `aria-label`, 칩에 `aria-pressed`, 개수 문구에 `role="status"`와 `aria-live="polite"`를 둔다.
- **주석**: 필터 블록에만 한국어 주석이 있으며 "왜"를 설명한다(57–58, 81, 92, 120, 131, 143, 150, 193, 197, 231, 239행).
- **형식**: 들여쓰기 2칸, 큰따옴표, 세미콜론 사용. CSS 속성은 선택자마다 한 줄에 하나.
- **색·모양**: 배경 `#f7f8f5`, 본문색 `#17231e`, 강조 `--accent: #c9f267`, 보조 `--muted: #64716b`, 태그색 `#75826f`, 테두리 `#dce1d8`/`#e1e5de`, 성과 카드 포인트 `#ff6f0f`. 버튼류는 `border-radius: 999px`, 카드는 `0.9rem`–`1rem`.
- **캐시 무효화**: 스타일시트와 스크립트 주소에 날짜형 버전 쿼리를 붙이고(`style.css?v=20261206a`, `script.js?v=20261206b`) 변경 때 손으로 올린다.
