<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-06T11:56:26Z — "광고 레퍼런스 카드"를 `#references` 섹션의 두 카드 묶음 모두로 해석해 기록; 의도 문구만으로는 대표 카드 6개(`.reference-card`)와 운영 성과 카드 47개(`.result-card`) 중 어느 쪽인지 정해지지 않는다. 스캔과 산출물에는 두 묶음을 모두 상세히 적고, 대상 확정은 요구사항 단계의 질문으로 넘겼다.
- 2026-12-06T11:56:26Z — 컴포넌트를 파일 단위 5개(`index.html`, `style.css`, `script.js`, `assets/`, `README.md`)로 정의; 모듈·패키지 경계가 없는 정적 사이트라 파일이 유일하게 안정적인 경계다. 섹션(헤더, 히어로, 서비스, 레퍼런스, 문의)은 `index.html` 컴포넌트의 하위 영역으로 기록했다.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-06T11:56:26Z — `assets/`의 이미지 8개는 열지 않고 `shallow.paths`에 기록하면서 범위는 `kind: full`로 유지; 바이너리 이미지는 파일명과 `index.html`의 `src`/`alt` 참조만으로 역할이 확인되고, 사람이 작성한 텍스트 소스는 전부 정독했다. 이미지 픽셀 내용(이미지 속 수치·문구)은 검증하지 않았다는 점을 범위 블록에 남겼다.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-06T11:56:26Z — 업종 분류 체계가 정해져 있지 않음; `.result-tag`는 47개 카드에 38가지 자유 텍스트로 쓰였고 "리드 수집"처럼 업종이 아닌 값도 있다. 몇 개의 업종 묶음으로 정리할지, 화면 태그 문구를 바꿀지는 요구사항 단계에서 사람에게 확인해야 한다.
