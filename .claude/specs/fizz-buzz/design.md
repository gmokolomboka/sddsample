# Design Document

## Overview

The `fizzBuzz` module is a single pure function that classifies an integer according to the FizzBuzz rule: return `"FizzBuzz"` if divisible by **both** 3 and 5, otherwise return the integer as a string. It is the highest-priority rule and is implemented at `src/fizzBuzz.ts` with no dependencies.

## Steering Document Alignment

### Technical Standards (tech.md)
- Implemented in TypeScript strict mode as a pure function with no side effects
- No runtime dependencies
- Tested with Jest + ts-jest; targeting 100% line and branch coverage
- O(1) performance via two combined modulo checks

### Project Structure (structure.md)
- Source file: `src/fizzBuzz.ts` — single-function module, camelCase filename
- Test file: `tests/fizzBuzz.test.ts` — mirrors source, one `it()` per acceptance criterion
- Exported from `src/index.ts` barrel

## Code Reuse Analysis

### Existing Components to Leverage
- **`src/fizz.ts`** and **`src/buzz.ts`** patterns: `fizzBuzz.ts` follows the same single-function module structure with a named constant and a conditional return. The divisor constants from those modules inform the constants used here.

### Integration Points
- **`src/index.ts`**: `fizzBuzz` will be re-exported from the barrel file
- **`src/classify.ts`** (future): the orchestrator calls `fizzBuzz` **first** in the evaluation chain, before fizz and buzz

## Architecture

Single exported function. The condition requires both `n % 3 === 0` and `n % 5 === 0`. Equivalently, `n % 15 === 0` — but using both individual checks is preferred for clarity and alignment with the rule's semantic definition.

```mermaid
graph TD
    A[Input: n: number] --> B{n % 3 === 0 AND n % 5 === 0?}
    B -- Yes --> C[Return "FizzBuzz"]
    B -- No --> D[Return String n]
```

## Components and Interfaces

### Component: `fizzBuzz`
- **Purpose:** Classify an integer according to the combined FizzBuzz rule
- **File:** `src/fizzBuzz.ts`
- **Interface:**
  ```typescript
  export function fizzBuzz(n: number): string
  ```
- **Dependencies:** None
- **Reuses:** Same module pattern as `fizz.ts` and `buzz.ts`

### Constants
```typescript
const FIZZ_DIVISOR = 3   // not exported
const BUZZ_DIVISOR = 5   // not exported
```

## Data Models

No data models required. Primitive `number` input, primitive `string` output.

## Error Handling

### Error Scenarios

1. **Non-integer number:** Outside scope; TypeScript compile-time type safety handles this.
2. **Very large integers:** JavaScript `%` operator works correctly for all safe integers.

## Testing Strategy

### Unit Testing
- Test file: `tests/fizzBuzz.test.ts`

```typescript
describe('fizzBuzz', () => {
  describe('Requirement 1 — FizzBuzz output for multiples of both 3 and 5', () => {
    it('returns "FizzBuzz" for any multiple of 15', () => { ... })
    it('returns "FizzBuzz" for 15', () => { ... })
    it('returns "FizzBuzz" for 30', () => { ... })
    it('returns "FizzBuzz" for 45', () => { ... })
    it('returns "FizzBuzz" for 0', () => { ... })
  })

  describe('Requirement 2 — Passthrough for partial or no match', () => {
    it('returns "3" for 3 (divisible by 3 only)', () => { ... })
    it('returns "5" for 5 (divisible by 5 only)', () => { ... })
    it('returns "1" for 1 (neither)', () => { ... })
  })

  describe('Requirement 3 — Negative integers', () => {
    it('returns "FizzBuzz" for -15', () => { ... })
    it('returns "FizzBuzz" for -30', () => { ... })
    it('returns "-3" for -3', () => { ... })
    it('returns "-5" for -5', () => { ... })
  })
})
```

### Integration Testing
Not applicable at this module level. Integration tested at `classify` level.

### End-to-End Testing
Not applicable at this module level.
