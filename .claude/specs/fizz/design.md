# Design Document

## Overview

The `fizz` module is a single pure function that classifies an integer according to the Fizz rule: return `"Fizz"` if divisible by 3, otherwise return the integer as a string. It is implemented as a TypeScript module at `src/fizz.ts` with no dependencies.

## Steering Document Alignment

### Technical Standards (tech.md)
- Implemented in TypeScript strict mode as a pure function with no side effects
- No runtime dependencies
- Tested with Jest + ts-jest; targeting 100% line and branch coverage
- O(1) performance via a single modulo check

### Project Structure (structure.md)
- Source file: `src/fizz.ts` — single-function module, camelCase filename
- Test file: `tests/fizz.test.ts` — mirrors source, one `it()` per acceptance criterion
- Exported from `src/index.ts` barrel

## Code Reuse Analysis

No existing source code exists yet. This is the first module to be implemented.

### Existing Components to Leverage
- None at this stage; `fizz` is the first leaf module

### Integration Points
- **`src/index.ts`**: `fizz` will be re-exported from the barrel file
- **`src/classify.ts`** (future): the orchestrator will import and call `fizz` as part of the evaluation chain

## Architecture

The module exposes a single exported function. The logic is a one-level conditional: check divisibility, return the appropriate string.

```mermaid
graph TD
    A[Input: n: number] --> B{n % 3 === 0?}
    B -- Yes --> C[Return "Fizz"]
    B -- No --> D[Return String n]
```

## Components and Interfaces

### Component: `fizz`
- **Purpose:** Classify an integer according to the Fizz rule
- **File:** `src/fizz.ts`
- **Interface:**
  ```typescript
  export function fizz(n: number): string
  ```
- **Dependencies:** None
- **Reuses:** Nothing (first module)

### Constant: `FIZZ_DIVISOR`
- **Purpose:** Encapsulate the magic number `3` for readability and easy future change
- **File:** `src/fizz.ts` (module-level constant, not exported)
  ```typescript
  const FIZZ_DIVISOR = 3
  ```

## Data Models

No data models are required. The function operates on a single primitive input (`number`) and returns a primitive output (`string`).

## Error Handling

### Error Scenarios

1. **Non-integer number (e.g., `1.5`):**
   - **Handling:** Outside the scope of this module per requirements. TypeScript's type system prevents non-`number` inputs at compile time. Floating-point inputs are not guarded at runtime (by design).
   - **User Impact:** Undefined behaviour for non-integer numbers — callers are responsible for passing integers.

2. **Very large integers (e.g., `Number.MAX_SAFE_INTEGER`):**
   - **Handling:** JavaScript's `%` operator works correctly for all safe integers; no special handling needed.
   - **User Impact:** None.

## Testing Strategy

### Unit Testing
- Test file: `tests/fizz.test.ts`
- Each `it()` block maps directly to one acceptance criterion from `requirements.md`
- Organised in `describe` blocks matching the requirement groups

```typescript
describe('fizz', () => {
  describe('Requirement 1 — Fizz output for multiples of 3', () => {
    it('returns "Fizz" for any multiple of 3', () => { ... })
    it('returns "Fizz" for 3', () => { ... })
    it('returns "Fizz" for 6', () => { ... })
    it('returns "Fizz" for 9', () => { ... })
    it('returns "Fizz" for 0', () => { ... })
  })

  describe('Requirement 2 — Passthrough for non-multiples of 3', () => {
    it('returns "1" for 1', () => { ... })
    it('returns "2" for 2', () => { ... })
    it('returns "4" for 4', () => { ... })
  })

  describe('Requirement 3 — Negative integers', () => {
    it('returns "Fizz" for -3', () => { ... })
    it('returns "Fizz" for -6', () => { ... })
    it('returns "-1" for -1', () => { ... })
    it('returns "-2" for -2', () => { ... })
  })
})
```

### Integration Testing
Not applicable — `fizz` has no dependencies. Integration is tested at the `classify` level.

### End-to-End Testing
Not applicable at this module level.
