# Cross-Unit Traceability: 광고 레퍼런스 카드 업종별 필터

## 판정

**미달 2건(이야기로는 닿지 않는 요구사항), 구현은 모두 확인됨.**

요구사항 44개(FR 36, NFR 8)와 수용 기준 54개를 추적했다. Unit은 없다(한 번에 만든 작업). 만든 곳은 모두 Code Generation 단계다.

- 수용 기준 54개: 53개가 구현되었고 1개(AC4.2.3)는 사유를 적어 `N/A`로 두었다.
- 요구사항 44개: 42개가 수용 기준을 거쳐 구현에 닿는다. 2개(NFR1, NFR8)는 닿는 수용 기준이 없다.

## 닿지 않는 항목

| ID | 내용 | 왜 닿지 않는가 | 실제 확인 |
|---|---|---|---|
| NFR1 | 빌드·패키지·라이브러리를 들이지 않는다 | 화면 동작이 아니라 만드는 방식의 제약이어서 User Stories 단계에서 이야기로 쓰지 않았다 | 확인 항목 E4에서 통과. `package.json`, 외부 스크립트, 라이브러리가 새로 생기지 않았다 |
| NFR8 | 팀 코드 관례를 따른다 | 위와 같다 | 확인 항목 E5에서 통과 |

두 항목 모두 구현에서는 지켜졌고 `test-results.md`에 근거가 있다. 추적표에서만 비어 있다.

## `N/A` 항목

| ID | 사유 |
|---|---|
| AC4.2.3 | 스크립트가 꺼졌을 때도 큰 업종 이름이 보여야 한다는 기준이다. 큰 업종 이름을 한 곳에서만 정한다는 NFR6·AC5.1.4와 부딪혀, 스크립트가 꺼지면 큰 업종 이름 없이 지금 운영 화면과 같은 태그가 보이게 했다. Code Generation 승인 때 알렸다 |

## 요구사항별 추적

| 요구사항 | 거치는 수용 기준 | 만든 단계 | 대상 파일 |
|---|---|---|---|
| FR1.1, FR1.3, FR1.4, FR2.1, FR3.1, FR3.6, NFR2, NFR3 | AC1.1.1–AC1.1.5 | code-generation | `script.js`, `index.html`, `style.css` |
| FR3.2–FR3.5 | AC1.2.1–AC1.2.5 | code-generation | `script.js` |
| FR1.2 | AC1.3.1–AC1.3.3 | code-generation | `script.js` |
| FR4.2, FR5.3 | AC2.1.1–AC2.1.4 | code-generation | `script.js`, `style.css` |
| FR5.1, FR5.2 | AC2.2.1–AC2.2.4 | code-generation | `script.js`, `index.html` |
| FR4.3–FR4.5 | AC2.3.1–AC2.3.4 | code-generation | `script.js`, `index.html`, `style.css` |
| FR5.4 | AC2.4.1–AC2.4.3 | code-generation | `script.js` |
| FR6.1, FR6.2, FR6.4, FR6.6 | AC3.1.1–AC3.1.5 | code-generation | `script.js` |
| FR6.3, FR6.5, FR6.7 | AC3.2.1–AC3.2.5 | code-generation | `script.js` |
| FR4.1, FR5.5, FR7.1–FR7.3, NFR4 | AC4.1.1–AC4.1.5 | code-generation | `script.js`, `index.html`, `style.css` |
| FR8.1, NFR7 | AC4.2.1, AC4.2.2 (AC4.2.3은 `N/A`) | code-generation | `index.html`, `script.js` |
| FR9.1, FR9.2, NFR5 | AC4.3.1–AC4.3.4 | code-generation | `style.css`, `script.js`, `index.html` |
| FR2.2, FR2.3, NFR6 | AC5.1.1–AC5.1.4 | code-generation | `script.js` |
| NFR1 | 없음 | code-generation | (닿지 않음. 확인 항목 E4로 확인) |
| NFR8 | 없음 | code-generation | (닿지 않음. 확인 항목 E5로 확인) |
