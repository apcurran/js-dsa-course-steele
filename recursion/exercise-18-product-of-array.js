"use strict";

/**
 * solution 1 -- without creation of new arrays
 * time: O(n)
 * space: O(n)
 *
 * @param {number[]} arr
 * @param {number} index
 * @returns {number}
 */
function productOfArray(arr, index = 0, product = 1) {
    // reached the end of the line
    if (index === arr.length) {
        return product;
    }

    const productValue = product * arr[index];

    return productOfArray(arr, index + 1, productValue);
}

console.log(productOfArray([1, 2, 3])); // 6
console.log(productOfArray([1, 2, 3, 10])); // 60
