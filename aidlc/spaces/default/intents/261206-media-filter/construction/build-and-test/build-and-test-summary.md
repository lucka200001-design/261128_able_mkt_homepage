# Build and Test Summary: 필터에 매체 분류 추가

## 빌드 상태와 준비물

- 빌드 단계가 없다. 정적 파일 세 개가 그대로 서빙된다.
- 준비물: 브라우저. 로컬에서 볼 때 `python -m http.server 8000 --bind 127.0.0.1`.
- `node --check script.js` 통과.

## 테스트 종류

| 종류 | 만들었는가 | 비고 |
|---|---|---|
| 확인 항목 목록(브라우저 확인) | 예 (Code Generation에서 작성, 27개) | 팀 규칙상 유일한 테스트 산출물 |
| 통합 테스트 안내 | 아니오 | Minimal 전략이고 단일 페이지라 이어 붙일 구성 요소가 없다 |
| 성능 테스트 안내 | 아니오 | Minimal 전략. NFR3(요청 0건)은 확인 항목 D5로 확인 |
| 보안 테스트 안내 | 아니오 | 서버·입력 저장이 없다. 주소의 `media` 값은 정해진 식별자 넷과 비교만 하고 화면에 넣지 않는다(D3으로 확인) |

## 커버리지 기대치

커버리지 수치 기준은 없다(팀 규칙). 요구사항 23개 모두에 확인 항목이 하나 이상 있다.

## 결과

- 확인 항목 27개 중 27개 통과, 실패 0. 상세는 `test-results.md`.
- 실제 브라우저(Chrome)에서 확인했다. 대부분 페이지에서 읽은 값으로 판정했고, 화면을 눈으로 본 것은 971px 폭의 필터 영역 한 장뿐이다. **다른 폭의 실제 모양은 사람이 아직 보지 않았다.**
- 확인 중 고친 코드는 없다.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| FR1.1 | `requirements.md` FR1.1 | 매체 칩 5개가 정한 순서로 있다 | 전체 53, 네이버 0, 당근 52, 메타 1, 카카오 0 | `test-results.md` A1 (실제 브라우저: Chrome) | build-and-test | Met |
| FR2.1 | `requirements.md` FR2.1 | `meta` 1, `daangn` 52 | `meta` 1, `daangn` 52, 값 없는 카드 0 | `test-results.md` B1 | build-and-test | Met |
| FR3.1 | `requirements.md` FR3.1 | 두 조건에 모두 맞는 카드만 보인다 | 60개 조합 모두 일치 | `test-results.md` C4 (실제 브라우저: Chrome) | build-and-test | Met |
| FR3.3 | `requirements.md` FR3.3 | 0개면 안내 문구 | 네이버·카카오와 0개 조합에서만 보인다 | `test-results.md` C3, C4 | build-and-test | Met |
| FR4.3 | `requirements.md` FR4.3 | 잘못된 `media` 값은 "전체" | `abc`·빈 값 → 전체, 대문자·공백·여러 값 처리 일치 | `test-results.md` D3 | build-and-test | Met |
| FR4.4 | `requirements.md` FR4.4 | 기존 `?industry=` 링크가 그대로 열린다 | 법률 4개, 음식점 4개 | `test-results.md` D4 | build-and-test | Met |
| NFR3 | `requirements.md` NFR3 | 칩을 눌렀을 때 네트워크 요청 0건 | 새 요청 0건, 방문 기록 변화 0 | `test-results.md` D5 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR6 | `requirements.md` NFR6 | 네 구간에서 가로 넘침 없음 | 여덟 폭에서 넘침 0, 겹침 0 | `test-results.md` E5 | build-and-test | Met |
| TC-existing | `code-generation-plan.md` Testing Contract | 기존 동작 네 가지 유지 | 네 가지 모두 통과 | `test-results.md` E1–E4 (실제 브라우저: Chrome) | build-and-test | Met |
| TC-checklist | `code-generation-plan.md` Testing Contract | 확인 항목 목록 전부 통과 뒤 push | 로컬 25개 통과 뒤 push, 운영 2개 통과 | `test-results.md` | build-and-test | Met |

CI에서 테스트를 돌리는 목표는 없다. 팀이 CI와 자동 테스트를 두지 않는다.

## 준비 상태

| 구분 | 상태 |
|---|---|
| 빌드 | 해당 없음(빌드 없음), 문법 확인 통과 |
| 테스트 | 확인 항목 27개 통과 |
| 배포 | 이미 배포됨. 커밋 `72bdea3`을 `main`에 push했고 운영 주소에서 확인했다 |

## 남은 일과 한계

- 운영 주소를 사람이 눈으로 한 번 보는 것을 권한다. 볼 것: 휴대폰 폭에서 필터가 차지하는 높이(375px에서 매체 2줄 + 업종 6줄).
- 네이버·카카오 칩은 카드가 0개라 누르면 안내 문구만 나온다. 담당자가 고른 동작이다. 사례 카드를 더하면 `data-media="naver"` / `"kakao"`만 붙이면 칩의 수가 따라 바뀐다.
- 이 작업의 기록 문서(`aidlc/` 아래)는 아직 커밋하지 않았다.
- 되돌리기: `git revert 72bdea3` 뒤 push.
