# FizzBuzz — TypeScript Library

A modular TypeScript implementation of the classic FizzBuzz kata, built using the **spec-driven development** workflow from [ia-speckit](https://github.com/gmokolomboka).

## Rules

| Condition | Output |
|-----------|--------|
| Divisible by 3 and 5 | `"FizzBuzz"` |
| Divisible by 3 only | `"Fizz"` |
| Divisible by 5 only | `"Buzz"` |
| Neither | the number as a string |

## Installation

```bash
npm install
```

## Usage

```typescript
import { classify, fizz, buzz, fizzBuzz, noFizzNoBuzz } from './src/index'

classify(15)  // "FizzBuzz"
classify(3)   // "Fizz"
classify(5)   // "Buzz"
classify(7)   // "7"

// Individual rules
fizz(9)           // "Fizz"
buzz(10)          // "Buzz"
fizzBuzz(30)      // "FizzBuzz"
noFizzNoBuzz(11)  // "11"
```

## Tests

```bash
npm test
```

```
Test Suites: 5 passed, 5 total
Tests:       54 passed, 54 total
```

## Project Structure

```
src/
├── fizz.ts           — Returns "Fizz" for multiples of 3
├── buzz.ts           — Returns "Buzz" for multiples of 5
├── fizzBuzz.ts       — Returns "FizzBuzz" for multiples of both 3 and 5
├── noFizzNoBuzz.ts   — Returns the number as a string (fallback)
├── classify.ts       — Orchestrates all four rules in priority order
└── index.ts          — Public barrel export
tests/
├── fizz.test.ts
├── buzz.test.ts
├── fizzBuzz.test.ts
├── noFizzNoBuzz.test.ts
└── classify.test.ts
.claude/
├── specs/            — Requirements, design, and tasks for each feature
├── steering/         — Persistent project context (product, tech, structure)
├── agents/           — Validation agents for the spec workflow
├── commands/         — Slash commands for spec-driven development
└── templates/        — Document templates
```

## Spec-Driven Development

This project was built using the `ia-speckit` spec-driven workflow. Each feature went through three phases before any code was written:

1. **Requirements** — user stories and acceptance criteria (EARS format)
2. **Design** — architecture, interfaces, and testing strategy
3. **Tasks** — atomic, executable implementation steps

Specifications live in `.claude/specs/` and are fully traceable to the implementation.

## Tech Stack

- **TypeScript** (strict mode)
- **Node.js** LTS
- **Jest** + **ts-jest**
