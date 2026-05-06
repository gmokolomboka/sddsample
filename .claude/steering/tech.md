# Technology Stack

## Project Type

A **TypeScript library / reusable module** — a collection of pure functions that classify integers according to the FizzBuzz rules. No runtime server, UI, or CLI is required; the library is designed to be imported and called by other code.

## Core Technologies

### Primary Language(s)
- **Language**: TypeScript (strict mode)
- **Runtime**: Node.js (LTS)
- **Package manager**: npm

### Key Dependencies / Libraries
- **TypeScript**: Strongly-typed superset of JavaScript; provides type safety for function signatures
- **Jest**: Unit testing framework; used to validate all acceptance criteria from the specs
- **ts-jest**: TypeScript preprocessor for Jest; allows tests to be written in TypeScript directly

### Application Architecture

Pure functional architecture. Each FizzBuzz rule is implemented as a **pure function** with no side effects, no shared state, and no I/O. The orchestrator composes these functions using short-circuit conditional logic.

```
fizz(n)          → "Fizz" | string(n)
buzz(n)          → "Buzz" | string(n)
fizzBuzz(n)      → "FizzBuzz" | string(n)
noFizzNoBuzz(n)  → string(n)
classify(n)      → delegates to the above in priority order
```

### Data Storage
- None. All functions are stateless; no persistence layer is needed.

### External Integrations
- None. The library has zero runtime dependencies.

## Development Environment

### Build & Development Tools
- **Build system**: `tsc` (TypeScript compiler) for type checking and compilation
- **Package management**: npm with `package.json`
- **Development workflow**: `npm test` runs Jest in watch mode during development

### Code Quality Tools
- **Static analysis**: TypeScript strict mode (`"strict": true` in `tsconfig.json`)
- **Formatting**: Prettier with default settings
- **Testing framework**: Jest with `ts-jest`
- **Coverage**: Jest built-in coverage (`--coverage` flag), targeting 100%

### Version Control
- **VCS**: Git
- **Branching strategy**: Trunk-based (all work on `main`, feature branches per spec task)

## Technical Requirements & Constraints

### Performance Requirements
- All classification functions SHALL execute in O(1) time
- No more than 3 divisibility checks per call to the classifier (short-circuit evaluation)

### Compatibility Requirements
- **Node.js**: LTS version (≥ 18)
- **TypeScript**: ≥ 5.0
- **Module format**: ES Modules (`"module": "ESNext"`) with CommonJS interop via `tsconfig`

### Security & Compliance
- All functions accept only `number` (integer) inputs; TypeScript types enforce this at compile time
- No external network calls, file I/O, or environment variable access

## Technical Decisions & Rationale

### Decision Log
1. **Pure functions over classes**: FizzBuzz rules are simple predicates — classes add unnecessary complexity with no benefit
2. **TypeScript over plain JavaScript**: Type annotations serve as machine-checked documentation and align with spec contracts
3. **Jest over Vitest**: Jest is more widely adopted and familiar; no build-time advantage significant enough to prefer Vitest for this scope
4. **No runtime dependencies**: The library should be zero-dependency to maximise portability and trustworthiness

## Known Limitations
- Integer-only input: floating-point or non-numeric inputs are not validated at runtime (TypeScript types handle this at compile time only)
- No range/batch API in the initial implementation — each number is classified individually
