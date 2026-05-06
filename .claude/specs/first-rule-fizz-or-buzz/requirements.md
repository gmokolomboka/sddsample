# Requirements Document

## Introduction

The **FirstRuleFizzOrBuzz** feature defines the evaluation order constraint for the full FizzBuzz classifier: the **Fizz** rule (divisibility by 3) and the **Buzz** rule (divisibility by 5) — as well as their combination, **FizzBuzz** — must always be evaluated **before** the default **NoFizzNoBuzz** fallback.

This is an orchestration rule, not a standalone classification function. It specifies the mandatory priority chain that must be respected when composing all four FizzBuzz rules into a single classifier. The evaluation order, from highest to lowest priority, is:

1. **FizzBuzz** — divisible by both 3 and 5 (checked first)
2. **Fizz** — divisible by 3 only (checked second)
3. **Buzz** — divisible by 5 only (checked third)
4. **NoFizzNoBuzz** — divisible by neither (fallback, checked last)

## Alignment with Product Vision

No steering documents (product.md) are currently defined for this project. This feature is the ordering contract that governs how the four individual FizzBuzz rule specifications (**fizz**, **buzz**, **fizz-buzz**, **no-fizz-no-buzz**) are composed into a coherent and correct classifier. Without this ordering rule, the classifier risks applying incorrect rules for certain inputs (e.g., returning `"Fizz"` instead of `"FizzBuzz"` for 15).

## Requirements

### Requirement 1 — Fizz and Buzz conditions are evaluated before the NoFizzNoBuzz fallback

**User Story:** As a developer, I want the Fizz and Buzz rules to be evaluated before the NoFizzNoBuzz default, so that numbers divisible by 3 or 5 are never incorrectly returned as plain numbers.

#### Acceptance Criteria

1. WHEN a classifier evaluates any integer THEN the system SHALL check the Fizz condition (divisible by 3) before applying the NoFizzNoBuzz rule.
2. WHEN a classifier evaluates any integer THEN the system SHALL check the Buzz condition (divisible by 5) before applying the NoFizzNoBuzz rule.
3. WHEN the function receives `3` THEN the system SHALL return `"Fizz"` and NOT `"3"`.
4. WHEN the function receives `5` THEN the system SHALL return `"Buzz"` and NOT `"5"`.
5. WHEN the function receives `15` THEN the system SHALL return `"FizzBuzz"` and NOT `"15"`.

---

### Requirement 2 — FizzBuzz combined condition is evaluated before Fizz and Buzz individually

**User Story:** As a developer, I want the FizzBuzz combined rule to be evaluated before the individual Fizz and Buzz rules, so that numbers divisible by both 3 and 5 are returned as "FizzBuzz" and not incorrectly as "Fizz" or "Buzz".

#### Acceptance Criteria

1. WHEN a classifier evaluates any integer THEN the system SHALL check the FizzBuzz condition (divisible by both 3 and 5) before checking the Fizz condition alone.
2. WHEN a classifier evaluates any integer THEN the system SHALL check the FizzBuzz condition before checking the Buzz condition alone.
3. WHEN the function receives `15` THEN the system SHALL return `"FizzBuzz"` and NOT `"Fizz"`.
4. WHEN the function receives `30` THEN the system SHALL return `"FizzBuzz"` and NOT `"Buzz"`.
5. IF the FizzBuzz condition is true THEN the Fizz and Buzz conditions SHALL NOT be evaluated for that integer.

---

### Requirement 3 — Evaluation order is fixed and deterministic

**User Story:** As a developer, I want the evaluation order to be fixed and deterministic across all inputs, so that the classifier always produces consistent and predictable results.

#### Acceptance Criteria

1. WHEN a classifier evaluates any integer THEN the system SHALL always apply the evaluation chain in the order: FizzBuzz → Fizz → Buzz → NoFizzNoBuzz.
2. WHEN the FizzBuzz condition is true THEN the system SHALL short-circuit and return `"FizzBuzz"` without evaluating Fizz, Buzz, or NoFizzNoBuzz.
3. WHEN the FizzBuzz condition is false AND the Fizz condition is true THEN the system SHALL short-circuit and return `"Fizz"` without evaluating Buzz or NoFizzNoBuzz.
4. WHEN both FizzBuzz and Fizz are false AND the Buzz condition is true THEN the system SHALL return `"Buzz"` without evaluating NoFizzNoBuzz.
5. WHEN all of FizzBuzz, Fizz, and Buzz are false THEN the system SHALL apply the NoFizzNoBuzz rule and return the integer as a string.

---

### Requirement 4 — The evaluation chain is exhaustive and covers all integers

**User Story:** As a developer, I want the evaluation chain to produce exactly one output for every possible integer input, so that no integer is left unclassified.

#### Acceptance Criteria

1. WHEN the classifier receives any integer THEN the system SHALL produce exactly one non-null, non-empty string output.
2. IF an integer is divisible by both 3 and 5 THEN the output SHALL be `"FizzBuzz"`.
3. IF an integer is divisible by 3 but not 5 THEN the output SHALL be `"Fizz"`.
4. IF an integer is divisible by 5 but not 3 THEN the output SHALL be `"Buzz"`.
5. IF an integer is divisible by neither 3 nor 5 THEN the output SHALL be the integer converted to a string.

---

## Non-Functional Requirements

### Performance
- The evaluation chain SHALL complete in O(1) time per integer, regardless of input magnitude.
- The classifier SHALL perform no more than 3 divisibility checks per input (short-circuit evaluation).

### Security
- The classifier SHALL accept only integer inputs; non-integer inputs are outside the scope of this requirement.

### Reliability
- The evaluation chain SHALL be deterministic: identical inputs MUST always traverse the same branch and produce identical outputs.
- The chain SHALL be total: every integer input MUST match exactly one branch.

### Usability
- The classifier function SHALL expose a single-parameter, single-return-value interface.
- The evaluation order SHALL be explicitly documented in the implementation for maintainability.
