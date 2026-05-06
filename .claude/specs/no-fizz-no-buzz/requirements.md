# Requirements Document

## Introduction

The **NoFizzNoBuzz** feature implements the fallback rule of the FizzBuzz classifier: given an integer that is divisible by neither 3 nor 5, the system shall return that integer converted to a string.

This is the lowest-priority (default) rule of the classic FizzBuzz problem. It applies only when none of the other three rules match — **FizzBuzz** (divisible by both 3 and 5), **Fizz** (divisible by 3 only), or **Buzz** (divisible by 5 only). Together with those three existing specifications, this rule completes the full FizzBuzz classifier.

## Alignment with Product Vision

No steering documents (product.md) are currently defined for this project. This feature is the fourth and final rule of the FizzBuzz family, alongside the **fizz**, **buzz**, and **fizz-buzz** specifications. Its role is to ensure every integer receives a classification, making the classifier total and exhaustive over all integer inputs.

## Requirements

### Requirement 1 — Return the number as a string when not divisible by 3 or 5

**User Story:** As a developer, I want a function that returns the integer as a string when it is not divisible by 3 or by 5, so that numbers outside the Fizz and Buzz rules are still correctly classified.

#### Acceptance Criteria

1. WHEN the function receives an integer not divisible by 3 AND not divisible by 5 THEN the system SHALL return that integer converted to a string.
2. WHEN the function receives the integer `1` THEN the system SHALL return `"1"`.
3. WHEN the function receives the integer `2` THEN the system SHALL return `"2"`.
4. WHEN the function receives the integer `4` THEN the system SHALL return `"4"`.
5. WHEN the function receives the integer `7` THEN the system SHALL return `"7"`.
6. WHEN the function receives the integer `11` THEN the system SHALL return `"11"`.

---

### Requirement 2 — Do not apply to multiples of 3 or multiples of 5

**User Story:** As a developer, I want the function to not return the number itself when it is divisible by 3 or by 5, so that the NoFizzNoBuzz rule does not override the Fizz, Buzz, or FizzBuzz rules.

#### Acceptance Criteria

1. WHEN the function receives an integer divisible by 3 THEN the NoFizzNoBuzz rule SHALL NOT apply.
2. WHEN the function receives an integer divisible by 5 THEN the NoFizzNoBuzz rule SHALL NOT apply.
3. WHEN the function receives an integer divisible by both 3 and 5 THEN the NoFizzNoBuzz rule SHALL NOT apply.

---

### Requirement 3 — Support for negative integers

**User Story:** As a developer, I want the function to handle negative integers correctly, so that the NoFizzNoBuzz rule applies to all negative integers that are not divisible by 3 or 5.

#### Acceptance Criteria

1. WHEN the function receives a negative integer not divisible by 3 or 5 (e.g., `-1`, `-2`, `-4`) THEN the system SHALL return that integer as a string.
2. WHEN the function receives `-1` THEN the system SHALL return `"-1"`.
3. WHEN the function receives `-2` THEN the system SHALL return `"-2"`.
4. WHEN the function receives `-4` THEN the system SHALL return `"-4"`.

---

### Requirement 4 — Lowest-priority rule in the FizzBuzz classifier

**User Story:** As a developer, I want the NoFizzNoBuzz rule to serve as the default fallback when composing all four FizzBuzz rules, so that the classifier is exhaustive and every integer receives exactly one classification.

#### Acceptance Criteria

1. WHEN a number classifier evaluates an integer THEN the system SHALL apply the NoFizzNoBuzz rule only after determining the FizzBuzz, Fizz, and Buzz rules do not apply.
2. IF the FizzBuzz, Fizz, or Buzz condition is true for an integer THEN the NoFizzNoBuzz rule SHALL NOT be applied.
3. WHEN all of FizzBuzz, Fizz, and Buzz conditions are false THEN the system SHALL apply the NoFizzNoBuzz rule and return the integer as a string.

---

## Non-Functional Requirements

### Performance
- The function SHALL return a result in O(1) time regardless of input magnitude.

### Security
- The function SHALL accept only integer inputs; non-integer inputs are outside the scope of this requirement.

### Reliability
- The function SHALL be deterministic: identical inputs MUST always produce identical outputs.
- The full FizzBuzz classifier using all four rules SHALL produce exactly one output per integer (no gaps, no overlaps).

### Usability
- The function SHALL expose a clear, single-purpose interface (one parameter, one return value).
- The function name SHALL clearly reflect its purpose (e.g., `noFizzNoBuzz` or `getDefaultValue`).
