# Design Document

## Overview

The `buzz` module is a single pure function that classifies an integer according to the Buzz rule: return `"Buzz"` if divisible by 5, otherwise return the integer as a string. It is implemented as a TypeScript module at `src/buzz.ts` with no dependencies. It is the symmetric counterpart of `src/fizz.ts`.

## Steering Document Alignment

### Technical Standards (tech.md)
- Implemented in TypeScript strict mode as a pure function with no side effects
- No runtime dependencies
- Tested with Jest + ts-jest; targeting 100% line and branch coverage
- O(1) performance via a single modulo check

### Project Structure (structure.md)
- Source file: `src/buzz.ts` — single-function module, camelCase filename
- Test file: `tests/buzz.test.ts` — mirrors source, one `it()` per acceptance criterion
- Exported from `src/index.ts` barrel

## Code Reuse Analysis

### Existing Components to Leverage
- **`src/fizz.ts`** pattern: `buzz.ts` follows the exact same structure — named constant, single modulo check, return `"Buzz"` or `String(n)`. The fizz module serves as the implementation template.

### Integration Points
- **`src/index.ts`**: `buzz` will be re-exported from the barrel file
- **`src/classify.ts`** (future): the orchestrator will import and call `buzz` as part of the evaluation chain

## Architecture

Single exported function with one-level conditional: check divisibility by 5, return the appropriate string.

```mermaid
graph TD
    A[Input: n: number] --> B{n % 5 === 0?}
    B -- Yes --> C[Return "Buzz"]
    B -- No --> D[Return String n]
```

## Components and Interfaces

### Component: `buzz`
- **Purpose:** Classify an integer according to the Buzz rule
- **File:** `src/buzz.ts`
- **Interface:**
  ```typescript
  export function buzz(n: number): string
  ```
- **Dependencies:** None
- **Reuses:** Follows the same pattern as `src/fizz.ts`

### Constant: `BUZZ_DIVISOR`
- **Purpose:** Encapsulate the magic number `5` for readability
- **File:** `src/buzz.ts` (module-level constant, not exported)
  ```typescript
  const BUZZ_DIVISOR = 5
  ```

## Data Models

No data models required. Operates on a single primitive `number` input and returns a primitive `string`.

## Error Handling

### Error Scenarios

1. **Non-integer number (e.g., `2.5`):**
   - **Handling:** Outside scope per requirements. TypeScript types prevent non-`number` inputs at compile time.
   - **User Impact:** Callers are responsible for passing integers.

2. **Very large integers:**
   - **Handling:** JavaScript `%` operator works correctly for all safe integers.
   - **User Impact:** None.

## Testing Strategy

### Unit Testing
- Test file: `tests/buzz.test.ts`
- Each `it()` maps to one acceptance criterion from `requirements.md`

```typescript
describe('buzz', () => {
  describe('Requirement 1 — Buzz output for multiples of 5', () => {
    it('returns "Buzz" for any multiple of 5', () => { ... })
    it('returns "Buzz" for 5', () => { ... })
    it('returns "Buzz" for 10', () => { ... })
    it('returns "Buzz" for 25', () => { ... })
    it('returns "Buzz" for 0', () => { ... })
  })

  describe('Requirement 2 — Passthrough for non-multiples of 5', () => {
    it('returns "1" for 1', () => { ... })
    it('returns "3" for 3', () => { ... })
    it('returns "7" for 7', () => { ... })
  })

  describe('Requirement 3 — Negative integers', () => {
    it('returns "Buzz" for -5', () => { ... })
    it('returns "Buzz" for -10', () => { ... })
    it('returns "-1" for -1', () => { ... })
    it('returns "-3" for -3', () => { ... })
  })
})
```

### Integration Testing
Not applicable — `buzz` has no dependencies. Integration is tested at the `classify` level.

### End-to-End Testing
Not applicable at this module level.
