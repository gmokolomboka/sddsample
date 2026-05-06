# Implementation Plan

## Task Overview

Implement the `classify` orchestrator module that composes all four leaf rule functions into a single FizzBuzz classifier, and create the `src/index.ts` barrel that exposes the public API.

## Steering Document Compliance

- Source file: `src/classify.ts` — the only module in `src/` that imports from other `src/` modules, per structure.md
- Barrel file: `src/index.ts` re-exports all public functions per structure.md
- Test file: `tests/classify.test.ts` per structure.md
- Evaluation order explicitly documented via inline comments per structure.md

## Atomic Task Requirements
- **File Scope**: Each task touches 1-2 files maximum
- **Single Purpose**: One testable outcome per task
- **Specific Files**: Exact file paths specified

## Tasks

- [x] 1. Implement `classify` function in `src/classify.ts`
  - File: `src/classify.ts`
  - Import `fizzBuzz` from `./fizzBuzz`, `fizz` from `./fizz`, `buzz` from `./buzz`, `noFizzNoBuzz` from `./noFizzNoBuzz`
  - Implement exported function `classify(n: number): string` using `if / else if / else` chain in priority order: FizzBuzz → Fizz → Buzz → NoFizzNoBuzz
  - Add inline comment before each branch explaining the rule it applies (e.g., `// Priority 1: divisible by both 3 and 5`)
  - Add JSDoc comment describing the evaluation order
  - Purpose: Implement the orchestrated FizzBuzz classifier with correct priority chain
  - _Requirements: 1.1–1.5, 2.1–2.5, 3.1–3.5, 4.1–4.5_
  - _Leverage: src/fizzBuzz.ts, src/fizz.ts, src/buzz.ts, src/noFizzNoBuzz.ts_

- [x] 2. Create public barrel `src/index.ts`
  - File: `src/index.ts`
  - Re-export `fizz` from `./fizz`, `buzz` from `./buzz`, `fizzBuzz` from `./fizzBuzz`, `noFizzNoBuzz` from `./noFizzNoBuzz`, `classify` from `./classify`
  - Purpose: Provide a single import entry point for consumers of the library
  - _Requirements: Non-Functional (Usability)_
  - _Leverage: src/fizz.ts, src/buzz.ts, src/fizzBuzz.ts, src/noFizzNoBuzz.ts, src/classify.ts_

- [x] 3. Write unit tests in `tests/classify.test.ts`
  - File: `tests/classify.test.ts`
  - Import `classify` from `../src/classify`
  - Write `describe('classify', ...)` with one nested `describe` per evaluation branch
  - FizzBuzz branch: `classify(15)` → `"FizzBuzz"`, `classify(30)` → `"FizzBuzz"`, `classify(0)` → `"FizzBuzz"`, `classify(-15)` → `"FizzBuzz"`
  - Fizz branch: `classify(3)` → `"Fizz"`, `classify(6)` → `"Fizz"`, `classify(-3)` → `"Fizz"`
  - Buzz branch: `classify(5)` → `"Buzz"`, `classify(10)` → `"Buzz"`, `classify(-5)` → `"Buzz"`
  - NoFizzNoBuzz branch: `classify(1)` → `"1"`, `classify(7)` → `"7"`, `classify(-1)` → `"-1"`
  - Purpose: Validate evaluation order, short-circuit semantics, and all four branches
  - _Requirements: 1.1–1.5, 2.1–2.5, 3.1–3.5, 4.1–4.5_
  - _Leverage: src/classify.ts_
