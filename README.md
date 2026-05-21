# JavaScript + Backend Interview Practice

This repository documents my daily practice in JavaScript, Node.js, backend logic, and interview-style problem solving.

## Goals

- Strengthen raw JavaScript coding without AI dependency
- Practice frontend, full-stack, and backend interview problems
- Build Node.js backend fundamentals step by step
- Track daily progress through commits, tests, and notes

## Practice Rules

- Write the first attempt without AI.
- Keep the first attempt, even when it is incomplete or wrong.
- Use JavaScript first. Add TypeScript later only after JavaScript feels natural.
- Add tests for every problem.
- Write notes after solving, not just code.
- Push progress consistently. The repo should show learning discipline, not fake perfection.

## Daily Workflow

1. Pick one problem from `PROBLEM_BANK.md` or `WEEKLY_PLAN.md`.
2. Create a folder for the problem.
3. Write `problem.md` in your own words.
4. Set a 35-minute timer and write `attempt.js` without AI.
5. Run and debug the code manually.
6. Add at least five test cases.
7. After your own attempt, compare with references or AI if needed.
8. Write `solution.js` and `notes.md`.
9. Update `progress-log.md`.
10. Commit with a clear message.

## Progress Table

| Day | Date | Topic | Problem | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 001 | TBD | Arrays and strings | Reverse string | Not started | `01-array-string-problems/reverse-string/notes.md` |

## Topics Covered

- JavaScript fundamentals
- Arrays and strings
- Objects and hash maps
- Closures and higher-order functions
- Async JavaScript
- Polyfills
- Node.js backend basics
- Backend patterns and API logic

## Useful Commands

```bash
npm run new -- 01-array-string-problems/count-vowels
npm test
node 01-array-string-problems/reverse-string/attempt.js
```

## Folder Format

Every problem folder should contain:

- `problem.md` - problem in my own words, with examples
- `attempt.js` - first raw attempt without AI
- `solution.js` - cleaned final solution after debugging and review
- `test.js` - test cases using Node's built-in test runner
- `notes.md` - mistakes, learning, edge cases, and complexity

