# Deployment Execution 질문

물을 것이 없다. 이 단계의 질문 네 가지는 저장소와 팀 규칙에서 답이 정해진다.

| 질문 | 답 | 근거 |
|---|---|---|
| 배포 전 확인이 모두 통과했는가 | 예. 확인 항목 40개 중 push 전에 볼 수 있는 39개가 통과했다 | `construction/build-and-test/test-results.md` |
| 데이터베이스 변경이 필요한가 | 아니오. 데이터베이스가 없다 | `project.md` Tech Stack |
| 의존하는 서비스가 정상인가 | 의존하는 것은 GitHub Pages뿐이고 정상 응답한다 | `health-check-report.md` |
| 배포 시간대는 언제인가 | 정해진 시간대가 없다. 변경이 생기면 바로 배포한다 | `team.md` Deployment |

배포 대상과 방법도 팀 규칙에 정해져 있다: 환경은 운영 하나, `main`에 push하면 GitHub Pages에 반영되고, 작업이 끝나면 묻지 않고 push한다.
