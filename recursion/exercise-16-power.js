"use strict";

/**
 * solution 1
 * time: O(n)
 * space: O(n) -- callstack
 *
 * @param {number} base
 * @param {number} exponent
 * @param {number} result
 * @returns {number}
 */
function power(base, exponent, result = 1) {
    if (exponent === 0) return result;

    // otherwise...
    return power(base, exponent - 1, (result *= base));
}

console.log(power(2, 0)); // 1
console.log(power(2, 2)); // 4
console.log(power(2, 4)); // 16
