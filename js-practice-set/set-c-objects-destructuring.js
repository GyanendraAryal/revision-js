// Set C: Objects and destructuring
// Solve each function, then run: node set-c-objects-destructuring.js

const users = [
  { name: "Ram", city: "Kathmandu" },
  { name: "Sita", city: "Pokhara" },
  { name: "Hari", city: "Kathmandu" },
];

// C1. getPath(obj, path)
// path is a dot-separated string such as "address.city".
// Return the nested value, or undefined if any step is missing. It must never throw.
// getPath({ address: { city: "Butwal" } }, "address.city") -> "Butwal"
function getPath(obj, path) {
  // your code here
}

// C2. mergeConfig(defaults, overrides)
// Return a NEW object with overrides applied on top of defaults.
// Do not mutate either input.
function mergeConfig(defaults, overrides) {
  // your code here
}

// C3. countBy(items, key)
// countBy(users, "city") -> { Kathmandu: 2, Pokhara: 1 }
function countBy(items, key) {
  // your code here
}

// C4. invert(obj)
// Swap keys and values. invert({ a: 1, b: 2 }) -> { 1: "a", 2: "b" }
function invert(obj) {
  // your code here
}

// C5. label({ name, price, discount = 0 })
// Use destructuring with a default value.
// Return "name - price (discount off)".
// label({ name: "Pen", price: 50 }) -> "Pen - 50 (0 off)"
function label({ name, price, discount = 0 }) {
  // your code here
}

// C6. deepFreeze(obj)
// Freeze obj and every nested object inside it.
// Afterwards, assignments to nested properties must have no effect.
function deepFreeze(obj) {
  // your code here
}

// ---------- Tests ----------
console.log(getPath({ address: { city: "Butwal" } }, "address.city") === "Butwal");
console.log(getPath({ address: {} }, "address.city") === undefined);
const defaults = { theme: "light", size: 12 };
const overrides = { size: 14 };
const merged = mergeConfig(defaults, overrides);
console.log(merged.theme === "light" && merged.size === 14);
console.log(defaults.size === 12);
console.log(JSON.stringify(countBy(users, "city")) === JSON.stringify({ Kathmandu: 2, Pokhara: 1 }));
console.log(JSON.stringify(invert({ a: 1, b: 2 })) === JSON.stringify({ 1: "a", 2: "b" }));
console.log(label({ name: "Pen", price: 50 }) === "Pen - 50 (0 off)");
const frozen = deepFreeze({ inner: { value: 1 } });
frozen.inner.value = 99;
console.log(frozen.inner.value === 1);
