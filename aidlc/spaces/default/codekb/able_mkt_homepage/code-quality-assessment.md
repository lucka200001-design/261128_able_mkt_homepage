# 코드 품질 평가 — able_mkt_homepage

## 요약

규모가 작고(전체 약 830행) 구조가 단순하며 일관되게 작성된 정적 사이트다. 접근성 기본기(`lang`, `alt`, ARIA, 포커스 스타일)는 잘 갖춰져 있다. 반면 테스트·린터·CI가 전혀 없고, 이미지 최적화와 일부 견고성(JS null 가드, JS 비활성 대응)이 부족하다.

## 품질 지표

| 항목 | 상태 | 근거 |
|---|---|---|
| 테스트 | 없음 | 테스트 파일·프레임워크·커버리지 설정 없음 |
| 린트/포맷 | 없음 | `.eslintrc`, `.prettierrc`, `.stylelintrc`, `.editorconfig` 없음. 수동으로는 일관됨(2칸 들여쓰기, 큰따옴표) |
| CI/CD | 없음 | `.github/workflows/` 없음. `main` 푸시가 곧 운영 반영(프로젝트 메모리) |
| 문서 | 보통 | `README.md` 있음. 코드 주석 없음. README의 `assets/` 설명이 최신 레퍼런스(법률사무소 류·천궁·파주 한강캠핑)를 반영하지 않음 |

## 빠른 평가 (good / fair / poor)

| 항목 | 평가 | 설명 |
|---|---|---|
| 명명 명확성 | good | 의미 있는 클래스명(`reference-card`, `service-feature`), JS 변수명 명확 |
| 함수 크기 | good | 리스너 2개, 각 5행 이하 |
| 오류 처리 | fair | DOM 요소 존재 확인 없음 — 요소가 빠지면 스크립트 전체 중단. 외부 I/O는 없음 |
| 테스트 존재 | poor | 자동화 테스트 없음 |
| 중복 | fair | 전화번호 하드코딩 3회+README, 카드 마크업 복사, 동일 배경색 변형 클래스 중복(`.reference-art--karrot`/`--report`) |
| 죽은 코드 | good | 미사용 자산·주석 처리 코드 없음 |

## 기술 부채 목록

| # | 내용 | 위치 | 영향 | 우선순위 **[가정]** |
|---|---|---|---|---|
| TD-01 | 대용량 이미지 약 2.3MB, 전체 자산 약 3.4MB, 포맷 최적화 없음 | `assets/ablebio-social-card.png` | 모바일 로딩 속도·데이터 사용량 | 높음 |
| TD-02 | `<img>`에 `width`/`height` 없음 | `index.html` 97, 123, 137, 151, 170, 189행 | 레이아웃 이동 가능성(컨테이너 `aspect-ratio`로 일부 완화) | 낮음 |
| TD-03 | 웹폰트 CSS `@import` 로드 | `style.css` 1행 | 렌더링 지연(순차 요청) | 중간 |
| TD-04 | 모바일 메뉴가 JS 없이는 열리지 않음 | `style.css` 512–529행, `script.js` | JS 비활성·로드 실패 시 모바일 내비게이션 불가 | 중간 |
| TD-05 | 모바일 메뉴 Escape 닫기·바깥 클릭 닫기·포커스 관리 없음 | `script.js` | 키보드/스크린리더 사용성 | 중간 |
| TD-06 | JS null 가드 없음 | `script.js` 1–5행 | 마크업 변경 시 런타임 오류 | 낮음 |
| TD-07 | 전화번호 다중 하드코딩 | `index.html` 43, 221–223, 231행, `README.md` 13행 | 변경 누락 위험 | 중간 |
| TD-08 | Open Graph·Twitter 카드·canonical·favicon 없음 | `index.html` `<head>` | 카카오톡·SNS 공유 미리보기 품질, 브라우저 탭 아이콘 | 중간 |
| TD-09 | 색상 값 하드코딩 다수, 커스텀 프로퍼티 2개뿐 | `style.css` 전반 | 테마 변경 비용 | 낮음 |
| TD-10 | `!important` 사용 | `style.css` 477행 | 특이성 관리 | 낮음 |
| TD-11 | 섹션 `about`/`services`/`references`에 `aria-labelledby` 없음(`hero`, `contact`에는 있음) | `index.html` 48, 57, 114행 | 랜드마크 이름 부재(경미) | 낮음 |
| TD-12 | 배포 전 자동 검증 없음 | 저장소 전체 | 깨진 링크·마크업 오류가 바로 운영 반영 | 중간 |
| TD-13 | README 자산 설명 미갱신 | `README.md` 5행 | 문서 신뢰도 | 낮음 |

TODO/FIXME/HACK 주석, 린터 억제 주석, 비밀값(자격 증명·API 키)은 발견되지 않았다. 하드코딩된 전화번호와 외부 URL은 공개용 연락처·링크이므로 비밀값이 아니다.

## 잘된 점

- `lang="ko"`, `viewport`, `meta description` 설정
- 모든 콘텐츠 이미지에 구체적인 `alt`, `loading="lazy"`
- 메뉴 버튼에 `aria-expanded`/`aria-controls`, 장식 요소에 `aria-hidden="true"`
- `:focus-visible` 외곽선으로 키보드 포커스 가시화
- 외부 링크 `rel="noopener"`
- 한국어 줄바꿈 `word-break: keep-all`
- 레퍼런스 수치에 기준 시점과 면책 문구 명시, 수치 간 산술 일관성 확인됨

## 테스트 관점 메모

현재 검증 수단은 수동 브라우저 확인뿐이다. 이후 변경 단계에서 회귀 확인이 필요하면 HTML 유효성 검사, 링크 검사, `business-overview.md`의 FR-01~FR-12 통과 기준을 기반으로 한 DOM 검사 도입을 검토할 수 있다 **[가정]**.
