# Cross-Unit Traceability: 네이버 광고 성과 카드

## 판정

**미달 0건.** 요구사항 22개(FR 17, NFR 5)가 모두 구현 또는 사유가 적힌 `N/A`에 닿는다. Unit은 없다(한 번에 만든 작업). 만든 곳은 모두 Code Generation 단계다.

## 요구사항별

| ID | 만든 곳 | 상태 | 확인 항목 |
|---|---|---|---|
| FR1.1 | `index.html` | 구현 | A1 |
| FR1.2 | `index.html` | 구현 | A2 |
| FR1.3 | `index.html` | 구현 | A3 |
| FR1.4 | `index.html` | 구현 | A4 |
| FR1.5 | `index.html` | 구현 | A5 |
| FR2.1 | `index.html` | 구현 | B1, B6 |
| FR2.2 | `index.html` | 구현 | B2 |
| FR2.3 | `index.html` | 구현 | B3 |
| FR2.4 | `index.html` | 구현 | B4 |
| FR2.5 | `index.html` | 구현 | B5 |
| FR3.1 | `index.html` | 구현 | C1 |
| FR3.2 | `index.html` | 구현 | C2 |
| FR4.1 | `script.js` | `N/A` (필터가 카드에서 수를 세므로 바꾸지 않고 충족) | D1 |
| FR4.2 | `script.js` | `N/A` (같은 이유) | D2 |
| FR4.3 | `script.js` | `N/A` (동작을 바꾸지 않아서 지켜짐) | D3 |
| FR5.1 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | E1 |
| FR5.2 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | E2, E3 |
| NFR1 | `index.html` | `N/A` (도구를 들이지 않음) | E5 |
| NFR2 | `style.css` | 구현 | E4 |
| NFR3 | `index.html` | 구현 | E5, F1 |
| NFR4 | `style.css` | 구현 | E5 |
| NFR5 | `index.html` | 구현 | C3 |

## `N/A` 항목

필터 요구사항(FR4)은 새 코드 없이 충족된다. 카드를 더한 뒤 칩의 수와 60개 조합을 화면에서 확인했다. "그대로 둔다"는 요구사항(FR5)은 기존 카드 53개의 HTML을 운영과 비교하고 기존 동작을 화면에서 확인했다.
