// Set J: Synthesis
// Solve each part, then run: node set-j-synthesis.js

// J1. Grades report
// students: each has a name and an array of scores.
// Return { report, top } where:
//   report is a NEW array of { name, average, grade } (average rounded to 2 decimals)
//   top is the name of the student with the highest average
// Grade bands: >= 90 "A", >= 80 "B", >= 70 "C", >= 60 "D", otherwise "F".
// Use reduce and sort. Do NOT mutate the input.
const students = [
  { name: "Ram", scores: [90, 85, 88] },
  { name: "Sita", scores: [60, 70, 65] },
  { name: "Hari", scores: [40, 55, 50] },
];
function gradeReport(students) {
  // your code here
}

// J2. Inventory module (closures, no class)
// makeInventory() returns { addItem, removeItem, totalValue, lowStock }.
// addItem(name, price, qty)     adds or increases the item
// removeItem(name, qty)         lowers the quantity; returns false if there is not enough stock
// totalValue()                  sum of price * qty over all items
// lowStock(threshold)           names of items whose qty is below threshold
function makeInventory() {
  // your code here
}

// J3. CSV pipeline
// Input is text such as "name,price,qty" lines (first line is the header).
// Parse it into objects with price and qty as numbers.
// Skip any row where price or qty is not a number, or where a field is missing.
// Return { rows, totalValue } where totalValue is the sum of price * qty.
function parseSales(csvText) {
  // your code here
}

// ---------- Tests ----------
const g = gradeReport(students);
console.log(g.report[0].grade === "A" && g.report[1].grade === "D" && g.report[2].grade === "F");
console.log(g.top === "Ram");
console.log(students[0].scores.length === 3); // input not mutated

const inv = makeInventory();
inv.addItem("Pen", 10, 5);
inv.addItem("Book", 200, 2);
console.log(inv.totalValue() === 450);
console.log(inv.removeItem("Pen", 10) === false);
console.log(inv.removeItem("Pen", 2) === true && inv.totalValue() === 430);
console.log(JSON.stringify(inv.lowStock(3)) === JSON.stringify(["Pen"]));

const sales = `name,price,qty
Pen,10,5
Book,abc,2
Bag,300,1`;
const parsed = parseSales(sales);
console.log(parsed.rows.length === 2);
console.log(parsed.totalValue === 350);
