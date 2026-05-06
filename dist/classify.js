"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.classify = classify;
const fizzBuzz_1 = require("./fizzBuzz");
const fizz_1 = require("./fizz");
const buzz_1 = require("./buzz");
const noFizzNoBuzz_1 = require("./noFizzNoBuzz");
/**
 * Classifies an integer according to the FizzBuzz rules in strict priority order.
 * Evaluation order is fixed and exhaustive: checks FizzBuzz (highest priority),
 * then Fizz, then Buzz, then NoFizzNoBuzz (lowest priority, fallback).
 * Every integer produces exactly one output via short-circuit evaluation.
 * The function delegates to the corresponding rule functions based on divisibility.
 *
 * @param n - The integer to classify
 * @returns The FizzBuzz classification: "FizzBuzz", "Fizz", "Buzz", or the number as a string
 */
function classify(n) {
    // Priority 1: divisible by both 3 and 5 — highest priority rule
    if (n % 3 === 0 && n % 5 === 0)
        return (0, fizzBuzz_1.fizzBuzz)(n);
    // Priority 2: divisible by 3 only — Fizz rule
    if (n % 3 === 0)
        return (0, fizz_1.fizz)(n);
    // Priority 3: divisible by 5 only — Buzz rule
    if (n % 5 === 0)
        return (0, buzz_1.buzz)(n);
    // Priority 4: fallback — no divisibility requirement, returns the number as string
    return (0, noFizzNoBuzz_1.noFizzNoBuzz)(n);
}
