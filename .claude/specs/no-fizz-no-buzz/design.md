# Design Document

## Overview

The `noFizzNoBuzz` module is the fallback/default rule of the FizzBuzz classifier: it converts any integer to its string representation. As the lowest-priority rule, it is only ever called by the orchestrator after all other rules (FizzBuzz, Fizz, Buzz) have failed to match. The function itself is a simple `String(n)` conversion — it contains no conditional logic because the orchestrator is responsible for the guard.

## Steering Document Alignment

### Technical Standards (tech.md)
- Implemented in TypeScript strict mode as a pure function with no side effects
- No runtime dependencies
- Tested with Jest + ts-jest; targeting 100% line and branch coverage
- O(1) performance via a single string conversion

### Project Structure (structure.md)
- Source file: `src/noFizzNoBuzz.ts` — single-function module, camelCase filename
- Test file: `tests/noFizzNoBuzz.test.ts` — mirrors source, one `it()` per acceptance criterion
- Exported from `src/index.ts` barrel

## Code Reuse Analysis

### Existing Components to Leverage
- **`src/fizz.ts`**, **`src/buzz.ts`**, **`src/fizzBuzz.ts`** patterns: follows the same single-function module structure.

### Integration Points
- **`src/index.ts`**: `noFizzNoBuzz` will be re-exported from the barrel file
- **`src/classify.ts`** (future): the orchestrator calls `noFizzNoBuzz` **last** as the fallback, after FizzBuzz, Fizz, and Buzz checks all fail

## Architecture

The function is unconditional: it always returns `String(n)`. No divisibility check is needed because the orchestrator guarantees this function is only called when no other rule applies.

```mermaid
graph TD
    A[Input: n: number] --> B[Return String n]
```

## Components and Interfaces

### Component: `noFizzNoBuzz`
- **Purpose:** Convert an integer to its string representation (fallback rule)
- **File:** `src/noFizzNoBuzz.ts`
- **Interface:**
  ```typescript
  export function noFizzNoBuzz(n: number): string
  ```
- **Dependencies:** None
- **Reuses:** Same module pattern as other rule modules

## Data Models

No data models required. Primitive `number` input, primitive `string` output.

## Error Handling

### Error Scenarios

1. **Non-integer number:** Outside scope; TypeScript type system handles this at compile time.
2. **Very large integers:** `String()` handles all JavaScript numbers safely.

## Testing Strategy

### Unit Testing
- Test file: `tests/noFizzNoBuzz.test.ts`
- Tests verify string conversion for numbers not divisible by 3 or 5, and confirm behaviour with negatives

```typescript
describe('noFizzNoBuzz', () => {
  describe('Requirement 1 — Return number as string for non-multiples of 3 or 5', () => {
    it('returns "1" for 1', () => { ... })
    it('returns "2" for 2', () => { ... })
    it('returns "4" for 4', () => { ... })
    it('returns "7" for 7', () => { ... })
    it('returns "11" for 11', () => { ... })
  })

  describe('Requirement 3 — Negative integers', () => {
    it('returns "-1" for -1', () => { ... })
    it('returns "-2" for -2', () => { ... })
    it('returns "-4" for -4', () => { ... })
  })
})
```

### Integration Testing
Not applicable at this module level. Integration tested at `classify` level.

### End-to-End Testing
Not applicable at this module level.
