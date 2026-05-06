"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.noFizzNoBuzz = noFizzNoBuzz;
/**
 * Returns the string representation of the input integer unconditionally.
 * This is the fallback rule — the lowest-priority rule in the FizzBuzz classification.
 * It is called only when no other FizzBuzz rule (FizzBuzz, Fizz, Buzz) applies.
 * The orchestrator (classify.ts) is responsible for the guard condition that ensures
 * this function is only called when the number is not divisible by 3 or 5.
 *
 * @param n - The integer to convert to a string
 * @returns The string representation of n
 */
function noFizzNoBuzz(n) {
    return String(n);
}
