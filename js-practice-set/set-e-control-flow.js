// Set E: Control flow and loops
// Solve each function, then run: node set-e-control-flow.js

// E1. FizzBuzz from 1 to 30.
// Print the number, but "Fizz" for multiples of 3, "Buzz" for multiples of 5,
// and "FizzBuzz" for multiples of both.
function fizzBuzz() {
  // your code here
}

// E2. digitSum(n) for a positive integer, using a while loop.
// digitSum(1234) -> 10
function digitSum(n) {
  // your code here
}

// E3. firstBigNumber(items)
// items is like ["5", "abc", "12", "30"].
// Use for...of with continue (skip non-numeric items) and break.
// Return the first numeric value greater than 10, as a Number. Return null if none.
function firstBigNumber(items) {
  // your code here
}

// E4. dayType(day) using switch with fall-through.
// "Sat" and "Sun" -> "weekend"; "Mon" to "Fri" -> "weekday"; anything else -> "invalid".
function dayType(day) {
  // your code here
}

// E5. findPair(matrix, target)
// Return [i, j] for the first cell whose value equals target, or null.
// Use a labeled break to leave both loops.
function findPair(matrix, target) {
  // your code here
}

// E6. printPyramid(n)
// Print a pyramid of stars with n rows using nested loops.
// printPyramid(3) prints:
//   *
//  **
// ***
function printPyramid(n) {
  // your code here
}

// E7. printTables(max)
// Print multiplication tables from 1 to max, as aligned columns.
function printTables(max) {
  // your code here
}

// ---------- Tests ----------
console.log(digitSum(1234) === 10);
console.log(firstBigNumber(["5", "abc", "12", "30"]) === 12);
console.log(firstBigNumber(["1", "2"]) === null);
console.log(dayType("Sat") === "weekend");
console.log(dayType("Wed") === "weekday");
console.log(dayType("Xyz") === "invalid");
console.log(JSON.stringify(findPair([[1, 2], [3, 4]], 3)) === JSON.stringify([1, 0]));
console.log(findPair([[1, 2]], 9) === null);
// FizzBuzz, printPyramid and printTables print output. Check the output visually.
