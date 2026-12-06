# Cross-Unit Traceability: 광고주 레퍼런스에 당근 전문가모드 운영 성과 통합

## 판정

**미달 0건.** 요구사항 27개(FR 20, NFR 7)가 모두 구현 또는 사유가 적힌 `N/A`에 닿는다. Unit은 없다(한 번에 만든 작업). 만든 곳은 모두 Code Generation 단계다.

## 요구사항별

| ID | 만든 곳 | 상태 | 확인 항목 |
|---|---|---|---|
| FR1.1 | `index.html` | 구현 | A1 |
| FR1.2 | `index.html` | 구현 | A2 |
| FR1.3 | `index.html` | 구현 | A3 |
| FR1.4 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | A4 |
| FR2.1 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | B1, B6 |
| FR2.2 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | B2 |
| FR2.3 | `style.css` | 구현 | B3 |
| FR2.4 | `style.css` | 구현 | B4, B5, B6 |
| FR2.5 | `style.css` | 구현 | B7, D9 |
| FR3.1 | `index.html` | 구현 | C1 |
| FR3.2 | `index.html` | 구현 | C2 |
| FR3.3 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | C3 |
| FR3.4 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | C4 |
| FR3.5 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | C5 |
| FR4.1 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | D1, D2, D3, D7 |
| FR4.2 | `script.js` | 구현 | D4, D5, D9 |
| FR4.3 | `index.html` | 구현 | D6 |
| FR4.4 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | C5 |
| FR5.1 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | E1, E2, E3, E4 |
| FR5.2 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | D7 |
| NFR1 | `index.html` | `N/A` (도구를 들이지 않음) | E6 |
| NFR2 | `index.html` | 구현 | A5 |
| NFR3 | `index.html` | 구현 | A1, E5 |
| NFR4 | `index.html` | `N/A` (바꾸지 않아서 지켜짐) | E5, C5 |
| NFR5 | `index.html` | 구현 | E6, F1 |
| NFR6 | `style.css` | 구현 | E6 |
| NFR7 | `script.js` | `N/A` (바꾸지 않아서 지켜짐) | D8 |

## `N/A` 항목

"그대로 둔다"는 요구사항은 만든 코드가 없다. 모두 확인 항목으로 지켜진 것을 확인했다. FR4.4는 화면에 그려진 태그를 따로 비교하지 않고, 태그를 붙이는 코드와 업종 값이 바뀌지 않은 것으로 판단했다(`test-results.md`의 한계 참고).
