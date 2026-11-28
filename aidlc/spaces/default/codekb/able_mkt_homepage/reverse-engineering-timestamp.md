# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-28
- Commit: 7e74ae063f0ca39adb493bcc56c28c6be1eea353

전체 저장소 스캔(full). 깊이 분석 대상: `index.html`, `style.css`, `script.js`, `README.md`, `assets/`. 제외: `.git/`, AI-DLC 설치물(`.claude/`, `aidlc/`, `.gitignore`의 AI-DLC 블록). 프로젝트의 빌드·테스트·프로그램은 실행하지 않았다.

## Scope of Analysis

```yaml
scope_version: 1
kind: full
intent: homepage-docs-reverse
fingerprint: ade80ccb035aa4bb4593701b1209e3fcb02aaa82
analyzed:
  paths:
    - ./
  components:
    - site-header
    - hero
    - about
    - services
    - references
    - contact
    - site-footer
    - script.js
    - style.css
    - assets
shallow:
  paths: []
```
