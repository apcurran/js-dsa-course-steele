"use strict";

// /**
//  * solution 1
//  * time: O(n)
//  * space: O(n)
//  *
//  * @param {number} num
//  * @returns {number}
//  */
// function recursiveRange(num) {
//     let sum = 0;

//     function recurse(num) {
//         if (num === 0) return;

//         sum += num;

//         recurse(num - 1);
//     }

//     recurse(num);

//     return sum;
// }

/**
 * solution 2 -- simplified
 * time: O(n)
 * space: O(n)
 *
 * @param {number} num
 * @returns {number}
 */
function recursiveRange(num) {
    if (num === 0) return 0;

    return num + recursiveRange(num - 1);
}

console.log(recursiveRange(6)); // 21
console.log(recursiveRange(10)); // 55
