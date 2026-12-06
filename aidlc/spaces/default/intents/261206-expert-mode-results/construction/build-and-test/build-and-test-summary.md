# Build and Test Summary: 광고주 레퍼런스에 당근 전문가모드 운영 성과 통합

## 빌드 상태와 준비물

- 빌드 단계가 없다. 정적 파일 세 개가 그대로 서빙된다.
- 준비물: 브라우저. 로컬에서 볼 때 `python -m http.server 8000 --bind 127.0.0.1`.
- `node --check script.js` 통과.

## 테스트 종류

| 종류 | 만들었는가 | 비고 |
|---|---|---|
| 확인 항목 목록(브라우저 확인) | 예 (Code Generation에서 작성, 34개) | 팀 규칙상 유일한 테스트 산출물 |
| 통합 테스트 안내 | 아니오 | Minimal 전략이고 단일 페이지라 이어 붙일 구성 요소가 없다 |
| 성능 테스트 안내 | 아니오 | Minimal 전략. NFR7(요청 0건)은 확인 항목 D8로 확인 |
| 보안 테스트 안내 | 아니오 | 서버·입력 저장이 없다. 주소 값을 다루는 코드는 바꾸지 않았다 |

## 커버리지 기대치

커버리지 수치 기준은 없다(팀 규칙). 요구사항 27개 모두에 확인 항목이 하나 이상 있다.

## 결과

- 확인 항목 34개 중 34개 통과, 실패 0. 상세는 `test-results.md`.
- 실제 브라우저(Chrome)에서 확인했다. 대부분 페이지에서 읽은 값으로 판정했고, 화면을 눈으로 본 것은 971px 폭(3열)뿐이다. **다른 폭의 실제 모양은 사람이 아직 보지 않았다.**
- 확인 중 한 줄을 더 고쳤다: 좁은 칸에서 긴 광고주 이름이 칸보다 넓어지지 않도록 `.result-card`에 `overflow-wrap: anywhere;`.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| FR1.1 | `requirements.md` FR1.1 | 카드 53개가 그리드 1개 안에 있다 | `ul.reference-grid` 1개, `li` 53개 | `test-results.md` A1 (실제 브라우저: Chrome) | build-and-test | Met |
| FR2.3 | `requirements.md` FR2.3 | 4 / 3 / 2 / 1열, 칸 폭 같음 | 4 / 3 / 2 / 1열, 구간마다 칸 폭 차이 0px | `test-results.md` B3 (실제 브라우저: Chrome) | build-and-test | Met |
| FR2.4 | `requirements.md` FR2.4 | 겹침·가로 넘침 없음 | 여덟 폭에서 겹침 0, 넘치는 요소 0 | `test-results.md` B4, B5, "확인 중 고친 것" | build-and-test | Met |
| FR3.1 | `requirements.md` FR3.1 | 머리말에 기간·출처·"50개 광고주" | 글자가 요구사항과 같고 목록 위에 보인다 | `test-results.md` C1, C2 | build-and-test | Met |
| FR3.5 | `requirements.md` FR3.5 | 카드 글자가 바뀌지 않는다 | 53개 중 다른 카드 0개 | `test-results.md` C5 | build-and-test | Met |
| NFR7 | `requirements.md` NFR7 | 칩을 눌렀을 때 네트워크 요청 0건 | 새 요청 0건, 방문 기록 변화 0 | `test-results.md` D8 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR5 | `requirements.md` NFR5 | `style.css?v=`, `script.js?v=`가 새 값 | `20261206b` / `20261206c` | `test-results.md` E6, F1 | build-and-test | Met |
| TC-existing | `code-generation-plan.md` Testing Contract | 기존 동작 네 가지 유지 | 네 가지 모두 통과 | `test-results.md` E1–E4, B7 (실제 브라우저: Chrome) | build-and-test | Met |
| TC-checklist | `code-generation-plan.md` Testing Contract | 확인 항목 목록 전부 통과 뒤 push | 로컬 32개 통과 뒤 push, 운영 2개 통과 | `test-results.md` | build-and-test | Met |

CI에서 테스트를 돌리는 목표는 없다. 팀이 CI와 자동 테스트를 두지 않는다.

## 준비 상태

| 구분 | 상태 |
|---|---|
| 빌드 | 해당 없음(빌드 없음), 문법 확인 통과 |
| 테스트 | 확인 항목 34개 통과 |
| 배포 | 이미 배포됨. 커밋 `45b865b`를 `main`에 push했고 운영 주소에서 확인했다 |

## 남은 일과 한계

- 운영 주소를 사람이 눈으로 한 번 보는 것을 권한다. 볼 것: 넓은 화면(4열)에서 대표 카드가 좁아진 모습, 대표 카드와 같은 줄에 놓여 키가 커진 작은 카드 2개, 휴대폰 폭에서 대표 카드 6개가 먼저 길게 이어지는 모습.
- 큰 카드와 작은 카드의 모서리 둥글기가 0.1rem 다르다. 맞추지 않았다.
- 이 작업의 기록 문서(`aidlc/` 아래)는 아직 커밋하지 않았다.
- 되돌리기: `git revert 45b865b` 뒤 push.
