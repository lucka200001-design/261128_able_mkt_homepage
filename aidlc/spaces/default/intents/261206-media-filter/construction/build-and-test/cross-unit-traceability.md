# Cross-Unit Traceability: 필터에 매체 분류 추가

## 판정

**미달 0건.** 요구사항 23개(FR 17, NFR 6)가 모두 구현 또는 사유가 적힌 `N/A`에 닿는다. Unit은 없다(한 번에 만든 작업). 만든 곳은 모두 Code Generation 단계다.

## 요구사항별

| ID | 만든 곳 | 상태 | 확인 항목 |
|---|---|---|---|
| FR1.1 | `index.html` | 구현 | A1 |
| FR1.2 | `script.js` | 구현 | A1 |
| FR1.3 | `script.js` | 구현 | A3, A4 |
| FR1.4 | `script.js` | 구현 | C3 |
| FR1.5 | `style.css` | 구현 | A2 |
| FR2.1 | `index.html` | 구현 | B1 |
| FR2.2 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | B2 |
| FR3.1 | `script.js` | 구현 | C1, C2, C4 |
| FR3.2 | `script.js` | 구현 | C1, C2, C4, C6 |
| FR3.3 | `index.html` | 구현 | C3, C4, C6 |
| FR3.4 | `script.js` | 구현 | C5 |
| FR3.5 | `script.js` | `N/A` (동작을 바꾸지 않아서 지켜짐) | C7 |
| FR4.1 | `script.js` | 구현 | A4, D1, D5 |
| FR4.2 | `script.js` | 구현 | D2 |
| FR4.3 | `script.js` | 구현 | D3 |
| FR4.4 | `script.js` | 구현 | D4 |
| FR5.1 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | E1, E2, E3, E4 |
| NFR1 | `index.html` | `N/A` (도구를 들이지 않음) | E6 |
| NFR2 | `index.html` | 구현 | A5 |
| NFR3 | `script.js` | 구현 | D5 |
| NFR4 | `index.html` | 구현 | E6, F1 |
| NFR5 | `script.js` | 구현 | E6 |
| NFR6 | `style.css` | 구현 | E5 |

## `N/A` 항목

"그대로 둔다"는 요구사항은 만든 코드가 없다. 모두 확인 항목으로 지켜진 것을 확인했다. FR2.2는 화면의 글자를 변경 전과 하나씩 비교하지 않고 `git diff`와 화면의 개수·이름 표본으로 판단했다(`test-results.md`의 한계 참고).
