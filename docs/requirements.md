# Product Requirements Document

## Product Name: (Working Title) “Numeria”

---

## 1. Purpose

Build a child-friendly maths game that:

- Covers addition, subtraction, multiplication, division, problem statements, and basic geometry
- Rewards correct answers with Coins and Experience Points (XP)
- Includes a simple Workshop where coins can be spent
- Works on both web and mobile browsers
- Is simple enough for children to use independently

Success = child enjoys it, understands rewards, and plays repeatedly.

---

## 2. Target Users

Primary:

- Children aged 6–11

Secondary:

- Parents who want structured daily practice (3–5 questions per day)

---

## 3. Platforms

- Web application
- Fully responsive (mobile + tablet + desktop browsers)
- No app store required for MVP

Technology assumption:

- Frontend: React or similar
- Backend: optional for MVP (can run locally with browser storage)

---

## 4. Core Game Loop (MVP)

1. Player selects or enters Level
2. Question is displayed
3. Player submits answer
4. System validates answer
5. If correct:
   - Earn 1 Coin (value depends on difficulty)
   - Earn 1 XP

6. Move to next question
7. After session, player may visit Workshop

This loop must feel fast and clear.

---

## 5. Game Structure

### 5.1 Levels

Level difficulty increases gradually.

Each question has:

- Type (addition, subtraction, multiplication, division, word problem, geometry)
- Difficulty rating (1–4)

Coin value = difficulty level
Example:

- Difficulty 1 → $1 coin
- Difficulty 4 → $4 coin

XP:

- 1 XP per correct answer

Level Up:

- Every 10 XP = 1 Level increase

---

## 6. Question Types (All Included in MVP)

### Arithmetic

- Addition
- Subtraction
- Multiplication
- Division

### Problem Statements

- Short word problems
- Simple real-world scenarios

### Geometry

- Identify shapes
- Basic area or perimeter
- Count sides
- Simple angle recognition

---

## 7. Rewards System

### 7.1 Coins

- Earned per correct answer
- Value based on difficulty
- Stored in player wallet

### 7.2 Experience Points (XP)

- 1 XP per correct answer
- Used only for leveling up
- Cannot be spent

---

## 8. Workshop (MVP Scope)

Player can spend coins on:

1. Skins
   - Change character colour or theme

2. Helpers
   - +10 seconds extra time
   - Remove 1 wrong answer option (if multiple choice)
   - Hint unlock

Keep inventory simple:

- 3 skins
- 2 helpers

No complex economy in MVP.

---

## 9. User Interface Requirements

Child-first design:

- Large buttons
- Minimal text
- Bright colours
- Clear feedback:
  - Green = correct
  - Red = incorrect

- Animated coin reward on correct answer
- Clear XP progress bar

No clutter.
No menus deeper than 2 levels.

---

## 10. Session Structure

For daily mode:

- 3–5 questions per session
- End-of-session summary:
  - Coins earned
  - XP earned
  - Level progress

Optional Free Play mode:

- Unlimited questions

---

## 11. Data Storage (MVP)

Use browser local storage:

Store:

- Total coins
- Total XP
- Level
- Purchased items

No login required for MVP.

---

## 12. Non-Functional Requirements

- Load time < 2 seconds
- Works on:
  - Chrome
  - Safari
  - Edge

- Fully responsive layout
- No ads
- No in-app purchases

---

## 13. Out of Scope (Future Phases)

- Multiplayer
- Leaderboards
- Parental analytics dashboard
- Advanced geometry
- Story mode with maps
- Cloud accounts
- AI-generated adaptive difficulty

---

## 14. Acceptance Criteria

The MVP is complete when:

- A child can:
  - Open the game
  - Answer 5 questions
  - Earn coins
  - Gain XP
  - Spend coins in Workshop

- Progress is saved after refresh
- Works on mobile and desktop
