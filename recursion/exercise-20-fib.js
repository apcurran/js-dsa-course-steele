"use strict";

/**
 * solution 1
 * time: O(2^n)
 * space: O(n)
 *
 * @param {number} n
 * @returns {number}
 */
function fib(n) {
    if (n <= 2) return 1;

    return fib(n - 1) + fib(n - 2);
}

// sequence: 1, 1, 2, 3, 5, 8...

console.log(fib(4)); // 3
console.log(fib(10)); // 55
console.log(fib(28)); // 317811
console.log(fib(35)); // 9227465
