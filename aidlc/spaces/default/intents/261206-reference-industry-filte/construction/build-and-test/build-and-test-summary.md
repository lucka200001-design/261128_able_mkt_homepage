# Build and Test Summary: 광고 레퍼런스 카드 업종별 필터

## 빌드 상태와 준비물

- 빌드 단계가 없다. 정적 파일 세 개(`index.html`, `style.css`, `script.js`)가 그대로 서빙된다.
- 준비물: 브라우저. 주소 관련 항목을 로컬에서 볼 때만 `python -m http.server 8000`.
- `node --check script.js` 통과.

## 테스트 종류

| 종류 | 만들었는가 | 비고 |
|---|---|---|
| 확인 항목 목록(브라우저 확인) | 예 (Code Generation에서 작성, 40개) | 팀 규칙상 유일한 테스트 산출물 |
| 통합 테스트 안내 | 아니오 | Minimal 전략이고 단일 페이지라 이어 붙일 구성 요소가 없다 |
| 성능 테스트 안내 | 아니오 | Minimal 전략. NFR2(요청 0건)는 확인 항목 A8로 확인 |
| 보안 테스트 안내 | 아니오 | 서버·입력 저장이 없다. 주소 값은 정해진 목록과 비교만 하고 화면에 그대로 쓰지 않는다 |

## 커버리지 기대치

커버리지 수치 기준은 없다(팀 규칙). 대신 요구사항 44개 모두에 확인 항목이 하나 이상 있다.

## 결과

- 확인 항목 40개 중 40개 통과, 실패 0. 상세는 `test-results.md`.
- 실제 브라우저(Chrome)에서 확인했다. 다만 창이 최소화되어 화면 캡처가 되지 않아, 눈으로 본 것이 아니라 페이지에서 읽은 값으로 판정했다. **실제 모양은 사람이 아직 보지 않았다.**
- 슬라이더는 넘어가는 효과를 끄고 확인했고, 키보드는 실제 키를 누르지 않고 요소 속성으로 판정했다.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| NFR2 | `requirements.md` NFR2 | 칩을 눌렀을 때 네트워크 요청 0건, 새로 로드 없음 | 새 요청 0건, 방문 기록 증가 0 | `test-results.md` A8 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR3-height | `requirements.md` NFR3 | 칩 높이 40px 이상 | 40px (320 / 375 / 600 / 900px에서 측정) | `test-results.md` A9 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR3-gap | `requirements.md` NFR3 | 칩 간격 8px 이상 | 가로 8px, 세로 8px | `test-results.md` A9 (실제 브라우저: Chrome) | build-and-test | Met |
| NFR4 | `requirements.md` NFR4 | 새 글자의 명암비 4.5:1 이상 | 가장 낮은 값 4.79:1 | `test-results.md` D4 (실제 브라우저: Chrome) | build-and-test | Met |
| TC-existing | `code-generation-plan.md` Testing Contract | 기존 동작 네 가지 유지 | 네 가지 모두 통과 | `test-results.md` F1–F4 (실제 브라우저: Chrome) | build-and-test | Met |
| TC-checklist | `code-generation-plan.md` Testing Contract | 확인 항목 목록 전부 통과 뒤 push | 40개 통과 | `test-results.md` | build-and-test | Met |

CI에서 테스트를 돌리는 목표는 없다. 팀이 CI와 자동 테스트를 두지 않는다.

## 준비 상태

| 구분 | 상태 |
|---|---|
| 빌드 | 해당 없음(빌드 없음), 문법 확인 통과 |
| 테스트 | 확인 항목 40개 통과 |
| 배포 | 이미 배포됨. 커밋 `78c972f`를 `main`에 push했고 운영 주소에서 확인했다 |

## 남은 일과 한계

- 운영 주소를 사람이 눈으로 한 번 보는 것을 권한다: 칩 모양, 태그의 짙은 글자, 좁은 화면에서 칩이 여러 줄로 넘어가는 모습, 슬라이더가 부드럽게 넘어가는 모습.
- 요구사항 추적에서 NFR1, NFR8이 이야기를 거치지 않아 비어 있다. 둘 다 확인 항목 E4, E5로 통과했다(`cross-unit-traceability.md`).
- 스크립트가 꺼지면 큰 업종 이름이 보이지 않는다(AC4.2.3, Code Generation에서 알린 차이).
- 이름이 다른 묶음 업종은 비슷한 낱말이 가까이 보인다(예: "식품·쇼핑 · 식품 브랜드").
- 이번 변경과 무관: 기존 태그 글자색의 명암비가 4.05:1이다.
- 이 작업의 기록 문서(`aidlc/` 아래)는 아직 커밋하지 않았다.
- 되돌리기: `git revert 78c972f` 뒤 push.
