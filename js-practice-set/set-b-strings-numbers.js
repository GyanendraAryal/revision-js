// Set B: Strings and numbers
// Solve each function, then run: node set-b-strings-numbers.js

// B1. capitalizeWords("hello big world") -> "Hello Big World"
function capitalizeWords(str) {
  // your code here
}

// B2. reverseWords("one two three") -> "three two one"
function reverseWords(str) {
  // your code here
}

// B3. truncate(str, n)
// If str is longer than n, return the first n characters followed by "...".
// Otherwise return str unchanged.
// truncate("JavaScript is fun", 10) -> "JavaScript..."
function truncate(str, n) {
  // your code here
}

// B4. formatMoney(num)
// Return "Rs. " + num with 2 decimals and comma thousands separators.
// formatMoney(1234567.5) -> "Rs. 1,234,567.50"
// Do NOT use toLocaleString.
function formatMoney(num) {
  // your code here
}

// B5. countWords(text)
// Count words, ignoring extra spaces at the start, end, and between words.
// countWords("  a   lot of   spaces ") -> 4
function countWords(text) {
  // your code here
}

// B6. isNumeric(v)
// true for 3.14 and "3.14"; false for "", "abc", and NaN.
function isNumeric(v) {
  // your code here
}

// ---------- Tests ----------
console.log(capitalizeWords("hello big world") === "Hello Big World");
console.log(reverseWords("one two three") === "three two one");
console.log(truncate("JavaScript is fun", 10) === "JavaScript...");
console.log(truncate("short", 10) === "short");
console.log(formatMoney(1234567.5) === "Rs. 1,234,567.50");
console.log(countWords("  a   lot of   spaces ") === 4);
console.log(isNumeric(3.14) === true);
console.log(isNumeric("3.14") === true);
console.log(isNumeric("") === false);
console.log(isNumeric("abc") === false);
console.log(isNumeric(NaN) === false);
