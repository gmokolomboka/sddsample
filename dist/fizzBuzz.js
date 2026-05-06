"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fizzBuzz = fizzBuzz;
const FIZZ_DIVISOR = 3;
const BUZZ_DIVISOR = 5;
/**
 * Returns "FizzBuzz" for integers divisible by both 3 AND 5, otherwise returns the string representation of the input.
 * This implements the combined FizzBuzz rule: if a number is divisible by both 3 and 5, return "FizzBuzz".
 * This is the highest-priority rule and takes precedence over Fizz and Buzz individually.
 *
 * @param n - The integer to evaluate
 * @returns "FizzBuzz" if n is divisible by both 3 and 5, otherwise the string representation of n
 */
function fizzBuzz(n) {
    if (n % FIZZ_DIVISOR === 0 && n % BUZZ_DIVISOR === 0) {
        return "FizzBuzz";
    }
    return String(n);
}
