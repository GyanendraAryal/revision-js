// Set D: Arrays
// Solve each function, then run: node set-d-arrays.js

const students = [
  { name: "Ram", percentage: 72 },
  { name: "Sita", percentage: 38 },
  { name: "Hari", percentage: 55 },
];

const people = [
  { name: "Gita", age: 30, city: "Kathmandu" },
  { name: "Bikash", age: 22, city: "Pokhara" },
  { name: "Anu", age: 22, city: "Kathmandu" },
];

// D1. unique(arr) -> [1, 2, 2, 3, 1] gives [1, 2, 3]
function unique(arr) {
  // your code here
}

// D2. rotateLeft(arr, k) -> rotateLeft([1, 2, 3, 4], 1) gives [2, 3, 4, 1]
// Do NOT mutate the input.
function rotateLeft(arr, k) {
  // your code here
}

// D3. moveZeros(arr) -> moveZeros([0, 1, 0, 3, 12]) gives [1, 3, 12, 0, 0]
// Keep the order of the non-zero values.
function moveZeros(arr) {
  // your code here
}

// D4. sortByAge(people)
// Return a NEW array sorted by age ascending, ties broken by name ascending.
// Do NOT mutate the input.
function sortByAge(people) {
  // your code here
}

// D5. groupByCity(people)
// Use reduce to return { Kathmandu: [...people], Pokhara: [...people] }.
function groupByCity(people) {
  // your code here
}

// D6. allPassed(students, 40) uses every.  anyFailed(students, 40) uses some.
// "Passed" means percentage >= 40.
function allPassed(students, minimum) {
  // your code here
}
function anyFailed(students, minimum) {
  // your code here
}

// D7. firstNegativeIndex(nums)
// Use findIndex. Return -1 if no negative number is found.
function firstNegativeIndex(nums) {
  // your code here
}

// ---------- Tests ----------
console.log(JSON.stringify(unique([1, 2, 2, 3, 1])) === JSON.stringify([1, 2, 3]));
const original = [1, 2, 3, 4];
console.log(JSON.stringify(rotateLeft(original, 1)) === JSON.stringify([2, 3, 4, 1]));
console.log(JSON.stringify(original) === JSON.stringify([1, 2, 3, 4]));
console.log(JSON.stringify(moveZeros([0, 1, 0, 3, 12])) === JSON.stringify([1, 3, 12, 0, 0]));
console.log(sortByAge(people).map(p => p.name).join(",") === "Anu,Bikash,Gita");
console.log(people[0].name === "Gita");
const grouped = groupByCity(people);
console.log(grouped.Kathmandu.length === 2 && grouped.Pokhara.length === 1);
console.log(allPassed(students, 40) === false);
console.log(anyFailed(students, 40) === true);
console.log(firstNegativeIndex([3, -1, 4, -5]) === 1);
console.log(firstNegativeIndex([1, 2]) === -1);
