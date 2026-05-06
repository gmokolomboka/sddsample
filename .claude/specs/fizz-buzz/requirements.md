# Requirements Document

## Introduction

The **FizzBuzz** feature implements the combined number classification rule: given an integer, the system shall return the string `"FizzBuzz"` when the number is divisible by **both** 3 and 5 simultaneously, and return the number itself (as a string) otherwise.

This rule is the third and highest-priority rule of the classic FizzBuzz problem. It composes the existing **Fizz** rule (divisibility by 3) and the **Buzz** rule (divisibility by 5), and must take precedence over them when both conditions are satisfied.

## Alignment with Product Vision

No steering documents (product.md) are currently defined for this project. This feature completes the trio of FizzBuzz rules alongside the existing **fizz** specification (divisibility by 3) and **buzz** specification (divisibility by 5). Together, the three specs define the full FizzBuzz classification logic.

## Requirements

### Requirement 1 — FizzBuzz output for multiples of both 3 and 5

**User Story:** As a developer, I want a function that returns "FizzBuzz" when given a number divisible by both 3 and 5, so that I can identify numbers that satisfy both the Fizz and Buzz rules simultaneously.

#### Acceptance Criteria

1. WHEN the function receives an integer divisible by both 3 and 5 THEN the system SHALL return the string `"FizzBuzz"`.
2. WHEN the function receives the integer `15` THEN the system SHALL return `"FizzBuzz"`.
3. WHEN the function receives the integer `30` THEN the system SHALL return `"FizzBuzz"`.
4. WHEN the function receives the integer `45` THEN the system SHALL return `"FizzBuzz"`.
5. WHEN the function receives the integer `0` THEN the system SHALL return `"FizzBuzz"` (0 is divisible by both 3 and 5).

---

### Requirement 2 — Passthrough for numbers divisible by only one or neither

**User Story:** As a developer, I want the function to return the number itself (as a string) when it is not divisible by both 3 and 5, so that the FizzBuzz rule is not applied to numbers that satisfy only one or neither condition.

#### Acceptance Criteria

1. WHEN the function receives an integer divisible by 3 but not by 5 THEN the system SHALL return that integer as a string.
2. WHEN the function receives an integer divisible by 5 but not by 3 THEN the system SHALL return that integer as a string.
3. WHEN the function receives an integer divisible by neither 3 nor 5 THEN the system SHALL return that integer as a string.
4. WHEN the function receives the integer `3` THEN the system SHALL return `"3"` (divisible by 3 only).
5. WHEN the function receives the integer `5` THEN the system SHALL return `"5"` (divisible by 5 only).
6. WHEN the function receives the integer `1` THEN the system SHALL return `"1"` (divisible by neither).

---

### Requirement 3 — Support for negative integers

**User Story:** As a developer, I want the function to handle negative integers correctly, so that the FizzBuzz rule applies symmetrically across all integers.

#### Acceptance Criteria

1. WHEN the function receives a negative integer divisible by both 3 and 5 (e.g., `-15`, `-30`) THEN the system SHALL return `"FizzBuzz"`.
2. WHEN the function receives a negative integer divisible by 3 but not 5 (e.g., `-3`, `-6`) THEN the system SHALL return that integer as a string.
3. WHEN the function receives a negative integer divisible by 5 but not 3 (e.g., `-5`, `-10`) THEN the system SHALL return that integer as a string.

---

### Requirement 4 — Priority over the individual Fizz and Buzz rules

**User Story:** As a developer, I want the FizzBuzz rule to take precedence over both the Fizz and the Buzz rules when composing all three into a single classifier, so that numbers like 15 produce "FizzBuzz" rather than "Fizz" or "Buzz".

#### Acceptance Criteria

1. WHEN a number classifier evaluates an integer divisible by both 3 and 5 THEN the system SHALL apply the FizzBuzz rule before applying either the Fizz or Buzz rule.
2. IF the FizzBuzz condition is true THEN the Fizz and Buzz conditions SHALL NOT be evaluated for that number.

---

## Non-Functional Requirements

### Performance
- The function SHALL return a result in O(1) time regardless of input magnitude.

### Security
- The function SHALL accept only integer inputs; non-integer inputs are outside the scope of this requirement.

### Reliability
- The function SHALL be deterministic: identical inputs MUST always produce identical outputs.

### Usability
- The function SHALL expose a clear, single-purpose interface (one parameter, one return value).
- The function name SHALL clearly reflect its purpose (e.g., `fizzBuzz` or `getFizzBuzzValue`).
