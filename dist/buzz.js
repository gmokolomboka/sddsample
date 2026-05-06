"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buzz = buzz;
const BUZZ_DIVISOR = 5;
/**
 * Returns "Buzz" for integers divisible by 5, otherwise returns the string representation of the input.
 * This implements the Buzz rule: if a number is divisible by 5, return "Buzz", else return the number as a string.
 *
 * @param n - The integer to evaluate
 * @returns "Buzz" if n is divisible by 5, otherwise the string representation of n
 */
function buzz(n) {
    if (n % BUZZ_DIVISOR === 0) {
        return "Buzz";
    }
    return String(n);
}
