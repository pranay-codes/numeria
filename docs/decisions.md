# Decisions Log

Record all milestone completions and implementation decisions here.

## Entry template

- Date: YYYY-MM-DD
- Milestone: Milestone N
- Decision: Short summary
- Rationale: Why this approach was chosen
- Affected files:
  - `path/to/file`
- Follow-up: Optional next step

## Entries

- Date: 2026-02-12
- Milestone: Milestone 1
- Decision: Scaffolded React + Vite app and added route skeleton (`Home`, `Play`, `Summary`, `Workshop`) with a shared responsive layout.
- Rationale: Establish a minimal vertical slice before gameplay logic to keep future milestones incremental and safe.
- Affected files:
  - `package.json`
  - `src/main.tsx`
  - `src/index.css`
  - `src/app/router.tsx`
  - `src/app/AppLayout.tsx`
  - `src/screens/Home.tsx`
  - `src/screens/Play.tsx`
  - `src/screens/Summary.tsx`
  - `src/screens/Workshop.tsx`
- Follow-up: Add reducer-based app state and localStorage persistence.

- Date: 2026-02-12
- Milestone: Milestone 2
- Decision: Implemented `useReducer` + context app state and versioned localStorage read/write with safe migration for `mq.v1.playerState` and `mq.v1.sessionState`.
- Rationale: Keeps logic deterministic, testable, and aligned with AGENTS constraints while allowing milestone-by-milestone feature growth.
- Affected files:
  - `src/game/types.ts`
  - `src/game/scoring.ts`
  - `src/storage/localStorage.ts`
  - `src/app/state/AppStateContext.tsx`
  - `src/main.tsx`
  - `src/app/AppLayout.tsx`
  - `src/screens/Home.tsx`
  - `src/screens/Play.tsx`
  - `src/screens/Summary.tsx`
  - `src/screens/Workshop.tsx`
  - `src/index.css`
  - `docs/decisions.md`
- Follow-up: Milestone 3 deterministic question generation for addition/subtraction and session question flow.

- Date: 2026-02-12
- Milestone: Milestone 3
- Decision: Added seeded deterministic question generation for addition/subtraction and connected Play screen to render and validate one question at a time using `session.seed` + `currentIndex`.
- Rationale: Meets deterministic gameplay requirements while keeping implementation minimal before adding full question set, retries, timer, and scoring milestones.
- Affected files:
  - `src/game/types.ts`
  - `src/game/questionBank.ts`
  - `src/game/session.ts`
  - `src/screens/Play.tsx`
  - `src/screens/Summary.tsx`
  - `src/index.css`
  - `docs/decisions.md`
- Follow-up: Milestone 4 add remaining question types (mul/div/word/geo).

- Date: 2026-02-12
- Milestone: Milestone 4
- Decision: Expanded deterministic question generation to include multiplication, division, word problems, and geometry, and updated Play flow to support optional choices and hints for these types.
- Rationale: Completes MVP question coverage while preserving reproducibility from session seed and keeping UI/logic simple before scoring/timer milestones.
- Affected files:
  - `src/game/questionBank.ts`
  - `src/game/session.ts`
  - `src/screens/Play.tsx`
  - `src/index.css`
  - `docs/decisions.md`
- Follow-up: Milestone 5 add XP/coin scoring and progression updates after each correct answer.

- Date: 2026-02-12
- Milestone: Milestone 5
- Decision: Added reward application on correct answers (`+1 XP` and one coin count in bucket matching question difficulty) and surfaced session earnings plus level progress in Play/Summary.
- Rationale: Implements core progression loop while preserving deterministic behavior and localStorage-backed persistence already in place.
- Affected files:
  - `src/game/scoring.ts`
  - `src/screens/Play.tsx`
  - `src/screens/Summary.tsx`
  - `docs/decisions.md`
- Follow-up: Milestone 6 implement Workshop purchasing that spends coins and grants skins/helpers.

- Date: 2026-02-12
- Milestone: Milestone 6
- Decision: Implemented Workshop purchasing for 3 skins and 2 helpers with coin-value spending, ownership tracking, and helper charge increments persisted in player state.
- Rationale: Completes MVP economy loop (earn, spend, persist) using deterministic local reducer logic and existing localStorage persistence.
- Affected files:
  - `src/game/scoring.ts`
  - `src/game/workshop.ts`
  - `src/app/state/store.ts`
  - `src/screens/Workshop.tsx`
  - `src/index.css`
  - `docs/decisions.md`
- Follow-up: Milestone 7 polish UI and mobile responsiveness.
