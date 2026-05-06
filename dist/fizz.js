"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fizz = fizz;
const FIZZ_DIVISOR = 3;
/**
 * Returns "Fizz" for integers divisible by 3, otherwise returns the string representation of the input.
 * This implements the Fizz rule: if a number is divisible by 3, return "Fizz", else return the number as a string.
 *
 * @param n - The integer to evaluate
 * @returns "Fizz" if n is divisible by 3, otherwise the string representation of n
 */
function fizz(n) {
    if (n % FIZZ_DIVISOR === 0) {
        return "Fizz";
    }
    return String(n);
}
