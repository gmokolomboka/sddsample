# Contributing Guide

This document covers everything needed to develop, test, and extend the FizzBuzz TypeScript library.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Project Layout](#project-layout)
- [Development Workflow](#development-workflow)
- [Running Tests](#running-tests)
- [Building](#building)
- [Adding a New Rule](#adding-a-new-rule)
- [Coding Conventions](#coding-conventions)
- [Spec-Driven Workflow](#spec-driven-workflow)
- [Commit Conventions](#commit-conventions)

---

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | LTS (≥ 18) |
| npm | bundled with Node.js |
| TypeScript | ≥ 5.0 (installed as dev dependency) |
| Git | any recent version |

---

## Setup

```bash
git clone https://github.com/gmokolomboka/sddsample.git
cd sddsample
npm install
```

Verify the environment:

```bash
npm test        # all 54 tests should pass
npm run build   # should produce dist/ without errors
```

---

## Project Layout

```
sddsample/
├── src/                  TypeScript source modules
├── tests/                Jest unit test suites
├── dist/                 Compiled JavaScript output (generated, not committed)
├── docs/                 Project documentation
├── .claude/
│   ├── specs/            Feature specifications (requirements, design, tasks)
│   ├── steering/         Persistent project context
│   ├── agents/           Claude Code validation agents
│   ├── commands/         Slash commands for the spec workflow
│   └── templates/        Document templates
├── package.json
├── tsconfig.json
├── jest.config.ts
└── fbSample.js           Quick smoke-test script (compiled JS)
```

---

## Development Workflow

The recommended workflow for any new feature or rule follows the **spec-driven development** process:

1. **Create a spec** with `/spec-create` — write requirements, design, and task breakdown before touching code.
2. **Implement the tasks** with `/spec-execute` — the spec executor implements each task atomically.
3. **Validate** with `/spec-status` — confirm all tasks are complete.

For a bug fix:

1. **Create a bug report** with `/bug-create`.
2. **Analyse the root cause** with `/bug-analyze`.
3. **Fix** with `/bug-fix`.
4. **Verify** with `/bug-verify`.

You may also work without the spec workflow for trivial changes, but spec-driven development is the convention for anything non-trivial.

---

## Running Tests

```bash
npm test
```

Runs all 54 tests with Jest + ts-jest. Output example:

```
Test Suites: 5 passed, 5 total
Tests:       54 passed, 54 total
Snapshots:   0 total
Time:        ~2s
```

To run a single test file:

```bash
npx jest tests/classify.test.ts
```

To run tests in watch mode:

```bash
npx jest --watch
```

To see coverage:

```bash
npx jest --coverage
```

---

## Building

```bash
npm run build
```

Compiles `src/*.ts` → `dist/*.js` using `tsc`. The `dist/` directory is not committed to the repository.

To clean the output before rebuilding:

```bash
rm -rf dist && npm run build
```

To verify the compiled output manually:

```bash
node fbSample.js
# FizzBuzz
# Fizz
# Buzz
# 1
```

---

## Adding a New Rule

Follow these steps to add a new classification rule (e.g. a `Bazz` rule for multiples of 7):

### 1. Create the leaf module

`src/bazz.ts`:

```typescript
const BAZZ_DIVISOR = 7;

/**
 * Returns "Bazz" for integers divisible by 7, otherwise returns String(n).
 *
 * @param n - The integer to evaluate
 * @returns "Bazz" if n is divisible by 7, otherwise the string representation of n
 */
export function bazz(n: number): string {
  if (n % BAZZ_DIVISOR === 0) {
    return "Bazz";
  }
  return String(n);
}
```

### 2. Add unit tests

`tests/bazz.test.ts`:

```typescript
import { bazz } from '../src/bazz';

describe('bazz', () => {
  describe('returns "Bazz" for multiples of 7', () => {
    it('returns "Bazz" for 7',  () => expect(bazz(7)).toBe('Bazz'));
    it('returns "Bazz" for 14', () => expect(bazz(14)).toBe('Bazz'));
    it('returns "Bazz" for 0',  () => expect(bazz(0)).toBe('Bazz'));
  });

  describe('returns the number as a string for non-multiples of 7', () => {
    it('returns "1" for 1',  () => expect(bazz(1)).toBe('1'));
    it('returns "2" for 2',  () => expect(bazz(2)).toBe('2'));
  });
});
```

### 3. Register the export in the barrel

`src/index.ts`:

```typescript
export { bazz } from './bazz';
```

### 4. Integrate into the orchestrator (if needed)

Update `src/classify.ts` to add the new rule at the appropriate priority level. Adjust existing priority comments accordingly.

### 5. Run the full test suite

```bash
npm test
```

All existing tests must continue to pass.

---

## Coding Conventions

### File naming

| Artefact | Convention | Example |
|----------|------------|---------|
| Source module | camelCase | `noFizzNoBuzz.ts` |
| Test file | `[name].test.ts` | `noFizzNoBuzz.test.ts` |
| Spec directory | kebab-case | `no-fizz-no-buzz/` |
| Documentation | kebab-case | `contributing.md` |

### Code style

| Rule | Value |
|------|-------|
| Identifiers | camelCase for functions and variables |
| Constants | `UPPER_SNAKE_CASE` |
| Types / Interfaces | PascalCase |
| Max file size | ~50 lines |
| Max function size | ~10 lines |
| Max nesting depth | 2 levels |

### Function structure

Each source file follows this pattern:

```typescript
// 1. Named constants (if any)
const SOME_DIVISOR = n;

// 2. JSDoc comment
/**
 * One-line summary.
 *
 * @param n - description
 * @returns description
 */
// 3. Exported function
export function myRule(n: number): string {
  // implementation
}
```

### Import order

1. Node.js built-in modules
2. External (npm) packages
3. Internal project modules (absolute)
4. Relative imports

### Tests

- One `describe` block per function.
- Nested `describe` blocks group related acceptance criteria.
- One `it` per acceptance criterion.
- Use `toBe` for string equality assertions.

---

## Spec-Driven Workflow

Each feature in this project has a corresponding spec directory under `.claude/specs/` containing three documents:

| Document | Purpose |
|----------|---------|
| `requirements.md` | User stories and acceptance criteria (EARS format) |
| `design.md` | Architecture, interfaces, and test strategy |
| `tasks.md` | Atomic, executable implementation steps |

The spec must be written and validated before implementation begins. Use the Claude Code slash commands to manage the workflow:

| Command | Action |
|---------|--------|
| `/spec-create` | Start a new feature spec |
| `/spec-list` | List all specs and their status |
| `/spec-execute` | Implement the tasks for a spec |
| `/spec-status` | Check completion status |
| `/bug-create` | Document a new bug |
| `/bug-analyze` | Analyse root cause |
| `/bug-fix` | Implement the fix |
| `/bug-verify` | Confirm the fix |

---

## Commit Conventions

Commit messages follow a short imperative summary:

```
<verb in imperative> <what changed>
```

Examples:

```
Add bazz rule for multiples of 7
Fix off-by-one in classify priority order
Update tests to cover negative multiples
```

- No trailing period.
- Keep the subject line under 72 characters.
- Use the body (separated by a blank line) to explain *why*, not *what*, for non-trivial changes.
