# Deployment Log: 업종 필터를 택1로 변경

## 배포 대상

| 항목 | 값 |
|---|---|
| 환경 | 운영 하나(검수 환경 없음) |
| 서빙 | GitHub Pages, `main` 브랜치의 파일 그대로 |
| 주소 | https://lucka200001-design.github.io/261128_able_mkt_homepage/ |
| 배포 방법 | `main`에 push (배포 파이프라인 없음) |
| 데이터베이스 변경 | 없음 |

배포 파이프라인 설정 문서와 환경 목록 문서는 없다. 이 프로젝트에 파이프라인과 별도 환경이 없어서 만들지 않았다(Deployment Pipeline 단계는 해당 없음으로 넘겼다).

## 실행 기록

배포는 Build and Test 단계에서 확인 항목이 통과한 직후에 이미 실행했다. 이 단계에서는 새로 push하지 않았고, 그 배포를 기록하고 다시 확인했다.

| 순서 | 한 일 | 결과 |
|---|---|---|
| 1 | 로컬에서 확인 항목 37개(F1, F2 제외) 확인 | 모두 통과 |
| 2 | `git add index.html script.js` 뒤 커밋 | `15b35d4` "Limit industry filter to one selection" (2026-12-06 22:41 KST) |
| 3 | `git push origin main` | `78c972f..15b35d4  main -> main` |
| 4 | 운영 주소가 새 버전을 줄 때까지 기다림 | 약 40초 뒤 `script.js?v=20261206b` 확인 |
| 5 | 운영 주소에서 확인 항목 F1, F2 확인 | 통과 (`smoke-test-results.md`) |
| 6 | 운영 주소의 파일을 커밋한 파일과 비교 | `index.html`, `style.css`, `script.js` 모두 같음 |

## 배포된 것

- 커밋 `15b35d4` 하나, 파일 두 개(`index.html`, `script.js`).
- 이전 운영 커밋: `78c972f`.
- 로컬 `main`과 `origin/main`이 같은 커밋이다.

## 배포되지 않은 것

- 이 작업의 기록 문서와 코드 지식 문서(`aidlc/` 아래)는 아직 커밋하지 않았다. 사이트 동작과 무관하다.

## 되돌리기

1. `git revert 15b35d4`
2. `git push origin main`
3. 1~2분 뒤 운영 주소에서 업종 칩을 두 개 눌러 둘 다 선택되는지(이전 동작) 확인한다.

되돌려도 `?industry=law` 같은 링크는 그대로 열린다.
