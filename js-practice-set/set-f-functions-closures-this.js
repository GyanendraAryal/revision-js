// Set F: Functions, closures and this
// Solve each function, then run: node set-f-functions-closures-this.js

// F1. joinWith(items, sep = ", ")
// Use a default parameter. Return items joined by sep.
function joinWith(items, sep = ", ") {
  // your code here
}
// F1b. joinAll(sep, ...items)
// Same idea, but use rest parameters for the items.
function joinAll(sep, ...items) {
  // your code here
}

// F2. makeAccount(start)
// Return { deposit, withdraw, balance } using closures for private state.
// withdraw returns "Insufficient funds" when the amount is larger than the balance.
// deposit and withdraw return the new balance on success.
function makeAccount(start) {
  // your code here
}

// F3. rateLimit(fn, n)
// Return a wrapper that calls fn for the first n calls.
// After that the wrapper returns "Limit reached" without calling fn.
function rateLimit(fn, n) {
  // your code here
}

// F4. countCalls(fn)
// Return a wrapper that behaves like fn and has a .count property
// that tracks how many times it was called.
function countCalls(fn) {
  // your code here
}

// F5. pipe(...fns) runs functions left to right.
// pipe(x => x + 1, x => x * 2)(3) -> 8
function pipe(...fns) {
  // your code here
}
// times(fn, n) returns a function that applies fn n times to its input.
// times(x => x * 2, 3)(1) -> 8
function times(fn, n) {
  // your code here
}

// F6. this and bind
// Explain in a comment why `const t = cart.total; t()` breaks.
// Then fix it, so that calling t() returns 30.
const cart = {
  items: [10, 20],
  total() {
    return this.items.reduce((acc, n) => acc + n, 0);
  },
};
// your fix here (e.g. const t = cart.total.bind(cart))

// ---------- Tests ----------
console.log(joinWith(["a", "b", "c"]) === "a, b, c");
console.log(joinWith(["a", "b"], " | ") === "a | b");
console.log(joinAll("-", 1, 2, 3) === "1-2-3");
const acct = makeAccount(100);
acct.deposit(50);
console.log(acct.balance() === 150);
console.log(acct.withdraw(500) === "Insufficient funds");
console.log(acct.withdraw(30) === 120);
const limited = rateLimit(x => x * 10, 2);
console.log(limited(1) === 10 && limited(2) === 20);
console.log(limited(3) === "Limit reached");
const counted = countCalls(x => x + 1);
counted(1);
counted(5);
console.log(counted.count === 2 && counted(9) === 10);
console.log(pipe(x => x + 1, x => x * 2)(3) === 8);
console.log(times(x => x * 2, 3)(1) === 8);
// Set F6 test: uncomment after your fix.
// const t = cart.total.bind(cart);
// console.log(t() === 30);
