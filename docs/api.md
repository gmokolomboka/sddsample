# API Reference

Complete reference for all exported functions of the `fizzbuzz` TypeScript library.

---

## Table of Contents

- [Overview](#overview)
- [Installation](#installation)
- [Function: `classify`](#function-classify)
- [Function: `fizz`](#function-fizz)
- [Function: `buzz`](#function-buzz)
- [Function: `fizzBuzz`](#function-fizzbuzz)
- [Function: `noFizzNoBuzz`](#function-nofizznobuzz)
- [Type Summary](#type-summary)

---

## Overview

All functions are pure: they accept a single `number` and return a `string`. There are no side effects, no shared state, and no external dependencies.

**Import (TypeScript):**

```typescript
import { classify, fizz, buzz, fizzBuzz, noFizzNoBuzz } from './src/index'
```

**Require (compiled JavaScript):**

```javascript
const { classify, fizz, buzz, fizzBuzz, noFizzNoBuzz } = require('./dist/index')
```

---

## Function: `classify`

**Source:** `src/classify.ts`

The main entry point. Applies all four rules in strict priority order and returns exactly one result for any integer.

### Signature

```typescript
function classify(n: number): string
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `n` | `number` | The integer to classify |

### Returns

`string` — one of `"FizzBuzz"`, `"Fizz"`, `"Buzz"`, or the number converted to a string.

### Priority Order

| Priority | Condition | Return value |
|----------|-----------|--------------|
| 1 (highest) | `n % 3 === 0 && n % 5 === 0` | `"FizzBuzz"` |
| 2 | `n % 3 === 0` | `"Fizz"` |
| 3 | `n % 5 === 0` | `"Buzz"` |
| 4 (lowest) | always (fallback) | `String(n)` |

### Examples

```typescript
classify(15)   // "FizzBuzz"  — divisible by both 3 and 5
classify(9)    // "Fizz"      — divisible by 3 only
classify(10)   // "Buzz"      — divisible by 5 only
classify(7)    // "7"         — neither
classify(0)    // "FizzBuzz"  — 0 is divisible by any non-zero integer
classify(-15)  // "FizzBuzz"
classify(-9)   // "Fizz"
classify(-10)  // "Buzz"
classify(-7)   // "-7"
```

### Behaviour Notes

- Uses short-circuit evaluation: the first matching rule wins and no further checks are performed.
- `0` satisfies both `n % 3 === 0` and `n % 5 === 0`, so it returns `"FizzBuzz"`.
- Negative integers follow the same divisibility rules as positive integers in JavaScript (e.g. `-15 % 3 === 0`).

---

## Function: `fizz`

**Source:** `src/fizz.ts`

Implements the Fizz rule in isolation. Returns `"Fizz"` when `n` is divisible by 3, otherwise returns `n` as a string.

### Signature

```typescript
function fizz(n: number): string
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `n` | `number` | The integer to evaluate |

### Returns

`string` — `"Fizz"` if `n % 3 === 0`, otherwise `String(n)`.

### Examples

```typescript
fizz(3)    // "Fizz"
fizz(6)    // "Fizz"
fizz(9)    // "Fizz"
fizz(0)    // "Fizz"
fizz(1)    // "1"
fizz(4)    // "4"
fizz(-3)   // "Fizz"
fizz(-1)   // "-1"
```

### Behaviour Notes

- Does **not** check for divisibility by 5. When called directly, `fizz(15)` returns `"Fizz"`, not `"FizzBuzz"`. Use `classify` for full rule composition.
- The divisor is the named constant `FIZZ_DIVISOR = 3` (module-private).

---

## Function: `buzz`

**Source:** `src/buzz.ts`

Implements the Buzz rule in isolation. Returns `"Buzz"` when `n` is divisible by 5, otherwise returns `n` as a string.

### Signature

```typescript
function buzz(n: number): string
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `n` | `number` | The integer to evaluate |

### Returns

`string` — `"Buzz"` if `n % 5 === 0`, otherwise `String(n)`.

### Examples

```typescript
buzz(5)    // "Buzz"
buzz(10)   // "Buzz"
buzz(25)   // "Buzz"
buzz(0)    // "Buzz"
buzz(1)    // "1"
buzz(3)    // "3"
buzz(-5)   // "Buzz"
buzz(-1)   // "-1"
```

### Behaviour Notes

- Does **not** check for divisibility by 3. When called directly, `buzz(15)` returns `"Buzz"`, not `"FizzBuzz"`. Use `classify` for full rule composition.
- The divisor is the named constant `BUZZ_DIVISOR = 5` (module-private).

---

## Function: `fizzBuzz`

**Source:** `src/fizzBuzz.ts`

Implements the combined FizzBuzz rule in isolation. Returns `"FizzBuzz"` when `n` is divisible by both 3 and 5, otherwise returns `n` as a string.

### Signature

```typescript
function fizzBuzz(n: number): string
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `n` | `number` | The integer to evaluate |

### Returns

`string` — `"FizzBuzz"` if `n % 3 === 0 && n % 5 === 0`, otherwise `String(n)`.

### Examples

```typescript
fizzBuzz(15)   // "FizzBuzz"
fizzBuzz(30)   // "FizzBuzz"
fizzBuzz(0)    // "FizzBuzz"
fizzBuzz(-15)  // "FizzBuzz"
fizzBuzz(3)    // "3"   — divisible by 3 only → no match
fizzBuzz(5)    // "5"   — divisible by 5 only → no match
fizzBuzz(7)    // "7"   — neither → no match
```

### Behaviour Notes

- Returns the passthrough string (`String(n)`) for numbers divisible by only one of 3 or 5.
- Within `classify`, this function is called only after the guard condition `n % 3 === 0 && n % 5 === 0` has already been verified, so the redundant check inside `fizzBuzz` is effectively a no-op at runtime.

---

## Function: `noFizzNoBuzz`

**Source:** `src/noFizzNoBuzz.ts`

The fallback rule. Unconditionally converts `n` to its string representation. No divisibility check is performed.

### Signature

```typescript
function noFizzNoBuzz(n: number): string
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `n` | `number` | The integer to convert |

### Returns

`string` — `String(n)` for every input.

### Examples

```typescript
noFizzNoBuzz(1)    // "1"
noFizzNoBuzz(7)    // "7"
noFizzNoBuzz(11)   // "11"
noFizzNoBuzz(0)    // "0"
noFizzNoBuzz(-1)   // "-1"
noFizzNoBuzz(-4)   // "-4"
```

### Behaviour Notes

- This function has no condition. The guard responsibility belongs to the orchestrator (`classify`), which calls `noFizzNoBuzz` only when no other rule matches.
- Calling `noFizzNoBuzz(15)` directly returns `"15"`, not `"FizzBuzz"`.

---

## Type Summary

| Function | Parameter | Return type | Condition |
|----------|-----------|-------------|-----------|
| `classify` | `number` | `string` | Delegates to the first matching rule |
| `fizz` | `number` | `string` | `"Fizz"` if `n % 3 === 0` |
| `buzz` | `number` | `string` | `"Buzz"` if `n % 5 === 0` |
| `fizzBuzz` | `number` | `string` | `"FizzBuzz"` if `n % 3 === 0 && n % 5 === 0` |
| `noFizzNoBuzz` | `number` | `string` | Always `String(n)` |

All functions are exported from `src/index.ts` as named exports.
