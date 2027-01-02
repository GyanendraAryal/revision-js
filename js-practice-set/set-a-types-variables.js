// Set A: Types and variables
// Solve each function, then run: node set-a-types-variables.js

// A1. typeOfValue(v)
// Return "array" for arrays, "null" for null, otherwise typeof v.
// typeOfValue([]) -> "array", typeOfValue(null) -> "null", typeOfValue(5) -> "number"

function typeOfValue(v) {
  // your code here
  if (v == null) return "null";
  if (Array.isArray(v)) return "array";
  return typeof v;
}

// A2. safeDivide(a, b)
// Return "Cannot divide by zero" if b === 0,
// "Invalid input" if a or b is not a number,
// otherwise a / b.

function safeDivide(a, b) {
  // your code here
  if (
    typeof a != "number" ||
    typeof b != "number" ||
    Number.isNaN(a) ||
    Number.isNaN(b)
  )
    return "Invalid Inpuit";
  if (b == 0) return "Cannot divide by zero";
  return a / b;
}

// A3. Predict the output WITHOUT running the code.
// Write your answer next to each line, then check with node.
// "5" + 3            -> your answer:8
// "5" - 3            -> your answer:-2
// [] == false        -> your answer:True
// null == undefined  -> your answer:false
// null === undefined -> your answer:false
// !!"0"              -> your answer:0
// NaN === NaN        -> your answer:true

// A4. Predict the output, then explain the difference.
// console.log(x);
// var x = 1;
// Your prediction and explanation:
//
// console.log(y);
// let y = 1;
// Your prediction and explanation:

// ---------- Tests ----------
console.log(typeOfValue([]) === "array"); //true
console.log(typeOfValue(null) === "null"); //true
console.log(typeOfValue(5) === "number"); //true
console.log(safeDivide(10, 2) === 5); //5
console.log(safeDivide(1, 0) === "Cannot divide by zero"); //true
console.log(safeDivide("a", 2) === "Invalid input"); //true answer is false because it's output is a/2
