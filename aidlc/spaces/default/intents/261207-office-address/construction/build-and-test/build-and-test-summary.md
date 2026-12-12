# Build and Test Summary: 홈페이지에 주소 추가

## 빌드 상태와 준비물

- 빌드 단계가 없다. 정적 파일이 그대로 서빙된다.
- 준비물: 브라우저. 로컬에서 볼 때 `python -m http.server 8000 --bind 127.0.0.1`.

## 테스트 종류

| 종류 | 만들었는가 | 비고 |
|---|---|---|
| 확인 항목 목록(브라우저 확인) | 예 (Code Generation에서 작성, 14개) | 팀 규칙상 유일한 테스트 산출물 |
| 통합 테스트 안내 | 아니오 | Minimal 전략이고 단일 페이지라 이어 붙일 구성 요소가 없다 |
| 성능 테스트 안내 | 아니오 | Minimal 전략. 글자 네 줄이 늘었을 뿐이다 |
| 보안 테스트 안내 | 아니오 | 서버·입력이 없다. 주소는 고정된 글자다 |

## 커버리지 기대치

커버리지 수치 기준은 없다(팀 규칙). 요구사항 12개 모두에 확인 항목이 하나 이상 있다.

## 결과

- 확인 항목 14개 중 14개 통과, 실패 0. 상세는 `test-results.md`.
- 실제 브라우저에서 페이지의 값을 읽어 판정했다. **화면 캡처를 얻지 못해 주소의 실제 모양은 아무도 눈으로 보지 않았다.**
- 확인 중 고친 코드는 없다.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| FR1.1 | `requirements.md` FR1.1 | 문의 섹션에 주소 두 줄 | 있음, 보임 | `test-results.md` A1 (실제 브라우저) | build-and-test | Met |
| FR1.2 | `requirements.md` FR1.2 | 푸터에 주소 두 줄 | 있음, 보임 | `test-results.md` A2 (실제 브라우저) | build-and-test | Met |
| FR1.3 | `requirements.md` FR1.3 | 받은 글자와 같다 | 두 곳 모두 같다 | `test-results.md` A3, D2 | build-and-test | Met |
| FR1.5 | `requirements.md` FR1.5 | 링크 아님 | `a` 0개 | `test-results.md` A5 | build-and-test | Met |
| FR2.1 | `requirements.md` FR2.1 | 기존 글자·링크 그대로 | 운영과 같다 | `test-results.md` C1 | build-and-test | Met |
| NFR2 | `requirements.md` NFR2 | 넘침·겹침 없음 | 넘침 0, 겹침 0, 한 줄 | `test-results.md` B1, B2 | build-and-test | Met |
| NFR3 | `requirements.md` NFR3 | 대비 4.5:1 이상 | 9.96:1, 15.21:1 | `test-results.md` B3 | build-and-test | Met |
| TC-existing | `code-generation-plan.md` Testing Contract | 기존 동작 네 가지 유지 | 네 가지 통과(슬라이더는 버튼 상태로 확인) | `test-results.md` C2 (실제 브라우저) | build-and-test | Met |
| TC-checklist | `code-generation-plan.md` Testing Contract | 확인 항목 목록 전부 통과 뒤 push | 로컬 12개 통과 뒤 push, 운영 2개 통과 | `test-results.md` | build-and-test | Met |

CI에서 테스트를 돌리는 목표는 없다. 팀이 CI와 자동 테스트를 두지 않는다.

## 준비 상태

| 구분 | 상태 |
|---|---|
| 빌드 | 해당 없음(빌드 없음) |
| 테스트 | 확인 항목 14개 통과 |
| 배포 | 이미 배포됨. 커밋 `98efa50`을 `main`에 push했고 운영 주소에서 확인했다 |

## 남은 일과 한계

- 운영 주소의 문의 섹션과 푸터를 사람이 눈으로 한 번 보는 것을 권한다. 이번에는 화면 캡처가 실패해 모양을 눈으로 보지 못했다.
- 이 작업과 앞선 네이버 카드 작업의 기록 문서(`aidlc/` 아래)는 아직 커밋하지 않았다.
