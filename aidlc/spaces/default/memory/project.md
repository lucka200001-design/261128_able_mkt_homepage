# Project-Level Rules

> Project-specific specialisation and corrections. Loaded after `org.md` and
> `team.md` as strict-additive guidance.
> Populated by practices-discovery and the self-learning loop.
>
> Use sparingly: most teams don't need a project layer. Reach for it
> only when this specific project needs stable, durable guidance beyond the
> team practice (for example, package-specific release checks or an additional
> regression suite for a legacy component).

## Way of Working

<!-- Project-specific specialisation. Example: -->
<!-- This monorepo requires package-scoped branch names and a package owner -->
<!-- review in addition to the team's normal merge policy. -->
<!-- A project that merges into another branch than team.md names says so on its own line, read before team.md's: -->
<!-- - **Integration branch**: develop -->

## Walking Skeleton

<!-- Project-specific specialisation. Example: -->
<!-- The walking skeleton must exercise the legacy service adapter as well -->
<!-- as the new service boundary. -->

## Testing Posture

<!-- Project-specific specialisation. -->

## Guard Policy

<!-- Project-specific. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

<!-- Project-specific specialisation. -->

- GitHub Pages: https://lucka200001-design.github.io/261128_able_mkt_homepage/
- `main` 브랜치에서 바로 배포(Actions 워크플로 없음). push 후 1~2분 내 반영.

## Code Style

<!-- Project-specific specialisation. -->

## Tech Stack

<!-- Technology choices locked for this project. -->

- 정적 사이트: `index.html` + `style.css` + `script.js` (빌드/패키지 매니저 없음)
- 이미지 자산은 `assets/`에 직접 커밋
- 콘텐츠 언어: 한국어

## Decided

<!-- Decisions made in earlier stages that should not be re-asked. -->
<!-- Format: DECIDED: [decision] (Stage [slug], [date]) -->

DECIDED: '당근 광고 세팅 안내 소재'는 광고주 레퍼런스가 아니라 서비스 섹션의 소개 블록으로 둔다 (manual, 2026-11-28)
DECIDED: 광고주 레퍼런스 성과 수치는 실제 당근 운영 리포트/업체 프로필 기준으로만 표기하고 하단에 기준 시점을 밝힌다 (manual, 2026-11-28)
DECIDED: 새 광고주 레퍼런스는 당나발포차 카드처럼 확인 가능한 내용을 최대한 자세히 싣는다 — 광고 소재 원본 전부와 '소재 미리보기' 캡처 전부(중복 제거)를 슬라이더에, 운영 기간·광고비 집행 일수·광고비 합계(광고캐시 내역), 캠페인·소재 수, 조회 가능한 노출·클릭 성과, 비즈프로필 단골·평점·후기 수를 수치로, 기준 시점과 당근 프로필 링크를 설명에 넣는다. 기록은 볼 수 있는 가장 이른 날짜부터 찾고, 찾을 수 없는 수치는 이유를 적는다 (manual, 2026-12-12)

## Scope Overrides

<!-- Custom scope rules for this project. -->

## Forbidden

<!-- Populated by practices-discovery affirmation gate. -->
<!-- Format: - NEVER [behavior] (affirmed [date]) -->
<!-- Example: - NEVER throw exceptions across service layer boundaries (affirmed 2026-05-17) -->

## Mandated

<!-- Populated by practices-discovery affirmation gate. -->
<!-- Format: - ALWAYS [behavior] (affirmed [date]) -->
<!-- Example: - ALWAYS use Result<T,E> for fallible operations in service layer (affirmed 2026-05-17) -->

## Corrections

<!-- Project-specific corrections from human feedback. -->
<!-- Format: NEVER/ALWAYS [behavior] (learned [date]) -->
