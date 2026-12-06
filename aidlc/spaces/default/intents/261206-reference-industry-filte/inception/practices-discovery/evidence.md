# Evidence

> 리드(`aidlc-pipeline-deploy-agent`)가 혼자 조사하고 통합했다. 이번 작업은 협업 에이전트 없이 진행해 다른 참여자의 검토는 없다. 담당자 인터뷰(Q1~Q5)는 아래 "인터뷰 결정"에 반영했다.
> 기준 커밋: `6cb0f8585325dfc881f4162dee97109a3b09b3b1` (`main`).

## 조사한 것

### Git 이력과 저장소 구성 (읽기 전용 명령으로 확인)

| 확인한 것 | 결과 |
|---|---|
| 원격 | `origin` 하나: `https://github.com/lucka200001-design/261128_able_mkt_homepage.git` |
| 브랜치 | 로컬 `main`, 원격 `origin/main`뿐. 둘 다 `6cb0f85`를 가리킨다 |
| 태그 | 없음 |
| 커밋 수 | 25개 (2026-11-28 ~ 2026-12-06) |
| 병합 커밋 | 0개. 이력이 직선이다 |
| 작성자 | 1명 (`lucka200001-design`) |
| 되돌림 커밋 | 없음 (메시지에 revert가 든 커밋 없음) |
| 커밋 메시지 | 영어 명령형 한 줄, 접두어 없음. 광고주 이름은 한글 그대로 쓰기도 한다 |
| 커밋 날짜 분포 | 11-28에 15개, 11-30에 1개, 12-03에 4개, 12-06에 5개 |
| 자주 바뀐 파일 | `index.html` 23회, `style.css` 14회, `README.md` 4회, `script.js` 2회 |
| 캐시 버전 갱신 | `eb180a3` "Bust stylesheet cache for new results section"에서 `style.css?v=` 도입 |

### CI와 배포 구성

저장소 루트에서 다음 파일을 찾았으나 모두 없었다: `.github/`(워크플로), `CNAME`, `.nojekyll`, `_config.yml`, `.editorconfig`, `.prettierrc`, `package.json`.
추적 중인 프로젝트 파일은 `.gitignore`, `README.md`, `index.html`, `script.js`, `style.css`와 `assets/`의 이미지뿐이다. `.gitignore`에는 프로젝트 고유 규칙이 없다.

`.claude/`와 `aidlc/`는 AI-DLC 설치물이므로 팀 관행의 근거로 쓰지 않았다.

### 역공학 산출물 (어느 문서가 무엇의 근거가 되었는지)

| 산출물 | 근거로 쓴 내용 | 반영한 영역 |
|---|---|---|
| `code-structure.md` | 파일 구성, 이름 규칙(케밥 표기, `--` 변형, `is-` 상태), `data-*` 초기화 패턴, 형식(2칸, 큰따옴표, 세미콜론), 접근성 속성, 반응형 구간 네 개, 버전 쿼리를 손으로 올리는 관례 | Code Style, Testing Posture(확인할 화면 폭), Deployment(캐시) |
| `technology-stack.md` | 패키지 매니저·번들러·린터·포매터·테스트 프레임워크·타입 검사 없음, GitHub Pages가 `main`을 그대로 서빙, 환경은 운영 하나, `main`에 직접 커밋 | Way of Working, Testing Posture, Deployment, Code Style |
| `dependencies.md` | 설치형 의존성 없음(Google Fonts와 GitHub Pages뿐), 함께 바꿔야 하는 묶음(`style.css` 변경 시 `?v=`, `script.js`에는 버전 쿼리 없음) | Deployment, Code Style(라이브러리 미사용) |
| `code-quality-assessment.md` | 테스트·린트·CI 없음, 수동 확인 방법, push가 곧 운영 배포, 되돌리기는 커밋 되돌림 후 재push, 지켜야 할 기존 동작 네 가지 | Testing Posture, Deployment |
| `architecture.md` | 서버·빌드·저장소 없는 정적 단일 페이지, 운영자가 `index.html`을 고쳐 `main`에 push하는 흐름, 관심사가 파일 단위로 나뉨 | Walking Skeleton, Deployment, Way of Working |
| `business-overview.md` | 콘텐츠 갱신 방식(직접 수정 후 `main` push), 검수 환경 없음, 콘텐츠 언어 한국어, 수치 표기에 관한 프로젝트 규칙 | Deployment, Code Style(문구 언어), `discovered-rules.md` 판단 |

### 규칙 파일

| 파일 | 확인한 내용 |
|---|---|
| `aidlc/spaces/default/memory/team.md` | 다섯 영역이 모두 비어 있다(예시 주석만 있음). 이전에 확정된 팀 관행이 없다 |
| `aidlc/spaces/default/memory/project.md` | `## Deployment`에 GitHub Pages 주소와 "`main`에서 바로 배포, 워크플로 없음, 1~2분 내 반영"이 적혀 있다. `## Tech Stack`에 "빌드/패키지 매니저 없음". `## Decided`에 결정 두 건. `## Mandated`와 `## Forbidden`은 비어 있다 |
| `aidlc/spaces/default/memory/org.md` | 프레임워크 기본값. 근거가 없는 곳(테스트 방식)에서만 기본값으로 참고했다 |
| `.claude/scopes/aidlc-classic.md` | 이번 범위의 `skeleton: off` |
| `README.md` | 로컬 확인 방법: `index.html`을 브라우저에서 연다. 설치·빌드 없음 |

## 추론한 것

| 영역 | 추론 | 근거의 강도 |
|---|---|---|
| 브랜치 전략 | `main` 하나에 직접 커밋하는 방식 | 강함 (브랜치·병합 이력이 직접 보여 준다) |
| 병합 대상 브랜치 | `main` | 강함 (브랜치가 하나뿐이다) |
| 배포 주기 | 정해진 주기 없이 변경 때마다, 하루 여러 번도 한다 | 중간 (커밋 시각으로 추정. push 시각은 로컬 이력에 남지 않는다) |
| 환경 구성 | 운영 하나, 검수 환경 없음 | 강함 (`project.md`, `technology-stack.md`, 워크플로 부재가 일치) |
| 테스트 방식 | 구현 후 브라우저 수동 확인 | 강함 (도구가 전혀 없다). `test-after` 값 자체는 `org.md` 기본값을 빌린 것이다 |
| 되돌리기 | 커밋 되돌림 후 재push | 약함 (실제로 되돌린 이력이 없다. 역공학 문서의 추정이다) |
| 코드 형식 | 손으로 지키는 일관된 관례 | 강함 (세 파일 전체에서 일관된다) |

## 인터뷰 결정

근거만으로 정할 수 없던 다섯 가지를 담당자가 `practices-discovery-questions.md`에서 정했다.

| 질문 | 담당자의 답 | 반영한 곳 |
|---|---|---|
| Q1. 이번 작업의 커밋을 어디에 둘지 | A. 지금처럼 `main`에 바로 커밋한다 | `team-practices.md`의 `## Way of Working`. 작업 브랜치를 거치지 않으며 `**Integration branch**`는 `main` |
| Q2. 얇은 전체 관통 조각을 먼저 만들지 | A. 아니요. 한 번에 만들고 브라우저에서 확인한다 | `## Walking Skeleton`. 절차를 두지 않는다 |
| Q3. 동작을 어떻게 확인할지 | A. 지금처럼 브라우저에서 직접 확인하고 확인 항목 목록만 문서로 남긴다 | `## Testing Posture`. `**Methodology**`는 `test-after`, 테스트 도구를 들이지 않고 산출물은 확인 항목 목록 문서 |
| Q4. 린터나 포매터를 들일지 | A. 아니요. 지금의 손 관례를 그대로 따른다 | `## Code Style`. 도구와 설정 파일을 추가하지 않는다 |
| Q5. 운영 반영(push)을 누가 언제 할지 | C. 작업이 끝나면 AI-DLC가 묻지 않고 push한다 | `## Deployment`. 초안의 제안(A: 담당자가 직접 push)을 버리고 C로 바꿨다 |

답을 합쳐 정리한 점:

- Q3과 Q5를 함께 보면, 검수 환경이 없는 상태에서 AI-DLC가 묻지 않고 운영에 올리게 된다. 그래서 확인 항목 목록에 따른 브라우저 확인을 push 전에 마치는 것으로 순서를 적었다. "통과하지 못한 항목이 있으면 push하지 않는다"는 문장은 이 순서에서 리드가 끌어낸 것이고, 담당자가 따로 말한 내용은 아니다.
- 다섯 답은 모두 선택지를 고른 것이고 담당자가 자기 말로 밝힌 강한 제약은 없어 `discovered-rules.md`는 `None.`으로 두었다.

## 정하지 못한 것

인터뷰로 다섯 가지는 정해졌다. 남은 불확실성은 다음과 같다.

- **질문하지 않고 적은 항목**: `team-practices.md`의 "push 뒤 운영 주소를 열어 한 번 확인한다", "화면 폭 네 구간에서 확인한다", "되돌릴 때는 `git revert` 후 다시 push한다"는 인터뷰에서 따로 묻지 않았다. 앞의 둘은 초안의 제안이었고, 되돌리기는 `code-quality-assessment.md`의 추정이며 실제로 되돌린 이력이 없다. 승인 단계에서 담당자가 함께 확인해야 한다.
- **push 전 브라우저 확인을 누가 하는가**: Q5: C에 따라 AI-DLC가 묻지 않고 push하므로 push 전 확인도 AI-DLC가 하게 된다. AI-DLC가 브라우저를 직접 열어 확인할 수 있는지는 구현 단계의 작업 환경에 달려 있어 여기서 확정하지 못했다.
- **테스트 전략 값과의 관계**: 워크플로의 테스트 전략 값은 `Standard`인데 테스트 도구가 없다. Q3: A에 따라 테스트 산출물을 확인 항목 목록 문서로 보았으나, 이 값이 요구하는 분량을 목록 문서가 어떻게 채우는지는 구현·검증 단계에서 정해야 한다.
- **`script.js` 캐시 버전 쿼리(`?v=`)**: 이번 작업은 `script.js`를 바꾸므로 배포 직후 방문자 브라우저에 옛 스크립트가 남을 수 있다(`dependencies.md`, `architecture.md`). 관행의 문제가 아니라 이번 변경의 설계 문제이므로 요구사항·설계 단계에서 다룬다.
- **GitHub Pages 저장소 설정**: 서빙 브랜치와 폴더는 GitHub 화면에서만 볼 수 있어 직접 확인하지 못했다. `project.md`의 기록과 워크플로 파일 부재로 미루어 "`main` 브랜치 루트를 서빙"으로 보았다.
- **원격 저장소의 보호 규칙**: 브랜치 보호 규칙과 풀 리퀘스트 이력은 로컬 저장소에서 확인할 수 없다. 병합 커밋이 없고 원격 브랜치가 하나뿐이라 쓰지 않는 것으로 보았다. 보호 규칙이 걸려 있다면 AI-DLC의 직접 push가 거부될 수 있다.
- **배포 주기**: 커밋 시각으로 추정했다. push 시각은 로컬 이력에 남지 않는다.
