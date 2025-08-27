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
function power(base, exponent) {
    if (exponent === 0) return 1;

    return base * power(base, exponent - 1);
}

console.log(power(2, 0)); // 1
console.log(power(2, 2)); // 4
console.log(power(2, 4)); // 16
