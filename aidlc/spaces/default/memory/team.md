# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

우리는 `main` 하나만 두고 거기에 바로 커밋한다.

- **Integration branch**: main
- 브랜치는 `main` 하나뿐이고 원격도 `origin/main` 하나다. 기능 브랜치, 릴리스 브랜치, 태그는 쓰지 않는다.
- AI-DLC가 만드는 변경도 작업 브랜치를 거치지 않고 `main`에 바로 커밋한다.
- 풀 리퀘스트와 병합 커밋 없이 직선 이력으로 쌓는다.
- 커밋은 작게, 한 가지 변경씩 한다. 메시지는 영어 명령형 한 줄로 쓰고 접두어(`feat:` 등)는 붙이지 않는다. 예: `Add 연세모에버의원 ad result card`, `Bust stylesheet cache for new results section`.
- 별도의 코드 리뷰 절차는 두지 않는다. 변경의 검토는 브라우저에서 확인 항목 목록대로 확인하는 것으로 한다.

## Walking Skeleton

우리는 얇은 전체 관통 조각을 먼저 만드는 절차를 두지 않는다.

- 사이트는 파일 세 개(`index.html`, `style.css`, `script.js`)로 된 단일 페이지이고 서버, 빌드, 외부 연동이 없어 먼저 이어 붙여 볼 구성 요소가 없다.
- 변경은 한 번에 만들고 브라우저에서 전체 동작을 확인한다.

## Testing Posture

우리는 자동 테스트 없이, 구현한 뒤 브라우저에서 직접 확인하고 확인 항목 목록을 문서로 남긴다.

- **Methodology**: test-after
- **Methodology evidence**: 담당자가 "지금처럼 브라우저에서 직접 확인하고 확인 항목 목록만 문서로 남긴다"를 골랐다(인터뷰 Q3: A). 저장소에 테스트 디렉터리, 테스트 프레임워크, 커버리지 설정, 패키지 매니저가 없고 확인 방법은 `index.html`을 브라우저로 여는 것뿐이다(`README.md`, `code-quality-assessment.md`, `technology-stack.md`). 테스트를 먼저 쓴 흔적은 이력에 없다.
- **Ordering**: 변경을 먼저 구현하고, 그다음 확인 항목 목록에 따라 브라우저에서 새 동작과 기존 동작을 확인한다.
- 테스트 도구는 들이지 않는다. 자동 테스트, 자동 확인 페이지, `package.json`을 추가하지 않는다.
- 테스트 산출물은 확인 항목 목록 문서 하나다. 변경마다 무엇을 어떤 화면 폭에서 확인했는지 적는다.
- 확인 항목 목록에는 새 동작과 함께 깨지면 안 되는 기존 동작 네 가지(메뉴 토글, 연도 표기, 슬라이더, 반응형 열 배치)를 넣는다.
- 확인은 화면 폭 네 구간(1100px 초과, 701–1100px, 421–700px, 420px 이하)에서 한다. 카드 그리드 열 수가 이 구간마다 달라진다.
- 커버리지 기준은 두지 않는다. 측정 도구가 없다.
- 확인 항목 목록에 따른 브라우저 확인은 push 전에 마친다.

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

우리는 `main`에 push하면 곧바로 운영에 반영되는 방식으로 배포한다.

- GitHub Pages가 `main` 브랜치의 파일을 그대로 서빙한다. 주소는 https://lucka200001-design.github.io/261128_able_mkt_homepage/ 이다.
- 배포 파이프라인은 없다. GitHub Actions 워크플로, 빌드 단계, 배포 전 자동 검사가 없다.
- 환경은 운영 하나뿐이고 검수(스테이징) 환경은 없다. `main`에 push하는 것이 곧 운영 배포다.
- 작업이 끝나면 AI-DLC가 담당자에게 묻지 않고 `main`에 push한다.
- push 전에 확인 항목 목록에 따라 브라우저에서 확인을 마친다. 검수 환경이 없으므로 이 확인이 운영 반영 전의 유일한 점검이다. 통과하지 못한 항목이 있으면 push하지 않는다.
- push 후 1~2분 안에 반영된다. 배포 시점은 정해진 주기 없이 변경이 생길 때마다이다.
- push한 뒤에는 운영 주소를 열어 새 동작과 기존 동작을 한 번 확인한다.
- `style.css`를 바꾸면 `index.html`의 `style.css?v=` 값을 손으로 올린다.
- 되돌릴 때는 문제 커밋을 `git revert`하고 다시 push한다.

## Code Style

우리는 도구 없이 손으로 일관된 형식을 지킨다.

- 린터, 포매터, EditorConfig 설정을 두지 않으며 새로 들이지도 않는다.
- 들여쓰기 2칸, 큰따옴표, 세미콜론을 쓴다. CSS 속성은 한 줄에 하나씩 쓴다.
- 클래스 이름은 소문자 케밥 표기다. 블록-요소는 하이픈(`reference-card`), 변형은 이중 하이픈(`reference-art--report`), 상태는 `is-` 접두(`is-open`, `is-active`)로 쓴다. JavaScript 식별자는 camelCase다.
- 스크립트가 다룰 요소는 `data-*` 속성으로 표시하고 `querySelectorAll(...).forEach(...)`로 요소별 초기화한다. 이벤트는 `addEventListener`로만 붙이고 인라인 핸들러는 쓰지 않는다.
- 접근성 속성을 함께 넣는다: 토글 버튼의 `aria-expanded`/`aria-controls`, 버튼의 `aria-label`, 장식 요소의 `aria-hidden="true"`, 키보드 포커스 스타일.
- 프레임워크와 JavaScript 라이브러리를 쓰지 않고 브라우저 표준 기능만 쓴다.
- 화면 문구는 한국어로 쓴다.
- 새 코드는 위 관례를 그대로 따른다.
## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->
