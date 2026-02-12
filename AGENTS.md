# AGENTS.md — Math Quest (React-only, no backend)

This repository builds **Math Quest**, a child-friendly maths game (web app) that runs on **desktop + mobile browsers**.
There is **no backend** in MVP: all persistence is via `localStorage`.

Use this file as the source of truth for implementation decisions. If something conflicts with a prompt, follow this file.

---

## Product scope (MVP)

### Core loop

1. Player starts a session (Daily Mode default: **3–5 questions**).
2. Show a question (one at a time).
3. Player answers.
4. App validates instantly.
5. If correct:
   - Award **1 XP**
   - Award **1 Coin** with **value = difficulty (1–4)** (i.e., $1..$4)
6. Continue until session completes.
7. Show session summary (Coins earned, XP earned, Level progress).
8. Player can visit **Workshop** to spend coins.

### Included question types (MVP)

- Addition
- Subtraction
- Multiplication
- Division
- Word problems (short)
- Geometry (simple: identify shapes, sides, basic area/perimeter)

### Rewards

- **XP**: 1 per correct answer. Used only for level progression.
- **Coins**: earned per correct answer, value = difficulty. Spent in Workshop.

### Level progression

- **Level = floor(totalXP / 10) + 1**
- Each 10 XP increases Level by 1.

### Workshop (MVP)

- 3 Skins (cosmetic)
- 2 Helpers:
  - “+10 seconds” (adds time to current question)
  - “Hint” (shows a hint; keep it minimal and child-friendly)

Keep the economy simple. No complex items, bundles, or randomness in MVP.

### Out of scope (do not build in MVP)

- Logins / accounts / cloud sync
- Multiplayer / leaderboards
- Parental dashboard / analytics
- Ads / payments
- Story map, quests, NPCs (can be later)

---

## UX requirements (must-follow)

- Child-first UI: **large tap targets**, minimal text, clear feedback.
- Works well on mobile portrait.
- No nested navigation deeper than 2 levels.
- Clear feedback:
  - Correct: positive visual + coin animation
  - Incorrect: gentle message, allow retry (see rules below)
- Keep cognitive load low: one decision at a time.

---

## Gameplay rules (important)

- Validation is deterministic: never “close enough”.
- Handling wrong answers (MVP rule):
  - Allow **one retry** with a gentle hint.
  - Coins/XP are awarded **only when answered correctly**.
  - If they get it wrong after retry, reveal the correct answer and move on.
- Time (MVP):
  - Default time limit per question: **30 seconds**
  - Helper “+10 seconds” extends by 10 seconds for that question only
  - If time runs out, treat as incorrect (reveal answer, move on)

---

## Technical constraints (React-only)

- Frontend only (React). No backend. No server storage.
- Persist state in `localStorage`:
  - totalXP, totalCoins (by value), level, inventory (skins/helpers), selectedSkin
- Deterministic question generation:
  - Use seeded RNG for a session so we can reproduce issues.
  - Store session seed + question index in state.

### Avoid

- Heavy dependencies unless explicitly requested.
- Overengineering: no Redux unless state complexity forces it. Prefer `useReducer` + context.

---

## Suggested project structure (create if missing)

- `src/`
  - `app/` (routing + layout)
  - `components/` (reusable UI)
  - `game/`
    - `questionBank.ts` (question generators)
    - `scoring.ts` (coins/xp/level rules)
    - `session.ts` (seeded generation, timer rules)
    - `types.ts`
  - `storage/`
    - `localStorage.ts` (get/set with versioning + migrations)
  - `screens/`
    - `Home.tsx`
    - `Play.tsx`
    - `Summary.tsx`
    - `Workshop.tsx`

If you choose a different structure, update this file.

---

## Data model (local, versioned)

### LocalStorage keys

- `mq.v1.playerState` JSON:
  - `totalXP: number`
  - `totalCoins: { 1: number, 2: number, 3: number, 4: number }` (counts of each coin value)
  - `inventory: { skins: string[], helpers: { extraTime: number, hints: number } }`
  - `selectedSkin: string`
  - `schemaVersion: 1`

- `mq.v1.sessionState` JSON (optional, for resume):
  - `seed: string`
  - `mode: "daily" | "freeplay"`
  - `questionCount: number`
  - `currentIndex: number`
  - `answers: Array<{ questionId: string, correct: boolean, attempts: 1 | 2, timedOut: boolean }>`
  - `schemaVersion: 1`

### Derived values

- `level = floor(totalXP / 10) + 1`
- Wallet display can show:
  - counts per coin value
  - total value = sum(value \* count)

---

## Question format (standardise this)

A `Question` object must include:

- `id: string` (stable)
- `type: "add" | "sub" | "mul" | "div" | "word" | "geo"`
- `difficulty: 1 | 2 | 3 | 4`
- `prompt: string`
- `choices?: string[]` (optional; allow both input and multiple-choice)
- `answer: string` (string for consistency)
- `hint?: string`
- `explanation?: string` (shown on failure, short)

Validation:

- Numeric questions: compare numeric value with strict equality.
- Geometry naming: compare normalised strings (trim, case-insensitive).

---

## Implementation plan (Codex should follow)

1. Scaffold app (React + Vite preferred).
2. Implement routing/screens: Home → Play → Summary, plus Workshop.
3. Build core state management (player + session) with `useReducer` and persistence.
4. Implement question generators for all six types with difficulty scaling.
5. Implement timer + retry rules.
6. Implement rewards + Workshop purchasing.
7. Polish child-friendly UI and mobile responsiveness.
8. Add basic tests (see below).

---

## Tests (keep minimal but real)

Use `vitest` + `@testing-library/react` (only if already standard).
Minimum tests:

- Level calculation from XP
- Coin awarding logic equals difficulty
- Retry logic (1 retry only)
- localStorage persistence and migration safety

If tests aren’t set up, create them early rather than later.

---

## Code style

- Prefer small components and pure functions for game logic.
- Keep UI components dumb; keep game rules in `src/game/*`.
- Avoid cleverness. Optimise for readability and correctness.

---

## Safety / permissions

Allowed without asking:

- Add small dev dependencies typical for React tooling (vite, vitest, testing-library) if missing.

Ask before:

- Adding UI frameworks (e.g., MUI, Chakra) or large animation libs.
- Changing build tooling significantly.
- Removing or renaming major directories.

---

## Definition of Done (MVP)

- On mobile and desktop, a child can:
  - play a 5-question session
  - earn XP and coins
  - see a summary
  - spend coins in Workshop
  - refresh and keep progress

---

## Delivery log (mandatory)

- Log every completed milestone in `docs/decisions.md`.
- Log every implementation decision, tradeoff, or scope change in `docs/decisions.md`.
- Work is not complete until the related log entry is added.
- Each log entry must include:
  - Date (`YYYY-MM-DD`)
  - Milestone (e.g., `Milestone 1`)
  - Decision summary
  - Rationale
  - Affected files
  - Follow-up actions (if any)

---

## Prompting tips (how to work in this repo)

When implementing a feature:

- State what file(s) you will change
- Implement in small diffs
- Run tests / typecheck after changes
- Summarise what changed and why
- Update `docs/decisions.md` with milestone and decision entries
