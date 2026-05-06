# FizzBuzz — TypeScript Library

A modular TypeScript implementation of the classic FizzBuzz kata, built using the **spec-driven development** workflow from [Claude Code Spec Workflow](https://github.com/Pimzino/claude-code-spec-workflow).

## Rules

| Condition | Output |
|-----------|--------|
| Divisible by 3 and 5 | `"FizzBuzz"` |
| Divisible by 3 only | `"Fizz"` |
| Divisible by 5 only | `"Buzz"` |
| Neither | the number as a string |

## Installation

```bash
git clone https://github.com/gmokolomboka/sddsample.git
cd sddsample
npm install
```

## Usage

### 1. Classify a single number

Use `classify` — the main entry point. It applies all four rules in the correct priority order and returns exactly one result for any integer.

```typescript
import { classify } from './src/index'

classify(15)   // "FizzBuzz"  (divisible by 3 and 5)
classify(9)    // "Fizz"      (divisible by 3)
classify(10)   // "Buzz"      (divisible by 5)
classify(7)    // "7"         (neither)
classify(0)    // "FizzBuzz"  (0 is divisible by both)
classify(-15)  // "FizzBuzz"
classify(-7)   // "-7"
```
### Use fbSample.js
```bash
node fbSample.js
//Should print
//FizzBuzz
//Fizz
//Buzz
//1
```


### 2. Classic FizzBuzz from 1 to 100

```typescript
import { classify } from './src/index'

for (let i = 1; i <= 100; i++) {
  console.log(classify(i))
}
// 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz,
// 11, Fizz, 13, 14, FizzBuzz, 16, ...
```

### 3. Use individual rule functions

Each rule is also exported independently if you need to apply a single condition:

```typescript
import { fizz, buzz, fizzBuzz, noFizzNoBuzz } from './src/index'

fizz(3)            // "Fizz"
fizz(4)            // "4"

buzz(5)            // "Buzz"
buzz(4)            // "4"

fizzBuzz(15)       // "FizzBuzz"
fizzBuzz(3)        // "3"  (not divisible by both)

noFizzNoBuzz(7)    // "7"
noFizzNoBuzz(0)    // "0"
```

### 4. Use from compiled JavaScript (no TypeScript required)

The compiled output is available in `dist/`:

```javascript
const { classify } = require('./dist/index')

console.log(classify(15))  // FizzBuzz
console.log(classify(3))   // Fizz
console.log(classify(5))   // Buzz
console.log(classify(1))   // 1
```

### 5. Build from source

```bash
npm run build   # compiles TypeScript → dist/
npm test        # runs 54 unit tests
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

This project was built using the [Claude Code Spec Workflow](https://github.com/Pimzino/claude-code-spec-workflow). Each feature went through three phases before any code was written:

1. **Requirements** — user stories and acceptance criteria (EARS format)
2. **Design** — architecture, interfaces, and testing strategy
3. **Tasks** — atomic, executable implementation steps

Specifications live in `.claude/specs/` and are fully traceable to the implementation.

## Tech Stack

- **TypeScript** (strict mode)
- **Node.js** LTS
- **Jest** + **ts-jest**
