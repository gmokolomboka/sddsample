# Implementation Plan

## Task Overview

Implement the `fizz` module as a TypeScript pure function. This spec also bootstraps the project infrastructure (package.json, tsconfig, Jest config) required by all subsequent specs.

## Steering Document Compliance

- Source files go in `src/` with camelCase names per structure.md
- Test files go in `tests/` mirroring source per structure.md
- TypeScript strict mode per tech.md
- Jest + ts-jest for testing per tech.md

## Atomic Task Requirements
- **File Scope**: Each task touches 1-3 files maximum
- **Single Purpose**: One testable outcome per task
- **Specific Files**: Exact file paths specified

## Tasks

- [x] 1. Set up project infrastructure
  - Files: `package.json`, `tsconfig.json`, `jest.config.ts`
  - Create `package.json` with name `fizzbuzz`, `type: "module"`, devDependencies for `typescript`, `jest`, `ts-jest`, `@types/jest`, `@types/node`; add `test` script as `jest`
  - Create `tsconfig.json` with `strict: true`, `target: "ES2020"`, `module: "CommonJS"`, `rootDir: "src"`, `outDir: "dist"`, `esModuleInterop: true`
  - Create `jest.config.ts` configured to use `ts-jest` preset and find tests in `tests/**/*.test.ts`
  - Create empty `src/` and `tests/` directories
  - Purpose: Enable TypeScript compilation and Jest test execution for all modules
  - _Requirements: Non-Functional (Performance, Reliability)_

- [x] 2. Implement `fizz` function in `src/fizz.ts`
  - File: `src/fizz.ts`
  - Declare module-level constant `FIZZ_DIVISOR = 3`
  - Implement exported function `fizz(n: number): string` — returns `"Fizz"` if `n % FIZZ_DIVISOR === 0`, otherwise `String(n)`
  - Add JSDoc comment describing the rule and return contract
  - Purpose: Implement the Fizz classification rule
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2_

- [x] 3. Write unit tests in `tests/fizz.test.ts`
  - File: `tests/fizz.test.ts`
  - Import `fizz` from `../src/fizz`
  - Write `describe('fizz', ...)` block with nested describes per requirement group
  - Req 1 tests: `fizz(3)`, `fizz(6)`, `fizz(9)`, `fizz(0)` all return `"Fizz"`
  - Req 2 tests: `fizz(1)` → `"1"`, `fizz(2)` → `"2"`, `fizz(4)` → `"4"`
  - Req 3 tests: `fizz(-3)` → `"Fizz"`, `fizz(-6)` → `"Fizz"`, `fizz(-1)` → `"-1"`, `fizz(-2)` → `"-2"`
  - Purpose: Validate all acceptance criteria from requirements.md
  - _Requirements: 1.1–1.5, 2.1–2.4, 3.1–3.2_
  - _Leverage: src/fizz.ts_
