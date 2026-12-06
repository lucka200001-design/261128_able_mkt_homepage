<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-06T12:06:22Z — `project.md`의 `## Decided` 두 건을 `discovered-rules.md`로 옮기지 않고 `None.`으로 둠; 이미 `project.md`에 기록되어 유효하고, 승격 시 `## Mandated`/`## Forbidden`에 덧붙으면 같은 내용이 두 번 적히며, 담당자가 ALWAYS/NEVER 형태로 말한 적이 없음
- 2026-12-06T12:06:22Z — `**Methodology**`를 `test-after`로 적음; 테스트 도구와 이력이 전혀 없어 방식의 근거가 없으므로 `org.md` 기본값을 빌렸고, 그 사실을 `**Methodology evidence**`에 밝힘
- 2026-12-06T12:06:22Z — 배포 주기를 커밋 시각으로 추정함; push 시각은 로컬 이력에 남지 않고 GitHub Pages 저장소 설정도 로컬에서 볼 수 없어 `project.md` 기록과 워크플로 부재로 "`main` 루트 서빙"을 받아들임
- 2026-12-06T12:10:31Z — Q3: A와 Q5: C를 합쳐 "확인 항목 목록에 따른 브라우저 확인을 push 전에 마치고, 통과하지 못한 항목이 있으면 push하지 않는다"로 적음; 검수 환경 없이 묻지 않고 운영에 올리므로 이 확인이 유일한 사전 점검이고, 뒤 문장은 담당자의 말이 아니라 순서에서 끌어낸 것임을 `evidence.md`에 밝힘
- 2026-12-06T12:10:31Z — 인터뷰 다섯 답을 `discovered-rules.md`의 ALWAYS/NEVER로 옮기지 않고 `None.` 유지; 모두 선택지 고르기였고 담당자가 자기 말로 밝힌 강한 제약이 없음
- 2026-12-06T12:10:31Z — Q3: A 이후에도 `**Methodology**`를 `test-after`로 유지; 구현 뒤 확인이라는 순서가 답과 맞고 섞인 방식이 아니어서 `custom`을 쓰지 않음

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-06T12:06:22Z — `script.js` 캐시 버전 쿼리 문제를 담당자 질문에서 빼고 뒤 단계로 넘김; 팀 관행이 아니라 이번 변경의 설계 문제라 질문 수를 줄이는 쪽을 택했고 `evidence.md`에 넘긴 사유를 적음
- 2026-12-06T12:10:31Z — 역공학 산출물 여섯 개의 이름을 `team-practices.md`와 `discovered-rules.md`의 첫 제목 아래 머리말에 적음; 다섯 영역 본문은 팀 규칙으로 그대로 복사되므로 출처 표시는 복사되지 않는 머리말에 두는 쪽을 택함

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-06T12:06:22Z — AI-DLC가 `main`에 push까지 해도 되는지 미정; `main` push가 곧 운영 배포인데 이력에는 누가 어떤 확인 뒤 push했는지 남지 않음
- 2026-12-06T12:06:22Z — 테스트 전략 값 `Standard`와 테스트 도구 부재가 맞물리지 않음; 수동 확인만 할지 설치 없는 자동 확인을 더할지 담당자 답이 필요함
- 2026-12-06T12:10:31Z — 위 두 질문은 인터뷰로 풀림(Q5: C로 AI-DLC가 묻지 않고 push, Q3: A로 수동 확인과 확인 항목 목록); 남은 것은 push 전 브라우저 확인을 AI-DLC가 실제로 할 수 있는 작업 환경인지와, `Standard` 값이 요구하는 분량을 목록 문서가 어떻게 채우는지
- 2026-12-06T12:10:31Z — push 뒤 운영 주소 확인, 화면 폭 네 구간 확인, `git revert` 되돌리기는 인터뷰에서 묻지 않은 채 확정안에 남김; 승인 단계에서 담당자가 함께 봐야 함
