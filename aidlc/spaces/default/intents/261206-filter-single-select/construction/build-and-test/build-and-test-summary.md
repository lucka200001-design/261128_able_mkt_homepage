# Build and Test Summary: 업종 필터를 택1로 변경

## 빌드 상태와 준비물

- 빌드 단계가 없다. 정적 파일 세 개가 그대로 서빙된다.
- 준비물: 브라우저. 주소 관련 항목을 로컬에서 볼 때만 `python -m http.server 8000 --bind 127.0.0.1`.
- `node --check script.js` 통과.

## 테스트 종류

| 종류 | 만들었는가 | 비고 |
|---|---|---|
| 확인 항목 목록(브라우저 확인) | 예 (Code Generation에서 작성, 39개) | 팀 규칙상 유일한 테스트 산출물 |
| 통합 테스트 안내 | 아니오 | Minimal 전략이고 단일 페이지라 이어 붙일 구성 요소가 없다 |
| 성능 테스트 안내 | 아니오 | Minimal 전략. NFR3(요청 0건)은 확인 항목 D5로 확인 |
| 보안 테스트 안내 | 아니오 | 서버·입력 저장이 없다. 주소 값은 정해진 목록과 비교만 하고 화면에 그대로 쓰지 않는다 |

## 커버리지 기대치

커버리지 수치 기준은 없다(팀 규칙). 요구사항 23개 모두에 확인 항목이 하나 이상 있다.

## 결과

- 확인 항목 39개 중 39개 통과, 실패 0. 상세는 `test-results.md`.
- 실제 브라우저(Chrome)에서 확인했다. 눈으로 본 것이 아니라 페이지에서 읽은 값으로 판정했다. **실제 모양은 사람이 아직 보지 않았다.**
- 키보드는 실제 키를 누르지 않고 요소 속성으로 판정했고, 슬라이더는 넘어가는 효과를 끄고 확인했다.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| FR1.1 | `requirements.md` FR1.1 | 어떤 조작 뒤에도 `aria-pressed="true"`인 칩이 정확히 1개 | 네 구간에서 차례 누르기 11번, 연속 20번 모두 1개 | `test-results.md` A4, A8 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR3 | `requirements.md` NFR3 | 칩을 눌렀을 때 네트워크 요청 0건, 새로 로드 없음 | 새 요청 0건, 새로 로드 없음 | `test-results.md` D5 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR4 | `requirements.md` NFR4 | `script.js?v=` 값이 새 값, `style.css?v=`는 그대로 | `20261206b` / `20261206a` | `test-results.md` D6, F1 | build-and-test | Met |
| TC-existing | `code-generation-plan.md` Testing Contract | 기존 동작 네 가지 유지 | 네 가지 모두 통과 | `test-results.md` E1–E4 (실제 브라우저: Chrome) | build-and-test | Met |
| TC-checklist | `code-generation-plan.md` Testing Contract | 확인 항목 목록 전부 통과 뒤 push | 로컬 37개 통과 뒤 push, 운영 2개 통과 | `test-results.md` | build-and-test | Met |

CI에서 테스트를 돌리는 목표는 없다. 팀이 CI와 자동 테스트를 두지 않는다.

## 준비 상태

| 구분 | 상태 |
|---|---|
| 빌드 | 해당 없음(빌드 없음), 문법 확인 통과 |
| 테스트 | 확인 항목 39개 통과 |
| 배포 | 이미 배포됨. 커밋 `15b35d4`를 `main`에 push했고 운영 주소에서 확인했다 |

## 남은 일과 한계

- 운영 주소를 사람이 눈으로 한 번 보는 것을 권한다. 칩 모양은 바꾸지 않았으므로 볼 것은 "다른 칩을 누르면 앞의 선택이 꺼지는지" 정도다.
- `#contact`가 붙은 링크는 문의 섹션이 화면 맨 위가 아니라 화면 안쪽에 온다. 업종 값이 없어도 같아서 이번 변경과 무관하다. 원인은 확인하지 않았다.
- 이 작업의 기록 문서(`aidlc/` 아래)는 아직 커밋하지 않았다.
- 되돌리기: `git revert 15b35d4` 뒤 push.
