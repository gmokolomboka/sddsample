# Implementation Plan

## Task Overview

Implement the `buzz` module as a TypeScript pure function, following the same pattern established by `fizz`.

## Steering Document Compliance

- Source file: `src/buzz.ts` (camelCase, single-function module) per structure.md
- Test file: `tests/buzz.test.ts` per structure.md
- TypeScript strict mode per tech.md
- Jest + ts-jest per tech.md; project infrastructure already set up by the `fizz` spec

## Atomic Task Requirements
- **File Scope**: Each task touches 1-2 files maximum
- **Single Purpose**: One testable outcome per task
- **Specific Files**: Exact file paths specified

## Tasks

- [x] 1. Implement `buzz` function in `src/buzz.ts`
  - File: `src/buzz.ts`
  - Declare module-level constant `BUZZ_DIVISOR = 5`
  - Implement exported function `buzz(n: number): string` — returns `"Buzz"` if `n % BUZZ_DIVISOR === 0`, otherwise `String(n)`
  - Add JSDoc comment describing the rule and return contract
  - Purpose: Implement the Buzz classification rule
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2_
  - _Leverage: src/fizz.ts (same structural pattern)_

- [x] 2. Write unit tests in `tests/buzz.test.ts`
  - File: `tests/buzz.test.ts`
  - Import `buzz` from `../src/buzz`
  - Write `describe('buzz', ...)` block with nested describes per requirement group
  - Req 1 tests: `buzz(5)`, `buzz(10)`, `buzz(25)`, `buzz(0)` all return `"Buzz"`
  - Req 2 tests: `buzz(1)` → `"1"`, `buzz(3)` → `"3"`, `buzz(7)` → `"7"`
  - Req 3 tests: `buzz(-5)` → `"Buzz"`, `buzz(-10)` → `"Buzz"`, `buzz(-1)` → `"-1"`, `buzz(-3)` → `"-3"`
  - Purpose: Validate all acceptance criteria from requirements.md
  - _Requirements: 1.1–1.5, 2.1–2.4, 3.1–3.2_
  - _Leverage: src/buzz.ts, tests/fizz.test.ts (same test structure)_
