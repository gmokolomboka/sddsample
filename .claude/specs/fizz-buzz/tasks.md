# Implementation Plan

## Task Overview

Implement the `fizzBuzz` module as a TypeScript pure function handling the combined divisibility-by-3-and-5 rule.

## Steering Document Compliance

- Source file: `src/fizzBuzz.ts` (camelCase) per structure.md
- Test file: `tests/fizzBuzz.test.ts` per structure.md
- TypeScript strict mode per tech.md
- Project infrastructure already set up by the `fizz` spec

## Atomic Task Requirements
- **File Scope**: Each task touches 1-2 files maximum
- **Single Purpose**: One testable outcome per task
- **Specific Files**: Exact file paths specified

## Tasks

- [x] 1. Implement `fizzBuzz` function in `src/fizzBuzz.ts`
  - File: `src/fizzBuzz.ts`
  - Declare module-level constants `FIZZ_DIVISOR = 3` and `BUZZ_DIVISOR = 5`
  - Implement exported function `fizzBuzz(n: number): string` — returns `"FizzBuzz"` if `n % FIZZ_DIVISOR === 0 && n % BUZZ_DIVISOR === 0`, otherwise `String(n)`
  - Add JSDoc comment describing the combined rule, its priority, and return contract
  - Purpose: Implement the FizzBuzz (combined) classification rule
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 3.1, 3.2, 3.3, 4.1, 4.2_
  - _Leverage: src/fizz.ts, src/buzz.ts (same structural pattern)_

- [x] 2. Write unit tests in `tests/fizzBuzz.test.ts`
  - File: `tests/fizzBuzz.test.ts`
  - Import `fizzBuzz` from `../src/fizzBuzz`
  - Write `describe('fizzBuzz', ...)` block with nested describes per requirement group
  - Req 1 tests: `fizzBuzz(15)`, `fizzBuzz(30)`, `fizzBuzz(45)`, `fizzBuzz(0)` all return `"FizzBuzz"`
  - Req 2 tests: `fizzBuzz(3)` → `"3"`, `fizzBuzz(5)` → `"5"`, `fizzBuzz(1)` → `"1"`
  - Req 3 tests: `fizzBuzz(-15)` → `"FizzBuzz"`, `fizzBuzz(-30)` → `"FizzBuzz"`, `fizzBuzz(-3)` → `"-3"`, `fizzBuzz(-5)` → `"-5"`
  - Purpose: Validate all acceptance criteria from requirements.md
  - _Requirements: 1.1–1.5, 2.1–2.6, 3.1–3.3_
  - _Leverage: src/fizzBuzz.ts, tests/fizz.test.ts (same test structure)_
