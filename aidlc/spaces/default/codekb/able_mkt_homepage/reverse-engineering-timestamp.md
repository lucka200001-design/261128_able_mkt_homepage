# Reverse Engineering Timestamp

## Run Record

- Date: 2026-12-06
- Commit: 98f73eb8759e6d518e10f03205767f17d2e32c4b
- 범위: Focused scan (레퍼런스 섹션의 대표 레퍼런스 카드와 당근 전문가모드 운영 성과 카드, 두 묶음에 걸친 업종 필터. `index.html`, `style.css`, `script.js`)
- 방식: 읽기 전용 스캔. 프로젝트의 테스트·빌드·프로그램은 실행하지 않았다.
- 병합: 기존 저장소(의도 `filter-single-select`, 커밋 `78c972fb19951d461b18bac3c9e6c228c1ab5024`)는 업종 필터가 한 번에 한 업종만 고르도록 바뀌기(커밋 15b35d4) 전에 만들어져 STALE이었다. 이번 실행은 세 파일을 다시 정독해 두 묶음의 구조·카드 목록·기준 시점 표기를 더하고, 필터 서술을 현재 동작(택1)으로 고치고, 행 번호를 현재 파일에 맞췄다. 그 밖의 서술은 이전 내용을 유지했다.
- 비고: `README.md`와 `.gitignore`는 훑어보기만 했고, `assets/`의 이미지 8개는 바이너리라 열지 않고 파일명과 `index.html`의 참조만 확인했다. 이미지 속 수치와 문구는 검증 대상이 아니었다.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: expert-mode-results
fingerprint: f8fca1d9e01de2b740c9f76d9d2f6aafe2f3835a
analyzed:
  paths:
    - index.html
    - style.css
    - script.js
  components:
    - index.html
    - style.css
    - script.js
shallow:
  paths:
    - README.md
    - .gitignore
    - assets/
```
