# Architecture

This document describes the design decisions, module structure, and architectural patterns of the FizzBuzz TypeScript library.

---

## Table of Contents

- [Design Goals](#design-goals)
- [Module Structure](#module-structure)
- [Dependency Graph](#dependency-graph)
- [Classification Flow](#classification-flow)
- [Pure Functional Pattern](#pure-functional-pattern)
- [Priority & Short-Circuit Evaluation](#priority--short-circuit-evaluation)
- [Barrel Export Pattern](#barrel-export-pattern)
- [Test Architecture](#test-architecture)
- [Build Pipeline](#build-pipeline)
- [Constraints](#constraints)

---

## Design Goals

1. **One responsibility per module** — each file implements exactly one rule.
2. **No cross-rule dependencies in leaf modules** — `fizz`, `buzz`, `fizzBuzz`, and `noFizzNoBuzz` are independent of each other.
3. **Determinism** — identical inputs always produce identical outputs.
4. **Zero runtime dependencies** — the library ships with no third-party runtime packages.
5. **Full spec traceability** — every function maps to a spec in `.claude/specs/`.

---

## Module Structure

```
src/
├── fizz.ts          Leaf rule — divisibility by 3
├── buzz.ts          Leaf rule — divisibility by 5
├── fizzBuzz.ts      Leaf rule — divisibility by both 3 and 5
├── noFizzNoBuzz.ts  Leaf rule — unconditional fallback
├── classify.ts      Orchestrator — composes all four leaf rules
└── index.ts         Barrel export — public API surface
```

Each leaf rule (`fizz`, `buzz`, `fizzBuzz`, `noFizzNoBuzz`) is a self-contained module that:
- Declares a named constant for its divisor(s)
- Exports a single pure function
- Has no imports from other project files

`classify.ts` is the only module that imports from other project files. It is the sole orchestrator.

`index.ts` re-exports all five functions and is the only file consumers should import from.

---

## Dependency Graph

```
index.ts
├── fizz.ts           (no internal imports)
├── buzz.ts           (no internal imports)
├── fizzBuzz.ts       (no internal imports)
├── noFizzNoBuzz.ts   (no internal imports)
└── classify.ts
    ├── fizz.ts
    ├── buzz.ts
    ├── fizzBuzz.ts
    └── noFizzNoBuzz.ts
```

Leaf modules have zero internal dependencies. The dependency flow is strictly one-directional: `classify` → leaf modules. There are no circular dependencies.

---

## Classification Flow

```
Input: integer n
         │
         ▼
  n % 3 === 0 AND n % 5 === 0 ?
  ├── YES → fizzBuzz(n) → "FizzBuzz"  ◄ Priority 1
  └── NO
         │
         ▼
  n % 3 === 0 ?
  ├── YES → fizz(n) → "Fizz"          ◄ Priority 2
  └── NO
         │
         ▼
  n % 5 === 0 ?
  ├── YES → buzz(n) → "Buzz"          ◄ Priority 3
  └── NO
         │
         ▼
  noFizzNoBuzz(n) → String(n)         ◄ Priority 4 (fallback)
```

Every path through the classifier terminates with exactly one string output.

---

## Pure Functional Pattern

All five exported functions are pure functions:

- **No side effects** — no I/O, no logging, no mutation of external state.
- **No shared state** — no module-level mutable variables.
- **Referential transparency** — a call can be replaced by its return value without changing program behaviour.

Consequences of this design:

| Property | Benefit |
|----------|---------|
| Testability | Each function is testable in isolation without mocks or setup |
| Composability | Functions can be freely combined |
| Predictability | No hidden state can affect output |
| Performance | O(1) time, O(1) space — at most 3 modulo operations per classification |

---

## Priority & Short-Circuit Evaluation

`classify` uses sequential `if` statements with early returns. This guarantees:

1. The FizzBuzz check is always evaluated first.
2. The Fizz check is reached only if the FizzBuzz check fails.
3. The Buzz check is reached only if both previous checks fail.
4. The fallback is reached only if all three checks fail.

No combination of inputs can trigger more than one return statement. This eliminates any ambiguity about which rule wins when multiple conditions are true (e.g. multiples of 15).

---

## Barrel Export Pattern

`src/index.ts` re-exports all functions as named exports:

```typescript
export { fizz }          from './fizz';
export { buzz }          from './buzz';
export { fizzBuzz }      from './fizzBuzz';
export { noFizzNoBuzz }  from './noFizzNoBuzz';
export { classify }      from './classify';
```

Benefits:

- Consumers import from a single entry point (`./src/index` or `./dist/index`).
- Internal file organisation can change without breaking the public API.
- Tree-shaking tools can still eliminate unused functions because the exports are named.

---

## Test Architecture

Test files mirror the source structure:

```
tests/
├── fizz.test.ts           mirrors src/fizz.ts
├── buzz.test.ts           mirrors src/buzz.ts
├── fizzBuzz.test.ts       mirrors src/fizzBuzz.ts
├── noFizzNoBuzz.test.ts   mirrors src/noFizzNoBuzz.ts
└── classify.test.ts       mirrors src/classify.ts
```

Each test file follows the pattern:

```
describe('<functionName>')
  describe('<requirement group>')
    it('<acceptance criterion>')   ← one test per criterion
```

**Coverage strategy:**

| Scenario | Coverage |
|----------|----------|
| Positive multiples of the divisor | Tested |
| Positive non-multiples | Tested |
| Zero | Tested as a special case |
| Negative multiples | Tested |
| Negative non-multiples | Tested |

Total: **54 tests** across 5 suites, all passing.

---

## Build Pipeline

```
TypeScript source (src/*.ts)
        │
        │  tsc (tsconfig.json)
        ▼
Compiled output (dist/*.js + dist/*.d.ts)
```

**tsconfig.json highlights:**

| Option | Value | Reason |
|--------|-------|--------|
| `strict` | `true` | Maximum static type safety |
| `target` | `ES2020` | Modern syntax, Node.js LTS compatible |
| `module` | `CommonJS` | Required for Jest + ts-jest |
| `rootDir` | `src` | Keeps dist/ clean |
| `outDir` | `dist` | Separates source from output |

Tests are excluded from compilation (`"exclude": ["tests"]`). They are run directly via `ts-jest`, which transpiles on the fly.

---

## Constraints

| Constraint | Rationale |
|------------|-----------|
| Integer-only input | FizzBuzz is defined for integers; no float handling is implemented |
| No runtime dependencies | Keeps the library portable and dependency-free |
| CommonJS module format | Required for Jest compatibility with the current configuration |
| Maximum 2 nesting levels | Keeps functions readable and avoids deep conditional trees |
| Max ~50 lines per file | Enforces single-responsibility and discourages feature creep |
