// Set G: Recursion
// Solve each function recursively (no loops), then run: node set-g-recursion.js

// G1. sumDigits(n) -> sumDigits(1234) gives 10
function sumDigits(n) {
  // your code here
}

// G2. power(base, exp) -> power(2, 10) gives 1024
// Use the fast approach: halve the exponent when it is even.
function power(base, exp) {
  // your code here
}

// G3. reverseString(s) -> reverseString("abc") gives "cba"
function reverseString(s) {
  // your code here
}

// G4. countDeep(arr, target)
// Count how many times target appears anywhere in a nested array.
// countDeep([1, [2, [1, 3]], 1], 1) -> 3
function countDeep(arr, target) {
  // your code here
}

// G5. permutations(arr)
// Return every ordering of the array as an array of arrays.
// permutations([1, 2, 3]) has 6 items.
function permutations(arr) {
  // your code here
}

// G6. deepEqual(a, b)
// Compare nested objects and arrays by value.
function deepEqual(a, b) {
  // your code here
}

// ---------- Tests ----------
console.log(sumDigits(1234) === 10);
console.log(power(2, 10) === 1024);
console.log(power(3, 0) === 1);
console.log(reverseString("abc") === "cba");
console.log(countDeep([1, [2, [1, 3]], 1], 1) === 3);
console.log(permutations([1, 2, 3]).length === 6);
console.log(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }) === true);
console.log(deepEqual({ a: 1 }, { a: 2 }) === false);
