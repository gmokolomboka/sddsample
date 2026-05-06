# Design Document

## Overview

The `classify` module is the orchestrator for the full FizzBuzz classifier. It composes all four leaf rule functions (`fizzBuzz`, `fizz`, `buzz`, `noFizzNoBuzz`) into a single function that evaluates them in the correct priority order using short-circuit conditional logic. It is implemented at `src/classify.ts`.

## Steering Document Alignment

### Technical Standards (tech.md)
- Implemented in TypeScript strict mode as a pure function
- Depends only on the four internal leaf rule modules — no external runtime dependencies
- Tested with Jest + ts-jest; targeting 100% branch coverage across all four evaluation paths
- O(1) time; at most 3 divisibility checks per call (short-circuit evaluation)

### Project Structure (structure.md)
- Source file: `src/classify.ts` — the only internal module that imports from other `src/` modules
- Test file: `tests/classify.test.ts` — tests all four evaluation branches
- Exported from `src/index.ts` barrel
- Evaluation order explicitly documented via inline comments per structure.md conventions

## Code Reuse Analysis

### Existing Components to Leverage
- **`src/fizzBuzz.ts`**: Called first — handles multiples of both 3 and 5
- **`src/fizz.ts`**: Called second — handles multiples of 3 only
- **`src/buzz.ts`**: Called third — handles multiples of 5 only
- **`src/noFizzNoBuzz.ts`**: Called last — fallback for all other integers

### Integration Points
- **`src/index.ts`**: `classify` will be re-exported from the barrel as the primary entry point for consumers
- All four leaf modules are consumed exclusively through `classify`

## Architecture

The function uses a cascading `if / else if / else` chain. Each branch calls the corresponding leaf function. Short-circuit semantics are guaranteed by the `if/else if` structure — only one branch executes per input.

```mermaid
graph TD
    A[Input: n: number] --> B{n % 3 === 0 AND n % 5 === 0?}
    B -- Yes --> C[Return fizzBuzz n → FizzBuzz]
    B -- No --> D{n % 3 === 0?}
    D -- Yes --> E[Return fizz n → Fizz]
    D -- No --> F{n % 5 === 0?}
    F -- Yes --> G[Return buzz n → Buzz]
    F -- No --> H[Return noFizzNoBuzz n → String n]
```

## Components and Interfaces

### Component: `classify`
- **Purpose:** Compose all four FizzBuzz rules into a single classifier with correct evaluation order
- **File:** `src/classify.ts`
- **Interface:**
  ```typescript
  export function classify(n: number): string
  ```
- **Dependencies:** `fizzBuzz`, `fizz`, `buzz`, `noFizzNoBuzz` from their respective modules
- **Reuses:** All four leaf rule modules

### Implementation sketch
```typescript
import { fizzBuzz } from './fizzBuzz'
import { fizz } from './fizz'
import { buzz } from './buzz'
import { noFizzNoBuzz } from './noFizzNoBuzz'

export function classify(n: number): string {
  // Priority 1: divisible by both 3 and 5
  if (n % 3 === 0 && n % 5 === 0) return fizzBuzz(n)
  // Priority 2: divisible by 3 only
  if (n % 3 === 0) return fizz(n)
  // Priority 3: divisible by 5 only
  if (n % 5 === 0) return buzz(n)
  // Priority 4: fallback
  return noFizzNoBuzz(n)
}
```

## Data Models

No data models required. Primitive `number` input, primitive `string` output.

## Error Handling

### Error Scenarios

1. **Non-integer number:** TypeScript compile-time type safety; out of scope at runtime.
2. **Any integer (including edge cases):** All integers are handled by the exhaustive `if/else if/else` chain — no integer can fall through unclassified.

## Testing Strategy

### Unit Testing
- Test file: `tests/classify.test.ts`
- One `describe` block per evaluation branch, with representative integers for each

```typescript
describe('classify', () => {
  describe('FizzBuzz branch — multiples of both 3 and 5', () => {
    it('returns "FizzBuzz" for 15', () => { ... })
    it('returns "FizzBuzz" for 30', () => { ... })
    it('returns "FizzBuzz" for 0', () => { ... })
    it('returns "FizzBuzz" for -15', () => { ... })
  })

  describe('Fizz branch — multiples of 3 only', () => {
    it('returns "Fizz" for 3', () => { ... })
    it('returns "Fizz" for 6', () => { ... })
    it('returns "Fizz" for -3', () => { ... })
  })

  describe('Buzz branch — multiples of 5 only', () => {
    it('returns "Buzz" for 5', () => { ... })
    it('returns "Buzz" for 10', () => { ... })
    it('returns "Buzz" for -5', () => { ... })
  })

  describe('NoFizzNoBuzz branch — fallback', () => {
    it('returns "1" for 1', () => { ... })
    it('returns "7" for 7', () => { ... })
    it('returns "-1" for -1', () => { ... })
  })
})
```

### Integration Testing
This module **is** the integration point. Its tests implicitly verify that all four leaf functions are called correctly and that the priority chain is respected.

### End-to-End Testing
Not applicable — no UI, CLI, or I/O layer exists.
