# Build and Test Summary: 네이버 광고 성과 카드

## 빌드 상태와 준비물

- 빌드 단계가 없다. 정적 파일이 그대로 서빙된다.
- 준비물: 브라우저. 로컬에서 볼 때 `python -m http.server 8000 --bind 127.0.0.1`.
- `script.js`는 바뀌지 않았다.

## 테스트 종류

| 종류 | 만들었는가 | 비고 |
|---|---|---|
| 확인 항목 목록(브라우저 확인) | 예 (Code Generation에서 작성, 24개) | 팀 규칙상 유일한 테스트 산출물 |
| 통합 테스트 안내 | 아니오 | Minimal 전략이고 단일 페이지라 이어 붙일 구성 요소가 없다 |
| 성능 테스트 안내 | 아니오 | Minimal 전략. 카드 41개가 늘었을 뿐 요청 수는 같다 |
| 보안 테스트 안내 | 아니오 | 서버·입력 저장이 없다. 계정 ID와 로그인 아이디가 화면에 없는지는 확인 항목 C3으로 확인 |

## 커버리지 기대치

커버리지 수치 기준은 없다(팀 규칙). 요구사항 22개 모두에 확인 항목이 하나 이상 있다.

## 결과

- 확인 항목 24개 중 24개 통과, 실패 0. 상세는 `test-results.md`.
- 카드의 숫자는 수집 원본과 프로그램으로 직접 비교했다(39개 일치, 실적 없는 2개 일치).
- 실제 브라우저에서 확인했다. 대부분 페이지에서 읽은 값으로 판정했고, 화면을 눈으로 본 것은 971px 폭 한 장뿐이다. **다른 폭의 실제 모양은 사람이 아직 보지 않았다.**
- 확인 중 고친 코드는 없다. 계획의 점검용 총비용 합계만 고쳤다(반올림 차이 3원).

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| FR1.1 | `requirements.md` FR1.1 | 네이버 카드 41개, 전체 94개 | 41개, 94개, 54–94번째 | `test-results.md` A1 (실제 브라우저) | build-and-test | Met |
| FR2.1 | `requirements.md` FR2.1 | 숫자가 수집 자료와 한 자리도 다르지 않다 | 39개 모두 일치, 합계 일치 | `test-results.md` B1, B6 | build-and-test | Met |
| FR2.2 | `requirements.md` FR2.2 | 전환·전환매출액은 값이 있을 때만 | 23개, 22개, "전환 0건" 없음 | `test-results.md` B2 | build-and-test | Met |
| FR2.5 | `requirements.md` FR2.5 | 실적 없는 2개는 수치 없이 | "기간 중 집행 실적 없음"만 | `test-results.md` B5 | build-and-test | Met |
| FR3.1 | `requirements.md` FR3.1 | 머리말에 기간, 출처, 계정 수 | 네이버 기준 줄 있음 | `test-results.md` C1 | build-and-test | Met |
| FR4.1 | `requirements.md` FR4.1 | 네이버 41, "94개 중 41개 사례" | 같다 | `test-results.md` D1 (실제 브라우저) | build-and-test | Met |
| FR4.3 | `requirements.md` FR4.3 | 두 조건에 모두 맞는 카드만 | 60개 조합 모두 일치 | `test-results.md` D3 (실제 브라우저) | build-and-test | Met |
| FR5.1 | `requirements.md` FR5.1 | 기존 카드 53개 그대로 | 운영의 HTML과 같다 | `test-results.md` E1 | build-and-test | Met |
| NFR2 | `requirements.md` NFR2 | 네 구간에서 가로 넘침 없음 | 네이버 카드 넘침 0 (다섯 폭) | `test-results.md` E4 | build-and-test | Met |
| NFR5 | `requirements.md` NFR5 | 계정 ID, 로그인 아이디 없음 | 없음 | `test-results.md` C3 | build-and-test | Met |
| TC-existing | `code-generation-plan.md` Testing Contract | 기존 동작 네 가지 유지 | 네 가지 통과 | `test-results.md` E2, E3 (실제 브라우저) | build-and-test | Met |
| TC-checklist | `code-generation-plan.md` Testing Contract | 확인 항목 목록 전부 통과 뒤 push | 로컬 22개 통과 뒤 push, 운영 2개 통과 | `test-results.md` | build-and-test | Met |

CI에서 테스트를 돌리는 목표는 없다. 팀이 CI와 자동 테스트를 두지 않는다.

## 준비 상태

| 구분 | 상태 |
|---|---|
| 빌드 | 해당 없음(빌드 없음) |
| 테스트 | 확인 항목 24개 통과 |
| 배포 | 이미 배포됨. 커밋 `8ecfc1b`를 `main`에 push했고 운영 주소에서 확인했다 |

## 남은 일과 한계

- 광고주의 광고비와 전환매출액이 사업자명과 함께 공개 주소에 올라가 있다. 담당자가 고른 것이다(Q1: A). 내리려면 `git revert 8ecfc1b` 뒤 push하면 되지만, 그 사이 검색 엔진이나 보관 사이트에 남은 사본은 지워지지 않는다.
- 18번 카드 이름에 "lunaria1019:naver"가 들어 있다. 광고주의 아이디 모양이다.
- 숫자는 네이버애즈 화면에서 자동으로 읽은 값이다. 사람이 네이버애즈 화면과 대조하지 않았다.
- 휴대폰 폭의 실제 모양을 사람이 한 번 보는 것을 권한다. 볼 것: 수치가 긴 카드(예: (주)클릭나라)의 줄바꿈.
- 이 작업의 기록 문서(`aidlc/` 아래)는 아직 커밋하지 않았다.
