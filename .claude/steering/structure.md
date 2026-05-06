# Project Structure

## Directory Organization

```
project-root/
├── src/                        # TypeScript source code
│   ├── fizz.ts                 # Fizz rule: divisible by 3
│   ├── buzz.ts                 # Buzz rule: divisible by 5
│   ├── fizzBuzz.ts             # FizzBuzz rule: divisible by both 3 and 5
│   ├── noFizzNoBuzz.ts         # Default rule: divisible by neither
│   ├── classify.ts             # Orchestrator: composes all four rules
│   └── index.ts                # Public barrel export
├── tests/                      # Jest test files (mirrors src/ structure)
│   ├── fizz.test.ts
│   ├── buzz.test.ts
│   ├── fizzBuzz.test.ts
│   ├── noFizzNoBuzz.test.ts
│   └── classify.test.ts
├── .claude/                    # Spec-driven workflow infrastructure
│   ├── specs/                  # Feature specifications
│   ├── steering/               # This directory — persistent project context
│   ├── templates/              # Document templates
│   ├── agents/                 # Validation agents
│   └── commands/               # Workflow slash commands
├── package.json
├── tsconfig.json
└── jest.config.ts
```

## Naming Conventions

### Files
- **Source modules**: `camelCase.ts` (e.g., `fizzBuzz.ts`, `noFizzNoBuzz.ts`)
- **Test files**: `[moduleName].test.ts` (e.g., `fizzBuzz.test.ts`)
- **Spec directories**: `kebab-case` (e.g., `fizz-buzz/`, `no-fizz-no-buzz/`) — matches `ia-speckit` convention
- **Spec documents**: `requirements.md`, `design.md`, `tasks.md`

### Code
- **Functions**: `camelCase` (e.g., `fizz`, `fizzBuzz`, `noFizzNoBuzz`, `classify`)
- **Types / interfaces**: `PascalCase` (e.g., `ClassificationResult`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `FIZZ_DIVISOR = 3`)
- **Variables**: `camelCase`

## Import Patterns

### Import Order (enforced by Prettier/ESLint if configured)
1. Node built-in modules
2. External npm dependencies
3. Internal project modules (absolute paths from `src/`)
4. Relative imports within the same directory

### Module Organization
- Each rule is a **single-function module** with one default export and one named export
- The `index.ts` barrel re-exports all public functions for convenient import:
  ```typescript
  export { fizz } from './fizz'
  export { buzz } from './buzz'
  export { fizzBuzz } from './fizzBuzz'
  export { noFizzNoBuzz } from './noFizzNoBuzz'
  export { classify } from './classify'
  ```

## Code Structure Patterns

### Module / Function Organization (per source file)
```
1. Imports (if any)
2. Constants (divisors, magic numbers)
3. Main exported function with JSDoc
4. Helper functions (if needed)
```

### Function Signature Pattern
All classification functions follow the same contract:
```typescript
/**
 * [Description of the rule]
 * @param n - The integer to classify
 * @returns "Fizz" | "Buzz" | "FizzBuzz" | string representation of n
 */
export function ruleName(n: number): string { ... }
```

### Test File Organization (per test file)
```
1. Import the function under test
2. describe('[functionName]', () => {
3.   describe('[requirement group]', () => {
4.     it('[acceptance criterion]', () => { ... })
5.   })
6. })
```

Each `it()` test maps directly to one acceptance criterion from the spec's `requirements.md`.

## Code Organization Principles

1. **One rule per file**: Each classification function lives in its own `src/*.ts` file
2. **Tests mirror source**: `tests/fizz.test.ts` tests only `src/fizz.ts`
3. **No cross-rule dependencies in leaf modules**: `fizz.ts`, `buzz.ts`, `fizzBuzz.ts`, and `noFizzNoBuzz.ts` do NOT import each other — only `classify.ts` imports from them
4. **Pure functions only**: No class state, no global mutation, no I/O in `src/`

## Module Boundaries

- **Leaf rules** (`fizz`, `buzz`, `fizzBuzz`, `noFizzNoBuzz`): Depend on nothing internal
- **Orchestrator** (`classify`): Depends on all four leaf rules; implements the priority chain
- **Public API** (`index.ts`): Re-exports everything; consumers import from this barrel only

## Code Size Guidelines
- **File size**: < 50 lines per source file (these are simple pure functions)
- **Function size**: < 10 lines per function
- **Nesting depth**: Maximum 2 levels of conditionals

## Documentation Standards
- All exported functions must have a JSDoc comment describing the rule and the return contract
- Complex conditional logic (the priority chain in `classify.ts`) must include an inline comment explaining the evaluation order
- Each spec document cross-references the source file it specifies
