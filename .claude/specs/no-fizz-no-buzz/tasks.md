# Implementation Plan

## Task Overview

Implement the `noFizzNoBuzz` module — the fallback default rule of the FizzBuzz classifier. The function is a simple integer-to-string conversion with no conditional logic.

## Steering Document Compliance

- Source file: `src/noFizzNoBuzz.ts` (camelCase) per structure.md
- Test file: `tests/noFizzNoBuzz.test.ts` per structure.md
- TypeScript strict mode per tech.md
- Project infrastructure already set up by the `fizz` spec

## Atomic Task Requirements
- **File Scope**: Each task touches 1-2 files maximum
- **Single Purpose**: One testable outcome per task
- **Specific Files**: Exact file paths specified

## Tasks

- [x] 1. Implement `noFizzNoBuzz` function in `src/noFizzNoBuzz.ts`
  - File: `src/noFizzNoBuzz.ts`
  - Implement exported function `noFizzNoBuzz(n: number): string` — returns `String(n)` unconditionally
  - Add JSDoc comment explaining this is the fallback rule, called only when no other FizzBuzz rule applies, and that the orchestrator (`classify`) is responsible for the guard condition
  - Purpose: Implement the NoFizzNoBuzz fallback rule
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 3.1, 3.2, 3.3, 3.4, 4.1, 4.3_
  - _Leverage: src/fizz.ts, src/buzz.ts (same structural pattern)_

- [x] 2. Write unit tests in `tests/noFizzNoBuzz.test.ts`
  - File: `tests/noFizzNoBuzz.test.ts`
  - Import `noFizzNoBuzz` from `../src/noFizzNoBuzz`
  - Write `describe('noFizzNoBuzz', ...)` block with nested describes per requirement group
  - Req 1 tests: `noFizzNoBuzz(1)` → `"1"`, `noFizzNoBuzz(2)` → `"2"`, `noFizzNoBuzz(4)` → `"4"`, `noFizzNoBuzz(7)` → `"7"`, `noFizzNoBuzz(11)` → `"11"`
  - Req 3 tests: `noFizzNoBuzz(-1)` → `"-1"`, `noFizzNoBuzz(-2)` → `"-2"`, `noFizzNoBuzz(-4)` → `"-4"`
  - Purpose: Validate all acceptance criteria from requirements.md
  - _Requirements: 1.1–1.6, 3.1–3.4_
  - _Leverage: src/noFizzNoBuzz.ts, tests/fizz.test.ts (same test structure)_
