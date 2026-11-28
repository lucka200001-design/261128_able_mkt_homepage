<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-11-28T07:03:59Z — Q1=B에 따라 요구사항을 "현재 기준선(충족)"과 "향후(미충족)"로 나눔; 역정리 FR-01~12를 FR1~13으로 재번호(레퍼런스 수치 관리 규칙 FR11을 Q4 답으로 추가), TD 항목 중 요구사항 성격인 것만 FR14~19·NFR5~6으로 승격.
- 2026-11-28T07:03:59Z — Q7의 "모바일 첫 화면 1초"를 Q9=A로 Lighthouse 모바일 LCP 1초 이하로 확인 가능하게 정의.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-11-28T07:03:59Z — Q8에서 IE11 포함을 골랐으나 현재 코드(화살표 함수, closest, CSS 변수, aspect-ratio)가 IE11에서 동작하지 않아 Q10 후속 질문으로 확인; 사람이 IE11 제외(C)를 골라 지원 범위를 iOS 15+, 안드로이드 7+, PC 최신으로 확정.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-11-28T07:03:59Z — iOS 15.0~15.3 사파리에서 :focus-visible 미지원으로 포커스 외곽선 규칙이 무시될 수 있음; 기기 확인 필요.
- 2026-11-28T07:03:59Z — LCP 현재 값이 측정된 적 없음; 다음 작업에서 기준선 측정 여부 결정.
