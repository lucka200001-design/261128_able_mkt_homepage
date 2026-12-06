<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-06T12:27:43Z — 키보드·화면 낭독기 방문자를 별도 페르소나로 떼지 않고 P1의 이용 상황(P1-a)으로 두었다. 목표가 같고 이야기 하나(US4.1)로 충분하다.
- 2026-12-06T12:27:43Z — 우선순위는 담당자 답(Q1: A)대로 직접 고른 것과 기존 동작 유지는 Must Have, 덧붙인 것은 Should Have로 매겼다. 잘못된 링크 처리(US3.2)는 링크 공유가 동작하기 위한 일부로 보아 Must Have에 넣었다.

## Deviations
- 2026-12-06T12:27:43Z — 협업자 설정이 꺼져 있어 디자이너·개발자·품질 담당의 의견 수렴 없이 제품 관리자 혼자 이야기를 썼다.
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-06T12:27:43Z — NFR1(빌드·라이브러리 없음)과 NFR8(코드 관례)은 이야기로 쓰지 않고 NFR Requirements로 넘겼다. 화면 동작이 아니라 만드는 방식의 제약이어서 이야기로 쓰면 구현 이야기가 된다.

## Open questions
- 2026-12-06T12:27:43Z — 현재 데이터로는 나타나지 않는 동작(US2.4, US5.1, US4.2 일부)은 임시 변경으로 확인하도록 적었다. Construction의 확인 항목 목록에서 이 절차를 그대로 쓸지 정해야 한다.
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
